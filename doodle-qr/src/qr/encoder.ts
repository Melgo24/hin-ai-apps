import QRCode from 'qrcode';
import type { EncodeResult, LookMode, ModuleRole, QrMatrix } from '../types';

const ALIGNMENT_COORDS: Record<number, number[]> = {
  4: [6, 26],
  5: [6, 30],
  6: [6, 34],
  7: [6, 22, 38],
  8: [6, 24, 42],
  9: [6, 26, 46],
  10: [6, 28, 50],
};

// Standard ISO/IEC 18004 Byte-mode capacities at Error Correction Level H
const ECC_H_MAX_BYTES: Record<number, number> = {
  4: 34,
  5: 44,
  6: 58,
  10: 119,
};

const DOODLE_MAX_BYTES = ECC_H_MAX_BYTES[6]; // 58
const ICONS_MAX_BYTES = ECC_H_MAX_BYTES[10]; // 119

function getAlignmentCenters(version: number, size: number): Array<{ row: number; col: number }> {
  const coords = ALIGNMENT_COORDS[version] ?? [];
  const centers: Array<{ row: number; col: number }> = [];
  for (const r of coords) {
    for (const c of coords) {
      const overlapsTopLeft = r < 9 && c < 9;
      const overlapsTopRight = r < 9 && c > size - 9;
      const overlapsBottomLeft = r > size - 9 && c < 9;
      if (!overlapsTopLeft && !overlapsTopRight && !overlapsBottomLeft) {
        centers.push({ row: r, col: c });
      }
    }
  }
  return centers;
}

function classifyRoles(version: number, size: number, alignmentCenters: Array<{ row: number; col: number }>): ModuleRole[][] {
  const roles: ModuleRole[][] = Array.from({ length: size }, () =>
    Array.from<ModuleRole>({ length: size }).fill('data'),
  );

  // Finder patterns (7x7) and 1-module separators
  const finderOrigins = [
    { r: 0, c: 0 },
    { r: 0, c: size - 7 },
    { r: size - 7, c: 0 },
  ];
  for (const { r, c } of finderOrigins) {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const rr = r + dr;
        const cc = c + dc;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const isFinder = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        roles[rr][cc] = isFinder ? 'finder' : 'separator';
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    if (roles[6][i] === 'data') roles[6][i] = 'timing';
    if (roles[i][6] === 'data') roles[i][6] = 'timing';
  }

  // Dark module
  roles[size - 8][8] = 'darkModule';

  // Format info modules
  for (let i = 0; i <= 8; i++) {
    if (roles[8][i] === 'data') roles[8][i] = 'format';
    if (roles[i][8] === 'data') roles[i][8] = 'format';
  }
  for (let i = size - 8; i < size; i++) {
    if (roles[8][i] === 'data') roles[8][i] = 'format';
    if (roles[i][8] === 'data') roles[i][8] = 'format';
  }

  // Version info modules (Version >= 7)
  if (version >= 7) {
    for (let r = 0; r < 6; r++) {
      for (let c = size - 11; c < size - 8; c++) {
        roles[r][c] = 'version';
        roles[c][r] = 'version';
      }
    }
  }

  // Alignment patterns (5x5 centered at each center)
  for (const { row, col } of alignmentCenters) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const rr = row + dr;
        const cc = col + dc;
        if (rr >= 0 && rr < size && cc >= 0 && cc < size) {
          roles[rr][cc] = 'alignment';
        }
      }
    }
  }

  return roles;
}

export function encodeQr(link: string, look: LookMode): EncodeResult {
  const trimmed = link.trim();
  if (!trimmed) {
    return { ok: false, reason: 'empty', byteLength: 0, maxBytes: look === 'icons' ? ICONS_MAX_BYTES : DOODLE_MAX_BYTES };
  }

  const byteLength = new TextEncoder().encode(trimmed).length;
  const maxBytes = look === 'icons' ? ICONS_MAX_BYTES : DOODLE_MAX_BYTES;

  if (byteLength > maxBytes) {
    return { ok: false, reason: 'too-long', byteLength, maxBytes };
  }

  let version: number;
  if (look === 'icons') {
    version = 10;
  } else if (byteLength <= ECC_H_MAX_BYTES[4]) {
    version = 4;
  } else if (byteLength <= ECC_H_MAX_BYTES[5]) {
    version = 5;
  } else {
    version = 6;
  }

  try {
    const qr = QRCode.create(trimmed, {
      errorCorrectionLevel: 'H',
      version,
    });
    const size = qr.modules.size;
    const modules: boolean[][] = Array.from({ length: size }, (_, r) =>
      Array.from({ length: size }, (_, c) => Boolean(qr.modules.get(r, c))),
    );
    const alignmentCenters = getAlignmentCenters(qr.version, size);
    const roles = classifyRoles(qr.version, size, alignmentCenters);

    const matrix: QrMatrix = {
      version: qr.version,
      size,
      modules,
      roles,
      alignmentCenters,
    };
    return { ok: true, matrix };
  } catch {
    return { ok: false, reason: 'too-long', byteLength, maxBytes };
  }
}
