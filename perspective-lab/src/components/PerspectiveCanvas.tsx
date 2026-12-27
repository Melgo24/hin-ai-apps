import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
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
  ViewportTransform,
  VPId,
  VPVerificationResult,
} from '../types/perspective';
import {
  computePerspectiveBox,
  dist,
  extendRay,
  getHorizonYAtX,
  pointToLineDist,
  pointToSegmentDist,
  projectOntoHorizon,
} from '../utils/geometry';

export interface PerspectiveCanvasHandle {
  resetView: (includeVPs?: boolean) => void;
  zoomBy: (factor: number) => void;
  exportPng: () => void;
}

interface PerspectiveCanvasProps {
  image: ImageSource;
  imageOpacity: number;
  imageGrayscale: boolean;
  perspectiveType: PerspectiveType;
  toolMode: ToolMode;
  activeVP: VPId;
  vps: Record<VPId, VanishingPoint>;
  horizon: HorizonState;
  segments: GuideSegment[];
  customRays: CustomRay[];
  box: PerspectiveBoxState;
  verification: VPVerificationResult | null;
  deleteLineMode: boolean;
  onMoveVP: (id: VPId, pt: Point) => void;
  onMoveHorizon: (newY: number) => void;
  onAddSegment: (vpId: VPId, p1: Point, p2: Point) => void;
  onUpdateSegmentEndpoint: (segId: string, which: 'p1' | 'p2', pt: Point) => void;
  onDeleteSegment: (segId: string) => void;
  onAddCustomRay: (vpId: VPId, through: Point) => void;
  onUpdateCustomRay: (rayId: string, through: Point) => void;
  onDeleteCustomRay: (rayId: string) => void;
  onMoveBox: (pt: Point) => void;
}

type DragTarget =
  | { kind: 'pan'; startScreen: Point; startOffset: Point }
  | { kind: 'vp'; id: VPId }
  | { kind: 'horizon'; startImgY: number; startHorizonY: number }
  | { kind: 'segment-end'; segId: string; which: 'p1' | 'p2' }
  | { kind: 'new-segment'; vpId: VPId; p1: Point; p2: Point }
  | { kind: 'ray'; rayId: string }
  | { kind: 'new-ray'; vpId: VPId; through: Point }
  | { kind: 'box'; offset: Point };

