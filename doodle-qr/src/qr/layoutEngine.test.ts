import { describe, it, expect } from 'vitest';
import { generateDoodleQrLayout } from './layoutEngine';
import { BUILTIN_DOODLES, ALIGNMENT_ICONS } from '../art/builtinDoodles';

describe('builtin doodles & layoutEngine', () => {
  it('provides at least 20 original doodles and 6 alignment-wrapping icons', () => {
    expect(BUILTIN_DOODLES.length).toBeGreaterThanOrEqual(20);
    expect(ALIGNMENT_ICONS.length).toBeGreaterThanOrEqual(6);
  });

  it('generates a scannable doodle layout that passes jsqr verification', () => {
    const layout = generateDoodleQrLayout({
      link: 'https://example.com',
      message: '掃描睇詳情',
      look: 'doodle',
      seed: 42,
      customDoodles: [],
    });
    expect(layout.ok).toBe(true);
    if (layout.ok) {
      expect(layout.verified).toBe(true);
      expect(layout.placedDoodles.length).toBeGreaterThan(0);
    }
  });

  it('generates a scannable icons layout with alignment-wrapping icons', () => {
    const layout = generateDoodleQrLayout({
      link: 'https://example.com',
      message: 'Hi!',
      look: 'icons',
      seed: 101,
      customDoodles: [],
    });
    expect(layout.ok).toBe(true);
    if (layout.ok) {
      expect(layout.verified).toBe(true);
      expect(layout.placedDoodles.some((d) => d.isAlignmentFrame)).toBe(true);
    }
  });

  it('prioritizes pinned custom doodles over long Traditional Chinese says text when space is tight', () => {
    const pinned = {
      id: 'custom-1',
      name: 'My Star',
      kind: 'strokes' as const,
      paths: ['M 5 1 L 6 4 L 9 4 L 7 6 L 8 9 L 5 7 L 2 9 L 3 6 L 1 4 L 4 4 Z'],
      viewBox: '0 0 10 10',
      enabled: true,
      pinned: true,
      createdAt: 1,
    };
    const layout = generateDoodleQrLayout({
      link: 'https://example.com/event',
      message: '歡迎參加青發街社區開放日活動記得準時到場啦',
      look: 'doodle',
      seed: 7,
      customDoodles: [pinned],
    });
    expect(layout.ok).toBe(true);
    if (layout.ok) {
      expect(layout.verified).toBe(true);
      expect(layout.placedDoodles.some((d) => d.id === 'custom-1')).toBe(true);
      // Long 21-char Chinese message in V4/V5 doodle mode must truncate instead of squishing micro-text
      expect(layout.truncatedMessage).not.toBeNull();
    }
  });

  it('keeps 3rd+ pinned custom doodles eligible in the icons shuffle pool instead of dropping them', () => {
    const mk = (id: string) => ({
      id,
      name: id,
      kind: 'strokes' as const,
      paths: ['M 2 2 L 8 8'],
      viewBox: '0 0 10 10',
      enabled: true,
      pinned: true,
      createdAt: 1,
    });
    const layout = generateDoodleQrLayout({
      link: 'https://example.com',
      message: 'Hi',
      look: 'icons',
      seed: 19,
      customDoodles: [mk('p1'), mk('p2'), mk('p3')],
    });
    expect(layout.ok).toBe(true);
    if (layout.ok) {
      expect(layout.verified).toBe(true);
      expect(layout.placedDoodles.some((d) => d.id === 'p3')).toBe(true);
    }
  });
});
