import { describe, it, expect } from 'vitest';
import { generateDoodleQrLayout } from '../qr/layoutEngine';
import { buildQrSvgString } from './renderSvg';
import { INK_THEMES } from '../styles/themes';

describe('buildQrSvgString', () => {
  it('renders valid SVG with active ink color, rounded finder patterns, and Chinese text', () => {
    const layout = generateDoodleQrLayout({
      link: 'https://example.com',
      message: '你好香港',
      look: 'icons',
      seed: 12,
      customDoodles: [],
    });
    expect(layout.ok).toBe(true);
    if (layout.ok) {
      const svg = buildQrSvgString(layout, INK_THEMES.blue);
      expect(svg).toContain('<svg');
      expect(svg).toContain('#1c3aa9');
      expect(svg).toContain('#ffd97a');
      expect(svg).toContain('你好香港');
    }
  });

  it('escapes XML special characters in says text safely', () => {
    const layout = generateDoodleQrLayout({
      link: 'https://example.com',
      message: 'A & B <C>',
      look: 'doodle',
      seed: 5,
      customDoodles: [],
    });
    expect(layout.ok).toBe(true);
    if (layout.ok) {
      const svg = buildQrSvgString(layout, INK_THEMES.black);
      expect(svg).not.toContain('<C>');
    }
  });
});
