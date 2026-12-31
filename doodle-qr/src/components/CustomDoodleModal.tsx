import { useEffect, useRef, useState } from 'react';
import { exportCustomDoodlesJson, importCustomDoodlesJson } from '../art/customStore';
import { rasterizeImageToMonochromeDataUrl, sanitizeAndNormalizeSvg } from '../art/imageProcessor';
import type { CustomDoodle } from '../types';

interface CustomDoodleModalProps {
  open: boolean;
  onClose: () => void;
  doodles: CustomDoodle[];
  onChangeDoodles: (next: CustomDoodle[]) => void;
  inkHex: string;
}

interface Stroke {
  points: Array<{ x: number; y: number }>;
  width: number;
}

function strokesToSvgPaths(strokes: Stroke[]): string[] {
  return strokes
    .filter((s) => s.points.length > 0)
    .map((s) => {
      if (s.points.length === 1) {
        const p = s.points[0];
        return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} l 0.1 0.1`;
      }
      const [first, ...rest] = s.points;
      return `M ${first.x.toFixed(1)} ${first.y.toFixed(1)} ` + rest.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    });
}

export function CustomDoodleModal({
  open,
  onClose,
  doodles,
  onChangeDoodles,
  inkHex,
}: CustomDoodleModalProps) {
  const [tab, setTab] = useState<'draw' | 'upload'>('draw');
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [penWidth, setPenWidth] = useState<number>(6);
  const [drawName, setDrawName] = useState('');
  const [uploadName, setUploadName] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [pendingSvg, setPendingSvg] = useState<{ paths: string[]; viewBox: string } | null>(null);
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);
  const [threshold, setThreshold] = useState<number>(155);
  const [pendingPngUrl, setPendingPngUrl] = useState<string>('');
  const [importNote, setImportNote] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef<boolean>(false);

  // Redraw pad canvas whenever strokes or ink changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = inkHex;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const stroke of strokes) {
      if (stroke.points.length === 0) continue;
      ctx.lineWidth = stroke.width;
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      if (stroke.points.length === 1) {
        ctx.lineTo(stroke.points[0].x + 0.1, stroke.points[0].y + 0.1);
      }
      ctx.stroke();
    }
  }, [strokes, inkHex, open, tab]);

  // Re-threshold uploaded PNG whenever threshold or loadedImg changes
  useEffect(() => {
    if (!loadedImg) return;
    const url = rasterizeImageToMonochromeDataUrl(loadedImg, threshold, inkHex);
    setPendingPngUrl(url);
  }, [loadedImg, threshold, inkHex]);

  if (!open) return null;

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getCanvasPoint(e);
    setStrokes((prev) => [...prev, { points: [pt], width: penWidth }]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const pt = getCanvasPoint(e);
    setStrokes((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      const updated = { ...last, points: [...last.points, pt] };
      return [...prev.slice(0, -1), updated];
    });
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const handleSaveDrawing = () => {
    if (strokes.length === 0) return;
    const newItem: CustomDoodle = {
      id: `draw-${Date.now()}`,
      name: drawName.trim() || `手繪圖案 ${doodles.length + 1}`,
      kind: 'strokes',
      paths: strokesToSvgPaths(strokes),
      viewBox: '0 0 260 260',
      enabled: true,
      pinned: true,
      createdAt: Date.now(),
    };
    onChangeDoodles([newItem, ...doodles]);
    setStrokes([]);
    setDrawName('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    setPendingSvg(null);
    setLoadedImg(null);
    setPendingPngUrl('');

    const file = e.target.files?.[0];
    if (!file) return;
    const baseName = file.name.replace(/\.[^.]+$/, '');
    setUploadName(baseName);

    if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
      const reader = new FileReader();
      reader.onload = () => {
        const res = sanitizeAndNormalizeSvg(String(reader.result ?? ''));
        if (!res.ok) {
          setUploadError(res.error);
        } else {
          setPendingSvg({ paths: res.paths, viewBox: res.viewBox });
        }
      };
      reader.readAsText(file);
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => setLoadedImg(img);
        img.onerror = () => setUploadError('無法讀取呢張圖片，請用 PNG 或 SVG 檔案。');
        img.src = String(reader.result ?? '');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveUpload = () => {
    if (pendingSvg) {
      const newItem: CustomDoodle = {
        id: `svg-${Date.now()}`,
        name: uploadName.trim() || `SVG 圖案 ${doodles.length + 1}`,
        kind: 'strokes',
        paths: pendingSvg.paths,
        viewBox: pendingSvg.viewBox,
        enabled: true,
        pinned: true,
        createdAt: Date.now(),
      };
      onChangeDoodles([newItem, ...doodles]);
      setPendingSvg(null);
      setUploadName('');
    } else if (pendingPngUrl) {
      const newItem: CustomDoodle = {
        id: `png-${Date.now()}`,
        name: uploadName.trim() || `圖片圖案 ${doodles.length + 1}`,
        kind: 'image',
        imageDataUrl: pendingPngUrl,
        viewBox: '0 0 160 160',
        enabled: true,
        pinned: true,
        createdAt: Date.now(),
      };
      onChangeDoodles([newItem, ...doodles]);
      setLoadedImg(null);
      setPendingPngUrl('');
      setUploadName('');
    }
  };

  const toggleEnabled = (id: string) => {
    onChangeDoodles(doodles.map((d) => (d.id === id ? { ...d, enabled: !d.enabled } : d)));
  };

  const togglePinned = (id: string) => {
    onChangeDoodles(doodles.map((d) => (d.id === id ? { ...d, pinned: !d.pinned, enabled: true } : d)));
  };

  const removeItem = (id: string) => {
    onChangeDoodles(doodles.filter((d) => d.id !== id));
  };

  const handleExportJson = () => {
    const json = exportCustomDoodlesJson(doodles);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'doodle-qr-my-doodles.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setImportNote('已匯出自訂圖庫備份檔！');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importCustomDoodlesJson(String(reader.result ?? ''));
      if (!res.ok) {
        setImportNote(res.error);
      } else {
        const existingIds = new Set(doodles.map((d) => d.id));
        const merged = [...res.items.filter((i) => !existingIds.has(i.id)), ...doodles];
        onChangeDoodles(merged);
        setImportNote(`成功匯入 ${res.items.length} 個自訂圖案！`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label="自訂圖案 My Doodles"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>✏️ 自訂圖案 / My Doodles</h2>
          <button className="modal-close" type="button" aria-label="關閉" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-tabs">
          <button
            className={`tab-btn ${tab === 'draw' ? 'active' : ''}`}
            type="button"
            onClick={() => setTab('draw')}
          >
            🖌️ 手畫板
          </button>
          <button
            className={`tab-btn ${tab === 'upload' ? 'active' : ''}`}
            type="button"
            onClick={() => setTab('upload')}
          >
            📁 上傳圖片 / SVG
          </button>
        </div>

        {tab === 'draw' ? (
          <div className="pad-canvas-wrap">
            <canvas
              ref={canvasRef}
              className="pad-canvas"
              width={260}
              height={260}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            />
            <div className="pad-tools">
              <button className="mini-btn" type="button" onClick={() => setPenWidth(4)}>
                幼 {penWidth === 4 ? '●' : ''}
              </button>
              <button className="mini-btn" type="button" onClick={() => setPenWidth(7)}>
                中 {penWidth === 7 ? '●' : ''}
              </button>
              <button className="mini-btn" type="button" onClick={() => setPenWidth(12)}>
                粗 {penWidth === 12 ? '●' : ''}
              </button>
              <button
                className="mini-btn"
                type="button"
                disabled={strokes.length === 0}
                onClick={() => setStrokes((s) => s.slice(0, -1))}
              >
                復原
              </button>
              <button
                className="mini-btn"
                type="button"
                disabled={strokes.length === 0}
                onClick={() => setStrokes([])}
              >
                清除
              </button>
            </div>
            <div className="pad-tools">
              <input
                className="text-input-box"
                type="text"
                value={drawName}
                onChange={(e) => setDrawName(e.target.value)}
                placeholder="圖案名稱（可留空）"
              />
              <button
                className="mini-btn primary"
                type="button"
                disabled={strokes.length === 0}
                onClick={handleSaveDrawing}
              >
                加入並釘選 ★
              </button>
            </div>
          </div>
        ) : (
          <div className="upload-zone">
            <input type="file" accept=".svg,.png,image/svg+xml,image/png" onChange={handleFileUpload} />
            {uploadError && <p className="error-text">{uploadError}</p>}

            {pendingSvg && (
              <>
                <div className="upload-preview">
                  <svg viewBox={pendingSvg.viewBox} width="96" height="96">
                    {pendingSvg.paths.map((d, i) => (
                      <path
                        key={i}
                        d={d}
                        fill="none"
                        stroke={inkHex}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))}
                  </svg>
                </div>
                <div className="pad-tools">
                  <input
                    className="text-input-box"
                    type="text"
                    value={uploadName}
                    onChange={(e) => setUploadName(e.target.value)}
                    placeholder="圖案名稱"
                  />
                  <button className="mini-btn primary" type="button" onClick={handleSaveUpload}>
                    加入並釘選 ★
                  </button>
                </div>
              </>
            )}

            {pendingPngUrl && (
              <>
                <div className="upload-preview">
                  <img src={pendingPngUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: '100%' }} />
                </div>
                <label style={{ fontSize: 13 }}>
                  黑白對比門檻：{threshold}
                  <input
                    type="range"
                    min={60}
                    max={230}
                    value={threshold}
                    onChange={(e) => setThreshold(Number(e.target.value))}
                    style={{ width: 180, marginLeft: 8 }}
                  />
                </label>
                <div className="pad-tools">
                  <input
                    className="text-input-box"
                    type="text"
                    value={uploadName}
                    onChange={(e) => setUploadName(e.target.value)}
                    placeholder="圖案名稱"
                  />
                  <button className="mini-btn primary" type="button" onClick={handleSaveUpload}>
                    加入並釘選 ★
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <div className="library-section">
          <div className="library-head">
            <strong>我的圖庫（{doodles.length}）</strong>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="mini-btn" type="button" onClick={handleExportJson} disabled={doodles.length === 0}>
                匯出 JSON
              </button>
              <label className="mini-btn" style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
                匯入 JSON
                <input type="file" accept=".json,application/json" onChange={handleImportJson} hidden />
              </label>
            </div>
          </div>
          {importNote && <p style={{ fontSize: 13 }}>{importNote}</p>}

          {doodles.length === 0 ? (
            <p style={{ fontSize: 13, opacity: 0.7 }}>
              暫時未有自訂圖案。用上面手畫板畫幾筆，或者上傳透明底 PNG / SVG 就可以放落 QR Code！
            </p>
          ) : (
            <div className="library-grid">
              {doodles.map((item) => (
                <div key={item.id} className={`lib-card ${item.enabled ? '' : 'disabled-item'}`}>
                  <div className="lib-thumb">
                    {item.kind === 'strokes' && item.paths ? (
                      <svg viewBox={item.viewBox} width="58" height="58">
                        {item.paths.map((d, idx) => (
                          <path
                            key={idx}
                            d={d}
                            fill="none"
                            stroke={inkHex}
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        ))}
                      </svg>
                    ) : (
                      <img
                        src={item.imageDataUrl}
                        alt={item.name}
                        style={{ maxWidth: 58, maxHeight: 58, objectFit: 'contain' }}
                      />
                    )}
                  </div>
                  <span className="lib-name" title={item.name}>
                    {item.name}
                  </span>
                  <div className="lib-actions">
                    <button
                      className={`lib-act ${item.pinned ? 'pinned' : ''}`}
                      type="button"
                      title="釘選必出"
                      onClick={() => togglePinned(item.id)}
                    >
                      ★
                    </button>
                    <button
                      className="lib-act"
                      type="button"
                      title={item.enabled ? '暫停使用' : '啟用'}
                      onClick={() => toggleEnabled(item.id)}
                    >
                      {item.enabled ? '開' : '關'}
                    </button>
                    <button className="lib-act" type="button" title="刪除" onClick={() => removeItem(item.id)}>
                      🗑
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
