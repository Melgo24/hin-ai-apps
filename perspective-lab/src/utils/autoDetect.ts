import { AutoDetectResult, GuideSegment, Point } from '../types/perspective';
import { computeVanishingPoint, intersectLines, pointToLineDist } from './geometry';

interface RawSegment {
  p1: Point;
  p2: Point;
  angle: number; // 0..PI
  length: number;
  strength: number;
}

/**
 * Pure client-side vanishing point & horizon detector.
 * Pipeline:
 * 1. Downscale to <= 360px
 * 2. Sobel edge gradient & orientation
 * 3. Connected edge-chain tracing with identical orientation bin -> PCA straight-line fit
 * 4. Filter out near-vertical & near-horizontal segments
 * 5. Pairwise intersection voting (RANSAC-style) for VP1 and optional VP2
 */
export function autoDetectPerspective(
  image: HTMLImageElement | HTMLCanvasElement,
  imgWidth: number,
  imgHeight: number
): AutoDetectResult {
  const maxDim = 360;
  const scale = Math.min(1, maxDim / Math.max(imgWidth, imgHeight));
  const w = Math.max(64, Math.round(imgWidth * scale));
  const h = Math.max(64, Math.round(imgHeight * scale));

  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const ctx = off.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    return fallbackDetection(imgWidth, imgHeight);
  }

  ctx.drawImage(image, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  // Grayscale buffer
  const gray = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const idx = i * 4;
    gray[i] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
  }

  // Sobel gradient
  const mag = new Float32Array(w * h);
  const ang = new Float32Array(w * h); // edge line tangent angle in [0, PI)
  let maxMag = 0;

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx =
        -gray[i - w - 1] + gray[i - w + 1]
        - 2 * gray[i - 1] + 2 * gray[i + 1]
        - gray[i + w - 1] + gray[i + w + 1];
      const gy =
        -gray[i - w - 1] - 2 * gray[i - w] - gray[i - w + 1]
        + gray[i + w - 1] + 2 * gray[i + w] + gray[i + w + 1];

      const m = Math.hypot(gx, gy);
      mag[i] = m;
      if (m > maxMag) maxMag = m;
      // Tangent direction is perpendicular to gradient
      let theta = Math.atan2(gy, gx) + Math.PI / 2;
      if (theta < 0) theta += Math.PI;
      if (theta >= Math.PI) theta -= Math.PI;
      ang[i] = theta;
    }
  }

  const threshold = Math.max(36, maxMag * 0.15);

  // Quantize tangent angle into 18 bins (10 deg each) and extract connected components
  const visited = new Uint8Array(w * h);
  const rawSegments: RawSegment[] = [];
  const queueX = new Int16Array(w * h);
  const queueY = new Int16Array(w * h);

  const angleDiff = (a: number, b: number) => {
    const d = Math.abs(a - b);
    return Math.min(d, Math.PI - d);
  };

  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const startIdx = y * w + x;
      if (visited[startIdx] || mag[startIdx] < threshold) continue;

      const seedAngle = ang[startIdx];
      let head = 0;
      let tail = 0;
      queueX[tail] = x;
      queueY[tail] = y;
      tail++;
      visited[startIdx] = 1;

      const pts: Point[] = [];
      let sumMag = 0;

      while (head < tail) {
        const cx = queueX[head];
        const cy = queueY[head];
        head++;
        const ci = cy * w + cx;
        pts.push({ x: cx, y: cy });
        sumMag += mag[ci];

        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = cx + dx;
            const ny = cy + dy;
            if (nx < 1 || nx >= w - 1 || ny < 1 || ny >= h - 1) continue;
            const ni = ny * w + nx;
            if (visited[ni] || mag[ni] < threshold * 0.78) continue;
            if (angleDiff(ang[ni], seedAngle) < (11 * Math.PI) / 180) {
              visited[ni] = 1;
              queueX[tail] = nx;
              queueY[tail] = ny;
              tail++;
            }
          }
        }
      }

      if (pts.length < 18) continue;

      // PCA line fit
      let mx = 0, my = 0;
      for (const p of pts) {
        mx += p.x;
        my += p.y;
      }
      mx /= pts.length;
      my /= pts.length;

      let sxx = 0, syy = 0, sxy = 0;
      for (const p of pts) {
        const dx = p.x - mx;
        const dy = p.y - my;
        sxx += dx * dx;
        syy += dy * dy;
        sxy += dx * dy;
      }

      const trace = sxx + syy;
      const det = sxx * syy - sxy * sxy;
      const disc = Math.sqrt(Math.max(0, (trace * trace) / 4 - det));
      const eig1 = trace / 2 + disc;
      const eig2 = Math.max(0.0001, trace / 2 - disc);

      // Must be elongated (straight line, not a blob)
      if (eig1 / eig2 < 18) continue;

      const dirAngle = 0.5 * Math.atan2(2 * sxy, sxx - syy);
      const ux = Math.cos(dirAngle);
      const uy = Math.sin(dirAngle);

      let minProj = Infinity;
      let maxProj = -Infinity;
      for (const p of pts) {
        const proj = (p.x - mx) * ux + (p.y - my) * uy;
        if (proj < minProj) minProj = proj;
        if (proj > maxProj) maxProj = proj;
      }

      const segLen = maxProj - minProj;
      if (segLen < Math.min(w, h) * 0.08) continue;

      const p1 = { x: (mx + ux * minProj) / scale, y: (my + uy * minProj) / scale };
      const p2 = { x: (mx + ux * maxProj) / scale, y: (my + uy * maxProj) / scale };

      let normAng = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      if (normAng < 0) normAng += Math.PI;

      rawSegments.push({
        p1,
        p2,
        angle: normAng,
        length: segLen / scale,
        strength: sumMag / pts.length,
      });
    }
  }

  // Filter out strictly vertical lines (within 8 deg of 90 deg) and strictly horizontal lines (within 3 deg of 0/180)
  const deg = (rad: number) => (rad * 180) / Math.PI;
  const perspectiveCandidates = rawSegments
    .filter((s) => {
      const a = deg(s.angle);
      const distToVert = Math.abs(a - 90);
      const distToHoriz = Math.min(a, 180 - a);
      return distToVert > 7 && distToHoriz > 2.5;
    })
    .sort((a, b) => b.length * b.strength - a.length * a.strength)
    .slice(0, 48);

  if (perspectiveCandidates.length < 3) {
    return fallbackDetection(imgWidth, imgHeight);
  }

  // Score candidate vanishing points formed by pairs of segments
  const maxBound = Math.max(imgWidth, imgHeight) * 3.2;
  const cx = imgWidth / 2;
  const cy = imgHeight / 2;

  const scoreVP = (vp: Point, pool: RawSegment[]) => {
    let score = 0;
    const inliers: RawSegment[] = [];
    for (const seg of pool) {
      const mid = { x: (seg.p1.x + seg.p2.x) / 2, y: (seg.p1.y + seg.p2.y) / 2 };
      const dMidToVP = Math.hypot(vp.x - mid.x, vp.y - mid.y);
      if (dMidToVP < 20) continue;
      // Angular error between segment direction and direction to VP
      const errDist = pointToLineDist(vp, seg.p1, seg.p2);
      const angErrRad = Math.atan2(errDist, dMidToVP);
      const angErrDeg = (angErrRad * 180) / Math.PI;
      if (angErrDeg < 2.8) {
        const wSeg = seg.length * (1 - angErrDeg / 3.2);
        score += wSeg;
        inliers.push(seg);
      }
    }
    return { score, inliers };
  };

  const findBestVP = (pool: RawSegment[], avoidVP?: Point) => {
    let bestScore = -1;
    let bestVP: Point | null = null;
    let bestInliers: RawSegment[] = [];

    for (let i = 0; i < pool.length; i++) {
      for (let j = i + 1; j < pool.length; j++) {
        // Require at least 8 deg difference between the two rays so intersection is stable
        const aDiff = Math.abs(pool[i].angle - pool[j].angle);
        const minDiff = Math.min(aDiff, Math.PI - aDiff);
        if (minDiff < (7 * Math.PI) / 180) continue;

        const inter = intersectLines(pool[i].p1, pool[i].p2, pool[j].p1, pool[j].p2);
        if (!inter) continue;
        if (Math.abs(inter.x - cx) > maxBound || Math.abs(inter.y - cy) > maxBound) continue;

        if (avoidVP) {
          const separation = Math.hypot(inter.x - avoidVP.x, inter.y - avoidVP.y);
          if (separation < imgWidth * 0.45) continue;
          // Prefer a second VP roughly along a reasonable horizon band (within 25 deg tilt)
          const slopeDeg = Math.abs((Math.atan2(inter.y - avoidVP.y, inter.x - avoidVP.x) * 180) / Math.PI);
          const tilt = Math.min(slopeDeg, 180 - slopeDeg);
          if (tilt > 22) continue;
        }

        const { score, inliers } = scoreVP(inter, pool);
        if (score > bestScore && inliers.length >= 2) {
          bestScore = score;
          bestVP = inter;
          bestInliers = inliers;
        }
      }
    }

    if (!bestVP) return null;

    // Refine with least squares over top inliers
    const refinedSegs: GuideSegment[] = bestInliers.slice(0, 6).map((s, idx) => ({
      id: `auto-${idx}`,
      vpId: 'vp1',
      p1: s.p1,
      p2: s.p2,
      auto: true,
    }));
    const refined = computeVanishingPoint(refinedSegs) ?? bestVP;
    return { vp: refined, inliers: bestInliers, score: bestScore };
  };

  const first = findBestVP(perspectiveCandidates);
  if (!first) {
    return fallbackDetection(imgWidth, imgHeight);
  }

  const remaining = perspectiveCandidates.filter((s) => !first.inliers.includes(s));
  const second = remaining.length >= 2 ? findBestVP(remaining, first.vp) : null;

  // Decide between 1pt and 2pt
  const isTwoPoint =
    second !== null &&
    second.inliers.length >= 2 &&
    second.score > first.score * 0.25 &&
    Math.hypot(second.vp.x - first.vp.x, second.vp.y - first.vp.y) > imgWidth * 0.55;

  if (isTwoPoint && second) {
    // Order left = vp1, right = vp2
    const leftFirst = first.vp.x <= second.vp.x;
    const vp1Obj = leftFirst ? first : second;
    const vp2Obj = leftFirst ? second : first;

    const dx = vp2Obj.vp.x - vp1Obj.vp.x;
    const dy = vp2Obj.vp.y - vp1Obj.vp.y;
    const angleDeg = Math.max(-18, Math.min(18, (Math.atan2(dy, dx) * 180) / Math.PI));
    const horizonY = vp1Obj.vp.y + ((imgWidth / 2 - vp1Obj.vp.x) / (dx || 1)) * dy;

    const segs1: GuideSegment[] = vp1Obj.inliers.slice(0, 4).map((s, idx) => ({
      id: `auto-vp1-${Date.now()}-${idx}`,
      vpId: 'vp1',
      p1: s.p1,
      p2: s.p2,
      auto: true,
    }));
    const segs2: GuideSegment[] = vp2Obj.inliers.slice(0, 4).map((s, idx) => ({
      id: `auto-vp2-${Date.now()}-${idx}`,
      vpId: 'vp2',
      p1: s.p1,
      p2: s.p2,
      auto: true,
    }));

    return {
      perspectiveType: '2pt',
      vp1: vp1Obj.vp,
      vp2: vp2Obj.vp,
      horizonY,
      horizonAngleDeg: Math.abs(angleDeg) < 1.5 ? 0 : Number(angleDeg.toFixed(1)),
      segments: [...segs1, ...segs2],
      summary: `已自動偵測到兩組收束結構線（共 ${segs1.length + segs2.length} 條），估算為「兩點透視」並已對齊水平線！你可以直接拖拉線頭微調。`,
    };
  }

  const segs1: GuideSegment[] = first.inliers.slice(0, 5).map((s, idx) => ({
    id: `auto-vp1-${Date.now()}-${idx}`,
    vpId: 'vp1',
    p1: s.p1,
    p2: s.p2,
    auto: true,
  }));

  return {
    perspectiveType: '1pt',
    vp1: first.vp,
    horizonY: first.vp.y,
    horizonAngleDeg: 0,
    segments: segs1,
    summary: `已自動偵測到 ${segs1.length} 條收束直線，估算為「一點透視」，水平線已穿過主消失點。你可隨時拖拉線段端點微調！`,
  };
}

function fallbackDetection(imgWidth: number, imgHeight: number): AutoDetectResult {
  return {
    perspectiveType: '1pt',
    vp1: { x: imgWidth * 0.5, y: imgHeight * 0.48 },
    horizonY: imgHeight * 0.48,
    horizonAngleDeg: 0,
    segments: [],
    summary: '呢張相片嘅清晰建築直線較少，已先放好預設水平線同中心消失點，建議用「搵消失點」工具沿相中邊緣手動拉 2 條線！',
  };
}
