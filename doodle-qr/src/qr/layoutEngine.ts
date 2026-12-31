import { ALIGNMENT_ICONS, BUILTIN_DOODLES } from '../art/builtinDoodles';
import { hasNonAscii } from '../art/handFont';
import type { CustomDoodle, DoodleAsset, LookMode, PlacedDoodle, PlacedMessage, QrLayoutResult, QrMatrix } from '../types';
import { encodeQr } from './encoder';
import { verifyMatrixWithMask } from './verifier';

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function rectsOverlap(a: Rect, b: Rect, pad = 1): boolean {
  return !(
    a.x + a.w + pad <= b.x ||
    b.x + b.w + pad <= a.x ||
    a.y + a.h + pad <= b.y ||
    b.y + b.h + pad <= a.y
  );
}

function touchesProtectedModule(matrix: QrMatrix, rect: Rect): boolean {
  const r0 = Math.max(0, Math.floor(rect.y));
  const r1 = Math.min(matrix.size - 1, Math.ceil(rect.y + rect.h) - 1);
  const c0 = Math.max(0, Math.floor(rect.x));
  const c1 = Math.min(matrix.size - 1, Math.ceil(rect.x + rect.w) - 1);
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      if (matrix.roles[r][c] !== 'data') {
        return true;
      }
    }
  }
  return false;
}

function cloneMask(mask: boolean[][]): boolean[][] {
  return mask.map((row) => [...row]);
}

function applyRectToMask(mask: boolean[][], matrix: QrMatrix, rect: Rect): void {
  const r0 = Math.max(0, Math.floor(rect.y));
  const r1 = Math.min(matrix.size - 1, Math.ceil(rect.y + rect.h) - 1);
  const c0 = Math.max(0, Math.floor(rect.x));
  const c1 = Math.min(matrix.size - 1, Math.ceil(rect.x + rect.w) - 1);
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      if (matrix.roles[r][c] === 'data') {
        mask[r][c] = true;
      }
    }
  }
}

function countCleared(mask: boolean[][]): number {
  let count = 0;
  for (const row of mask) {
    for (const v of row) {
      if (v) count++;
    }
  }
  return count;
}

function estimateMessageWidth(text: string, isCjk: boolean, height: number): number {
  if (!text) return 0;
  let units = 0;
  for (const ch of text) {
    units += /[^\x20-\x7E]/.test(ch) ? 1.05 : 0.62;
  }
  const factor = isCjk ? 0.92 : 0.86;
  return Math.max(4, Math.ceil(units * height * factor));
}

