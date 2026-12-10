import './SectionWave.css';

const VIEWBOX_WIDTH = 1440;
const WAVE_MID_Y = 60;
const WAVE_AMPLITUDE = 28;

/**
 * Generate a single mathematically smooth, symmetrical sinusoidal SVG path over
 * [0, 1440] using cubic Hermite segments locked to exact analytical sine tangents.
 */
function buildSineWavePath(cycles, phaseDeg = 0, midY = WAVE_MID_Y, amplitude = WAVE_AMPLITUDE) {
  const steps = Math.max(8, Math.round(cycles * 8));
  const phaseRad = (phaseDeg * Math.PI) / 180;
  const omega = (2 * Math.PI * cycles) / VIEWBOX_WIDTH;
  const h = VIEWBOX_WIDTH / steps;

  const evalY = (x) => midY - amplitude * Math.cos(omega * x + phaseRad);
  const evalSlope = (x) => amplitude * omega * Math.sin(omega * x + phaseRad);

  const fmt = (n) => Number(n.toFixed(2));
  let d = `M 0 ${fmt(evalY(0))}`;

  for (let i = 0; i < steps; i += 1) {
    const x0 = i * h;
    const x1 = (i + 1) * h;
    const y0 = evalY(x0);
    const y1 = evalY(x1);
    const dy0 = evalSlope(x0);
    const dy1 = evalSlope(x1);

    const cp1x = x0 + h / 3;
    const cp1y = y0 + (h / 3) * dy0;
    const cp2x = x1 - h / 3;
    const cp2y = y1 - (h / 3) * dy1;

    d += ` C ${fmt(cp1x)} ${fmt(cp1y)}, ${fmt(cp2x)} ${fmt(cp2y)}, ${fmt(x1)} ${y1}`;
  }

  return d;
}

/**
 * Seven single continuous symmetric waves — one per section boundary.
 */
const WAVE_CONFIGS = {
  tide: { cycles: 3, phase: 180 },
  crest: { cycles: 3.5, phase: 0 },
  drift: { cycles: 3, phase: 0 },
  meander: { cycles: 3.5, phase: 180 },
  cascade: { cycles: 3, phase: 270 },
  petal: { cycles: 3.5, phase: 270 },
  horizon: { cycles: 3, phase: 90 },
};

const WAVE_PATHS = Object.fromEntries(
  Object.entries(WAVE_CONFIGS).map(([key, cfg]) => {
    const omega = (2 * Math.PI * cfg.cycles) / VIEWBOX_WIDTH;
    const phaseRad = (cfg.phase * Math.PI) / 180;
    const yStart = Number((WAVE_MID_Y - WAVE_AMPLITUDE * Math.cos(phaseRad)).toFixed(2));
    const yEnd = Number((WAVE_MID_Y - WAVE_AMPLITUDE * Math.cos(omega * VIEWBOX_WIDTH + phaseRad)).toFixed(2));
    return [
      key,
      {
        curve: buildSineWavePath(cfg.cycles, cfg.phase),
        yStart,
        yEnd,
      },
    ];
  })
);

const SectionWave = ({
  variant = 'tide',
  direction = 'up',
  fillTarget = 'auto',
  fill = 'var(--pr-ivory)',
  backdropFill = null,
  stroke = 'none',
  overlap = 'none',
}) => {
  const { curve, yStart, yEnd } = WAVE_PATHS[variant] || WAVE_PATHS.tide;

  const resolvedFillSide =
    fillTarget === 'top' || fillTarget === 'bottom'
      ? fillTarget
      : direction === 'up'
        ? 'bottom'
        : 'top';

  // Close polygon cleanly past viewBox bounds on all 4 sides to prevent sub-pixel edge gaps
  const edgeY = resolvedFillSide === 'bottom' ? 124 : -4;
  const closedPath = `${curve} L 1442 ${yEnd} L 1442 ${edgeY} L -2 ${edgeY} L -2 ${yStart} Z`;

  return (
    <div
      className={`section-wave is-${direction} overlap-${overlap}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="section-wave-svg"
        shapeRendering="geometricPrecision"
      >
        {backdropFill && (
          <rect x="-2" y="-4" width="1444" height="128" fill={backdropFill} />
        )}

        <path d={closedPath} fill={fill} />

        <path
          d={curve}
          className="section-wave-depth-edge"
          fill="none"
          stroke="rgba(18, 63, 67, 0.18)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />

        {stroke && stroke !== 'none' && (
          <path
            d={curve}
            fill="none"
            stroke={stroke}
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
};

export default SectionWave;
