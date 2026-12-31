import { buildQrSvgString, buildSketchSvgString } from '../art/renderSvg';
import type { InkTheme, QrLayoutResult } from '../types';
import { svgToImage } from './exportPng';

function pickSupportedVideoMime(): { mimeType: string; ext: 'mp4' | 'webm' } {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('此瀏覽器暫不支援影片錄製功能。');
  }
  const candidates: Array<{ mimeType: string; ext: 'mp4' | 'webm' }> = [
    { mimeType: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4' },
    { mimeType: 'video/mp4', ext: 'mp4' },
    { mimeType: 'video/webm;codecs=vp9', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp8', ext: 'webm' },
    { mimeType: 'video/webm', ext: 'webm' },
  ];
  for (const c of candidates) {
    if (MediaRecorder.isTypeSupported(c.mimeType)) return c;
  }
  return { mimeType: '', ext: 'webm' };
}

export async function exportQrAnimationVideo(
  layout: Extract<QrLayoutResult, { ok: true }>,
  theme: InkTheme,
  filenameBase: string,
  onProgress: (ratio: number) => void,
  recoloredImages?: Record<string, string>,
): Promise<{ filename: string; mimeType: string }> {
  const { mimeType, ext } = pickSupportedVideoMime();
  const size = 720;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const artSvg = buildQrSvgString(layout, theme, recoloredImages);
  const sketchSvg = buildSketchSvgString(layout, theme);
  const [artImg, sketchImg] = await Promise.all([svgToImage(artSvg), svgToImage(sketchSvg)]);

  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const donePromise = new Promise<Blob>((resolve) => {
    recorder.onstop = () => {
      resolve(new Blob(chunks, { type: mimeType || `video/${ext}` }));
    };
  });

  recorder.start();

  const totalFrames = 90; // 3.0s @ 30fps
  const frameIntervalMs = 33;

  for (let frame = 0; frame <= totalFrames; frame++) {
    const t = frame / totalFrames;
    onProgress(t);

    // Desk background + white paper card
    ctx.fillStyle = theme.desk;
    ctx.fillRect(0, 0, size, size);

    const pad = 42;
    const card = size - pad * 2;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fillRect(pad, pad, card, card);
    ctx.shadowColor = 'transparent';

    if (t < 0.38) {
      // Phase 1: Pencil sketch progressive reveal
      const p = t / 0.38;
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.rect(pad, pad, card, card * p);
      ctx.clip();
      ctx.drawImage(sketchImg, pad, pad, card, card);
      ctx.restore();
    } else if (t < 0.78) {
      // Phase 2: Marker ink sweeps down while pencil fades out
      const p = (t - 0.38) / 0.4;
      ctx.save();
      ctx.globalAlpha = 0.42 * (1 - p);
      ctx.drawImage(sketchImg, pad, pad, card, card);
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.rect(pad, pad, card, card * p);
      ctx.clip();
      ctx.drawImage(artImg, pad, pad, card, card);
      ctx.restore();
    } else {
      // Phase 3: Hold crisp finished QR
      ctx.drawImage(artImg, pad, pad, card, card);
    }

    await new Promise((r) => setTimeout(r, frameIntervalMs));
  }

  recorder.stop();
  const blob = await donePromise;
  const filename = `${filenameBase}.${ext}`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return { filename, mimeType: mimeType || `video/${ext}` };
}
