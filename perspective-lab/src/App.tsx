import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Camera, FolderOpen, RotateCcw, Scissors, Trash2, X } from 'lucide-react';
import { BottomDock } from './components/BottomDock';
import { LearningCoach } from './components/LearningCoach';
import { PerspectiveCanvas, PerspectiveCanvasHandle } from './components/PerspectiveCanvas';
import { TopModeBar } from './components/TopModeBar';
import {
  CustomRay,
  GuideSegment,
  HorizonState,
  ImageSource,
  PerspectiveBoxState,
  PerspectiveType,
  Point,
  ToolMode,
  VanishingPoint,
  VPId,
} from './types/perspective';
import { autoDetectPerspective } from './utils/autoDetect';
import {
  computeVanishingPoint,
  evaluateVPVerification,
  getHorizonYAtX,
  projectOntoHorizon,
} from './utils/geometry';
import { SAMPLE_PRESETS, SamplePreset } from './utils/sampleImages';

function createInitialVPs(width: number, height: number, preset?: SamplePreset): Record<VPId, VanishingPoint> {
  const hY = preset?.trueHorizonY ?? height * 0.48;
  const vp1 = preset?.trueVP1 ?? { x: width * 0.5, y: hY };
  const vp2 = preset?.trueVP2 ?? { x: width * 1.15, y: hY };
  const vp3 = preset?.trueVP3 ?? { x: width * 0.5, y: -height * 0.35 };

  return {
    vp1: {
      id: 'vp1',
      label: 'VP1 左／主消失點',
      shortLabel: 'VP1',
      color: '#f43f5e',
      x: vp1.x,
      y: vp1.y,
      visible: true,
      showGrid: true,
      gridDensity: 12,
      lockToHorizon: true,
    },
    vp2: {
      id: 'vp2',
      label: 'VP2 右消失點',
      shortLabel: 'VP2',
      color: '#38bdf8',
      x: vp2.x,
      y: vp2.y,
      visible: true,
      showGrid: true,
      gridDensity: 12,
      lockToHorizon: true,
    },
    vp3: {
      id: 'vp3',
      label: 'VP3 垂直消失點',
      shortLabel: 'VP3',
      color: '#34d399',
      x: vp3.x,
      y: vp3.y,
      visible: true,
      showGrid: false,
      gridDensity: 14,
      lockToHorizon: false,
    },
  };
}

