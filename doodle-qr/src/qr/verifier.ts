import jsQR from 'jsqr';
import type { QrMatrix } from '../types';

export function verifyQrMatrixPixels(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  expectedLink: string,
): boolean {
  const decoded = jsQR(rgba, width, height, { inversionAttempts: 'dontInvert' });
  if (!decoded) return false;
  return decoded.data === expectedLink.trim();
}

/**
 * Deterministically rasterizes the QR matrix with cleared art regions
 * to an RGBA pixel buffer (working identically in Node/Vitest and Browser)
 * and verifies that jsQR decodes the exact expected link under BOTH
 * all-white cleared cells and worst-case inverted/noisy art cells.
 */
export function verifyMatrixWithMask(
  matrix: QrMatrix,
  clearedMask: boolean[][],
  expectedLink: string,
  quietZone: number,
): boolean {
  const scale = 4;
  const totalModules = matrix.size + quietZone * 2;
  const dim = totalModules * scale;

  const testFillModes: Array<'white' | 'checker'> = ['white', 'checker'];
  for (const mode of testFillModes) {
    const rgba = new Uint8ClampedArray(dim * dim * 4);
    // Fill white background
    rgba.fill(255);

    for (let r = 0; r < matrix.size; r++) {
      for (let c = 0; c < matrix.size; c++) {
        let isDark = matrix.modules[r][c];
        if (clearedMask[r][c] && matrix.roles[r][c] === 'data') {
          isDark = mode === 'white' ? false : (r + c) % 2 === 0;
        }
        if (!isDark) continue;

        const startY = (r + quietZone) * scale;
        const startX = (c + quietZone) * scale;
        for (let dy = 0; dy < scale; dy++) {
          for (let dx = 0; dx < scale; dx++) {
            const idx = ((startY + dy) * dim + (startX + dx)) * 4;
            rgba[idx] = 0;
            rgba[idx + 1] = 0;
            rgba[idx + 2] = 0;
            rgba[idx + 3] = 255;
          }
        }
      }
    }

    if (!verifyQrMatrixPixels(rgba, dim, dim, expectedLink)) {
      return false;
    }
  }

  return true;
}
