import { useEffect, useMemo, useRef, useState } from 'react';
import { loadCustomDoodles, saveCustomDoodles } from './art/customStore';
import { recolorMaskDataUrl } from './art/imageProcessor';
import { buildQrSvgString } from './art/renderSvg';
import { ControlPanel } from './components/ControlPanel';
import { CustomDoodleModal } from './components/CustomDoodleModal';
import { isGateUnlocked, PasswordGate } from './components/PasswordGate';
import { QrSheet } from './components/QrSheet';
import { downloadQrPng } from './export/exportPng';
import { downloadQrSvg } from './export/exportSvg';
import { exportQrAnimationVideo } from './export/exportVideo';
import { generateDoodleQrLayout } from './qr/layoutEngine';
import { INK_THEMES } from './styles/themes';
import type { CustomDoodle, InkId, LookMode, QrStatus } from './types';

function makePlaceholder(link: string, look: LookMode): string {
  if (look === 'icons') return 'Hi! 掃我';
  const trimmed = link.trim();
  if (!trimmed) return 'hi! scan me';
  try {
    const u = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (u.hostname.includes('.')) {
      return `hi! visit ${u.hostname.replace(/^www\./, '')}`;
    }
  } catch {
    // fall through
  }
  return 'hi! scan me';
}

function makeFilenameBase(link: string): string {
  try {
    const u = new URL(link.startsWith('http') ? link : `https://${link}`);
    const clean = u.hostname.replace(/[^a-zA-Z0-9.-]/g, '-');
    if (clean) return `doodle-qr-${clean}`;
  } catch {
    // ignore
  }
  return 'doodle-qr';
}

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => isGateUnlocked());
  const [link, setLink] = useState('https://example.com');
  const [message, setMessage] = useState('');
  const [look, setLook] = useState<LookMode>('doodle');
  const [ink, setInk] = useState<InkId>('black');
  const [seed, setSeed] = useState<number>(42);
  const [history, setHistory] = useState<number[]>([]);
  const [customDoodles, setCustomDoodles] = useState<CustomDoodle[]>(() => loadCustomDoodles());
  const [modalOpen, setModalOpen] = useState(false);
  const [animPhase, setAnimPhase] = useState<'sketching' | 'revealing' | 'done'>('done');
  const [animKey, setAnimKey] = useState(0);
  const [videoProgress, setVideoProgress] = useState<number | null>(null);
  const [saveNote, setSaveNote] = useState('');
  const [recoloredImages, setRecoloredImages] = useState<Record<string, string>>({});

  const timersRef = useRef<number[]>([]);
  const theme = INK_THEMES[ink];

  // Sync CSS theme variables and body data-look attribute
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--ink', theme.ink);
    root.style.setProperty('--desk', theme.desk);
    root.style.setProperty('--tint', theme.tint);
    document.body.setAttribute('data-look', look);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme.desk);
  }, [theme, look]);

  // Recolor uploaded PNG masks when active ink theme changes
  useEffect(() => {
    const imgItems = customDoodles.filter((d) => d.kind === 'image' && d.imageDataUrl);
    if (imgItems.length === 0) {
      setRecoloredImages({});
      return;
    }
    let cancelled = false;
    Promise.all(
      imgItems.map(async (item) => [item.id, await recolorMaskDataUrl(item.imageDataUrl!, theme.ink)] as const),
    ).then((pairs) => {
      if (!cancelled) {
        setRecoloredImages(Object.fromEntries(pairs));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [customDoodles, theme.ink]);

  const effectiveMessage = message.trim() || (link.trim() ? makePlaceholder(link, look) : '');

  const layout = useMemo(
    () =>
      generateDoodleQrLayout({
        link,
        message: effectiveMessage,
        look,
        seed,
        customDoodles,
      }),
    [link, effectiveMessage, look, seed, customDoodles],
  );

  const clearAnimTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const playDrawingAnimation = () => {
    clearAnimTimers();
    setAnimKey((k) => k + 1);
    setAnimPhase('sketching');
    const t1 = window.setTimeout(() => setAnimPhase('revealing'), 700);
    const t2 = window.setTimeout(() => setAnimPhase('done'), 1400);
    timersRef.current = [t1, t2];
  };

  useEffect(() => {
    return () => clearAnimTimers();
  }, []);

  const handleUpdateCustomDoodles = (next: CustomDoodle[]) => {
    setCustomDoodles(next);
    saveCustomDoodles(next);
  };

  const handleShuffle = () => {
    setHistory((h) => [...h.slice(-19), seed]);
    setSeed((s) => (s * 1664525 + 1013904223) >>> 0);
    playDrawingAnimation();
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setSeed(prev);
    clearAnimTimers();
    setAnimPhase('done');
  };

  const handleSkipOrReplay = () => {
    if (animPhase !== 'done') {
      clearAnimTimers();
      setAnimPhase('done');
    } else {
      playDrawingAnimation();
    }
  };

  const status: QrStatus = !layout.ok
    ? layout.reason
    : layout.verified
      ? 'scans'
      : 'generating';

  const canExport = layout.ok && layout.verified;

  const handleExportPng = async () => {
    if (!layout.ok) return;
    try {
      const svg = buildQrSvgString(layout, theme, recoloredImages);
      await downloadQrPng(svg, makeFilenameBase(layout.link));
      setSaveNote('已下載高清 PNG 圖片！');
    } catch {
      setSaveNote('匯出 PNG 失敗，請再試一次。');
    }
  };

  const handleExportSvg = () => {
    if (!layout.ok) return;
    const svg = buildQrSvgString(layout, theme, recoloredImages);
    downloadQrSvg(svg, makeFilenameBase(layout.link));
    setSaveNote('已下載 SVG 向量檔！');
  };

  const handleExportVideo = async () => {
    if (!layout.ok) return;
    setVideoProgress(0);
    setSaveNote('正在錄製手繪動畫影片…');
    try {
      const res = await exportQrAnimationVideo(
        layout,
        theme,
        makeFilenameBase(layout.link),
        (p) => setVideoProgress(p),
        recoloredImages,
      );
      setSaveNote(`已下載動畫影片（${res.filename}）！`);
    } catch (err) {
      setSaveNote(err instanceof Error ? err.message : '影片匯出失敗。');
    } finally {
      setVideoProgress(null);
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Doodle QR', text: '我用手繪 QR Code 生成器整咗張塗鴉 QR！', url: shareUrl });
        return;
      } catch {
        // user cancelled
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setSaveNote('已複製網頁連結！');
    } catch {
      setSaveNote('你可以直接複製網址列分享畀朋友！');
    }
  };

  const pinnedCount = customDoodles.filter((d) => d.enabled && d.pinned).length;

  if (!unlocked) {
    return <PasswordGate onUnlocked={() => setUnlocked(true)} />;
  }

  return (
    <main className="desk-grid">
      <ControlPanel
        link={link}
        onLinkChange={setLink}
        message={message}
        onMessageChange={setMessage}
        messagePlaceholder={makePlaceholder(link, look)}
        truncatedMessage={layout.ok ? layout.truncatedMessage : null}
        look={look}
        onLookChange={(nextLook) => {
          setLook(nextLook);
          playDrawingAnimation();
        }}
        ink={ink}
        onInkChange={setInk}
        status={status}
        canBack={history.length > 0}
        onBack={handleBack}
        onShuffle={handleShuffle}
        isAnimating={animPhase !== 'done'}
        onSkipOrReplay={handleSkipOrReplay}
        canExport={canExport}
        onExportPng={handleExportPng}
        onExportSvg={handleExportSvg}
        onExportVideo={handleExportVideo}
        videoProgress={videoProgress}
        onShare={handleShare}
        saveNote={saveNote}
        customCount={customDoodles.length}
        pinnedCount={pinnedCount}
        onOpenCustomModal={() => setModalOpen(true)}
      />

      <QrSheet
        layout={layout}
        theme={theme}
        pastCount={history.length}
        animPhase={animPhase}
        animKey={animKey}
        recoloredImages={recoloredImages}
      />

      <CustomDoodleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        doodles={customDoodles}
        onChangeDoodles={handleUpdateCustomDoodles}
        inkHex={theme.ink}
      />
    </main>
  );
}
