import type { InkTheme, PlacedDoodle, QrLayoutResult } from '../types';
import { renderHandTextPaths } from './handFont';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseViewBoxSize(vb: string): { minX: number; minY: number; w: number; h: number } {
  const parts = vb
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  if (parts.length === 4 && parts.every((n) => !Number.isNaN(n)) && parts[2] > 0 && parts[3] > 0) {
    return { minX: parts[0], minY: parts[1], w: parts[2], h: parts[3] };
  }
  return { minX: 0, minY: 0, w: 100, h: 100 };
}

function renderFinderPattern(x: number, y: number, ink: string): string {
  return [
    `<rect x="${x}" y="${y}" width="7" height="7" rx="0.95" fill="${ink}"/>`,
    `<rect x="${x + 1}" y="${y + 1}" width="5" height="5" rx="0.6" fill="#ffffff"/>`,
    `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.45" fill="${ink}"/>`,
  ].join('');
}

function renderAlignmentPattern(cx: number, cy: number, ink: string): string {
  return [
    `<rect x="${cx - 2.6}" y="${cy - 2.6}" width="6.2" height="6.2" rx="0.7" fill="#ffffff"/>`,
    `<rect x="${cx - 2}" y="${cy - 2}" width="5" height="5" rx="0.55" fill="${ink}"/>`,
    `<rect x="${cx - 1}" y="${cy - 1}" width="3" height="3" rx="0.35" fill="#ffffff"/>`,
    `<rect x="${cx}" y="${cy}" width="1" height="1" rx="0.25" fill="${ink}"/>`,
  ].join('');
}

function renderPlacedDoodleSvg(
  doodle: PlacedDoodle,
  look: 'doodle' | 'icons',
  theme: InkTheme,
  recoloredImages?: Record<string, string>,
): string {
  const cx = doodle.x + doodle.width / 2;
  const cy = doodle.y + doodle.height / 2;
  const rot = doodle.rotation ? ` rotate(${doodle.rotation.toFixed(1)} ${cx.toFixed(2)} ${cy.toFixed(2)})` : '';

  // Custom drawing
  if (doodle.isCustom && doodle.custom) {
    const { minX, minY, w, h } = parseViewBoxSize(doodle.custom.viewBox);
    const sx = doodle.width / w;
    const sy = doodle.height / h;
    const strokeW = Math.max(w * 0.055, 0.35);

    const tintBackdrop =
      look === 'icons'
        ? `<rect x="${(doodle.x + 0.3).toFixed(2)}" y="${(doodle.y + 0.3).toFixed(2)}" width="${(doodle.width - 0.6).toFixed(2)}" height="${(doodle.height - 0.6).toFixed(2)}" rx="${(doodle.width * 0.25).toFixed(2)}" fill="${theme.tint}" opacity="0.88"/>`
        : '';

    if (doodle.custom.kind === 'image' && doodle.custom.imageDataUrl) {
      const href = recoloredImages?.[doodle.custom.id] ?? doodle.custom.imageDataUrl;
      return `<g transform="${rot.trim()}">
        <rect x="${(doodle.x - 0.2).toFixed(2)}" y="${(doodle.y - 0.2).toFixed(2)}" width="${(doodle.width + 0.4).toFixed(2)}" height="${(doodle.height + 0.4).toFixed(2)}" rx="0.8" fill="#ffffff"/>
        ${tintBackdrop}
        <image x="${doodle.x.toFixed(2)}" y="${doodle.y.toFixed(2)}" width="${doodle.width.toFixed(2)}" height="${doodle.height.toFixed(2)}" href="${escapeXml(href)}" preserveAspectRatio="xMidYMid meet"/>
      </g>`;
    }

    const paths = (doodle.custom.paths ?? [])
      .map(
        (d) =>
          `<path d="${escapeXml(d)}" fill="none" stroke="${theme.ink}" stroke-width="${strokeW.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`,
      )
      .join('');

    return `<g transform="${rot.trim()}">
      <rect x="${(doodle.x - 0.2).toFixed(2)}" y="${(doodle.y - 0.2).toFixed(2)}" width="${(doodle.width + 0.4).toFixed(2)}" height="${(doodle.height + 0.4).toFixed(2)}" rx="0.8" fill="#ffffff"/>
      ${tintBackdrop}
      <g transform="translate(${doodle.x.toFixed(2)} ${doodle.y.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${(-minX).toFixed(2)} ${(-minY).toFixed(2)})">
        ${paths}
      </g>
    </g>`;
  }

  // Built-in doodle or alignment-wrapping icon
  const asset = doodle.asset;
  if (!asset) return '';

  const sx = doodle.width / 100;
  const sy = doodle.height / 100;
  const strokeW = look === 'icons' ? 8.2 : 7.5;

  const whiteBg = doodle.isAlignmentFrame
    ? ''
    : `<rect x="${(doodle.x - 0.2).toFixed(2)}" y="${(doodle.y - 0.2).toFixed(2)}" width="${(doodle.width + 0.4).toFixed(2)}" height="${(doodle.height + 0.4).toFixed(2)}" rx="0.9" fill="#ffffff"/>`;

  const tints =
    look === 'icons' && asset.tintPaths
      ? asset.tintPaths.map((d) => `<path d="${d}" fill="${theme.tint}" stroke="none"/>`).join('')
      : '';

  const strokes = asset.strokePaths
    .map(
      (d) =>
        `<path d="${d}" fill="none" stroke="${theme.ink}" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round"/>`,
    )
    .join('');

  const fills = (asset.fillPaths ?? [])
    .map((d) => `<path d="${d}" fill="${theme.ink}" stroke="none"/>`)
    .join('');

  return `<g transform="${rot.trim()}">
    ${whiteBg}
    <g transform="translate(${doodle.x.toFixed(2)} ${doodle.y.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})">
      ${tints}
      ${strokes}
      ${fills}
    </g>
  </g>`;
}

