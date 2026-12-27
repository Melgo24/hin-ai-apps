import { ImageSource, PerspectiveType, Point } from '../types/perspective';
import { intersectLines, lerpPoint } from './geometry';

export interface SamplePreset {
  id: string;
  name: string;
  badge: string;
  description: string;
  recommendedMode: PerspectiveType;
  trueHorizonY: number;
  trueVP1: Point;
  trueVP2?: Point;
  trueVP3?: Point;
  build: () => ImageSource;
}

const W = 1200;
const H = 800;

function drawOnePointStreet(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;

  const vp = { x: 600, y: 390 };

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, vp.y);
  sky.addColorStop(0, '#1e3a5f');
  sky.addColorStop(0.55, '#4b7aa1');
  sky.addColorStop(1, '#e8c49a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, vp.y);

  // Ground
  const ground = ctx.createLinearGradient(0, vp.y, 0, H);
  ground.addColorStop(0, '#5a606c');
  ground.addColorStop(1, '#2f343d');
  ctx.fillStyle = ground;
  ctx.fillRect(0, vp.y, W, H - vp.y);

  // Sidewalks & road converging to VP
  const roadLeft = { x: 250, y: H };
  const roadRight = { x: 950, y: H };
  ctx.fillStyle = '#3c424d';
  ctx.beginPath();
  ctx.moveTo(vp.x, vp.y);
  ctx.lineTo(roadLeft.x, roadLeft.y);
  ctx.lineTo(roadRight.x, roadRight.y);
  ctx.closePath();
  ctx.fill();

  // Pavement stripes / road lines
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  for (const bx of [80, 250, 950, 1120]) {
    ctx.beginPath();
    ctx.moveTo(bx, H);
    ctx.lineTo(vp.x, vp.y);
    ctx.stroke();
  }

  // Center dashed line
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const t1 = 0.08 + i * 0.11;
    const t2 = t1 + 0.055;
    const p1 = lerpPoint({ x: 600, y: H }, vp, t1);
    const p2 = lerpPoint({ x: 600, y: H }, vp, t2);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // Crosswalk / tile horizontal perspective lines
  ctx.strokeStyle = 'rgba(226,232,240,0.28)';
  ctx.lineWidth = 2;
  for (const t of [0.1, 0.22, 0.34, 0.45, 0.56, 0.66, 0.74, 0.81, 0.87]) {
    const l = lerpPoint({ x: 0, y: H }, vp, t);
    const r = lerpPoint({ x: W, y: H }, vp, t);
    ctx.beginPath();
    ctx.moveTo(l.x, l.y);
    ctx.lineTo(r.x, r.y);
    ctx.stroke();
  }

  // Left & Right facades receding toward VP
  const drawFacade = (side: 'left' | 'right') => {
    const outerX = side === 'left' ? 0 : W;
    const baseOuter = { x: side === 'left' ? 80 : 1120, y: H };
    const roofOuter = { x: outerX, y: 70 };

    const segments = [
      { t1: 0.0, t2: 0.26, hScale: 1.0, color: side === 'left' ? '#7c5344' : '#506478', trim: '#f1e3d3' },
      { t1: 0.26, t2: 0.50, hScale: 0.82, color: side === 'left' ? '#5d6b7a' : '#7b6250', trim: '#e2e8f0' },
      { t1: 0.50, t2: 0.70, hScale: 0.92, color: side === 'left' ? '#8c6954' : '#4a5a6a', trim: '#f8fafc' },
      { t1: 0.70, t2: 0.86, hScale: 0.72, color: side === 'left' ? '#525e6b' : '#6c5a4f', trim: '#cbd5e1' },
    ];

    for (const seg of segments) {
      const b1 = lerpPoint(baseOuter, vp, seg.t1);
      const b2 = lerpPoint(baseOuter, vp, seg.t2);
      const topAnchor = { x: roofOuter.x, y: vp.y - (vp.y - roofOuter.y) * seg.hScale };
      const r1 = lerpPoint(topAnchor, vp, seg.t1);
      const r2 = lerpPoint(topAnchor, vp, seg.t2);

      // Wall body
      ctx.fillStyle = seg.color;
      ctx.beginPath();
      ctx.moveTo(b1.x, b1.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.lineTo(r2.x, r2.y);
      ctx.lineTo(r1.x, r1.y);
      ctx.closePath();
      ctx.fill();

      // Strong architectural outlines (great for practicing VP finding!)
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Roof cornice line
      ctx.strokeStyle = seg.trim;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(r1.x, r1.y);
      ctx.lineTo(r2.x, r2.y);
      ctx.stroke();

      // Windows aligned to VP
      for (const floorT of [0.22, 0.48, 0.74]) {
        const wTop1 = lerpPoint(r1, b1, floorT - 0.08);
        const wBot1 = lerpPoint(r1, b1, floorT + 0.08);
        const wTop2 = lerpPoint(r2, b2, floorT - 0.08);
        const wBot2 = lerpPoint(r2, b2, floorT + 0.08);

        for (const col of [0.18, 0.56]) {
          const wtA = lerpPoint(wTop1, wTop2, col);
          const wtB = lerpPoint(wTop1, wTop2, col + 0.24);
          const wbA = lerpPoint(wBot1, wBot2, col);
          const wbB = lerpPoint(wBot1, wBot2, col + 0.24);

          ctx.fillStyle = floorT > 0.65 ? '#fde68a' : '#bae6fd';
          ctx.beginPath();
          ctx.moveTo(wtA.x, wtA.y);
          ctx.lineTo(wtB.x, wtB.y);
          ctx.lineTo(wbB.x, wbB.y);
          ctx.lineTo(wbA.x, wbA.y);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    }
  };

  drawFacade('left');
  drawFacade('right');

  // Distant silhouette at horizon
  ctx.fillStyle = '#334155';
  ctx.fillRect(545, vp.y - 36, 110, 36);

  return c;
}

function drawTwoPointCorner(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;

  // Notice: BOTH vanishing points lie OUTSIDE the photo frame — super realistic!
  const vp1 = { x: -160, y: 470 };
  const vp2 = { x: 1360, y: 470 };

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, vp1.y);
  sky.addColorStop(0, '#1e293b');
  sky.addColorStop(0.55, '#3b6d96');
  sky.addColorStop(1, '#f3d1a8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, vp1.y);

  // Ground
  ctx.fillStyle = '#3f4652';
  ctx.fillRect(0, vp1.y, W, H - vp1.y);

  // Corner building front edge
  const fTop = { x: 610, y: 120 };
  const fBot = { x: 610, y: 650 };

  // Left wing goes toward VP1
  const lTop = lerpPoint(fTop, vp1, 0.48);
  const lBot = lerpPoint(fBot, vp1, 0.48);

  // Right wing goes toward VP2
  const rTop = lerpPoint(fTop, vp2, 0.46);
  const rBot = lerpPoint(fBot, vp2, 0.46);

  // Sidewalk lines converging to VP1 and VP2
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  const curbCorner = { x: 610, y: 715 };
  ctx.beginPath();
  ctx.moveTo(curbCorner.x, curbCorner.y);
  ctx.lineTo(vp1.x, vp1.y);
  ctx.moveTo(curbCorner.x, curbCorner.y);
  ctx.lineTo(vp2.x, vp2.y);
  ctx.stroke();

  // Secondary buildings further down each street
  const l2Top = lerpPoint({ x: fTop.x, y: 210 }, vp1, 0.48);
  const l2EndTop = lerpPoint({ x: fTop.x, y: 210 }, vp1, 0.78);
  const l2EndBot = lerpPoint(fBot, vp1, 0.78);
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(lBot.x, lBot.y);
  ctx.lineTo(l2EndBot.x, l2EndBot.y);
  ctx.lineTo(l2EndTop.x, l2EndTop.y);
  ctx.lineTo(l2Top.x, l2Top.y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const r2Top = lerpPoint({ x: fTop.x, y: 195 }, vp2, 0.46);
  const r2EndTop = lerpPoint({ x: fTop.x, y: 195 }, vp2, 0.78);
  const r2EndBot = lerpPoint(fBot, vp2, 0.78);
  ctx.fillStyle = '#52525b';
  ctx.beginPath();
  ctx.moveTo(rBot.x, rBot.y);
  ctx.lineTo(r2EndBot.x, r2EndBot.y);
  ctx.lineTo(r2EndTop.x, r2EndTop.y);
  ctx.lineTo(r2Top.x, r2Top.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Main Corner Building — Left Face (sunlit)
  ctx.fillStyle = '#c27c5c';
  ctx.beginPath();
  ctx.moveTo(fTop.x, fTop.y);
  ctx.lineTo(lTop.x, lTop.y);
  ctx.lineTo(lBot.x, lBot.y);
  ctx.lineTo(fBot.x, fBot.y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Main Corner Building — Right Face (shadow side)
  ctx.fillStyle = '#7c4c3c';
  ctx.beginPath();
  ctx.moveTo(fTop.x, fTop.y);
  ctx.lineTo(rTop.x, rTop.y);
  ctx.lineTo(rBot.x, rBot.y);
  ctx.lineTo(fBot.x, fBot.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cornices + floor ledges on both faces
  const drawWallDetails = (
    topNear: Point,
    botNear: Point,
    topFar: Point,
    botFar: Point,
    winColor: string
  ) => {
    for (const row of [0.16, 0.42, 0.68]) {
      const a1 = lerpPoint(topNear, botNear, row);
      const a2 = lerpPoint(topFar, botFar, row);
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(a1.x, a1.y);
      ctx.lineTo(a2.x, a2.y);
      ctx.stroke();

      const wT1 = lerpPoint(topNear, botNear, row + 0.04);
      const wB1 = lerpPoint(topNear, botNear, row + 0.19);
      const wT2 = lerpPoint(topFar, botFar, row + 0.04);
      const wB2 = lerpPoint(topFar, botFar, row + 0.19);

      for (const col of [0.12, 0.42, 0.72]) {
        const p1 = lerpPoint(wT1, wT2, col);
        const p2 = lerpPoint(wT1, wT2, col + 0.18);
        const p3 = lerpPoint(wB1, wB2, col + 0.18);
        const p4 = lerpPoint(wB1, wB2, col);
        ctx.fillStyle = winColor;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  };

  drawWallDetails(fTop, fBot, lTop, lBot, '#dbeafe');
  drawWallDetails(fTop, fBot, rTop, rBot, '#93c5fd');

  // Corner highlight line
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(fTop.x, fTop.y);
  ctx.lineTo(fBot.x, fBot.y);
  ctx.stroke();

  return c;
}

function drawThreePointTower(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;

  const vp1 = { x: -240, y: 740 };
  const vp2 = { x: 1440, y: 740 };
  const vp3 = { x: 600, y: -260 };

  // Dramatic upward sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#0b1528');
  sky.addColorStop(0.6, '#1d4ed8');
  sky.addColorStop(1, '#7dd3fc');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Main skyscraper front vertical ridge converging up to VP3
  const fBot = { x: 600, y: 780 };
  const fTop = lerpPoint(fBot, vp3, 0.62);

  const lBot = lerpPoint(fBot, vp1, 0.36);
  const lTop = intersectLines(fTop, vp1, lBot, vp3) ?? lerpPoint(fTop, vp1, 0.36);

  const rBot = lerpPoint(fBot, vp2, 0.36);
  const rTop = intersectLines(fTop, vp2, rBot, vp3) ?? lerpPoint(fTop, vp2, 0.36);

  // Left glass face
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(fBot.x, fBot.y);
  ctx.lineTo(lBot.x, lBot.y);
  ctx.lineTo(lTop.x, lTop.y);
  ctx.lineTo(fTop.x, fTop.y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Right glass face
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(fBot.x, fBot.y);
  ctx.lineTo(rBot.x, rBot.y);
  ctx.lineTo(rTop.x, rTop.y);
  ctx.lineTo(fTop.x, fTop.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Floor lines converging to VP1 / VP2 and mullions converging to VP3
  const drawTowerGrid = (botNear: Point, topNear: Point, botFar: Point, topFar: Point, vpSide: Point) => {
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 9; i++) {
      const t = i / 10;
      const pNear = lerpPoint(botNear, topNear, t);
      const pFar = intersectLines(pNear, vpSide, botFar, topFar);
      if (pFar) {
        ctx.beginPath();
        ctx.moveTo(pNear.x, pNear.y);
        ctx.lineTo(pFar.x, pFar.y);
        ctx.stroke();
      }
    }
    for (let j = 1; j <= 4; j++) {
      const s = j / 5;
      const pB = lerpPoint(botNear, botFar, s);
      const pT = intersectLines(pB, vp3, topNear, topFar);
      if (pT) {
        ctx.beginPath();
        ctx.moveTo(pB.x, pB.y);
        ctx.lineTo(pT.x, pT.y);
        ctx.stroke();
      }
    }
  };

  drawTowerGrid(fBot, fTop, lBot, lTop, vp1);
  drawTowerGrid(fBot, fTop, rBot, rTop, vp2);

  return c;
}

function drawBlankSketchPaper(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f8f5ee';
  ctx.fillRect(0, 0, W, H);

  // Subtle dot grid
  ctx.fillStyle = 'rgba(100, 116, 139, 0.18)';
  for (let y = 40; y < H; y += 40) {
    for (let x = 40; x < W; x += 40) {
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.strokeStyle = 'rgba(100, 116, 139, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, W - 4, H - 4);
  return c;
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'sample-1pt-street',
    name: '一點透視：街道走廊',
    badge: '1點',
    description: '所有平行馬路同屋頂線都向正中一個消失點收束',
    recommendedMode: '1pt',
    trueHorizonY: 390,
    trueVP1: { x: 600, y: 390 },
    build: () => ({
      id: 'sample-1pt-street',
      name: '一點透視：街道走廊',
      width: W,
      height: H,
      element: drawOnePointStreet(),
    }),
  },
  {
    id: 'sample-2pt-corner',
    name: '兩點透視：街角大廈',
    badge: '2點',
    description: '左右牆面各自指向畫面外嘅 VP1 同 VP2，練習縮細畫布睇畫面外消失點！',
    recommendedMode: '2pt',
    trueHorizonY: 470,
    trueVP1: { x: -160, y: 470 },
    trueVP2: { x: 1360, y: 470 },
    build: () => ({
      id: 'sample-2pt-corner',
      name: '兩點透視：街角大廈',
      width: W,
      height: H,
      element: drawTwoPointCorner(),
    }),
  },
  {
    id: 'sample-3pt-tower',
    name: '三點透視：仰望高樓',
    badge: '3點',
    description: '低角度抬頭影大廈，連垂直線都會向天頂第三消失點 VP3 收束',
    recommendedMode: '3pt',
    trueHorizonY: 740,
    trueVP1: { x: -240, y: 740 },
    trueVP2: { x: 1440, y: 740 },
    trueVP3: { x: 600, y: -260 },
    build: () => ({
      id: 'sample-3pt-tower',
      name: '三點透視：仰望高樓',
      width: W,
      height: H,
      element: drawThreePointTower(),
    }),
  },
  {
    id: 'blank-paper',
    name: '空白畫紙（純練方塊）',
    badge: '畫紙',
    description: '唔用相片，直接喺畫紙上拖拉水平線、消失點同立體方塊練習',
    recommendedMode: '2pt',
    trueHorizonY: 360,
    trueVP1: { x: -120, y: 360 },
    trueVP2: { x: 1320, y: 360 },
    build: () => ({
      id: 'blank-paper',
      name: '空白畫紙（純練方塊）',
      width: W,
      height: H,
      element: drawBlankSketchPaper(),
      isBlankPaper: true,
    }),
  },
];