export function generateDoodleQrLayout(options: {
  link: string;
  message: string;
  look: LookMode;
  seed: number;
  customDoodles: CustomDoodle[];
}): QrLayoutResult {
  const { link, message, look, seed, customDoodles } = options;
  const encoded = encodeQr(link, look);
  if (!encoded.ok) {
    return encoded;
  }

  const { matrix } = encoded;
  const quietZone = look === 'icons' ? 4 : 3;
  const rng = mulberry32(seed + (look === 'icons' ? 9973 : 1337));

  let clearedMask: boolean[][] = Array.from({ length: matrix.size }, () =>
    Array.from<boolean>({ length: matrix.size }).fill(false),
  );
  const occupiedRects: Rect[] = [];
  const placedDoodles: PlacedDoodle[] = [];

  // Count total data modules to keep a conservative ECC-H safety budget
  let totalDataModules = 0;
  for (let r = 0; r < matrix.size; r++) {
    for (let c = 0; c < matrix.size; c++) {
      if (matrix.roles[r][c] === 'data') totalDataModules++;
    }
  }
  const maxSafeCleared = Math.floor(totalDataModules * (look === 'icons' ? 0.2 : 0.17));

  const tryPlaceRect = (rect: Rect, allowProtectedOverlay = false): boolean => {
    if (rect.x < 1 || rect.y < 1 || rect.x + rect.w > matrix.size - 1 || rect.y + rect.h > matrix.size - 1) {
      return false;
    }
    if (!allowProtectedOverlay && touchesProtectedModule(matrix, rect)) {
      return false;
    }
    if (occupiedRects.some((o) => rectsOverlap(o, rect, 1))) {
      return false;
    }
    const candidate = cloneMask(clearedMask);
    applyRectToMask(candidate, matrix, rect);
    if (countCleared(candidate) > maxSafeCleared) {
      return false;
    }
    if (!verifyMatrixWithMask(matrix, candidate, link, quietZone)) {
      return false;
    }
    clearedMask = candidate;
    occupiedRects.push(rect);
    return true;
  };

  // 1. In `icons` mode, place alignment-pattern-wrapping icons around alignment centers first.
  // These icons frame the 5x5 alignment pattern without clearing it!
  if (look === 'icons' && matrix.alignmentCenters.length > 0) {
    const shuffledAlign = shuffleWithRng(ALIGNMENT_ICONS, rng);
    matrix.alignmentCenters.forEach((center, idx) => {
      const icon = shuffledAlign[idx % shuffledAlign.length];
      const boxSize = 9;
      const rect: Rect = {
        x: center.col - 4,
        y: center.row - 4,
        w: boxSize,
        h: boxSize,
      };
      // Alignment frames only decorate the 1-2px ring around the 5x5 alignment core;
      // keep data modules intact underneath or clear only a tiny verified halo if safe.
      occupiedRects.push(rect);
      placedDoodles.push({
        id: `${icon.id}-${idx}`,
        name: icon.name,
        x: rect.x,
        y: rect.y,
        width: rect.w,
        height: rect.h,
        isAlignmentFrame: true,
        asset: icon,
      });
    });
  }

  // 2. Prioritize pinned custom doodles FIRST (per spec); 3rd+ pinned stay eligible in shuffle pool
  const enabledCustom = customDoodles.filter((d) => d.enabled);
  const allPinned = enabledCustom.filter((d) => d.pinned);
  const pinnedCustom = allPinned.slice(0, 2);
  const unpinnedCustom = [...allPinned.slice(2), ...enabledCustom.filter((d) => !d.pinned)];

  const candidateCenters: Array<{ x: number; y: number }> =
    look === 'icons'
      ? [
          { x: 11, y: 12 },
          { x: 36, y: 12 },
          { x: 11, y: 36 },
          { x: 36, y: 36 },
          { x: 24, y: 14 },
          { x: 14, y: 24 },
          { x: 38, y: 24 },
          { x: 24, y: 38 },
          { x: 12, y: 46 },
          { x: 38, y: 46 },
        ]
      : [
          { x: 13, y: 13 },
          { x: 13, y: 2 },
          { x: 2, y: 14 },
          { x: 22, y: 14 },
          { x: 13, y: 23 },
          { x: 10, y: 10 },
          { x: 18, y: 10 },
          { x: 10, y: 19 },
          { x: 19, y: 19 },
        ];

  const placeDoodleItem = (
    item: { kind: 'custom'; custom: CustomDoodle } | { kind: 'builtin'; asset: DoodleAsset },
    sizes: number[],
  ): boolean => {
    const spots = shuffleWithRng(candidateCenters, rng);
    for (const sz of sizes) {
      for (const spot of spots) {
        const jx = Math.round((rng() - 0.5) * 4);
        const jy = Math.round((rng() - 0.5) * 4);
        const rect: Rect = {
          x: Math.max(1, Math.min(matrix.size - 1 - sz, spot.x + jx)),
          y: Math.max(1, Math.min(matrix.size - 1 - sz, spot.y + jy)),
          w: sz,
          h: sz,
        };
        if (tryPlaceRect(rect)) {
          placedDoodles.push(
            item.kind === 'custom'
              ? {
                  id: item.custom.id,
                  name: item.custom.name,
                  x: rect.x,
                  y: rect.y,
                  width: rect.w,
                  height: rect.h,
                  rotation: (rng() - 0.5) * 10,
                  isCustom: true,
                  custom: item.custom,
                }
              : {
                  id: item.asset.id,
                  name: item.asset.name,
                  x: rect.x,
                  y: rect.y,
                  width: rect.w,
                  height: rect.h,
                  rotation: (rng() - 0.5) * 14,
                  asset: item.asset,
                },
          );
          return true;
        }
      }
    }
    return false;
  };

  for (const custom of pinnedCustom) {
    const sizes = look === 'icons' ? [9, 8, 7, 6] : [7, 6, 5];
    placeDoodleItem({ kind: 'custom', custom }, sizes);
  }

  // 3. Place `says` message (both doodle and icons modes), truncating progressively if needed
  let placedMessage: PlacedMessage | null = null;
  let truncatedMessage: string | null = null;
  const trimmedMsg = message.trim();

  if (trimmedMsg) {
    const isCjk = hasNonAscii(trimmedMsg);
    const chars = Array.from(trimmedMsg);
    const heights = look === 'icons' ? [6, 5] : [5, 4];

    outer: for (let len = chars.length; len >= 1; len--) {
      const candidateText = chars.slice(0, len).join('').trim();
      if (!candidateText) continue;

      for (const h of heights) {
        const estW = estimateMessageWidth(candidateText, isCjk, h);
        const maxBannerW = matrix.size - 16;
        if (estW > maxBannerW || estW < 4) continue;
        const w = estW;

        const rectCandidates: Rect[] =
          look === 'icons'
            ? [
                // Top-left slot between finder and top-center alignment (above row 6 timing)
                ...(h <= 5 && w <= 13 ? [{ x: 10, y: 1, w, h }] : []),
                // Upper-middle & lower-middle open bands (clear of timing & alignment icons)
                { x: Math.floor((matrix.size - w) / 2), y: 15, w, h },
                { x: Math.floor((matrix.size - w) / 2), y: 36, w, h },
                // Top-right slot if short
                ...(h <= 5 && w <= 13 ? [{ x: 34, y: 1, w, h }] : []),
              ]
            : [
                { x: Math.floor((matrix.size - w) / 2), y: Math.floor(matrix.size / 2) - Math.floor(h / 2), w, h },
                { x: Math.floor((matrix.size - w) / 2), y: Math.floor(matrix.size / 2) - Math.floor(h / 2) - 2, w, h },
                { x: Math.floor((matrix.size - w) / 2), y: Math.floor(matrix.size / 2) - Math.floor(h / 2) + 2, w, h },
                { x: Math.floor((matrix.size - w) / 2), y: 10, w, h },
              ];

        for (const rect of rectCandidates) {
          if (tryPlaceRect(rect)) {
            placedMessage = {
              text: candidateText,
              x: rect.x,
              y: rect.y,
              width: rect.w,
              height: rect.h,
              isCjk,
            };
            if (len < chars.length) {
              truncatedMessage = candidateText;
            }
            break outer;
          }
        }
      }
    }
  }

  // 4. Fill remaining safe budget with unpinned custom doodles + built-in doodles
  const pool: Array<{ kind: 'custom'; custom: CustomDoodle } | { kind: 'builtin'; asset: DoodleAsset }> = [
    ...shuffleWithRng(unpinnedCustom, rng).map((custom) => ({ kind: 'custom' as const, custom })),
    ...shuffleWithRng(BUILTIN_DOODLES, rng).map((asset) => ({ kind: 'builtin' as const, asset })),
  ];

  const targetCount = look === 'icons' ? 12 : 4;
  for (const item of pool) {
    if (placedDoodles.length >= targetCount) break;
    const sizes = look === 'icons' ? [8, 7, 6] : [6, 5, 4];
    placeDoodleItem(item, sizes);
  }

  // Final authoritative verification
  const verified = verifyMatrixWithMask(matrix, clearedMask, link, quietZone);

  return {
    ok: true,
    link: link.trim(),
    look,
    seed,
    matrix,
    quietZone,
    clearedMask,
    placedDoodles,
    placedMessage,
    truncatedMessage,
    verified,
  };
}
