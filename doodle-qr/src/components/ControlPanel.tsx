import { INK_ORDER, INK_THEMES } from '../styles/themes';
import type { InkId, LookMode, QrStatus } from '../types';

interface ControlPanelProps {
  link: string;
  onLinkChange: (val: string) => void;
  message: string;
  onMessageChange: (val: string) => void;
  messagePlaceholder: string;
  truncatedMessage: string | null;
  look: LookMode;
  onLookChange: (val: LookMode) => void;
  ink: InkId;
  onInkChange: (val: InkId) => void;
  status: QrStatus;
  canBack: boolean;
  onBack: () => void;
  onShuffle: () => void;
  isAnimating: boolean;
  onSkipOrReplay: () => void;
  canExport: boolean;
  onExportPng: () => void;
  onExportSvg: () => void;
  onExportVideo: () => void;
  videoProgress: number | null;
  onShare: () => void;
  saveNote: string;
  customCount: number;
  pinnedCount: number;
  onOpenCustomModal: () => void;
}

export function ControlPanel({
  link,
  onLinkChange,
  message,
  onMessageChange,
  messagePlaceholder,
  truncatedMessage,
  look,
  onLookChange,
  ink,
  onInkChange,
  status,
  canBack,
  onBack,
  onShuffle,
  isAnimating,
  onSkipOrReplay,
  canExport,
  onExportPng,
  onExportSvg,
  onExportVideo,
  videoProgress,
  onShare,
  saveNote,
  customCount,
  pinnedCount,
  onOpenCustomModal,
}: ControlPanelProps) {
  const isInvalid = status === 'too-long';

  return (
    <>
      <header className="head">
        <h1 className="brand-title" aria-label="Doodle QR">
          doodle qr
        </h1>
        <div className="status-wrap">
          <div className={`status ${status === 'generating' ? 'spin' : ''}`} role="status">
            {status === 'scans' && (
              <>
                <svg className="icon" viewBox="0 0 34 34" aria-hidden="true">
                  <path strokeWidth="5" d="M6 18l8 8L29 8" />
                </svg>
                <span>It scans</span>
              </>
            )}
            {status === 'generating' && (
              <>
                <svg className="icon" viewBox="0 0 34 34" aria-hidden="true">
                  <path strokeWidth="4.5" d="M6 20 Q12 8 18 20 T30 16" />
                </svg>
                <span>Trying ideas</span>
              </>
            )}
            {(status === 'empty' || status === 'too-long' || status === 'idle') && (
              <>
                <svg className="icon" viewBox="0 0 34 34" aria-hidden="true">
                  <circle cx="17" cy="17" r="11" strokeWidth="4" />
                  <path strokeWidth="4" d="M12 12 L22 22" />
                </svg>
                <span>No code yet</span>
              </>
            )}
          </div>
          {truncatedMessage && (
            <p className="message-note" role="status">
              空間有限，目前顯示到「{truncatedMessage}」
            </p>
          )}
        </div>
      </header>

      <div className="fields">
        <div className="field">
          <label htmlFor="link">link</label>
          <input
            id="link"
            type="text"
            inputMode="url"
            enterKeyHint="done"
            value={link}
            onChange={(e) => onLinkChange(e.target.value)}
            placeholder="貼上連結或文字"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-invalid={isInvalid}
          />
          <button
            className={`clear ${link ? '' : 'hidden'}`}
            type="button"
            aria-label="Clear link"
            onClick={() => onLinkChange('')}
          >
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5 L19 19 M19 5 L5 19" />
            </svg>
          </button>
          <svg className="rule" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
            <path className="good" d="M0 3.5 Q25 1.8 50 3.4 T100 3" />
            <path className="bad" d="M0 3 Q5 0 10 3 T20 3 T30 3 T40 3 T50 3 T60 3 T70 3 T80 3 T90 3 T100 3" />
          </svg>
        </div>

        <div className="field">
          <label htmlFor="message">says</label>
          <input
            id="message"
            type="text"
            maxLength={44}
            enterKeyHint="done"
            value={message}
            onChange={(e) => onMessageChange(e.target.value)}
            placeholder={messagePlaceholder}
            autoComplete="off"
          />
          <button
            className={`clear ${message ? '' : 'hidden'}`}
            type="button"
            aria-label="Clear message"
            onClick={() => onMessageChange('')}
          >
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5 L19 19 M19 5 L5 19" />
            </svg>
          </button>
          <svg className="rule" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
            <path className="good" d="M0 3.2 Q30 4.6 60 2.8 T100 3.5" />
          </svg>
        </div>
      </div>

      <fieldset className="pens looks" aria-label="Style">
        <span className="label-text">style</span>
        <div className="choices">
          <label>
            <input
              type="radio"
              name="look"
              value="doodle"
              checked={look === 'doodle'}
              onChange={() => onLookChange('doodle')}
            />
            <span>doodle</span>
            <svg className="ring" viewBox="0 0 104 42" aria-hidden="true">
              <path pathLength={1} d="M12 22 C8 6 42 3 66 5 C94 7 101 18 96 29 C90 40 44 40 18 35 C6 32 4 24 14 16" />
            </svg>
          </label>
          <label>
            <input
              type="radio"
              name="look"
              value="icons"
              checked={look === 'icons'}
              onChange={() => onLookChange('icons')}
            />
            <span>icons</span>
            <svg className="ring" viewBox="0 0 104 42" aria-hidden="true">
              <path pathLength={1} d="M12 22 C8 6 42 3 66 5 C94 7 101 18 96 29 C90 40 44 40 18 35 C6 32 4 24 14 16" />
            </svg>
          </label>
        </div>
      </fieldset>

      <div className="dock">
        <button className="side" type="button" onClick={onBack} disabled={!canBack}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 14 L4 9 L9 4 M4 9 H15 C18.5 9 20 11.5 20 14.5 C20 17.5 18 19.5 15 19.5 H11" />
          </svg>
          <span>back</span>
        </button>

        <button className="shuffle-btn" type="button" onClick={onShuffle} disabled={!canExport}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M16 3 H21 V8 M4 20 L21 3 M21 16 V21 H16 M15 15 L21 21 M4 4 L9 9" />
          </svg>
          <span>shuffle</span>
        </button>

        <button className="side" type="button" onClick={onSkipOrReplay} disabled={!canExport}>
          {isAnimating ? (
            <>
              <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 6 L11 12 L5 18 M13 6 L19 12 L13 18" />
              </svg>
              <span>skip</span>
            </>
          ) : (
            <>
              <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 12 A8 8 0 1 1 17.5 6.2 M20 4 V9 H15" />
              </svg>
              <span>replay</span>
            </>
          )}
        </button>
      </div>

      <fieldset className="pens" id="pens" aria-label="Ink">
        <span className="label-text">ink</span>
        <div className="inks">
          {INK_ORDER.map((id) => {
            const t = INK_THEMES[id];
            return (
              <label key={id} title={`${t.label} (${t.labelZh})`} style={{ '--c': t.ink } as React.CSSProperties}>
                <input
                  type="radio"
                  name="ink"
                  aria-label={t.label}
                  checked={ink === id}
                  onChange={() => onInkChange(id)}
                />
                <svg viewBox="0 0 58 48" aria-hidden="true">
                  <path
                    className="tint-blob"
                    fill={t.tint}
                    d="M12 18 C16 8 42 8 48 18 C54 28 46 40 28 40 C12 40 6 30 12 18 Z"
                  />
                  <path className="swatch" d="M14 28 Q22 14 28 26 T44 20" />
                  <path
                    className="ring"
                    pathLength={1}
                    d="M10 24 C8 8 34 4 47 11 C56 17 54 36 40 41 C24 46 8 39 10 24 Z"
                  />
                </svg>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="custom-row">
        <span className="label-text">art</span>
        <button className="custom-btn" type="button" onClick={onOpenCustomModal}>
          <span>✏️ 自訂圖案 / My Doodles</span>
          <span className="custom-badge">
            {pinnedCount > 0 ? `★ ${pinnedCount} / ${customCount}` : customCount}
          </span>
        </button>
      </div>

      <div className="saves" role="group" aria-label="Save">
        <span className="label-text">save</span>
        <div className="files">
          <button className="file" type="button" onClick={onExportPng} disabled={!canExport}>
            PNG
            <small>picture</small>
          </button>
          <button className="file" type="button" onClick={onExportSvg} disabled={!canExport}>
            SVG
            <small>vector</small>
          </button>
          <button
            className="file video-btn"
            type="button"
            onClick={onExportVideo}
            disabled={!canExport || videoProgress !== null}
            data-ready={videoProgress !== null ? 'true' : undefined}
            style={{ '--done': videoProgress ?? 0 } as React.CSSProperties}
          >
            {videoProgress !== null ? `${Math.round(videoProgress * 100)}%` : 'MP4'}
            <small>{videoProgress !== null ? 'recording' : 'video'}</small>
          </button>
        </div>
      </div>

      <footer className="foot">
        <button className="file share-btn" type="button" onClick={onShare} disabled={!canExport}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 15 V4 M7 9 L12 4 L17 9 M5 15 V19 C5 20 6 21 7 21 H17 C18 21 19 20 19 19 V15" />
          </svg>
          <span>share</span>
        </button>
        <p className="save-note" role="status">
          {saveNote}
        </p>
      </footer>
    </>
  );
}
