/**
 * Safe SVG sanitizer/normalizer and PNG-to-monochrome-mask processor
 * for user-uploaded custom drawings.
 */

function elementToPathD(el: Element): string | null {
  const tag = el.tagName.toLowerCase();
  if (tag === 'path') {
    return el.getAttribute('d')?.trim() || null;
  }
  if (tag === 'circle') {
    const cx = parseFloat(el.getAttribute('cx') ?? '0');
    const cy = parseFloat(el.getAttribute('cy') ?? '0');
    const r = parseFloat(el.getAttribute('r') ?? '0');
    if (!Number.isFinite(cx) || !Number.isFinite(cy) || !Number.isFinite(r) || r <= 0) return null;
    return `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
  }
  if (tag === 'ellipse') {
    const cx = parseFloat(el.getAttribute('cx') ?? '0');
    const cy = parseFloat(el.getAttribute('cy') ?? '0');
    const rx = parseFloat(el.getAttribute('rx') ?? '0');
    const ry = parseFloat(el.getAttribute('ry') ?? '0');
    if (!Number.isFinite(cx) || !Number.isFinite(cy) || !Number.isFinite(rx) || !Number.isFinite(ry) || rx <= 0 || ry <= 0) return null;
    return `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
  }
  if (tag === 'rect') {
    const x = parseFloat(el.getAttribute('x') ?? '0');
    const y = parseFloat(el.getAttribute('y') ?? '0');
    const w = parseFloat(el.getAttribute('width') ?? '0');
    const h = parseFloat(el.getAttribute('height') ?? '0');
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;
    return `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
  }
  if (tag === 'line') {
    const x1 = parseFloat(el.getAttribute('x1') ?? '0');
    const y1 = parseFloat(el.getAttribute('y1') ?? '0');
    const x2 = parseFloat(el.getAttribute('x2') ?? '0');
    const y2 = parseFloat(el.getAttribute('y2') ?? '0');
    if (!Number.isFinite(x1) || !Number.isFinite(y1) || !Number.isFinite(x2) || !Number.isFinite(y2)) return null;
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }
  if (tag === 'polyline' || tag === 'polygon') {
    const pts = (el.getAttribute('points') ?? '')
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter((n) => !Number.isNaN(n));
    if (pts.length < 4) return null;
    let d = `M ${pts[0]} ${pts[1]}`;
    for (let i = 2; i < pts.length - 1; i += 2) {
      d += ` L ${pts[i]} ${pts[i + 1]}`;
    }
    if (tag === 'polygon') d += ' Z';
    return d;
  }
  return null;
}

export function sanitizeAndNormalizeSvg(
  rawSvg: string,
): { ok: true; paths: string[]; viewBox: string } | { ok: false; error: string } {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
    if (doc.querySelector('parsererror')) {
      return { ok: false, error: 'SVG XML 格式有誤，無法解析。' };
    }
    const svg = doc.querySelector('svg');
    if (!svg) {
      return { ok: false, error: '找不到有效的 <svg> 內容。' };
    }

    // Strip dangerous and non-rendered elements completely before reading geometry
    for (const bad of svg.querySelectorAll(
      'script, foreignObject, iframe, object, embed, image, style, defs, clipPath, mask, symbol, pattern',
    )) {
      bad.remove();
    }

    // Determine square viewBox
    let minX = 0;
    let minY = 0;
    let width = 100;
    let height = 100;
    const vb = svg.getAttribute('viewBox');
    if (vb) {
      const nums = vb
        .trim()
        .split(/[\s,]+/)
        .map(Number)
        .filter((n) => !Number.isNaN(n));
      if (nums.length === 4 && nums[2] > 0 && nums[3] > 0) {
        [minX, minY, width, height] = nums;
      }
    } else {
      const wAttr = parseFloat(svg.getAttribute('width') ?? '');
      const hAttr = parseFloat(svg.getAttribute('height') ?? '');
      if (wAttr > 0 && hAttr > 0) {
        width = wAttr;
        height = hAttr;
      }
    }

    const side = Math.max(width, height, 1);
    const squareViewBox = `${minX} ${minY} ${side} ${side}`;

    const shapes = svg.querySelectorAll('path, circle, ellipse, rect, line, polyline, polygon');
    const paths: string[] = [];
    for (const el of shapes) {
      const d = elementToPathD(el);
      if (d) paths.push(d);
    }

    if (paths.length === 0) {
      return { ok: false, error: '呢個 SVG 入面搵唔到可繪製嘅線條或形狀。' };
    }

    return { ok: true, paths, viewBox: squareViewBox };
  } catch {
    return { ok: false, error: '無法解析 SVG 檔案。' };
  }
}

/**
 * Converts RGBA pixels into a monochrome alpha mask:
 * transparent or light pixels become alpha=0, darker pixels become opaque ink pixels.
 */
export function thresholdRgbaToMonochromeMask(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  threshold: number,
  inkHex = '#000000',
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(width * height * 4);
  const cleanHex = inkHex.replace('#', '');
  const ir = parseInt(cleanHex.slice(0, 2) || '00', 16);
  const ig = parseInt(cleanHex.slice(2, 4) || '00', 16);
  const ib = parseInt(cleanHex.slice(4, 6) || '00', 16);

  for (let i = 0; i < rgba.length; i += 4) {
    const a = rgba[i + 3];
    if (a < 40) {
      out[i + 3] = 0;
      continue;
    }
    const lum = 0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2];
    if (lum <= threshold) {
      out[i] = ir;
      out[i + 1] = ig;
      out[i + 2] = ib;
      out[i + 3] = 255;
    } else {
      out[i + 3] = 0;
    }
  }
  return out;
}

/**
 * Renders an uploaded PNG File/DataURL into a 160x160 high-contrast monochrome PNG data URL.
 */
export function rasterizeImageToMonochromeDataUrl(
  img: HTMLImageElement,
  threshold: number,
  inkHex = '#000000',
): string {
  const size = 160;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const scale = Math.min((size - 16) / img.width, (size - 16) / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  const dx = (size - dw) / 2;
  const dy = (size - dh) / 2;

  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(img, dx, dy, dw, dh);
  const imgData = ctx.getImageData(0, 0, size, size);
  const masked = thresholdRgbaToMonochromeMask(imgData.data, size, size, threshold, inkHex);
  ctx.putImageData(new ImageData(new Uint8ClampedArray(masked), size, size), 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * Recolors a monochrome alpha-mask PNG data URL to any active theme ink color.
 */
export function recolorMaskDataUrl(dataUrl: string, inkHex: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0);
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = inkHex;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