export const PerspectiveCanvas = forwardRef<PerspectiveCanvasHandle, PerspectiveCanvasProps>(
  (props, ref) => {
    const {
      image,
      imageOpacity,
      imageGrayscale,
      perspectiveType,
      toolMode,
      activeVP,
      vps,
      horizon,
      segments,
      customRays,
      box,
      verification,
      deleteLineMode,
      onMoveVP,
      onMoveHorizon,
      onAddSegment,
      onUpdateSegmentEndpoint,
      onDeleteSegment,
      onAddCustomRay,
      onUpdateCustomRay,
      onDeleteCustomRay,
      onMoveBox,
    } = props;

    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });
    const [viewport, setViewport] = useState<ViewportTransform>({
      scale: 0.6,
      offsetX: 60,
      offsetY: 60,
    });

    const dragRef = useRef<DragTarget | null>(null);
    const pointersRef = useRef<Map<number, Point>>(new Map());
    const pinchRef = useRef<{
      startDist: number;
      startScale: number;
      startMid: Point;
      startOffset: Point;
    } | null>(null);

    // Live preview state during drag
    const [draftSegment, setDraftSegment] = useState<{ vpId: VPId; p1: Point; p2: Point } | null>(null);
    const [draftRay, setDraftRay] = useState<{ vpId: VPId; through: Point } | null>(null);
    const [loupePoint, setLoupePoint] = useState<{ imgPt: Point; screenPt: Point } | null>(null);

    const screenToImage = useCallback(
      (sx: number, sy: number, vp = viewport): Point => ({
        x: (sx - vp.offsetX) / vp.scale,
        y: (sy - vp.offsetY) / vp.scale,
      }),
      [viewport]
    );

    const imageToScreen = useCallback(
      (ix: number, iy: number, vp = viewport): Point => ({
        x: ix * vp.scale + vp.offsetX,
        y: iy * vp.scale + vp.offsetY,
      }),
      [viewport]
    );

    const fitView = useCallback(
      (includeVPs = false, size = canvasSize) => {
        if (size.width < 10 || size.height < 10) return;
        let minX = 0;
        let maxX = image.width;
        let minY = 0;
        let maxY = image.height;

        if (includeVPs) {
          const activeIds: VPId[] =
            perspectiveType === '1pt'
              ? ['vp1']
              : perspectiveType === '2pt'
              ? ['vp1', 'vp2']
              : ['vp1', 'vp2', 'vp3'];
          for (const id of activeIds) {
            const p = vps[id];
            if (p.visible) {
              minX = Math.min(minX, p.x - 80);
              maxX = Math.max(maxX, p.x + 80);
              minY = Math.min(minY, p.y - 80);
              maxY = Math.max(maxY, p.y + 80);
            }
          }
        }

        const padX = includeVPs ? 32 : 24;
        const padTop = 76;
        const padBottom = 136;
        const availW = Math.max(120, size.width - padX * 2);
        const availH = Math.max(120, size.height - padTop - padBottom);
        const contentW = Math.max(100, maxX - minX);
        const contentH = Math.max(100, maxY - minY);
        const scale = Math.min(availW / contentW, availH / contentH);
        const offsetX = padX + (availW - contentW * scale) / 2 - minX * scale;
        const offsetY = padTop + (availH - contentH * scale) / 2 - minY * scale;

        setViewport({ scale, offsetX, offsetY });
      },
      [canvasSize, image.width, image.height, perspectiveType, vps]
    );

    // ResizeObserver for crisp full-bleed canvas
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;
      const update = () => {
        const rect = el.getBoundingClientRect();
        const next = { width: Math.floor(rect.width), height: Math.floor(rect.height) };
        setCanvasSize(next);
      };
      update();
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    // Refit whenever image changes
    const prevImageId = useRef<string>('');
    useEffect(() => {
      if (canvasSize.width > 50 && image.id !== prevImageId.current) {
        prevImageId.current = image.id;
        fitView(false, canvasSize);
      }
    }, [image.id, canvasSize, fitView]);

    const zoomBy = useCallback(
      (factor: number) => {
        setViewport((prev) => {
          const cx = canvasSize.width / 2;
          const cy = canvasSize.height / 2;
          const newScale = Math.max(0.08, Math.min(6, prev.scale * factor));
          const ratio = newScale / prev.scale;
          return {
            scale: newScale,
            offsetX: cx - (cx - prev.offsetX) * ratio,
            offsetY: cy - (cy - prev.offsetY) * ratio,
          };
        });
      },
      [canvasSize]
    );

    // Core scene renderer used for both live canvas and PNG export
    const drawScene = useCallback(
      (
        ctx: CanvasRenderingContext2D,
        width: number,
        height: number,
        vpTransform: ViewportTransform,
        isExport = false
      ) => {
        ctx.save();
        // Background
        ctx.fillStyle = isExport ? '#11141c' : '#0b0e14';
        ctx.fillRect(0, 0, width, height);

        // Subtle infinite studio dot grid outside image
        if (!isExport) {
          const gridStep = Math.max(24, 60 * vpTransform.scale);
          ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
          const startX = ((vpTransform.offsetX % gridStep) + gridStep) % gridStep;
          const startY = ((vpTransform.offsetY % gridStep) + gridStep) % gridStep;
          for (let gx = startX; gx < width; gx += gridStep) {
            for (let gy = startY; gy < height; gy += gridStep) {
              ctx.fillRect(gx, gy, 1.5, 1.5);
            }
          }
        }

        const toScr = (p: Point): Point => ({
          x: p.x * vpTransform.scale + vpTransform.offsetX,
          y: p.y * vpTransform.scale + vpTransform.offsetY,
        });

        // 1. Draw Photo / Canvas
        const imgTL = toScr({ x: 0, y: 0 });
        const imgW = image.width * vpTransform.scale;
        const imgH = image.height * vpTransform.scale;

        ctx.save();
        ctx.globalAlpha = imageOpacity;
        if (imageGrayscale) {
          ctx.filter = 'grayscale(100%) contrast(1.06)';
        }
        ctx.drawImage(image.element, imgTL.x, imgTL.y, imgW, imgH);
        ctx.restore();

        // Image border frame
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(imgTL.x, imgTL.y, imgW, imgH);

        const activeVPIds: VPId[] =
          perspectiveType === '1pt'
            ? ['vp1']
            : perspectiveType === '2pt'
            ? ['vp1', 'vp2']
            : ['vp1', 'vp2', 'vp3'];

        // 2. Radial Perspective Grids from active VPs
        for (const id of activeVPIds) {
          const vp = vps[id];
          if (!vp.visible || !vp.showGrid) continue;
          const originScr = toScr(vp);
          const stepDeg = Math.max(4, vp.gridDensity);
          const radius = Math.hypot(width, height) * 2.5;

          ctx.save();
          ctx.strokeStyle = vp.color;
          ctx.globalAlpha = image.isBlankPaper ? 0.34 : 0.28;
          ctx.lineWidth = 1;
          for (let deg = 0; deg < 360; deg += stepDeg) {
            const rad = (deg * Math.PI) / 180;
            ctx.beginPath();
            ctx.moveTo(originScr.x, originScr.y);
            ctx.lineTo(originScr.x + Math.cos(rad) * radius, originScr.y + Math.sin(rad) * radius);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 3. Horizon Line (視平線)
        if (horizon.visible) {
          const leftImgX = -Math.max(image.width, 4000);
          const rightImgX = image.width + Math.max(image.width, 4000);
          const hLeft = toScr({ x: leftImgX, y: getHorizonYAtX(horizon, leftImgX, image.width) });
          const hRight = toScr({ x: rightImgX, y: getHorizonYAtX(horizon, rightImgX, image.width) });

          ctx.save();
          // Subtle glow for tutorial step 1
          if (box.visible && box.tutorialStep === 1) {
            ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.moveTo(hLeft.x, hLeft.y);
            ctx.lineTo(hRight.x, hRight.y);
            ctx.stroke();
          }

          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([10, 6]);
          ctx.beginPath();
          ctx.moveTo(hLeft.x, hLeft.y);
          ctx.lineTo(hRight.x, hRight.y);
          ctx.stroke();
          ctx.setLineDash([]);

          // Horizon badge on left side of viewport
          const labelX = Math.max(12, Math.min(width - 170, imgTL.x + 12));
          const labelImgX = (labelX - vpTransform.offsetX) / vpTransform.scale;
          const labelY = toScr({
            x: labelImgX,
            y: getHorizonYAtX(horizon, labelImgX, image.width),
          }).y;
          const clampedLabelY = Math.max(66, Math.min(height - 120, labelY - 14));

          const lockIcon = horizon.lockedPosition ? '🔒 ' : '';
          const angleTxt = Math.abs(horizon.angleDeg) > 0.1 ? ` (${horizon.angleDeg.toFixed(1)}°)` : '';
          const text = `${lockIcon}水平線 / 視平線${angleTxt}`;
          ctx.font = '600 12px system-ui, -apple-system, sans-serif';
          const tw = ctx.measureText(text).width + 16;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(labelX, clampedLabelY - 12, tw, 22, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fef08a';
          ctx.fillText(text, labelX + 8, clampedLabelY + 3);
          ctx.restore();
        }

        // 4. Guide Segments (used to find VPs) + Infinite Extensions + Verification Badges
        const allSegments = draftSegment
          ? [...segments, { id: '__draft__', ...draftSegment }]
          : segments;

        for (const seg of allSegments) {
          if (!activeVPIds.includes(seg.vpId)) continue;
          const isOutlier =
            !isExport &&
            verification !== null &&
            verification.vpId === seg.vpId &&
            verification.outlierSegmentId === seg.id &&
            (verification.level === 'poor' || verification.level === 'fair');
          const isShort =
            !isExport &&
            verification !== null &&
            verification.vpId === seg.vpId &&
            verification.shortSegmentIds.includes(seg.id);

          const color = isOutlier ? '#fb923c' : vps[seg.vpId].color;
          const s1 = toScr(seg.p1);
          const s2 = toScr(seg.p2);

          // Infinite dashed extension in both directions
          const extA = toScr(extendRay(seg.p1, seg.p2, 9000));
          const extB = toScr(extendRay(seg.p2, seg.p1, 9000));
          ctx.save();
          ctx.strokeStyle = color;
          ctx.globalAlpha = isOutlier ? 0.72 : 0.5;
          ctx.lineWidth = isOutlier ? 2.0 : 1.4;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(extB.x, extB.y);
          ctx.lineTo(extA.x, extA.y);
          ctx.stroke();
          ctx.setLineDash([]);

          // Extra warning halo for outlier line
          if (isOutlier) {
            ctx.globalAlpha = 0.35;
            ctx.strokeStyle = '#fb923c';
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.moveTo(s1.x, s1.y);
            ctx.lineTo(s2.x, s2.y);
            ctx.stroke();
          }

          // Bold solid segment on photo edge
          ctx.globalAlpha = 0.96;
          ctx.strokeStyle = color;
          ctx.lineWidth = isOutlier ? 4.0 : 3.2;
          ctx.beginPath();
          ctx.moveTo(s1.x, s1.y);
          ctx.lineTo(s2.x, s2.y);
          ctx.stroke();

          // Endpoints
          if (!isExport) {
            for (const pt of [s1, s2]) {
              ctx.fillStyle = '#0f172a';
              ctx.strokeStyle = color;
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, 7, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }

            // Delete-line mode: crisp red X button at segment midpoint
            if (deleteLineMode && toolMode === 'find-vp') {
              const mx = (s1.x + s2.x) / 2;
              const my = (s1.y + s2.y) / 2;
              ctx.fillStyle = '#ef4444';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.arc(mx, my, 13, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2.4;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(mx - 5, my - 5);
              ctx.lineTo(mx + 5, my + 5);
              ctx.moveTo(mx + 5, my - 5);
              ctx.lineTo(mx - 5, my + 5);
              ctx.stroke();
            } else if (isOutlier || isShort) {
              const mx = (s1.x + s2.x) / 2;
              const my = (s1.y + s2.y) / 2;
              const warnText = isOutlier
                ? verification?.level === 'poor'
                  ? '⚠️ 呢條唔夾'
                  : '⚠️ 偏咗少少'
                : '太短・拉長啲';
              ctx.font = '700 11px system-ui, -apple-system, sans-serif';
              const tw = ctx.measureText(warnText).width + 12;
              ctx.fillStyle = isOutlier ? 'rgba(154, 52, 18, 0.94)' : 'rgba(113, 63, 18, 0.92)';
              ctx.strokeStyle = isOutlier ? '#fb923c' : '#facc15';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.roundRect(mx - tw / 2, my - 26, tw, 20, 6);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = '#fff7ed';
              ctx.fillText(warnText, mx - tw / 2 + 6, my - 12);
            }
          }
          ctx.restore();
        }

        // 5. Custom Pulled Rays (pinned to VPs)
        const allRays = draftRay ? [...customRays, { id: '__draft_ray__', ...draftRay }] : customRays;
        for (const ray of allRays) {
          if (!activeVPIds.includes(ray.vpId)) continue;
          const vp = vps[ray.vpId];
          if (!vp.visible) continue;
          const vpScr = toScr(vp);
          const thruScr = toScr(ray.through);
          const farScr = toScr(extendRay(vp, ray.through, 10000));

          ctx.save();
          ctx.strokeStyle = vp.color;
          ctx.lineWidth = 2.4;
          ctx.globalAlpha = 0.9;
          ctx.beginPath();
          ctx.moveTo(vpScr.x, vpScr.y);
          ctx.lineTo(farScr.x, farScr.y);
          ctx.stroke();

          if (!isExport) {
            if (deleteLineMode && toolMode === 'rays') {
              ctx.fillStyle = '#ef4444';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.arc(thruScr.x, thruScr.y, 13, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2.4;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(thruScr.x - 5, thruScr.y - 5);
              ctx.lineTo(thruScr.x + 5, thruScr.y + 5);
              ctx.moveTo(thruScr.x + 5, thruScr.y - 5);
              ctx.lineTo(thruScr.x - 5, thruScr.y + 5);
              ctx.stroke();
            } else {
              ctx.fillStyle = vp.color;
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(thruScr.x, thruScr.y, 7.5, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          }
          ctx.restore();
        }

        // 6. Interactive 3D Perspective Box (1pt / 2pt / 3pt + 5-step drawing walkthrough)
        if (box.visible) {
          const geom = computePerspectiveBox(box, perspectiveType, vps, horizon, image.width);
          const step = box.tutorialStep; // 0 = complete, 1..5 = tutorial steps

          const drawPoly = (pts: Point[], fill: string, stroke?: string, lw = 2) => {
            const sPts = pts.map(toScr);
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(sPts[0].x, sPts[0].y);
            for (let i = 1; i < sPts.length; i++) ctx.lineTo(sPts[i].x, sPts[i].y);
            ctx.closePath();
            ctx.fillStyle = fill;
            ctx.fill();
            if (stroke) {
              ctx.strokeStyle = stroke;
              ctx.lineWidth = lw;
              ctx.lineJoin = 'round';
              ctx.stroke();
            }
            ctx.restore();
          };

          const drawLineSeg = (a: Point, b: Point, color: string, lw = 2.4, dash: number[] = []) => {
            const sa = toScr(a);
            const sb = toScr(b);
            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = lw;
            ctx.lineCap = 'round';
            ctx.setLineDash(dash);
            ctx.beginPath();
            ctx.moveTo(sa.x, sa.y);
            ctx.lineTo(sb.x, sb.y);
            ctx.stroke();
            ctx.restore();
          };

          if (geom.mode === '1pt') {
            const { fTL, fTR, fBL, fBR, bTL, bTR, bBL, bBR } = geom.corners;
            const vp1 = vps.vp1;

            // Step 3+ or full: construction rays to VP1
            if ((step === 0 && box.showConstruction) || step >= 3) {
              for (const corner of [fTL, fTR, fBL, fBR]) {
                drawLineSeg(corner, vp1, 'rgba(244, 63, 94, 0.45)', 1.5, [6, 5]);
              }
            }

            // Step 0 or 5: draw complete faces & back rectangle
            if (step === 0 || step >= 5) {
              // Back face (subtle)
              drawPoly([bTL, bTR, bBR, bBL], 'rgba(148, 163, 184, 0.08)', 'rgba(226,232,240,0.45)', 1.5);
              if (geom.visibleFaces.top) {
                drawPoly([fTL, fTR, bTR, bTL], 'rgba(250, 204, 21, 0.30)', '#fde047', 2.4);
              }
              if (geom.visibleFaces.bottom) {
                drawPoly([fBL, fBR, bBR, bBL], 'rgba(56, 189, 248, 0.30)', '#7dd3fc', 2.4);
              }
              if (geom.visibleFaces.left) {
                drawPoly([fTL, bTL, bBL, fBL], 'rgba(244, 63, 94, 0.24)', '#fda4af', 2.2);
              }
              if (geom.visibleFaces.right) {
                drawPoly([fTR, bTR, bBR, fBR], 'rgba(244, 63, 94, 0.24)', '#fda4af', 2.2);
              }
              // Depth edges
              drawLineSeg(fTL, bTL, '#fda4af', 2.4);
              drawLineSeg(fTR, bTR, '#fda4af', 2.4);
              drawLineSeg(fBL, bBL, '#fda4af', 2.4);
              drawLineSeg(fBR, bBR, '#fda4af', 2.4);
            } else if (step === 4) {
              // Show back face cut + depth edges
              drawLineSeg(fTL, bTL, '#f43f5e', 2.5);
              drawLineSeg(fTR, bTR, '#f43f5e', 2.5);
              drawLineSeg(fBL, bBL, '#f43f5e', 2.5);
              drawLineSeg(fBR, bBR, '#f43f5e', 2.5);
              drawPoly([bTL, bTR, bBR, bBL], 'rgba(255,255,255,0.08)', '#38bdf8', 2.5);
            }

            // Step 0 or >= 2: Front rectangle
            if (step === 0 || step >= 2) {
              drawPoly(
                [fTL, fTR, fBR, fBL],
                'rgba(248, 250, 252, 0.16)',
                step === 2 ? '#38bdf8' : '#f8fafc',
                step === 2 ? 3.8 : 2.8
              );
            }
          } else if (geom.twoPtCorners) {
            const { fTop, fBot, lTop, lBot, rTop, rBot, bTop, bBot } = geom.twoPtCorners;
            const vp1 = vps.vp1;
            const vp2 = vps.vp2;
            const vp3 = vps.vp3;

            // Step 3+ or full: construction lines
            if ((step === 0 && box.showConstruction) || step >= 3) {
              drawLineSeg(fTop, vp1, 'rgba(244, 63, 94, 0.45)', 1.5, [6, 5]);
              drawLineSeg(fBot, vp1, 'rgba(244, 63, 94, 0.45)', 1.5, [6, 5]);
              drawLineSeg(fTop, vp2, 'rgba(56, 189, 248, 0.45)', 1.5, [6, 5]);
              drawLineSeg(fBot, vp2, 'rgba(56, 189, 248, 0.45)', 1.5, [6, 5]);
              if (perspectiveType === '3pt') {
                drawLineSeg(fBot, vp3, 'rgba(52, 211, 153, 0.40)', 1.4, [6, 5]);
                drawLineSeg(lBot, vp3, 'rgba(52, 211, 153, 0.35)', 1.2, [6, 5]);
                drawLineSeg(rBot, vp3, 'rgba(52, 211, 153, 0.35)', 1.2, [6, 5]);
              }
            }

            // Step 5 or full: cross-connecting lines to opposite VPs to form top/bottom face
            if ((step === 0 && box.showConstruction) || step === 5) {
              if (geom.viewRelation === 'below' || step === 5) {
                drawLineSeg(lTop, vp2, 'rgba(56, 189, 248, 0.55)', 1.6, [5, 4]);
                drawLineSeg(rTop, vp1, 'rgba(244, 63, 94, 0.55)', 1.6, [5, 4]);
              }
              if (geom.viewRelation === 'above' || step === 5) {
                drawLineSeg(lBot, vp2, 'rgba(56, 189, 248, 0.55)', 1.6, [5, 4]);
                drawLineSeg(rBot, vp1, 'rgba(244, 63, 94, 0.55)', 1.6, [5, 4]);
              }
            }

            // Filled faces (Step 0 or >= 4)
            if (step === 0 || step >= 4) {
              // Left face (goes to VP1 - Rose)
              drawPoly([fTop, lTop, lBot, fBot], 'rgba(244, 63, 94, 0.24)', '#fda4af', 2.4);
              // Right face (goes to VP2 - Sky)
              drawPoly([fTop, rTop, rBot, fBot], 'rgba(56, 189, 248, 0.24)', '#7dd3fc', 2.4);
            }

            if (step === 0 || step >= 5) {
              // Back hidden vertical edge (dashed)
              drawLineSeg(bTop, bBot, 'rgba(226, 232, 240, 0.35)', 1.4, [4, 4]);

              // Top face (visible when box is BELOW horizon -> 俯視)
              if (geom.visibleFaces.top) {
                drawPoly([fTop, lTop, bTop, rTop], 'rgba(250, 204, 21, 0.36)', '#fde047', 2.8);
              }
              // Bottom face (visible when box is ABOVE horizon -> 仰視)
              if (geom.visibleFaces.bottom) {
                drawPoly([fBot, lBot, bBot, rBot], 'rgba(52, 211, 153, 0.34)', '#6ee7b7', 2.8);
              }
            }

            // Step 4 highlight side edges
            if (step === 4) {
              drawLineSeg(lTop, lBot, '#f43f5e', 3.6);
              drawLineSeg(rTop, rBot, '#38bdf8', 3.6);
            }

            // Step 2+ or full: Front vertical edge (hero edge!)
            if (step === 0 || step >= 2) {
              drawLineSeg(fTop, fBot, step === 2 ? '#facc15' : '#ffffff', step === 2 ? 4.5 : 3.2);
            }
          }

          // Center draggable handle for the 3D Box
          if (!isExport) {
            const centerScr = toScr({ x: box.x, y: box.y });
            ctx.save();
            ctx.fillStyle = toolMode === 'box' ? '#facc15' : 'rgba(15,23,42,0.85)';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(centerScr.x, centerScr.y, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // View-angle pill above box
            const relLabel =
              geom.viewRelation === 'above'
                ? '仰視（見底面）'
                : geom.viewRelation === 'below'
                ? '俯視（見頂面）'
                : '平視（跨水平線）';
            ctx.font = '700 11px system-ui, -apple-system, sans-serif';
            const rw = ctx.measureText(relLabel).width + 14;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
            ctx.strokeStyle =
              geom.viewRelation === 'above'
                ? '#6ee7b7'
                : geom.viewRelation === 'below'
                ? '#fde047'
                : '#cbd5e1';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(centerScr.x - rw / 2, centerScr.y - 34, rw, 20, 10);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#f8fafc';
            ctx.fillText(relLabel, centerScr.x - rw / 2 + 7, centerScr.y - 20);
            ctx.restore();
          }
        }

        // 7. Vanishing Point Markers + Off-screen Edge Indicators
        for (const id of activeVPIds) {
          const vp = vps[id];
          if (!vp.visible) continue;
          const s = toScr(vp);
          const inView = s.x >= 16 && s.x <= width - 16 && s.y >= 64 && s.y <= height - 104;

          if (inView || isExport) {
            ctx.save();
            // Verification Uncertainty / Pass Ring around active VP
            if (
              !isExport &&
              verification &&
              verification.vpId === id &&
              verification.segmentCount >= 2 &&
              verification.errorRadiusPx > 0
            ) {
              const ringR = Math.max(22, Math.min(130, verification.errorRadiusPx * vpTransform.scale));
              const ringColor =
                verification.level === 'good'
                  ? '#22c55e'
                  : verification.level === 'poor'
                  ? '#ef4444'
                  : '#facc15';
              ctx.save();
              ctx.strokeStyle = ringColor;
              ctx.fillStyle = ringColor;
              ctx.globalAlpha = 0.14;
              ctx.beginPath();
              ctx.arc(s.x, s.y, ringR, 0, Math.PI * 2);
              ctx.fill();
              ctx.globalAlpha = 0.9;
              ctx.lineWidth = 2.2;
              if (verification.level !== 'good') {
                ctx.setLineDash([6, 5]);
              }
              ctx.beginPath();
              ctx.arc(s.x, s.y, ringR, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }

            // Outer halo
            ctx.fillStyle = vp.color;
            ctx.globalAlpha = 0.25;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 18, 0, Math.PI * 2);
            ctx.fill();

            // Core dot
            ctx.globalAlpha = 1;
            ctx.fillStyle = vp.color;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 9.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Crosshair
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(s.x - 14, s.y);
            ctx.lineTo(s.x + 14, s.y);
            ctx.moveTo(s.x, s.y - 14);
            ctx.lineTo(s.x, s.y + 14);
            ctx.stroke();

            // Label pill
            ctx.font = '700 12px system-ui, -apple-system, sans-serif';
            const tag = vp.shortLabel;
            const tw = ctx.measureText(tag).width + 14;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
            ctx.strokeStyle = vp.color;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(s.x - tw / 2, s.y + 15, tw, 20, 6);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.fillText(tag, s.x - tw / 2 + 7, s.y + 29);
            ctx.restore();
          } else {
            // Off-screen indicator pinned to viewport edge!
            const cx = width / 2;
            const cy = height / 2;
            const dx = s.x - cx;
            const dy = s.y - cy;
            const padL = 44;
            const padR = width - 44;
            const padT = 84;
            const padB = height - 134;

            let tMin = Infinity;
            if (dx > 0) tMin = Math.min(tMin, (padR - cx) / dx);
            if (dx < 0) tMin = Math.min(tMin, (padL - cx) / dx);
            if (dy > 0) tMin = Math.min(tMin, (padB - cy) / dy);
            if (dy < 0) tMin = Math.min(tMin, (padT - cy) / dy);
            const ix = cx + dx * tMin;
            const iy = cy + dy * tMin;
            const angle = Math.atan2(dy, dx);

            ctx.save();
            ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
            ctx.strokeStyle = vp.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(ix - 34, iy - 13, 68, 26, 13);
            ctx.fill();
            ctx.stroke();

            // Tiny directional arrow
            ctx.translate(ix + 21, iy);
            ctx.rotate(angle);
            ctx.fillStyle = vp.color;
            ctx.beginPath();
            ctx.moveTo(6, 0);
            ctx.lineTo(-4, -4);
            ctx.lineTo(-4, 4);
            ctx.closePath();
            ctx.fill();
            ctx.restore();

            ctx.save();
            ctx.font = '700 11px system-ui, -apple-system, sans-serif';
            ctx.fillStyle = '#ffffff';
            ctx.fillText(`${vp.shortLabel} 出界`, ix - 28, iy + 4);
            ctx.restore();
          }
        }

        // 8. Finger-offset Magnifier Loupe (2.5x zoom while dragging precision handles on mobile/desktop!)
        if (!isExport && loupePoint) {
          const r = 56;
          // Position loupe opposite the finger horizontally so it's never occluded
          const lx = loupePoint.screenPt.x < width / 2 ? width - r - 18 : r + 18;
          const ly = 110 + r;
          const zoom = 2.5;

          ctx.save();
          ctx.beginPath();
          ctx.arc(lx, ly, r, 0, Math.PI * 2);
          ctx.closePath();
          ctx.fillStyle = '#0f172a';
          ctx.fill();
          ctx.clip();

          // Draw zoomed photo snippet centered on loupePoint.imgPt
          const srcW = (r * 2) / (vpTransform.scale * zoom);
          const srcH = (r * 2) / (vpTransform.scale * zoom);
          const sx = loupePoint.imgPt.x - srcW / 2;
          const sy = loupePoint.imgPt.y - srcH / 2;
          ctx.drawImage(image.element, sx, sy, srcW, srcH, lx - r, ly - r, r * 2, r * 2);

          // Crosshair inside loupe
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(lx - 14, ly);
          ctx.lineTo(lx + 14, ly);
          ctx.moveTo(lx, ly - 14);
          ctx.lineTo(lx, ly + 14);
          ctx.stroke();
          ctx.restore();

          // Loupe ring
          ctx.save();
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(lx, ly, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
      },
      [
        image,
        imageOpacity,
        imageGrayscale,
        perspectiveType,
        vps,
        horizon,
        segments,
        draftSegment,
        customRays,
        draftRay,
        box,
        toolMode,
        loupePoint,
        verification,
        deleteLineMode,
      ]
    );

    // Expose imperative actions
    useImperativeHandle(
      ref,
      () => ({
        resetView: (includeVPs = false) => fitView(includeVPs),
        zoomBy,
        exportPng: () => {
          const out = document.createElement('canvas');
          // Render at crisp resolution preserving image + small margin
          const pad = 40;
          out.width = image.width + pad * 2;
          out.height = image.height + pad * 2;
          const ctx = out.getContext('2d');
          if (!ctx) return;
          drawScene(ctx, out.width, out.height, { scale: 1, offsetX: pad, offsetY: pad }, true);
          const link = document.createElement('a');
          link.download = `perspective-guide-${Date.now()}.png`;
          link.href = out.toDataURL('image/png');
          link.click();
        },
      }),
      [fitView, zoomBy, image.width, image.height, drawScene]
    );

    // Redraw canvas whenever dependencies update
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(canvasSize.width * dpr));
      canvas.height = Math.max(1, Math.floor(canvasSize.height * dpr));
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawScene(ctx, canvasSize.width, canvasSize.height, viewport, false);
    }, [canvasSize, viewport, drawScene]);

    // Hit test helper in screen pixels (generous 28px touch radius)
    const hitTest = useCallback(
      (sx: number, sy: number): DragTarget | null => {
        const hitR = 28;
        const activeVPIds: VPId[] =
          perspectiveType === '1pt'
            ? ['vp1']
            : perspectiveType === '2pt'
            ? ['vp1', 'vp2']
            : ['vp1', 'vp2', 'vp3'];

        // 1. Check VP handles first
        for (const id of activeVPIds) {
          const vp = vps[id];
          if (!vp.visible) continue;
          const sp = imageToScreen(vp.x, vp.y);
          if (dist({ x: sx, y: sy }, sp) <= hitR) {
            return { kind: 'vp', id };
          }
        }

        // 2. Check Guide Segment endpoints (when in find-vp mode or nearby)
        if (toolMode === 'find-vp') {
          for (let i = segments.length - 1; i >= 0; i--) {
            const seg = segments[i];
            if (!activeVPIds.includes(seg.vpId)) continue;
            if (dist({ x: sx, y: sy }, imageToScreen(seg.p1.x, seg.p1.y)) <= hitR) {
              return { kind: 'segment-end', segId: seg.id, which: 'p1' };
            }
            if (dist({ x: sx, y: sy }, imageToScreen(seg.p2.x, seg.p2.y)) <= hitR) {
              return { kind: 'segment-end', segId: seg.id, which: 'p2' };
            }
          }
        }

        // 3. Check Custom Ray handles (when in rays mode)
        if (toolMode === 'rays') {
          for (let i = customRays.length - 1; i >= 0; i--) {
            const r = customRays[i];
            if (!activeVPIds.includes(r.vpId)) continue;
            if (dist({ x: sx, y: sy }, imageToScreen(r.through.x, r.through.y)) <= hitR) {
              return { kind: 'ray', rayId: r.id };
            }
          }
        }

        // 4. Check 3D Box center handle (or anywhere near box in box mode)
        if (box.visible) {
          const bScr = imageToScreen(box.x, box.y);
          const boxHitRadius = toolMode === 'box' ? 64 : 26;
          if (dist({ x: sx, y: sy }, bScr) <= boxHitRadius) {
            const imgPt = screenToImage(sx, sy);
            return { kind: 'box', offset: { x: box.x - imgPt.x, y: box.y - imgPt.y } };
          }
        }

        // 5. Check Horizon line (only if unlocked & not in find-vp drawing directly)
        if (horizon.visible && !horizon.lockedPosition && toolMode !== 'find-vp' && toolMode !== 'rays') {
          const imgPt = screenToImage(sx, sy);
          const hLeft = imageToScreen(-1000, getHorizonYAtX(horizon, -1000, image.width));
          const hRight = imageToScreen(image.width + 1000, getHorizonYAtX(horizon, image.width + 1000, image.width));
          if (pointToLineDist({ x: sx, y: sy }, hLeft, hRight) <= 18) {
            return { kind: 'horizon', startImgY: imgPt.y, startHorizonY: horizon.y };
          }
        }

        return null;
      },
      [
        perspectiveType,
        vps,
        imageToScreen,
        toolMode,
        segments,
        customRays,
        box,
        horizon,
        screenToImage,
        image.width,
      ]
    );

    const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
      const rect = e.currentTarget.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      const pt = getLocalPoint(e);
      pointersRef.current.set(e.pointerId, pt);

      // Two-finger pinch/pan takes priority immediately
      if (pointersRef.current.size === 2) {
        dragRef.current = null;
        setDraftSegment(null);
        setDraftRay(null);
        setLoupePoint(null);
        const pts = Array.from(pointersRef.current.values());
        pinchRef.current = {
          startDist: Math.max(10, dist(pts[0], pts[1])),
          startScale: viewport.scale,
          startMid: { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 },
          startOffset: { x: viewport.offsetX, y: viewport.offsetY },
        };
        return;
      }

      // In Delete-Line mode: tapping a segment or ray (or its red X button) deletes it immediately!
      if (deleteLineMode) {
        const activeVPIds: VPId[] =
          perspectiveType === '1pt'
            ? ['vp1']
            : perspectiveType === '2pt'
            ? ['vp1', 'vp2']
            : ['vp1', 'vp2', 'vp3'];

        if (toolMode === 'find-vp') {
          let bestId: string | null = null;
          let bestD = 26;
          for (let i = segments.length - 1; i >= 0; i--) {
            const seg = segments[i];
            if (!activeVPIds.includes(seg.vpId)) continue;
            const s1 = imageToScreen(seg.p1.x, seg.p1.y);
            const s2 = imageToScreen(seg.p2.x, seg.p2.y);
            const d = pointToSegmentDist(pt, s1, s2);
            if (d < bestD) {
              bestD = d;
              bestId = seg.id;
            }
          }
          if (bestId) {
            onDeleteSegment(bestId);
            return;
          }
        } else if (toolMode === 'rays') {
          let bestId: string | null = null;
          let bestD = 26;
          for (let i = customRays.length - 1; i >= 0; i--) {
            const r = customRays[i];
            if (!activeVPIds.includes(r.vpId)) continue;
            const vpScr = imageToScreen(vps[r.vpId].x, vps[r.vpId].y);
            const thruScr = imageToScreen(r.through.x, r.through.y);
            const farScr = imageToScreen(
              extendRay(vps[r.vpId], r.through, 10000).x,
              extendRay(vps[r.vpId], r.through, 10000).y
            );
            const dHandle = dist(pt, thruScr);
            const dRay = pointToSegmentDist(pt, vpScr, farScr);
            const d = Math.min(dHandle, dRay);
            if (d < bestD) {
              bestD = d;
              bestId = r.id;
            }
          }
          if (bestId) {
            onDeleteCustomRay(bestId);
            return;
          }
        }
        // Tapping empty space in delete mode just pans safely without adding a line
        dragRef.current = {
          kind: 'pan',
          startScreen: pt,
          startOffset: { x: viewport.offsetX, y: viewport.offsetY },
        };
        return;
      }

      // Middle mouse button or Pan tool always pans
      if (e.button === 1 || toolMode === 'pan') {
        const hit = e.button === 1 ? null : hitTest(pt.x, pt.y);
        if (hit && (hit.kind === 'vp' || hit.kind === 'horizon' || hit.kind === 'box')) {
          dragRef.current = hit;
          return;
        }
        dragRef.current = {
          kind: 'pan',
          startScreen: pt,
          startOffset: { x: viewport.offsetX, y: viewport.offsetY },
        };
        return;
      }

      const hit = hitTest(pt.x, pt.y);
      if (hit) {
        dragRef.current = hit;
        if (hit.kind === 'segment-end' || hit.kind === 'ray') {
          setLoupePoint({ imgPt: screenToImage(pt.x, pt.y), screenPt: pt });
        }
        return;
      }

      // Empty-area action depends on current toolMode
      const imgPt = screenToImage(pt.x, pt.y);
      if (toolMode === 'find-vp') {
        dragRef.current = { kind: 'new-segment', vpId: activeVP, p1: imgPt, p2: imgPt };
        setDraftSegment({ vpId: activeVP, p1: imgPt, p2: imgPt });
        setLoupePoint({ imgPt, screenPt: pt });
      } else if (toolMode === 'rays') {
        dragRef.current = { kind: 'new-ray', vpId: activeVP, through: imgPt };
        setDraftRay({ vpId: activeVP, through: imgPt });
        setLoupePoint({ imgPt, screenPt: pt });
      } else if (toolMode === 'box' && box.visible) {
        onMoveBox(imgPt);
        dragRef.current = { kind: 'box', offset: { x: 0, y: 0 } };
      } else {
        dragRef.current = {
          kind: 'pan',
          startScreen: pt,
          startOffset: { x: viewport.offsetX, y: viewport.offsetY },
        };
      }
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!pointersRef.current.has(e.pointerId)) return;
      const pt = getLocalPoint(e);
      pointersRef.current.set(e.pointerId, pt);

      // Handle 2-finger pinch zoom & pan
      if (pointersRef.current.size === 2 && pinchRef.current) {
        const pts = Array.from(pointersRef.current.values());
        const curDist = Math.max(10, dist(pts[0], pts[1]));
        const curMid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
        const newScale = Math.max(
          0.08,
          Math.min(6, pinchRef.current.startScale * (curDist / pinchRef.current.startDist))
        );
        const ratio = newScale / pinchRef.current.startScale;
        const dx = curMid.x - pinchRef.current.startMid.x;
        const dy = curMid.y - pinchRef.current.startMid.y;
        setViewport({
          scale: newScale,
          offsetX:
            pinchRef.current.startMid.x -
            (pinchRef.current.startMid.x - pinchRef.current.startOffset.x) * ratio +
            dx,
          offsetY:
            pinchRef.current.startMid.y -
            (pinchRef.current.startMid.y - pinchRef.current.startOffset.y) * ratio +
            dy,
        });
        return;
      }

      const drag = dragRef.current;
      if (!drag) return;

      const imgPt = screenToImage(pt.x, pt.y);

      switch (drag.kind) {
        case 'pan': {
          setViewport((prev) => ({
            ...prev,
            offsetX: drag.startOffset.x + (pt.x - drag.startScreen.x),
            offsetY: drag.startOffset.y + (pt.y - drag.startScreen.y),
          }));
          break;
        }
        case 'vp': {
          const vp = vps[drag.id];
          const targetPt =
            vp.lockToHorizon && drag.id !== 'vp3'
              ? projectOntoHorizon(imgPt, horizon, image.width)
              : imgPt;
          onMoveVP(drag.id, targetPt);
          break;
        }
        case 'horizon': {
          const dy = imgPt.y - drag.startImgY;
          onMoveHorizon(drag.startHorizonY + dy);
          break;
        }
        case 'segment-end': {
          onUpdateSegmentEndpoint(drag.segId, drag.which, imgPt);
          setLoupePoint({ imgPt, screenPt: pt });
          break;
        }
        case 'new-segment': {
          drag.p2 = imgPt;
          setDraftSegment({ vpId: drag.vpId, p1: drag.p1, p2: imgPt });
          setLoupePoint({ imgPt, screenPt: pt });
          break;
        }
        case 'ray': {
          onUpdateCustomRay(drag.rayId, imgPt);
          setLoupePoint({ imgPt, screenPt: pt });
          break;
        }
        case 'new-ray': {
          drag.through = imgPt;
          setDraftRay({ vpId: drag.vpId, through: imgPt });
          setLoupePoint({ imgPt, screenPt: pt });
          break;
        }
        case 'box': {
          onMoveBox({ x: imgPt.x + drag.offset.x, y: imgPt.y + drag.offset.y });
          break;
        }
      }
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
      pointersRef.current.delete(e.pointerId);
      if (pointersRef.current.size < 2) {
        pinchRef.current = null;
      }

      const drag = dragRef.current;
      if (drag) {
        if (drag.kind === 'new-segment') {
          if (dist(drag.p1, drag.p2) > 18 / viewport.scale) {
            onAddSegment(drag.vpId, drag.p1, drag.p2);
          }
          setDraftSegment(null);
        } else if (drag.kind === 'new-ray') {
          onAddCustomRay(drag.vpId, drag.through);
          setDraftRay(null);
        }
        dragRef.current = null;
      }
      setLoupePoint(null);
    };

    const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
      e.preventDefault();
      const rect = e.currentTarget.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      setViewport((prev) => {
        const newScale = Math.max(0.08, Math.min(6, prev.scale * factor));
        const ratio = newScale / prev.scale;
        return {
          scale: newScale,
          offsetX: mx - (mx - prev.offsetX) * ratio,
          offsetY: my - (my - prev.offsetY) * ratio,
        };
      });
    };

    return (
      <div ref={containerRef} className="canvas-container">
        <canvas
          ref={canvasRef}
          className={`perspective-canvas mode-${toolMode}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
        />
      </div>
    );
  }
);

PerspectiveCanvas.displayName = 'PerspectiveCanvas';