export default function App() {
  const canvasRef = useRef<PerspectiveCanvasHandle>(null);
  const modalFileRef = useRef<HTMLInputElement>(null);
  const modalCameraRef = useRef<HTMLInputElement>(null);

  const defaultPreset = SAMPLE_PRESETS[0];
  const [image, setImage] = useState<ImageSource>(() => defaultPreset.build());
  const [imageOpacity, setImageOpacity] = useState(0.92);
  const [imageGrayscale, setImageGrayscale] = useState(false);

  const [perspectiveType, setPerspectiveType] = useState<PerspectiveType>(defaultPreset.recommendedMode);
  const [toolMode, setToolMode] = useState<ToolMode>('find-vp');
  const [activeVP, setActiveVP] = useState<VPId>('vp1');

  const [horizon, setHorizon] = useState<HorizonState>({
    y: defaultPreset.trueHorizonY,
    angleDeg: 0,
    visible: true,
    lockedHorizontal: true,
    lockedPosition: false,
  });

  const [vps, setVPs] = useState<Record<VPId, VanishingPoint>>(() =>
    createInitialVPs(1200, 800, defaultPreset)
  );

  const [segments, setSegments] = useState<GuideSegment[]>([]);
  const [customRays, setCustomRays] = useState<CustomRay[]>([]);
  const [box, setBox] = useState<PerspectiveBoxState>({
    visible: false,
    x: 600,
    y: 540,
    height: 150,
    width1pt: 170,
    leftRatio: 0.28,
    rightRatio: 0.28,
    depthRatio: 0.30,
    tutorialStep: 0,
    showConstruction: true,
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [coachVisible, setCoachVisible] = useState(true);
  const [deleteLineMode, setDeleteLineMode] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(
    '歡迎嚟到透視練習室！而家載入咗「一點透視街道」練習圖，試下用手指沿住馬路邊／屋頂拉 2 條線搵消失點，或者撳右上角「相片／練習圖」匯入你自己影嘅相！'
  );

  // Keep activeVP valid when switching perspectiveType
  useEffect(() => {
    if (perspectiveType === '1pt' && activeVP !== 'vp1') setActiveVP('vp1');
    if (perspectiveType === '2pt' && activeVP === 'vp3') setActiveVP('vp2');
  }, [perspectiveType, activeVP]);

  const loadPreset = useCallback((preset: SamplePreset) => {
    const img = preset.build();
    setImage(img);
    setPerspectiveType(preset.recommendedMode);
    setActiveVP('vp1');
    setHorizon({
      y: preset.trueHorizonY,
      angleDeg: 0,
      visible: true,
      lockedHorizontal: true,
      lockedPosition: false,
    });
    setVPs(createInitialVPs(img.width, img.height, preset));
    setSegments([]);
    setCustomRays([]);
    setBox((prev) => ({
      ...prev,
      visible: preset.id === 'blank-paper',
      x: img.width * 0.5,
      y: Math.min(img.height * 0.72, preset.trueHorizonY + 150),
      tutorialStep: 0,
    }));
    if (preset.id === 'blank-paper') {
      setToolMode('box');
    }
    setPhotoModalOpen(false);
    setStatusBanner(`已切換至「${preset.name}」：${preset.description}`);
    setTimeout(() => {
      canvasRef.current?.resetView(preset.recommendedMode !== '1pt');
    }, 60);
  }, []);

  const handleUploadFile = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    const imgEl = new Image();
    imgEl.onload = () => {
      URL.revokeObjectURL(url);
      // Scale huge phone photos down slightly to max 2000px for silky-smooth mobile canvas performance
      const maxDim = 2000;
      let w = imgEl.naturalWidth;
      let h = imgEl.naturalHeight;
      let sourceEl: HTMLImageElement | HTMLCanvasElement = imgEl;

      if (Math.max(w, h) > maxDim) {
        const s = maxDim / Math.max(w, h);
        w = Math.round(w * s);
        h = Math.round(h * s);
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        off.getContext('2d')?.drawImage(imgEl, 0, 0, w, h);
        sourceEl = off;
      }

      const newImg: ImageSource = {
        id: `upload-${Date.now()}`,
        name: file.name || '我的相片',
        width: w,
        height: h,
        element: sourceEl,
      };
      setImage(newImg);
      setSegments([]);
      setCustomRays([]);
      const hY = h * 0.5;
      setHorizon({
        y: hY,
        angleDeg: 0,
        visible: true,
        lockedHorizontal: true,
        lockedPosition: false,
      });
      setVPs({
        vp1: {
          id: 'vp1',
          label: 'VP1 左／主消失點',
          shortLabel: 'VP1',
          color: '#f43f5e',
          x: w * 0.25,
          y: hY,
          visible: true,
          showGrid: false,
          gridDensity: 12,
          lockToHorizon: true,
        },
        vp2: {
          id: 'vp2',
          label: 'VP2 右消失點',
          shortLabel: 'VP2',
          color: '#38bdf8',
          x: w * 0.85,
          y: hY,
          visible: true,
          showGrid: false,
          gridDensity: 12,
          lockToHorizon: true,
        },
        vp3: {
          id: 'vp3',
          label: 'VP3 垂直消失點',
          shortLabel: 'VP3',
          color: '#34d399',
          x: w * 0.5,
          y: -h * 0.35,
          visible: true,
          showGrid: false,
          gridDensity: 14,
          lockToHorizon: false,
        },
      });
      setBox((prev) => ({
        ...prev,
        visible: false,
        x: w * 0.5,
        y: h * 0.65,
        height: Math.round(h * 0.2),
        width1pt: Math.round(w * 0.16),
      }));
      setPhotoModalOpen(false);
      setToolMode('find-vp');
      setStatusBanner(
        '相片已載入！你可以先用手指沿住建築邊緣拉 2 條線練習自己搵消失點，或者直接撳右上角「自動搵點」讓 App 幫你估算！'
      );
    };
    imgEl.src = url;
  }, []);

  const recomputeVPFromSegments = useCallback(
    (vpId: VPId, allSegs: GuideSegment[], curHorizon: HorizonState) => {
      const vpSegs = allSegs.filter((s) => s.vpId === vpId);
      const solved = computeVanishingPoint(vpSegs);
      if (!solved) return;
      setVPs((prev) => {
        const next = {
          ...prev,
          [vpId]: {
            ...prev[vpId],
            x: solved.x,
            y: solved.y,
            visible: true,
          },
        };
        // If 1pt and horizon not locked, auto-align horizon Y to VP1!
        if (perspectiveType === '1pt' && vpId === 'vp1' && !curHorizon.lockedPosition) {
          setHorizon((h) => ({ ...h, y: solved.y }));
        }
        return next;
      });
    },
    [perspectiveType]
  );

  const handleAddSegment = useCallback(
    (vpId: VPId, p1: Point, p2: Point) => {
      const nextSeg: GuideSegment = {
        id: `seg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        vpId,
        p1,
        p2,
      };
      setSegments((prev) => {
        const updated = [...prev, nextSeg];
        recomputeVPFromSegments(vpId, updated, horizon);
        return updated;
      });
      setStatusBanner(null);
    },
    [horizon, recomputeVPFromSegments]
  );

  const handleUpdateSegmentEndpoint = useCallback(
    (segId: string, which: 'p1' | 'p2', pt: Point) => {
      setSegments((prev) => {
        let changedVp: VPId | null = null;
        const updated = prev.map((s) => {
          if (s.id !== segId) return s;
          changedVp = s.vpId;
          return { ...s, [which]: pt };
        });
        if (changedVp) {
          recomputeVPFromSegments(changedVp, updated, horizon);
        }
        return updated;
      });
    },
    [horizon, recomputeVPFromSegments]
  );

  const handleMoveVP = useCallback(
    (id: VPId, pt: Point) => {
      setVPs((prev) => ({
        ...prev,
        [id]: { ...prev[id], x: pt.x, y: pt.y },
      }));
      if (perspectiveType === '1pt' && id === 'vp1' && !horizon.lockedPosition) {
        setHorizon((h) => ({ ...h, y: pt.y }));
      }
    },
    [perspectiveType, horizon.lockedPosition]
  );

  const handleUpdateHorizon = useCallback(
    (patch: Partial<HorizonState>) => {
      setHorizon((prev) => {
        const next = { ...prev, ...patch };
        setVPs((prevVPs) => {
          const updated = { ...prevVPs };
          for (const id of ['vp1', 'vp2'] as VPId[]) {
            if (updated[id].lockToHorizon) {
              const projected = projectOntoHorizon(updated[id], next, image.width);
              updated[id] = { ...updated[id], x: projected.x, y: projected.y };
            }
          }
          return updated;
        });
        return next;
      });
    },
    [image.width]
  );

  const handleMoveHorizon = useCallback(
    (newY: number) => {
      handleUpdateHorizon({ y: newY });
    },
    [handleUpdateHorizon]
  );

  const handleAlignHorizonToVPs = useCallback(() => {
    const p1 = vps.vp1;
    const p2 = vps.vp2;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    if (Math.abs(dx) < 10) return;
    const rawAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
    const clampedAngle = Math.max(-15, Math.min(15, Number(rawAngle.toFixed(1))));
    const centerY = p1.y + ((image.width / 2 - p1.x) / dx) * dy;
    setHorizon((prev) => ({
      ...prev,
      y: centerY,
      angleDeg: Math.abs(clampedAngle) < 1 ? 0 : clampedAngle,
      visible: true,
    }));
    setStatusBanner('已將水平線自動對齊 VP1 同 VP2！呢條黃線就係影相時嘅真實視平線高度。');
  }, [vps, image.width]);

  const handleAutoDetect = useCallback(() => {
    setIsDetecting(true);
    setTimeout(() => {
      const res = autoDetectPerspective(image.element, image.width, image.height);
      setPerspectiveType(res.perspectiveType);
      setHorizon((prev) => ({
        ...prev,
        y: res.horizonY,
        angleDeg: res.horizonAngleDeg,
        visible: true,
      }));
      setVPs((prev) => ({
        ...prev,
        vp1: { ...prev.vp1, x: res.vp1.x, y: res.vp1.y, visible: true, showGrid: true },
        vp2: res.vp2
          ? { ...prev.vp2, x: res.vp2.x, y: res.vp2.y, visible: true, showGrid: true }
          : {
              ...prev.vp2,
              y: getHorizonYAtX(
                { ...horizon, y: res.horizonY, angleDeg: res.horizonAngleDeg },
                prev.vp2.x,
                image.width
              ),
            },
      }));
      setSegments(res.segments);
      setStatusBanner(res.summary);
      setIsDetecting(false);
      setTimeout(() => {
        canvasRef.current?.resetView(true);
      }, 60);
    }, 30);
  }, [image, horizon]);

  const handleChangePerspectiveType = useCallback(
    (nextMode: PerspectiveType) => {
      setPerspectiveType(nextMode);
      if (nextMode === '2pt' || nextMode === '3pt') {
        setVPs((prev) => {
          const hY = horizon.y;
          // Ensure VP1 and VP2 are clearly separated if user switches from 1pt -> 2pt
          const tooClose = Math.abs(prev.vp1.x - prev.vp2.x) < image.width * 0.4;
          return {
            ...prev,
            vp1: tooClose
              ? { ...prev.vp1, x: -image.width * 0.12, y: getHorizonYAtX(horizon, -image.width * 0.12, image.width) }
              : prev.vp1,
            vp2: tooClose
              ? { ...prev.vp2, x: image.width * 1.12, y: getHorizonYAtX(horizon, image.width * 1.12, image.width) }
              : prev.vp2,
            vp3:
              nextMode === '3pt'
                ? { ...prev.vp3, visible: true, x: image.width * 0.5, y: -image.height * 0.3 }
                : prev.vp3,
          };
        });
      }
    },
    [horizon, image.width, image.height]
  );

  // Auto-exit deleteLineMode when switching modes or when all lines are cleared
  useEffect(() => {
    if (toolMode !== 'find-vp' && toolMode !== 'rays') {
      setDeleteLineMode(false);
    } else if (toolMode === 'find-vp' && segments.length === 0) {
      setDeleteLineMode(false);
    } else if (toolMode === 'rays' && customRays.length === 0) {
      setDeleteLineMode(false);
    }
  }, [toolMode, segments.length, customRays.length]);

  const handleDeleteSegment = useCallback(
    (segId: string) => {
      setSegments((prev) => {
        const target = prev.find((s) => s.id === segId);
        const next = prev.filter((s) => s.id !== segId);
        if (target) {
          recomputeVPFromSegments(target.vpId, next, horizon);
        }
        return next;
      });
    },
    [horizon, recomputeVPFromSegments]
  );

  const handleDeleteCustomRay = useCallback((rayId: string) => {
    setCustomRays((prev) => prev.filter((r) => r.id !== rayId));
  }, []);

  const activeVerification = useMemo(
    () =>
      evaluateVPVerification(
        activeVP,
        vps[activeVP].shortLabel,
        vps[activeVP],
        segments,
        image.width,
        image.height
      ),
    [activeVP, vps, segments, image.width, image.height]
  );

  return (
    <div className="app-shell">
      <TopModeBar
        perspectiveType={perspectiveType}
        onChangePerspectiveType={handleChangePerspectiveType}
        onOpenPhotoModal={() => setPhotoModalOpen(true)}
        onUploadFile={handleUploadFile}
        onAutoDetect={handleAutoDetect}
        isDetecting={isDetecting}
        onFitVPs={() => canvasRef.current?.resetView(true)}
        onZoomIn={() => canvasRef.current?.zoomBy(1.25)}
        onZoomOut={() => canvasRef.current?.zoomBy(0.8)}
        onExportPng={() => {
          canvasRef.current?.exportPng();
          setStatusBanner('已匯出帶透視輔助線嘅 PNG 參考圖，可以放去相簿或 iPad 臨摹練習！');
        }}
      />

      <LearningCoach
        visible={coachVisible}
        onDismiss={() => setCoachVisible(false)}
        toolMode={toolMode}
        perspectiveType={perspectiveType}
        activeVP={activeVP}
        vps={vps}
        horizon={horizon}
        verification={activeVerification}
        box={box}
        imageWidth={image.width}
        statusBanner={statusBanner}
        onClearStatusBanner={() => setStatusBanner(null)}
        onChangeTutorialStep={(step) => setBox((prev) => ({ ...prev, tutorialStep: step }))}
        onDeleteSegment={handleDeleteSegment}
        onLockHorizon={() => handleUpdateHorizon({ lockedPosition: true })}
      />

      <PerspectiveCanvas
        ref={canvasRef}
        image={image}
        imageOpacity={imageOpacity}
        imageGrayscale={imageGrayscale}
        perspectiveType={perspectiveType}
        toolMode={toolMode}
        activeVP={activeVP}
        vps={vps}
        horizon={horizon}
        segments={segments}
        customRays={customRays}
        box={box}
        verification={toolMode === 'find-vp' ? activeVerification : null}
        deleteLineMode={deleteLineMode}
        onMoveVP={handleMoveVP}
        onMoveHorizon={handleMoveHorizon}
        onAddSegment={handleAddSegment}
        onUpdateSegmentEndpoint={handleUpdateSegmentEndpoint}
        onDeleteSegment={handleDeleteSegment}
        onAddCustomRay={(vpId, through) => {
          setCustomRays((prev) => [
            ...prev,
            { id: `ray-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, vpId, through },
          ]);
          setStatusBanner(null);
        }}
        onUpdateCustomRay={(rayId, through) => {
          setCustomRays((prev) => prev.map((r) => (r.id === rayId ? { ...r, through } : r)));
        }}
        onDeleteCustomRay={handleDeleteCustomRay}
        onMoveBox={(pt) => setBox((prev) => ({ ...prev, x: pt.x, y: pt.y }))}
      />

      {/* Quick Line Cancel / Undo Bar (always 1 tap away, no need to open Settings!) */}
      {!drawerOpen &&
        ((toolMode === 'find-vp' && segments.length > 0) ||
          (toolMode === 'rays' && customRays.length > 0)) && (
          <div className="quick-line-bar">
            <button
              type="button"
              className="quick-pill"
              onClick={() => {
                if (toolMode === 'find-vp') {
                  setSegments((prev) => {
                    if (prev.length === 0) return prev;
                    const removed = prev[prev.length - 1];
                    const next = prev.slice(0, -1);
                    recomputeVPFromSegments(removed.vpId, next, horizon);
                    return next;
                  });
                } else {
                  setCustomRays((prev) => prev.slice(0, -1));
                }
              }}
            >
              <RotateCcw size={14} /> 復原上條
            </button>

            <button
              type="button"
              className={`quick-pill ${deleteLineMode ? 'quick-pill-danger-active' : ''}`}
              onClick={() => setDeleteLineMode((v) => !v)}
            >
              <Scissors size={14} />
              {deleteLineMode ? '刪線中（點線即取消）' : '取消單條線'}
            </button>

            <button
              type="button"
              className="quick-pill quick-pill-danger"
              onClick={() => {
                if (toolMode === 'find-vp') {
                  setSegments([]);
                } else {
                  setCustomRays([]);
                }
                setDeleteLineMode(false);
              }}
            >
              <Trash2 size={14} /> 全部取消
            </button>
          </div>
        )}

      <BottomDock
        toolMode={toolMode}
        onChangeToolMode={(m) => {
          setToolMode(m);
          setStatusBanner(null);
        }}
        perspectiveType={perspectiveType}
        activeVP={activeVP}
        onChangeActiveVP={setActiveVP}
        vps={vps}
        onToggleVPGrid={(id) =>
          setVPs((prev) => ({ ...prev, [id]: { ...prev[id], showGrid: !prev[id].showGrid } }))
        }
        onChangeVPGridDensity={(id, deg) =>
          setVPs((prev) => ({ ...prev, [id]: { ...prev[id], gridDensity: deg } }))
        }
        onToggleVPLockToHorizon={(id) =>
          setVPs((prev) => {
            const nextLocked = !prev[id].lockToHorizon;
            const nextPt = nextLocked
              ? projectOntoHorizon(prev[id], horizon, image.width)
              : { x: prev[id].x, y: prev[id].y };
            return {
              ...prev,
              [id]: { ...prev[id], lockToHorizon: nextLocked, x: nextPt.x, y: nextPt.y },
            };
          })
        }
        horizon={horizon}
        onUpdateHorizon={handleUpdateHorizon}
        onAlignHorizonToVPs={handleAlignHorizonToVPs}
        segments={segments}
        onUndoSegment={() => {
          setSegments((prev) => {
            if (prev.length === 0) return prev;
            const removed = prev[prev.length - 1];
            const next = prev.slice(0, -1);
            recomputeVPFromSegments(removed.vpId, next, horizon);
            return next;
          });
        }}
        onClearSegments={() => setSegments([])}
        customRays={customRays}
        onUndoCustomRay={() => setCustomRays((prev) => prev.slice(0, -1))}
        onClearCustomRays={() => setCustomRays([])}
        box={box}
        onUpdateBox={(patch) => setBox((prev) => ({ ...prev, ...patch }))}
        imageOpacity={imageOpacity}
        onChangeImageOpacity={setImageOpacity}
        imageGrayscale={imageGrayscale}
        onToggleImageGrayscale={() => setImageGrayscale((v) => !v)}
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((v) => !v)}
        coachVisible={coachVisible}
        onToggleCoach={() => setCoachVisible((v) => !v)}
        onResetView={() => canvasRef.current?.resetView(false)}
      />

      {/* Photo & Practice Preset Picker Modal */}
      {photoModalOpen && (
        <div className="modal-backdrop" onClick={() => setPhotoModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>選擇相片或透視練習圖</h2>
              <button
                type="button"
                className="coach-close"
                onClick={() => setPhotoModalOpen(false)}
                aria-label="關閉視窗"
              >
                <X size={18} />
              </button>
            </div>

            <div className="upload-actions">
              <button
                type="button"
                className="upload-big-btn"
                onClick={() => modalCameraRef.current?.click()}
              >
                <Camera size={22} />
                <div>
                  <div className="upload-title">即場影相</div>
                  <div className="upload-sub">用手機相機影街道／房間／物件</div>
                </div>
              </button>
              <button
                type="button"
                className="upload-big-btn secondary"
                onClick={() => modalFileRef.current?.click()}
              >
                <FolderOpen size={22} />
                <div>
                  <div className="upload-title">由相簿／電腦揀相</div>
                  <div className="upload-sub">純本地分析，唔會上傳相片</div>
                </div>
              </button>

              <input
                ref={modalCameraRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUploadFile(f);
                  e.target.value = '';
                }}
              />
              <input
                ref={modalFileRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUploadFile(f);
                  e.target.value = '';
                }}
              />
            </div>

            <div className="section-label" style={{ marginTop: 16 }}>
              內置透視練習示範圖（離線即練）
            </div>
            <div className="preset-grid">
              {SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`preset-card ${image.id === preset.id ? 'active' : ''}`}
                  onClick={() => loadPreset(preset)}
                >
                  <div className="preset-head">
                    <span className="preset-badge">{preset.badge}</span>
                    <span className="preset-name">{preset.name}</span>
                  </div>
                  <p className="preset-desc">{preset.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
