import type { InkTheme, QrLayoutResult } from '../types';
import { buildQrSvgString, buildSketchSvgString } from '../art/renderSvg';

interface QrSheetProps {
  layout: QrLayoutResult;
  theme: InkTheme;
  pastCount: number;
  animPhase: 'sketching' | 'revealing' | 'done';
  animKey: number;
  recoloredImages: Record<string, string>;
}

export function QrSheet({ layout, theme, pastCount, animPhase, animKey, recoloredImages }: QrSheetProps) {
  const dataPast = Math.min(2, pastCount);

  if (!layout.ok) {
    return (
      <div className="sheet" id="sheet" data-past={dataPast} aria-busy="false">
        <div className="under" aria-hidden="true" />
        <div className="under" aria-hidden="true" />
        <div className="page oops" role="status">
          {layout.reason === 'empty' ? (
            <>
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <rect x="8" y="16" width="48" height="32" rx="4" />
                <path d="M10 19 L32 35 L54 19" />
              </svg>
              <p>貼上連結，我即刻幫你手繪 QR Code！</p>
            </>
          ) : (
            <>
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" r="22" />
                <path d="M32 20 V34 M32 42 V44" />
              </svg>
              <p>
                連結太長（{layout.byteLength}/{layout.maxBytes} bytes），試下縮短網址或者轉去「icons」模式！
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  const artSvg = buildQrSvgString(layout, theme, recoloredImages);
  const sketchSvg = buildSketchSvgString(layout, theme);

  return (
    <div className="sheet" id="sheet" data-past={dataPast} aria-busy={animPhase === 'sketching'}>
      <div className="under" aria-hidden="true" />
      <div className="under" aria-hidden="true" />
      <div className="page" id="art">
        <div
          className={`art-layer ${animPhase === 'sketching' ? 'sketching' : 'revealing'}`}
          dangerouslySetInnerHTML={{ __html: artSvg }}
        />
        <div
          key={animKey}
          className={`sketch-layer ${animPhase === 'done' ? 'done' : ''}`}
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: sketchSvg }}
        />
      </div>
    </div>
  );
}
