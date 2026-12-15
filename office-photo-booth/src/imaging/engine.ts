import sharp from 'sharp';
import type { Crop, Layout } from '../storage/types.js';
import { AppError } from '../storage/store.js';
import { validateLayout } from './layout.js';

const inputOptions = { limitInputPixels: 50_000_000, failOn: 'warning' as const };
export const centerCrop: Crop = { x: 0.5, y: 0.5, zoom: 1 };
export function validateCrop(value: unknown): Crop {
  const c = value as Crop;
  if (!c || ![c.x, c.y, c.zoom].every(Number.isFinite) || c.x < 0 || c.x > 1 || c.y < 0 || c.y > 1 || c.zoom < 1 || c.zoom > 4)
    throw new AppError(400, '裁切設定無效。');
  return { x: c.x, y: c.y, zoom: c.zoom };
}
// x/y describe the position within available overflow, matching the browser preview exactly.
export function cropRect(width: number, height: number, targetWidth: number, targetHeight: number, crop: Crop) {
  validateCrop(crop);
  const scale = Math.max(targetWidth / width, targetHeight / height) * crop.zoom;
  const w = Math.max(1, Math.min(width, Math.round(targetWidth / scale)));
  const h = Math.max(1, Math.min(height, Math.round(targetHeight / scale)));
  return { left: Math.round((width - w) * crop.x), top: Math.round((height - h) * crop.y), width: w, height: h };
}
export async function normalizePhoto(input: Buffer) {
  try {
    const meta = await sharp(input, inputOptions).metadata();
    if (!['jpeg', 'png', 'webp'].includes(meta.format ?? '') || (meta.pages ?? 1) > 1)
      throw new AppError(400, '本機匯入支援 JPG、PNG 及 WebP。HEIC 可從同事手機拍攝頁上傳。');
    // Sharp strips EXIF/ICC by default; keep no source byte copy, including GPS and previews.
    const { data, info } = await sharp(input, inputOptions).rotate().flatten({ background: '#ffffff' }).jpeg({ quality: 95 }).toBuffer({ resolveWithObject: true });
    const thumb = await sharp(data).resize({ width: 400, height: 400, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80 }).toBuffer();
    return { data, thumb, width: info.width, height: info.height };
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new AppError(400, '無法讀取相片，請使用未損壞的 JPG、PNG 或 WebP。');
  }
}
export async function validateFrame(input: Buffer, width: number, height: number): Promise<Buffer> {
  try {
    const meta = await sharp(input, inputOptions).metadata();
    if (meta.format !== 'png' || meta.width !== width || meta.height !== height || !meta.hasAlpha || (meta.pages ?? 1) > 1)
      throw new AppError(400, `相框須為 ${width}×${height} 的透明 PNG。`);
    const alpha = await sharp(input, inputOptions).extractChannel('alpha').raw().toBuffer();
    if (alpha.every(value => value === 255)) throw new AppError(400, '相框沒有透明位置，會遮住整張相片。');
    return await sharp(input, inputOptions).png().toBuffer();
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new AppError(400, '無法讀取 PNG 相框。');
  }
}
export interface SlotSource { input: Buffer; crop: Crop }
export async function compose(layout: Layout, sources: Map<number, SlotSource>, frame?: Buffer) {
  validateLayout(layout);
  const layers: sharp.OverlayOptions[] = [];
  let previous: {source:SlotSource;width:number;height:number;cropped:Buffer}|undefined;
  for (const slot of layout.slots) {
    const source = sources.get(slot.index);
    if (!source) throw new AppError(400, `版型欠缺第 ${slot.index + 1} 張相片。`);
    if(previous?.source===source && previous.width===slot.width && previous.height===slot.height){
      layers.push({input:previous.cropped,left:slot.x,top:slot.y});
      continue;
    }
    const normalized = await sharp(source.input, inputOptions).rotate().toBuffer();
    const meta = await sharp(normalized).metadata();
    const region = cropRect(meta.width!, meta.height!, slot.width, slot.height, source.crop);
    const cropped = await sharp(normalized).extract(region).resize(slot.width, slot.height, { fit: 'fill' }).toBuffer();
    previous={source,width:slot.width,height:slot.height,cropped};
    layers.push({ input: cropped, left: slot.x, top: slot.y });
  }
  if(layout.id.startsWith('id') && layout.slots.length>1){
    const marks=layout.slots.map(s=>`<rect x="${s.x-1}" y="${s.y-1}" width="${s.width+2}" height="${s.height+2}" fill="none" stroke="#aaa"/>`).join('');
    layers.push({input:Buffer.from(`<svg width="${layout.canvasWidth}" height="${layout.canvasHeight}" xmlns="http://www.w3.org/2000/svg">${marks}</svg>`),left:0,top:0});
  }
  if (frame) {
    const m = await sharp(frame, inputOptions).metadata();
    if (m.width !== layout.canvasWidth || m.height !== layout.canvasHeight) throw new AppError(400, '相框與版型尺寸不符。');
    layers.push({ input: frame, left: 0, top: 0 });
  }
  return sharp({ create: { width: layout.canvasWidth, height: layout.canvasHeight, channels: 3, background: '#ffffff' } })
    .composite(layers).withIccProfile('srgb').withMetadata({ density: 300 }).jpeg({ quality: 97, chromaSubsampling: '4:4:4' }).toBuffer();
}
export async function calibration(orientation: 'landscape' | 'portrait') {
  const w = orientation === 'landscape' ? 1800 : 1200; const h = orientation === 'landscape' ? 1200 : 1800;
  const lines = [0, 30, 60, 90].map((n, i) => `<rect x="${n + 2}" y="${n + 2}" width="${w - n * 2 - 4}" height="${h - n * 2 - 4}" fill="none" stroke="${['#ef4444', '#eab308', '#22c55e', '#2563eb'][i]}" stroke-width="4"/>`).join('');
  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="white"/>${lines}<path d="M ${w / 2} 0 V ${h} M 0 ${h / 2} H ${w}" stroke="#111" stroke-width="2"/><g font-family="Microsoft JhengHei,sans-serif"><text x="120" y="180" font-size="42">4R 相紙 / 300 DPI / ${w} × ${h}</text><text x="120" y="245" font-size="32">紅＝0　黃＝30　綠＝60　藍＝90 px</text><text x="120" y="310" font-size="28">綠線為 60 px 安全線。請檢查四邊出血。</text></g></svg>`;
  return sharp(Buffer.from(svg)).withMetadata({ density: 300 }).jpeg({ quality: 98 }).toBuffer();
}
