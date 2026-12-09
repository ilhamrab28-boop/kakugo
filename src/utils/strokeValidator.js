const CANVAS_SIZE = 280;
const KVG_VIEWBOX = 109;
const SCALE = CANVAS_SIZE / KVG_VIEWBOX;
const SAMPLE_COUNT = 18;

/**
 * Sample N equidistant points along a KanjiVG SVG path string ("M...c...")
 * scaled into 280x280 canvas space using the browser's native SVGPathElement geometry engine.
 */
export function sampleSvgPath(dString, numSamples = SAMPLE_COUNT) {
  if (typeof document === 'undefined' || !dString) return [];
  const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  pathEl.setAttribute('d', dString);
  const totalLen = pathEl.getTotalLength();
  if (!totalLen || totalLen <= 0) return [];

  const pts = [];
  for (let i = 0; i < numSamples; i++) {
    const t = numSamples === 1 ? 0 : (i / (numSamples - 1)) * totalLen;
    const p = pathEl.getPointAtLength(t);
    pts.push({ x: p.x * SCALE, y: p.y * SCALE });
  }
  return pts;
}

/**
 * Compute polyline arc length and resample user's drawn stroke to N equidistant points.
 */
export function resampleUserStroke(rawPts, numSamples = SAMPLE_COUNT) {
  if (!rawPts || rawPts.length < 2) return { points: [], length: 0 };

  const cumDist = [0];
  for (let i = 1; i < rawPts.length; i++) {
    const dx = rawPts[i].x - rawPts[i - 1].x;
    const dy = rawPts[i].y - rawPts[i - 1].y;
    cumDist.push(cumDist[i - 1] + Math.hypot(dx, dy));
  }
  const totalLen = cumDist[cumDist.length - 1];
  if (totalLen < 1) return { points: [], length: totalLen };

  const sampled = [];
  let segIdx = 0;
  for (let i = 0; i < numSamples; i++) {
    const target = (i / (numSamples - 1)) * totalLen;
    while (segIdx < cumDist.length - 2 && cumDist[segIdx + 1] < target) {
      segIdx++;
    }
    const segStart = cumDist[segIdx];
    const segEnd = cumDist[segIdx + 1];
    const span = segEnd - segStart || 1;
    const alpha = Math.max(0, Math.min(1, (target - segStart) / span));
    sampled.push({
      x: rawPts[segIdx].x + alpha * (rawPts[segIdx + 1].x - rawPts[segIdx].x),
      y: rawPts[segIdx].y + alpha * (rawPts[segIdx + 1].y - rawPts[segIdx].y)
    });
  }

  return { points: sampled, length: totalLen };
}

/**
 * Validate a single user stroke against expected KanjiVG stroke #strokeIdx.
 * Checks:
 * 1. Minimum length (ignores accidental taps)
 * 2. Trajectory tangent cosine similarity (catches backwards strokes like bottom->top or right->left)
 * 3. Start-point & full-curve proximity in 280x280 Genkō Yōshi space
 */
export function evaluateKanjiStroke(rawUserPts, expectedSvgPath, strokeIdx) {
  const { points: uPts, length: uLen } = resampleUserStroke(rawUserPts);
  if (uLen < 12 || uPts.length < SAMPLE_COUNT) {
    return {
      valid: false,
      reason: 'too-short',
      score: 0,
      message: 'Tarikan terlalu pendek—goreskan garis dengan mantap di dalam kotak.'
    };
  }

  const ePts = sampleSvgPath(expectedSvgPath);
  if (ePts.length < SAMPLE_COUNT) {
    return { valid: true, score: 90, message: 'Goresan diterima.' };
  }

  // 1. Mean segment direction cosine along arc length
  let cosSum = 0;
  let validSegs = 0;
  for (let i = 0; i < SAMPLE_COUNT - 1; i++) {
    const udx = uPts[i + 1].x - uPts[i].x;
    const udy = uPts[i + 1].y - uPts[i].y;
    const edx = ePts[i + 1].x - ePts[i].x;
    const edy = ePts[i + 1].y - ePts[i].y;
    const uMag = Math.hypot(udx, udy);
    const eMag = Math.hypot(edx, edy);
    if (uMag > 0.2 && eMag > 0.2) {
      cosSum += (udx * edx + udy * edy) / (uMag * eMag);
      validSegs++;
    }
  }
  const meanDirCos = validSegs > 0 ? cosSum / validSegs : 1;

  // 2. Absolute positional distance & translation-normalized shape distance
  const startDist = Math.hypot(uPts[0].x - ePts[0].x, uPts[0].y - ePts[0].y);
  let meanPosDist = 0;
  for (let i = 0; i < SAMPLE_COUNT; i++) {
    meanPosDist += Math.hypot(uPts[i].x - ePts[i].x, uPts[i].y - ePts[i].y);
  }
  meanPosDist /= SAMPLE_COUNT;

  // Centroid-aligned shape error (forgiving when user writes slightly centered/smaller in Stage 2/3!)
  const uCx = uPts.reduce((s, p) => s + p.x, 0) / SAMPLE_COUNT;
  const uCy = uPts.reduce((s, p) => s + p.y, 0) / SAMPLE_COUNT;
  const eCx = ePts.reduce((s, p) => s + p.x, 0) / SAMPLE_COUNT;
  const eCy = ePts.reduce((s, p) => s + p.y, 0) / SAMPLE_COUNT;

  let shapeDist = 0;
  for (let i = 0; i < SAMPLE_COUNT; i++) {
    shapeDist += Math.hypot((uPts[i].x - uCx) - (ePts[i].x - eCx), (uPts[i].y - uCy) - (ePts[i].y - eCy));
  }
  shapeDist /= SAMPLE_COUNT;

  if (meanDirCos < 0.12) {
    return {
      valid: false,
      reason: 'wrong-direction',
      score: 0,
      message: `Arah goresan ke-${strokeIdx + 1} terbalik! Perhatikan titik awal & urutan Kakijun (atas→bawah, kiri→kanan).`
    };
  }

  if (startDist > 92 || (meanPosDist > 78 && shapeDist > 42)) {
    return {
      valid: false,
      reason: 'wrong-position',
      score: 0,
      message: `Urutan/posisi goresan ke-${strokeIdx + 1} kurang tepat. Ikuti petunjuk goresan aktif.`
    };
  }

  // Score calculation (70..100 for valid strokes)
  const dirFactor = Math.max(0, Math.min(1, (meanDirCos - 0.1) / 0.85));
  const posFactor = Math.max(0, Math.min(1, 1 - meanPosDist / 95));
  const score = Math.round(68 + 18 * dirFactor + 14 * posFactor);

  return {
    valid: true,
    score: Math.min(100, Math.max(70, score)),
    message: `Goresan ${strokeIdx + 1} tepat (${score}%)`
  };
}
