// Frame-based 2D gaze manifold built directly from inspected frames 01..40 (0-based 0..39)
// Atlas layout: 8 columns x 5 rows, 360x640 per cell (exact 1:2 proportional scale of 720x1280 source)

export const ATLAS_CONFIG = {
  atlasUrl: '/assets/avatar-atlas.webp',
  metaUrl: '/assets/avatar-atlas.json',
  cols: 8,
  rows: 5,
  cellW: 360,
  cellH: 640,
  frameCount: 40,
};

// Continuous non-blinking gaze tracks ordered from Left (-1) -> Center (0) -> Right (+1)
const TOP_TRACK = [7, 6, 5, 4, 3, 0, 10, 11, 12, 13, 14];
const MID_TRACK = [32, 33, 35, 36, 0, 25, 24, 23, 18];
const BOT_TRACK = [29, 30, 31, 28, 27, 26, 23, 22, 21, 20, 19];

// Center idle natural blink sequence (eyelids softly dip on frame 03 / index 2 without moving head)
const BLINK_FRAMES = [0, 1, 0];

function drawCell(ctx, img, frameIdx, alpha) {
  if (alpha <= 0.005) return;
  const clamped = Math.max(0, Math.min(ATLAS_CONFIG.frameCount - 1, frameIdx));
  const col = clamped % ATLAS_CONFIG.cols;
  const row = Math.floor(clamped / ATLAS_CONFIG.cols);
  ctx.globalAlpha = alpha;
  ctx.drawImage(
    img,
    col * ATLAS_CONFIG.cellW,
    row * ATLAS_CONFIG.cellH,
    ATLAS_CONFIG.cellW,
    ATLAS_CONFIG.cellH,
    0,
    0,
    ATLAS_CONFIG.cellW,
    ATLAS_CONFIG.cellH
  );
}

function smoothstep01(x) {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
}

function sampleTrack(track, nx) {
  const t = Math.max(0, Math.min(1, (nx + 1) * 0.5));
  const pos = t * (track.length - 1);
  const idxA = Math.floor(pos);
  const idxB = Math.min(track.length - 1, idxA + 1);
  const rawFrac = pos - idxA;
  // Wide smooth crossfade between adjacent poses eliminates step-stalls while
  // preserving 100% crisp settled poses at exact corners, cardinals, and center.
  const frac = smoothstep01((rawFrac - 0.16) / 0.68);
  return { frameA: track[idxA], frameB: track[idxB], frac };
}

function drawTrackSample(ctx, img, sample, opacityScale = 1) {
  const hasBlend = sample.frameB !== sample.frameA && sample.frac > 0.02;
  const weightA = hasBlend ? 1 - sample.frac * 0.48 : 1;
  drawCell(ctx, img, sample.frameA, weightA * opacityScale);
  if (hasBlend) {
    drawCell(ctx, img, sample.frameB, sample.frac * opacityScale);
  }
}

export function renderAvatarPose(canvas, scratchCanvas, img, gazeX, gazeY, blinkAmount) {
  if (!canvas || !img) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, ATLAS_CONFIG.cellW, ATLAS_CONFIG.cellH);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const nx = Math.max(-1, Math.min(1, gazeX));
  const ny = Math.max(-1, Math.min(1, gazeY));

  // Near dead-center idle: allow occasional gentle natural blink
  if (Math.hypot(nx, ny) < 0.06 && blinkAmount > 0.01) {
    drawCell(ctx, img, BLINK_FRAMES[0], 1);
    drawCell(ctx, img, BLINK_FRAMES[1], blinkAmount);
    ctx.globalAlpha = 1;
    return;
  }

  const isTopHalf = ny < 0;
  const rowA = isTopHalf ? TOP_TRACK : MID_TRACK;
  const rowB = isTopHalf ? MID_TRACK : BOT_TRACK;
  // Clamp pure top/bottom quadrants (|ny| >= 0.65) to crisp row poses without vertical bleed
  const rawVMix = isTopHalf
    ? Math.max(0, 1 + ny / 0.65)
    : Math.min(1, ny / 0.65);
  const vMix = smoothstep01(rawVMix);

  const sampleA = sampleTrack(rowA, nx);
  const sampleB = sampleTrack(rowB, nx);

  if (vMix <= 0.02) {
    drawTrackSample(ctx, img, sampleA, 1);
  } else if (vMix >= 0.98) {
    drawTrackSample(ctx, img, sampleB, 1);
  } else if (scratchCanvas) {
    const sCtx = scratchCanvas.getContext('2d');
    sCtx.clearRect(0, 0, ATLAS_CONFIG.cellW, ATLAS_CONFIG.cellH);
    sCtx.imageSmoothingEnabled = true;
    sCtx.imageSmoothingQuality = 'high';
    drawTrackSample(sCtx, img, sampleB, 1);

    drawTrackSample(ctx, img, sampleA, 1 - vMix * 0.48);
    ctx.globalAlpha = vMix;
    ctx.drawImage(scratchCanvas, 0, 0);
  } else {
    drawTrackSample(ctx, img, sampleA, 1);
  }

  ctx.globalAlpha = 1;
}
