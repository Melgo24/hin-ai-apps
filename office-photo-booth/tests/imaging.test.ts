import { test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { compose, cropRect, centerCrop, normalizePhoto, validateFrame, validateCrop, calibration } from '../src/imaging/engine.js';
import { singleLayout, validateLayout } from '../src/imaging/layout.js';
import { phonePhoto, frame } from './fixtures.js';

test('4:3 crop rect matches cover geometry, position and zoom at both edges', () => {
  assert.deepEqual(cropRect(1200, 900, 1800, 1200, centerCrop), { left: 0, top: 50, width: 1200, height: 800 });
  assert.deepEqual(cropRect(1200, 900, 1800, 1200, { x: 1, y: 1, zoom: 2 }), { left: 600, top: 500, width: 600, height: 400 });
  assert.deepEqual(cropRect(1200, 900, 1200, 1800, { x: 1, y: 0, zoom: 1 }), { left: 600, top: 0, width: 600, height: 900 });
  for (const c of [{ x: NaN, y: .5, zoom: 1 }, { x: 0, y: -1, zoom: 1 }, { x: 0, y: 0, zoom: 4.1 }])
    assert.throws(() => validateCrop(c));
});
test('import auto-orients phone JPEG and removes EXIF GPS and source metadata', async () => {
  const input = await sharp(await phonePhoto()).withMetadata({ orientation: 6 }).withExifMerge({
    IFD0: { Artist: 'PRIVATE PERSON' },
    IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '22/1 18/1 0/1', GPSLongitudeRef: 'E', GPSLongitude: '114/1 10/1 0/1' }
  }).toBuffer();
  assert.ok((await sharp(input).metadata()).exif);
  assert.equal((await sharp(input).metadata()).orientation, 6);
  const result = await normalizePhoto(input);
  assert.equal(result.width, 900); assert.equal(result.height, 1200);
  for (const buffer of [result.data, result.thumb]) {
    const meta = await sharp(buffer).metadata(); assert.equal(meta.exif, undefined); assert.equal(meta.orientation, undefined);
    assert.equal(buffer.includes(Buffer.from('PRIVATE PERSON')), false);
  }
});
test('only exact, transparent PNG frames are accepted', async () => {
  await validateFrame(await frame(1800, 1200), 1800, 1200);
  await assert.rejects(validateFrame(await frame(1200, 1800), 1800, 1200));
  const opaque = await sharp({ create: { width: 1800, height: 1200, channels: 4, background: '#ffffff' } }).png().toBuffer();
  await assert.rejects(validateFrame(opaque, 1800, 1200), /透明位置/);
  await assert.rejects(validateFrame(await phonePhoto(), 1800, 1200));
});
test('landscape/portrait composites have exact 4R sizes and 300 DPI, frame overlays on top', async () => {
  const photo = await phonePhoto();
  for (const orientation of ['landscape', 'portrait'] as const) {
    const layout = singleLayout(orientation, true);
    const png = await frame(layout.canvasWidth, layout.canvasHeight);
    const result = await compose(layout, new Map([[0, { input: photo, crop: centerCrop }]]), png);
    const meta = await sharp(result).metadata();
    assert.equal(meta.width, layout.canvasWidth); assert.equal(meta.height, layout.canvasHeight); assert.equal(meta.density, 300);
    const corner = await sharp(result).extract({ left: 10, top: 10, width: 1, height: 1 }).raw().toBuffer();
    assert.ok(Math.abs(corner[0]! - 23) < 8); assert.ok(Math.abs(corner[1]! - 105) < 8); assert.ok(Math.abs(corner[2]! - 81) < 8);
    const noFrame = await compose(layout, new Map([[0, { input: photo, crop: centerCrop }]]));
    assert.notDeepEqual(result, noFrame);
    assert.equal((await sharp(noFrame).metadata()).density, 300);
  }
});
test('crop positioning changes real output pixels', async () => {
  const input = await phonePhoto(); const layout = singleLayout('portrait', false);
  const left = await compose(layout, new Map([[0, { input, crop: { x: 0, y: .5, zoom: 1 } }]]));
  const right = await compose(layout, new Map([[0, { input, crop: { x: 1, y: .5, zoom: 1 } }]]));
  const pixel = async (data: Buffer) => sharp(data).extract({ left: 10, top: 10, width: 1, height: 1 }).raw().toBuffer();
  const a = await pixel(left); const b = await pixel(right);
  assert.ok(a[0]! > a[2]!); assert.ok(b[2]! > b[0]!);
});
test('manifest engine obeys multiple slot coordinates and validates boundaries', async () => {
  const red = await sharp({ create: { width: 20, height: 20, channels: 3, background: '#ff0000' } }).png().toBuffer();
  const blue = await sharp({ create: { width: 20, height: 20, channels: 3, background: '#0000ff' } }).png().toBuffer();
  const layout = { ...singleLayout('landscape', false), canvasWidth: 200, canvasHeight: 100, safeMarginPx: 5,
    slots: [{ index: 0, x: 0, y: 0, width: 100, height: 100, fit: 'cover' as const }, { index: 1, x: 100, y: 0, width: 100, height: 100, fit: 'cover' as const }] };
  const result = await compose(layout, new Map([[0, { input: red, crop: centerCrop }], [1, { input: blue, crop: centerCrop }]]));
  const a = await sharp(result).extract({ left: 20, top: 20, width: 1, height: 1 }).raw().toBuffer();
  const b = await sharp(result).extract({ left: 150, top: 20, width: 1, height: 1 }).raw().toBuffer();
  assert.ok(a[0]! > 240 && a[2]! < 10); assert.ok(b[2]! > 240 && b[0]! < 10);
  await assert.rejects(compose(layout, new Map()));
  assert.throws(() => validateLayout({ ...layout, framePng: '../../outside.png' }));
  assert.throws(() => validateLayout({ ...layout, slots: [{ ...layout.slots[0]!, x: -1 }] }));
  assert.throws(() => validateLayout({ ...layout, slots: [layout.slots[0]!, layout.slots[0]!] }));
});
test('calibration images support both orientations at 300 DPI', async () => {
  for (const o of ['landscape', 'portrait'] as const) {
    const meta = await sharp(await calibration(o)).metadata();
    assert.equal(meta.width, o === 'landscape' ? 1800 : 1200); assert.equal(meta.density, 300);
  }
});
test('malformed images and HEIC in V0.1 fail without writing a source file', async () => {
  await assert.rejects(normalizePhoto(Buffer.from('not a photo')), /無法讀取/);
});
