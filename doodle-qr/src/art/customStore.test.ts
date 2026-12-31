import { describe, it, expect, beforeEach } from 'vitest';
import { loadCustomDoodles, saveCustomDoodles, exportCustomDoodlesJson, importCustomDoodlesJson } from './customStore';
import { sanitizeAndNormalizeSvg, thresholdRgbaToMonochromeMask } from './imageProcessor';

describe('customStore & imageProcessor', () => {
  beforeEach(() => localStorage.clear());

  it('recovers gracefully from corrupted localStorage and rejects bad JSON imports', () => {
    localStorage.setItem('doodle-qr:custom-doodles:v1', '{broken-json');
    expect(loadCustomDoodles()).toEqual([]);
    expect(importCustomDoodlesJson('not json')).toMatchObject({ ok: false });
    expect(importCustomDoodlesJson('{"wrong":true}')).toMatchObject({ ok: false });
  });

  it('round-trips custom doodles via localStorage and JSON export/import', () => {
    const sample = [
      {
        id: 'c1',
        name: 'Heart',
        kind: 'strokes' as const,
        paths: ['M 1 1 L 9 9'],
        viewBox: '0 0 10 10',
        enabled: true,
        pinned: false,
        createdAt: 100,
      },
    ];
    saveCustomDoodles(sample);
    expect(loadCustomDoodles()).toEqual(sample);
    const parsed = importCustomDoodlesJson(exportCustomDoodlesJson(sample));
    expect(parsed).toEqual({ ok: true, items: sample });
  });

  it('strips script tags and normalizes viewBox on uploaded SVGs', () => {
    const dirty = '<svg width="100" height="50"><script>alert(1)</script><path d="M0 0 L10 10" stroke="red"/></svg>';
    const res = sanitizeAndNormalizeSvg(dirty);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.paths.join('')).not.toContain('script');
      expect(res.paths.length).toBeGreaterThan(0);
      expect(res.viewBox).toBe('0 0 100 100');
    }
  });

  it('thresholds RGBA pixels into clean monochrome alpha mask', () => {
    // 2 pixels: [black opaque, white opaque]
    const rgba = new Uint8ClampedArray([10, 10, 10, 255, 250, 250, 250, 255]);
    const mask = thresholdRgbaToMonochromeMask(rgba, 2, 1, 140);
    expect(mask[3]).toBe(255); // dark pixel stays opaque
    expect(mask[7]).toBe(0); // white pixel becomes transparent
  });

  it('rejects XSS payloads in imageDataUrl on JSON import and strips defs/clipPath in SVG', () => {
    const xssJson = JSON.stringify({
      items: [
        {
          id: 'evil',
          name: 'Evil',
          kind: 'image',
          imageDataUrl: 'data:image/png;base64,a"/><svg onload="alert(1)"/>',
          viewBox: '0 0 100 100',
          enabled: true,
          pinned: true,
          createdAt: 1,
        },
      ],
    });
    expect(importCustomDoodlesJson(xssJson)).toMatchObject({ ok: false });

    const svgWithDefs =
      '<svg viewBox="0 0 24 24"><defs><rect x="0" y="0" width="24" height="24"/></defs><path d="M2 2 L22 22"/></svg>';
    const clean = sanitizeAndNormalizeSvg(svgWithDefs);
    expect(clean.ok).toBe(true);
    if (clean.ok) {
      expect(clean.paths).toEqual(['M2 2 L22 22']);
    }
  });
});
