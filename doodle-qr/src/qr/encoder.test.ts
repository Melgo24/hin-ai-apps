import { describe, it, expect } from 'vitest';
import { encodeQr } from './encoder';

describe('encodeQr', () => {
  it('returns empty for blank or whitespace input', () => {
    expect(encodeQr('', 'doodle')).toMatchObject({ ok: false, reason: 'empty' });
    expect(encodeQr('   ', 'icons')).toMatchObject({ ok: false, reason: 'empty' });
  });

  it('encodes https://example.com as Version 4 (33x33) in doodle mode and Version 10 (57x57) in icons mode', () => {
    const d = encodeQr('https://example.com', 'doodle');
    expect(d.ok).toBe(true);
    if (d.ok) {
      expect(d.matrix.version).toBe(4);
      expect(d.matrix.size).toBe(33);
      expect(d.matrix.roles[0][0]).toBe('finder');
      expect(d.matrix.roles[6][10]).toBe('timing');
    }
    const i = encodeQr('https://example.com', 'icons');
    expect(i.ok).toBe(true);
    if (i.ok) {
      expect(i.matrix.version).toBe(10);
      expect(i.matrix.size).toBe(57);
      expect(i.matrix.alignmentCenters.length).toBe(6);
    }
  });

  it('rejects UTF-8 multi-byte links exceeding mode byte cap cleanly', () => {
    const cjk = 'https://example.com/' + '香港'.repeat(25);
    const res = encodeQr(cjk, 'doodle');
    expect(res).toMatchObject({ ok: false, reason: 'too-long' });
  });
});
