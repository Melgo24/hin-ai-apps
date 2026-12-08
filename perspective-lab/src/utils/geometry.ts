import type {
  GuideSegment,
  HorizonState,
  PerspectiveBoxState,
  PerspectiveType,
  Point,
  VanishingPoint,
  VPId,
  VPVerificationResult,
} from '../types/perspective';

export function dist(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function lerpPoint(a: Point, b: Point, t: number): Point {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

/**
 * Intersect two infinite lines (a1-a2) and (b1-b2).
 * Returns null if nearly parallel.
 */
export function intersectLines(a1: Point, a2: Point, b1: Point, b2: Point): Point | null {
  const x1 = a1.x, y1 = a1.y;
  const x2 = a2.x, y2 = a2.y;
  const x3 = b1.x, y3 = b1.y;
  const x4 = b2.x, y4 = b2.y;

  const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(denom) < 1e-6) return null;

  const det1 = x1 * y2 - y1 * x2;
  const det2 = x3 * y4 - y3 * x4;
  return {
    x: (det1 * (x3 - x4) - (x1 - x2) * det2) / denom,
    y: (det1 * (y3 - y4) - (y1 - y2) * det2) / denom,
  };
}

/**
 * Least-squares vanishing point solver for >= 2 line segments.
 * Minimizes sum of squared perpendicular distances to all lines.
 */
export function computeVanishingPoint(segments: GuideSegment[]): Point | null {
  if (segments.length < 2) return null;

  if (segments.length === 2) {
    return intersectLines(segments[0].p1, segments[0].p2, segments[1].p1, segments[1].p2);
  }

  let sAA = 0;
  let sAB = 0;
  let sBB = 0;
  let sAC = 0;
  let sBC = 0;

  for (const seg of segments) {
    const dx = seg.p2.x - seg.p1.x;
    const dy = seg.p2.y - seg.p1.y;
    const len = Math.hypot(dx, dy);
    if (len < 2) continue;

    // Unit normal (a, b) such that a*x + b*y = c
    const a = -dy / len;
    const b = dx / len;
    const c = a * seg.p1.x + b * seg.p1.y;
    // Weight longer lines more strongly
    const w = Math.min(len / 80, 4);

    sAA += w * a * a;
    sAB += w * a * b;
    sBB += w * b * b;
    sAC += w * a * c;
    sBC += w * b * c;
  }

  const det = sAA * sBB - sAB * sAB;
  if (Math.abs(det) < 1e-6) return null;

  return {
    x: (sBB * sAC - sAB * sBC) / det,
    y: (sAA * sBC - sAB * sAC) / det,
  };
}

/**
 * Distance from point P to segment AB.
 */
export function pointToSegmentDist(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return dist(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return dist(p, { x: a.x + t * dx, y: a.y + t * dy });
}

/**
 * Distance from point P to infinite line AB.
 */
export function pointToLineDist(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return dist(p, a);
  return Math.abs(dy * p.x - dx * p.y + b.x * a.y - b.y * a.x) / len;
}

/**
 * Get the Y value on the horizon line at any X coordinate.
 */
export function getHorizonYAtX(horizon: HorizonState, x: number, imageWidth: number): number {
  const cx = imageWidth / 2;
  const rad = (horizon.angleDeg * Math.PI) / 180;
  return horizon.y + Math.tan(rad) * (x - cx);
}

/**
 * Project a point onto the horizon line (preserving x if horizontal, or closest point on line).
 */
export function projectOntoHorizon(p: Point, horizon: HorizonState, imageWidth: number): Point {
  const cx = imageWidth / 2;
  const rad = (horizon.angleDeg * Math.PI) / 180;
  const dirX = Math.cos(rad);
  const dirY = Math.sin(rad);
  const relX = p.x - cx;
  const relY = p.y - horizon.y;
  const proj = relX * dirX + relY * dirY;
  return {
    x: cx + proj * dirX,
    y: horizon.y + proj * dirY,
  };
}

/**
 * Unit perpendicular vector to the horizon (pointing "down" in canvas space).
 */
export function getHorizonDownNormal(horizon: HorizonState): Point {
  const rad = (horizon.angleDeg * Math.PI) / 180;
  return {
    x: -Math.sin(rad),
    y: Math.cos(rad),
  };
}

export interface ComputedBoxGeometry {
  mode: PerspectiveType;
  valid: boolean;
  // 8 corners
  // Front face/edge: fTop, fBot (in 1pt: fTL, fTR, fBL, fBR)
  corners: {
    fTL: Point;
    fTR: Point;
    fBL: Point;
    fBR: Point;
    bTL: Point;
    bTR: Point;
    bBL: Point;
    bBR: Point;
  };
  // For 2pt / 3pt educational labelling (front vertical edge -> left/right/back)
  twoPtCorners?: {
    fTop: Point;
    fBot: Point;
    lTop: Point;
    lBot: Point;
    rTop: Point;
    rBot: Point;
    bTop: Point;
    bBot: Point;
  };
  viewRelation: 'above' | 'eye-level' | 'below';
  visibleFaces: {
    top: boolean;
    bottom: boolean;
    left: boolean;
    right: boolean;
    front: boolean;
  };
}

/**
 * Computes exact projective vertices of a 1pt, 2pt, or 3pt perspective box.
 */
export function computePerspectiveBox(
  box: PerspectiveBoxState,
  mode: PerspectiveType,
  vps: Record<VPId, VanishingPoint>,
  horizon: HorizonState,
  imageWidth: number
): ComputedBoxGeometry {
  const horizonAtBox = getHorizonYAtX(horizon, box.x, imageWidth);
  const halfH = box.height / 2;
  const topY = box.y - halfH;
  const botY = box.y + halfH;

  let viewRelation: 'above' | 'eye-level' | 'below' = 'eye-level';
  if (botY < horizonAtBox - 6) {
    viewRelation = 'above';
  } else if (topY > horizonAtBox + 6) {
    viewRelation = 'below';
  }

  const down = getHorizonDownNormal(horizon);
  const right = { x: down.y, y: -down.x };

  if (mode === '1pt') {
    const vp = vps.vp1;
    const hw = box.width1pt / 2;
    const hh = box.height / 2;

    const fTL = { x: box.x - right.x * hw - down.x * hh, y: box.y - right.y * hw - down.y * hh };
    const fTR = { x: box.x + right.x * hw - down.x * hh, y: box.y + right.y * hw - down.y * hh };
    const fBL = { x: box.x - right.x * hw + down.x * hh, y: box.y - right.y * hw + down.y * hh };
    const fBR = { x: box.x + right.x * hw + down.x * hh, y: box.y + right.y * hw + down.y * hh };

    const t = Math.max(0.1, Math.min(0.75, box.depthRatio));
    const bTL = lerpPoint(fTL, vp, t);
    const bTR = lerpPoint(fTR, vp, t);
    const bBL = lerpPoint(fBL, vp, t);
    const bBR = lerpPoint(fBR, vp, t);

    return {
      mode,
      valid: true,
      corners: { fTL, fTR, fBL, fBR, bTL, bTR, bBL, bBR },
      viewRelation,
      visibleFaces: {
        front: true,
        top: viewRelation === 'below',
        bottom: viewRelation === 'above',
        left: box.x - hw > vp.x + 4,
        right: box.x + hw < vp.x - 4,
      },
    };
  }

  // 2pt or 3pt
  const vp1 = vps.vp1;
  const vp2 = vps.vp2;
  const vp3 = vps.vp3;

  let fTop: Point;
  let fBot: Point;

  if (mode === '3pt') {
    // Front edge aligns with ray toward VP3
    const vx = vp3.x - box.x;
    const vy = vp3.y - box.y;
    const vLen = Math.hypot(vx, vy) || 1;
    // Ensure fTop is visually higher (smaller y) than fBot
    let ux = vx / vLen;
    let uy = vy / vLen;
    if (uy < 0) {
      ux = -ux;
      uy = -uy;
    }
    fTop = { x: box.x - ux * halfH, y: box.y - uy * halfH };
    fBot = { x: box.x + ux * halfH, y: box.y + uy * halfH };
  } else {
    fTop = { x: box.x - down.x * halfH, y: box.y - down.y * halfH };
    fBot = { x: box.x + down.x * halfH, y: box.y + down.y * halfH };
  }

  const lt = Math.max(0.08, Math.min(0.65, box.leftRatio));
  const rt = Math.max(0.08, Math.min(0.65, box.rightRatio));

  const lTop = lerpPoint(fTop, vp1, lt);
  const rTop = lerpPoint(fTop, vp2, rt);

  let lBot: Point;
  let rBot: Point;

  if (mode === '3pt') {
    lBot = intersectLines(lTop, vp3, fBot, vp1) ?? lerpPoint(fBot, vp1, lt);
    rBot = intersectLines(rTop, vp3, fBot, vp2) ?? lerpPoint(fBot, vp2, rt);
  } else {
    // Vertical edge parallel to front edge (perpendicular to horizon)
    const lTopDown = { x: lTop.x + down.x * 100, y: lTop.y + down.y * 100 };
    const rTopDown = { x: rTop.x + down.x * 100, y: rTop.y + down.y * 100 };
    lBot = intersectLines(lTop, lTopDown, fBot, vp1) ?? lerpPoint(fBot, vp1, lt);
    rBot = intersectLines(rTop, rTopDown, fBot, vp2) ?? lerpPoint(fBot, vp2, rt);
  }

  const bTop = intersectLines(lTop, vp2, rTop, vp1);
  const bBot = intersectLines(lBot, vp2, rBot, vp1);

  const valid = Boolean(bTop && bBot);
  const safeBTop = bTop ?? { x: (lTop.x + rTop.x) / 2, y: (lTop.y + rTop.y) / 2 };
  const safeBBot = bBot ?? { x: (lBot.x + rBot.x) / 2, y: (lBot.y + rBot.y) / 2 };

  return {
    mode,
    valid,
    corners: {
      fTL: lTop,
      fTR: rTop,
      fBL: lBot,
      fBR: rBot,
      bTL: fTop,
      bTR: safeBTop,
      bBL: fBot,
      bBR: safeBBot,
    },
    twoPtCorners: {
      fTop,
      fBot,
      lTop,
      lBot,
      rTop,
      rBot,
      bTop: safeBTop,
      bBot: safeBBot,
    },
    viewRelation,
    visibleFaces: {
      front: false,
      left: true,
      right: true,
      top: viewRelation === 'below',
      bottom: viewRelation === 'above',
    },
  };
}

/**
 * Clamp/extend a line from point A through point B to a huge radius so it spans the viewport.
 */
export function extendRay(origin: Point, through: Point, length = 12000): Point {
  const dx = through.x - origin.x;
  const dy = through.y - origin.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-5) return { x: origin.x + length, y: origin.y };
  return {
    x: origin.x + (dx / len) * length,
    y: origin.y + (dy / len) * length,
  };
}

/**
 * Evaluate how trustworthy a Vanishing Point is based on the user's drawn GuideSegments.
 * Designed specifically to give beginners clear, plain-Cantonese feedback.
 */
export function evaluateVPVerification(
  vpId: VPId,
  vpLabel: string,
  vpPos: Point,
  allSegments: GuideSegment[],
  imageWidth: number,
  imageHeight: number
): VPVerificationResult {
  const segs = allSegments.filter((s) => s.vpId === vpId);
  const diag = Math.hypot(imageWidth, imageHeight) || 1000;
  const minGoodLen = diag * 0.085; // ~120px on a 1200x800 photo

  const shortSegmentIds = segs
    .filter((s) => dist(s.p1, s.p2) < minGoodLen)
    .map((s) => s.id);

  if (segs.length === 0) {
    return {
      vpId,
      level: 'empty',
      badgeText: '未開始',
      headline: `搵 ${vpLabel}：未畫參考線`,
      advice: `喺相入面搵一條「真正筆直」嘅邊（例如屋頂橫樑、窗框、門頂、長凳邊），用手指拉出第 1 條線（盡量拉長少少更準！）。`,
      segmentCount: 0,
      maxAngularErrorDeg: 0,
      meanAngularErrorDeg: 0,
      angleSpreadDeg: 0,
      errorRadiusPx: 0,
      shortSegmentIds: [],
      outlierSegmentId: null,
      outlierErrorDeg: 0,
      hasCollinearWarning: false,
    };
  }

  if (segs.length === 1) {
    const isShort = shortSegmentIds.length > 0;
    return {
      vpId,
      level: 'need-second',
      badgeText: '1 / 3 條線',
      headline: `已畫 1 條線，需要再拉多條平行邊`,
      advice: isShort
        ? `呢條線有少少短（建議拉長啲），跟住去「另一邊／唔同高度」搵第 2 條現實中平行嘅直邊拉線！`
        : `好好！跟住去「另一邊／唔同高度」（例如上面畫咗屋簷，下面畫長凳或地板直邊）拉第 2 條平行線。`,
      segmentCount: 1,
      maxAngularErrorDeg: 0,
      meanAngularErrorDeg: 0,
      angleSpreadDeg: 0,
      errorRadiusPx: 0,
      shortSegmentIds,
      outlierSegmentId: null,
      outlierErrorDeg: 0,
      hasCollinearWarning: false,
    };
  }

  // Compute pairwise max angle spread among segments (in [0, 90] deg)
  const angles = segs.map((s) => {
    let a = (Math.atan2(s.p2.y - s.p1.y, s.p2.x - s.p1.x) * 180) / Math.PI;
    if (a < 0) a += 180;
    return a;
  });

  let maxSpread = 0;
  for (let i = 0; i < angles.length; i++) {
    for (let j = i + 1; j < angles.length; j++) {
      const d = Math.abs(angles[i] - angles[j]);
      const diff = Math.min(d, 180 - d);
      if (diff > maxSpread) maxSpread = diff;
    }
  }

  const hasCollinearWarning = maxSpread < 10;

  if (segs.length === 2) {
    if (hasCollinearWarning) {
      return {
        vpId,
        level: 'poor',
        badgeText: '⚠️ 夾角太窄',
        headline: `2 條線太接近同一條邊（夾角只得 ${maxSpread.toFixed(1)}°）`,
        advice: `兩條幾乎重疊／同方向嘅線好易令交點飛到好遠！請去畫面「另一邊或唔同高度」搵一條明顯唔同斜度、但現實平行嘅直邊再拉。`,
        segmentCount: 2,
        maxAngularErrorDeg: 0,
        meanAngularErrorDeg: 0,
        angleSpreadDeg: Number(maxSpread.toFixed(1)),
        errorRadiusPx: diag * 0.06,
        shortSegmentIds,
        outlierSegmentId: null,
        outlierErrorDeg: 0,
        hasCollinearWarning: true,
      };
    }

    return {
      vpId,
      level: 'unverified',
      badgeText: '🟡 未驗證（2/3）',
      headline: `已計出初步交點，但未驗證準唔準！`,
      advice:
        shortSegmentIds.length > 0
          ? `任何 2 條線都一定會相交！請先將標住「太短」嘅線拉長啲，再喺唔同高度搵「第 3 條」平行直邊拉線，睇下佢係咪一樣射中 ${vpLabel}！`
          : `記住：任何 2 條線都一定會相交，未代表搵得啱！請喺「唔同高度／位置」搵第 3 條現實平行嘅直邊拉線做驗證。`,
      segmentCount: 2,
      maxAngularErrorDeg: 0,
      meanAngularErrorDeg: 0,
      angleSpreadDeg: Number(maxSpread.toFixed(1)),
      errorRadiusPx: diag * 0.032,
      shortSegmentIds,
      outlierSegmentId: null,
      outlierErrorDeg: 0,
      hasCollinearWarning: false,
    };
  }

  // >= 3 segments: TRUE geometric verification!
  // Compute angular deviation of each segment toward the solved VP, AND leave-one-out check to spot the true outlier!
  const segErrors = segs.map((s) => {
    const mid = { x: (s.p1.x + s.p2.x) / 2, y: (s.p1.y + s.p2.y) / 2 };
    const perp = pointToLineDist(vpPos, s.p1, s.p2);
    const dMid = Math.max(10, dist(mid, vpPos));
    const angErrDeg = (Math.atan2(perp, dMid) * 180) / Math.PI;
    return { seg: s, perp, angErrDeg };
  });

  // Leave-one-out check: removing which single segment makes the remaining segments converge tightest?
  let worstSegId: string | null = null;
  let worstErrDeg = 0;

  if (segs.length >= 3) {
    let bestResidual = Infinity;
    let candidateId: string | null = null;
    for (let i = 0; i < segs.length; i++) {
      const others = segs.filter((_, idx) => idx !== i);
      const otherVP = computeVanishingPoint(others);
      if (!otherVP) continue;
      // Measure how far segment i deviates from the VP formed by the OTHER lines
      const s = segs[i];
      const mid = { x: (s.p1.x + s.p2.x) / 2, y: (s.p1.y + s.p2.y) / 2 };
      const errToOther = (Math.atan2(pointToLineDist(otherVP, s.p1, s.p2), Math.max(10, dist(mid, otherVP))) * 180) / Math.PI;

      // Also check how tightly the remaining lines agree among themselves
      let internalErr = 0;
      for (const o of others) {
        const om = { x: (o.p1.x + o.p2.x) / 2, y: (o.p1.y + o.p2.y) / 2 };
        internalErr += (Math.atan2(pointToLineDist(otherVP, o.p1, o.p2), Math.max(10, dist(om, otherVP))) * 180) / Math.PI;
      }
      const score = internalErr / others.length - errToOther * 0.15;
      if (score < bestResidual) {
        bestResidual = score;
        candidateId = s.id;
      }
    }

    // Fallback to max angular error to full solved VP
    const sortedByErr = [...segErrors].sort((a, b) => b.angErrDeg - a.angErrDeg);
    const topErr = sortedByErr[0];
    worstSegId = candidateId ?? topErr.seg.id;
    worstErrDeg = topErr.angErrDeg;
  }

  const maxAngularErrorDeg = Math.max(...segErrors.map((e) => e.angErrDeg));
  const meanAngularErrorDeg =
    segErrors.reduce((acc, e) => acc + e.angErrDeg, 0) / segErrors.length;
  const rmsPerpPx = Math.sqrt(
    segErrors.reduce((acc, e) => acc + e.perp * e.perp, 0) / segErrors.length
  );
  const errorRadiusPx = Math.max(14, Math.min(diag * 0.18, rmsPerpPx * 1.35));

  if (hasCollinearWarning) {
    return {
      vpId,
      level: 'poor',
      badgeText: '🔴 夾角太窄',
      headline: `幾條線幾乎排喺同一邊（夾角只得 ${maxSpread.toFixed(1)}°）`,
      advice: `咁樣交點好唔穩定！請喺相片「另一側／唔同高度」揀一條斜度明顯唔同嘅平行邊拉線。`,
      segmentCount: segs.length,
      maxAngularErrorDeg: Number(maxAngularErrorDeg.toFixed(1)),
      meanAngularErrorDeg: Number(meanAngularErrorDeg.toFixed(1)),
      angleSpreadDeg: Number(maxSpread.toFixed(1)),
      errorRadiusPx,
      shortSegmentIds,
      outlierSegmentId: worstSegId,
      outlierErrorDeg: Number(worstErrDeg.toFixed(1)),
      hasCollinearWarning: true,
    };
  }

  if (maxAngularErrorDeg <= 1.8 && shortSegmentIds.length === 0) {
    return {
      vpId,
      level: 'good',
      badgeText: `🟢 驗證通過（誤差 ${meanAngularErrorDeg.toFixed(1)}°）`,
      headline: `好準！${segs.length} 條唔同位置嘅線都精準射入 ${vpLabel}！`,
      advice: `呢個消失點好可信！而家可以按「設定 → 固定水平線位置」，再切去「拉延伸線」或「立體方塊」練畫立體。`,
      segmentCount: segs.length,
      maxAngularErrorDeg: Number(maxAngularErrorDeg.toFixed(1)),
      meanAngularErrorDeg: Number(meanAngularErrorDeg.toFixed(1)),
      angleSpreadDeg: Number(maxSpread.toFixed(1)),
      errorRadiusPx,
      shortSegmentIds,
      outlierSegmentId: null,
      outlierErrorDeg: Number(worstErrDeg.toFixed(1)),
      hasCollinearWarning: false,
    };
  }

  if (maxAngularErrorDeg <= 3.8) {
    return {
      vpId,
      level: 'fair',
      badgeText: `🟡 大致接近（偏差 ${maxAngularErrorDeg.toFixed(1)}°）`,
      headline: `${segs.length} 條線大致收束，但仲有少少誤差`,
      advice:
        shortSegmentIds.length > 0
          ? `見到有線標住「太短」或「偏咗」，試下拖拉橙色標記嗰條線嘅端點對齊直邊並拉長啲，誤差圈會即時縮細！`
          : `試下微調畫面上標住「⚠️ 偏咗」嗰條線嘅白點去緊貼實物直邊，直到誤差圈縮細變綠色！`,
      segmentCount: segs.length,
      maxAngularErrorDeg: Number(maxAngularErrorDeg.toFixed(1)),
      meanAngularErrorDeg: Number(meanAngularErrorDeg.toFixed(1)),
      angleSpreadDeg: Number(maxSpread.toFixed(1)),
      errorRadiusPx,
      shortSegmentIds,
      outlierSegmentId: worstSegId,
      outlierErrorDeg: Number(worstErrDeg.toFixed(1)),
      hasCollinearWarning: false,
    };
  }

  return {
    vpId,
    level: 'poor',
    badgeText: `🔴 未通過（偏差 ${maxAngularErrorDeg.toFixed(1)}°）`,
    headline: `呢 ${segs.length} 條線交唔埋同一點，好可能揀錯咗線！`,
    advice: `畫面上橙紅標住「⚠️ 唔夾」嗰條線，好可能係彎路、或者現實中同其他線唔平行！可以直接撳下面「刪走最唔夾嗰條線」，再另揀一條真正筆直嘅邊重拉。`,
    segmentCount: segs.length,
    maxAngularErrorDeg: Number(maxAngularErrorDeg.toFixed(1)),
    meanAngularErrorDeg: Number(meanAngularErrorDeg.toFixed(1)),
    angleSpreadDeg: Number(maxSpread.toFixed(1)),
    errorRadiusPx,
    shortSegmentIds,
    outlierSegmentId: worstSegId,
    outlierErrorDeg: Number(worstErrDeg.toFixed(1)),
    hasCollinearWarning: false,
  };
}