export function buildQrSvgString(
  layout: Extract<QrLayoutResult, { ok: true }>,
  theme: InkTheme,
  recoloredImages?: Record<string, string>,
): string {
  const { matrix, quietZone, clearedMask, placedDoodles, placedMessage, look } = layout;
  const total = matrix.size + quietZone * 2;
  const vb = `${-quietZone} ${-quietZone} ${total} ${total}`;

  // 1. Render QR modules (skipping finder, alignment, and cleared data cells)
  const moduleParts: string[] = [];
  for (let r = 0; r < matrix.size; r++) {
    for (let c = 0; c < matrix.size; c++) {
      if (!matrix.modules[r][c]) continue;
      const role = matrix.roles[r][c];
      if (role === 'finder' || role === 'alignment') continue;
      if (role === 'data' && clearedMask[r][c]) continue;

      if (look === 'icons') {
        const dotColor = (r * 7 + c * 13) % 5 === 0 ? theme.secondary : theme.ink;
        moduleParts.push(
          `<circle cx="${(c + 0.5).toFixed(2)}" cy="${(r + 0.5).toFixed(2)}" r="0.41" fill="${dotColor}"/>`,
        );
      } else {
        moduleParts.push(
          `<rect x="${(c + 0.05).toFixed(2)}" y="${(r + 0.05).toFixed(2)}" width="0.92" height="0.92" rx="0.28" fill="${theme.ink}"/>`,
        );
      }
    }
  }

  // 2. Render alignment-wrapping icons UNDER alignment patterns so the 5x5 core stays sharp on top
  const alignmentFrameSvg = placedDoodles
    .filter((d) => d.isAlignmentFrame)
    .map((d) => renderPlacedDoodleSvg(d, look, theme, recoloredImages))
    .join('');

  // 3. Render finder patterns & alignment patterns cleanly
  const finders = [
    renderFinderPattern(0, 0, theme.ink),
    renderFinderPattern(matrix.size - 7, 0, theme.ink),
    renderFinderPattern(0, matrix.size - 7, theme.ink),
  ].join('');

  const alignments = matrix.alignmentCenters
    .map((pt) => renderAlignmentPattern(pt.col, pt.row, theme.ink))
    .join('');

  // 4. Render normal & custom doodles
  const normalDoodlesSvg = placedDoodles
    .filter((d) => !d.isAlignmentFrame)
    .map((d) => renderPlacedDoodleSvg(d, look, theme, recoloredImages))
    .join('');

  // 5. Render `says` message
  let messageSvg = '';
  if (placedMessage) {
    const pad = 0.25;
    const bgRect = `<rect x="${(placedMessage.x - pad).toFixed(2)}" y="${(placedMessage.y - pad).toFixed(2)}" width="${(placedMessage.width + pad * 2).toFixed(2)}" height="${(placedMessage.height + pad * 2).toFixed(2)}" rx="0.9" fill="#ffffff"/>`;

    if (placedMessage.isCjk) {
      const fontSize = Math.min(
        placedMessage.height * 0.72,
        (placedMessage.width / Math.max(1, Array.from(placedMessage.text).length)) * 1.02,
      );
      const tx = placedMessage.x + placedMessage.width / 2;
      const ty = placedMessage.y + placedMessage.height / 2 + fontSize * 0.34;
      messageSvg = `<g>
        ${bgRect}
        <text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" text-anchor="middle" fill="${theme.ink}" font-family="'Zen Maru Gothic', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" font-weight="900" font-size="${fontSize.toFixed(2)}">${escapeXml(placedMessage.text)}</text>
      </g>`;
    } else {
      const hand = renderHandTextPaths(placedMessage.text);
      const scaleX = (placedMessage.width - 0.8) / hand.width;
      const scaleY = (placedMessage.height - 0.8) / hand.height;
      const s = Math.min(scaleX, scaleY);
      const drawW = hand.width * s;
      const drawH = hand.height * s;
      const ox = placedMessage.x + (placedMessage.width - drawW) / 2;
      const oy = placedMessage.y + (placedMessage.height - drawH) / 2;
      const strokeW = Math.max(0.85, 1.05);
      const paths = hand.paths
        .map(
          (d) =>
            `<path d="${d}" fill="none" stroke="${theme.ink}" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round"/>`,
        )
        .join('');
      messageSvg = `<g>
        ${bgRect}
        <g transform="translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${s.toFixed(4)})">
          ${paths}
        </g>
      </g>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="Doodle QR code">
  <rect x="${-quietZone}" y="${-quietZone}" width="${total}" height="${total}" fill="#ffffff"/>
  <g>${alignmentFrameSvg}</g>
  <g>${moduleParts.join('')}</g>
  <g>${finders}${alignments}</g>
  <g>${normalDoodlesSvg}</g>
  ${messageSvg}
</svg>`;
}

/**
 * Generates the faint pencil-sketch overlay SVG used during the drawing animation.
 */
export function buildSketchSvgString(
  layout: Extract<QrLayoutResult, { ok: true }>,
  theme: InkTheme,
): string {
  const { matrix, quietZone, placedDoodles, placedMessage } = layout;
  const total = matrix.size + quietZone * 2;
  const vb = `${-quietZone} ${-quietZone} ${total} ${total}`;

  const sketchParts: string[] = [];

  // Finder guide boxes
  const finderOrigins = [
    [0, 0],
    [matrix.size - 7, 0],
    [0, matrix.size - 7],
  ];
  finderOrigins.forEach(([x, y], idx) => {
    sketchParts.push(
      `<path class="sketch-path" pathLength="1" style="animation-delay:${(idx * 0.12).toFixed(2)}s" d="M ${x} ${y} H ${x + 7} V ${y + 7} H ${x} Z M ${x + 2} ${y + 2} H ${x + 5} V ${y + 5} H ${x + 2} Z"/>`,
    );
  });

  // Doodle sketch outlines
  placedDoodles.forEach((d, idx) => {
    const delay = (0.25 + idx * 0.08).toFixed(2);
    if (d.asset) {
      const sx = d.width / 100;
      const sy = d.height / 100;
      const paths = d.asset.strokePaths
        .map(
          (p) =>
            `<path class="sketch-path" pathLength="1" style="animation-delay:${delay}s" d="${p}"/>`,
        )
        .join('');
      sketchParts.push(
        `<g transform="translate(${d.x.toFixed(2)} ${d.y.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})">${paths}</g>`,
      );
    } else if (d.custom && d.custom.kind === 'strokes' && d.custom.paths) {
      const { minX, minY, w, h } = parseViewBoxSize(d.custom.viewBox);
      const sx = d.width / w;
      const sy = d.height / h;
      const paths = d.custom.paths
        .map(
          (p) =>
            `<path class="sketch-path" pathLength="1" style="animation-delay:${delay}s" d="${escapeXml(p)}"/>`,
        )
        .join('');
      sketchParts.push(
        `<g transform="translate(${d.x.toFixed(2)} ${d.y.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${(-minX).toFixed(2)} ${(-minY).toFixed(2)})">${paths}</g>`,
      );
    }
  });

  // Message guide box
  if (placedMessage) {
    sketchParts.push(
      `<path class="sketch-path" pathLength="1" style="animation-delay:0.45s" d="M ${placedMessage.x} ${placedMessage.y + placedMessage.height} H ${placedMessage.x + placedMessage.width}"/>`,
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="${theme.ink}" stroke-width="0.34" stroke-linecap="round" stroke-linejoin="round">
  ${sketchParts.join('')}
</svg>`;
}
