import { useState } from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import './HeroEditorialArt.css';

const LENSES = [
  { id: 'all', label: 'All Layers' },
  { id: 'intelligence', label: 'Logic' },
  { id: 'rhythm', label: 'Rhythm' },
  { id: 'sketch', label: 'Craft' },
];

const HeroEditorialArt = ({ smoothX, smoothY }) => {
  const nodes = portfolioData.hero.sketchNodes;
  const [activeNodeId, setActiveNodeId] = useState('rhythm');
  const [activeLens, setActiveLens] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  const backShiftX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const backShiftY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const frontShiftX = useTransform(smoothX, [-1, 1], [10, -10]);
  const frontShiftY = useTransform(smoothY, [-1, 1], [8, -8]);

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[0];

  const isLayerVisible = (layer) => activeLens === 'all' || activeLens === layer;

  const handleSelectLens = (lensId) => {
    setActiveLens(lensId);
    if (lensId !== 'all') {
      const matching = nodes.find((n) => n.layer === lensId);
      if (matching) setActiveNodeId(matching.id);
    }
  };

  return (
    <motion.div
      className="creative-canvas"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Interactive Lens Selector */}
      <div className="canvas-lens-bar" role="group" aria-label="Filter diagram layers">
        <span className="lens-prefix">FIELD_NOTES //</span>
        <div className="lens-pills">
          {LENSES.map((lens) => (
            <button
              key={lens.id}
              type="button"
              className={`lens-pill ${activeLens === lens.id ? 'is-active' : ''}`}
              onClick={() => handleSelectLens(lens.id)}
              aria-pressed={activeLens === lens.id}
            >
              {lens.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dark Celestial Blueprint Plate */}
      <div className="canvas-svg-wrap">
        <svg
          viewBox="0 0 460 390"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="creative-mind-svg"
          role="img"
          aria-label="Interactive diagram blending logic connections, geometric planes, and rhythm arcs"
        >
          <defs>
            <pattern id="sketch-hatch" width="8" height="8" patternTransform="rotate(35)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#8993A4" strokeWidth="1" strokeOpacity="0.22" />
            </pattern>
            <pattern id="canvas-dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#EAE4D8" fillOpacity="0.12" />
            </pattern>
          </defs>

          {/* Subtle organic field */}
          <path
            d="M36 42 C130 16, 330 20, 422 58 C442 155, 434 295, 396 346 C285 376, 118 368, 42 324 C16 232, 18 118, 36 42 Z"
            fill="url(#canvas-dots)"
          />

          {/* Registration marks */}
          <g stroke="#8993A4" strokeOpacity="0.4" strokeWidth="1.1">
            <path d="M22 24H34M28 18V30" />
            <path d="M424 344H436M430 338V350" />
            <text
              x="44"
              y="32"
              fill="#8993A4"
              stroke="none"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
            >
              PLATE_02 // 22.3072° N
            </text>
          </g>

          {/* LAYER 1: Architectural Craft & Hatching */}
          <motion.g
            style={shouldReduceMotion ? undefined : { x: backShiftX, y: backShiftY }}
            animate={{ opacity: isLayerVisible('sketch') ? 1 : 0.16 }}
            transition={{ duration: 0.3 }}
          >
            {/* Muted terracotta architectural plane */}
            <motion.path
              d="M258 48 L398 76 L374 176 L236 142 Z"
              fill="#A64B3C"
              fillOpacity="0.14"
              stroke="#A64B3C"
              strokeOpacity="0.55"
              strokeWidth="1.3"
              strokeLinejoin="round"
              whileHover={{ rotate: -1 }}
            />

            {/* Hatched reference plane */}
            <path
              d="M58 176 L154 148 L178 242 L74 268 Z"
              fill="url(#sketch-hatch)"
              stroke="#8993A4"
              strokeOpacity="0.38"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Fine ivory spiral & annotation arrow */}
            <motion.path
              d="M294 274 C318 248, 366 254, 376 286 C386 318, 344 348, 312 332 C286 318, 294 282, 322 282"
              stroke="#EAE4D8"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
            <path
              d="M84 314 C104 334, 134 334, 152 316"
              stroke="#8993A4"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path d="M144 316 L154 315 L151 325" stroke="#8993A4" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <text
              x="44"
              y="344"
              fill="#8993A4"
              fontFamily="Instrument Serif, Georgia, serif"
              fontStyle="italic"
              fontSize="17"
            >
              iteration over rush
            </text>
          </motion.g>

          {/* LAYER 2: Systems & Logic Connections */}
          <motion.g
            animate={{ opacity: isLayerVisible('intelligence') ? 1 : 0.16 }}
            transition={{ duration: 0.3 }}
          >
            <motion.path
              d="M112 110 C186 78, 260 92, 326 138"
              stroke="#7B92B0"
              strokeWidth={activeNodeId === 'intelligence' || activeNodeId === 'rhythm' ? 2.1 : 1.3}
              strokeOpacity="0.8"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M112 110 C96 178, 118 228, 164 268"
              stroke="#7B92B0"
              strokeWidth={activeNodeId === 'intelligence' || activeNodeId === 'prototyping' ? 2.1 : 1.3}
              strokeOpacity="0.8"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M164 268 C228 292, 282 296, 332 288"
              stroke="#8993A4"
              strokeWidth={activeNodeId === 'prototyping' || activeNodeId === 'sketchbook' ? 2.1 : 1.25}
              strokeOpacity="0.7"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
            <path
              d="M164 268 C224 216, 276 174, 326 138"
              stroke="#8993A4"
              strokeOpacity="0.32"
              strokeWidth="1.2"
            />

            <circle cx="222" cy="186" r="3.5" fill="#111827" stroke="#8993A4" strokeWidth="1.4" />
            <circle cx="242" cy="112" r="2.5" fill="#7B92B0" />
            <line x1="222" y1="186" x2="112" y2="110" stroke="#8993A4" strokeOpacity="0.2" strokeWidth="1" />
            <line x1="222" y1="186" x2="332" y2="288" stroke="#8993A4" strokeOpacity="0.2" strokeWidth="1" />

            {!shouldReduceMotion && (
              <motion.circle
                r="3.2"
                fill="#EAE4D8"
                stroke="#080D18"
                strokeWidth="1.2"
                animate={{
                  cx: [112, 198, 326],
                  cy: [110, 92, 138],
                }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
              />
            )}
          </motion.g>

          {/* LAYER 3: Bharatanatyam Kinetic Rhythm Arcs */}
          <motion.g
            style={shouldReduceMotion ? undefined : { x: frontShiftX, y: frontShiftY }}
            animate={{ opacity: isLayerVisible('rhythm') ? 1 : 0.16 }}
            transition={{ duration: 0.3 }}
          >
            <motion.path
              d="M66 226 C128 118, 258 310, 392 178"
              stroke="#A64B3C"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M78 240 C142 136, 264 322, 398 194"
              stroke="#A64B3C"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />

            <circle cx="132" cy="182" r="4" fill="#A64B3C" stroke="#080D18" strokeWidth="1.2" />
            <circle cx="212" cy="212" r="3.2" fill="#111827" stroke="#A64B3C" strokeWidth="1.6" />
            <circle cx="288" cy="226" r="4.2" fill="#A64B3C" stroke="#080D18" strokeWidth="1.2" />
            <circle cx="358" cy="202" r="3.2" fill="#EAE4D8" stroke="#080D18" strokeWidth="1.2" />

            <path
              d="M326 138 C346 102, 374 96, 386 116 C394 130, 376 150, 356 148"
              stroke="#EAE4D8"
              strokeOpacity="0.45"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="386" cy="116" r="2.8" fill="#A64B3C" />
          </motion.g>

          {/* INTERACTIVE FOCAL NODES */}
          {nodes.map((node) => {
            const isSelected = activeNodeId === node.id;
            const visible = isLayerVisible(node.layer);
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.note}`}
                aria-pressed={isSelected}
                className="sketch-node-trigger"
                style={{ opacity: visible ? 1 : 0.3 }}
                onMouseEnter={() => setActiveNodeId(node.id)}
                onFocus={() => setActiveNodeId(node.id)}
                onClick={() => setActiveNodeId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveNodeId(node.id);
                  }
                }}
              >
                {isSelected && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="21"
                    fill={node.color}
                    fillOpacity="0.16"
                    stroke={node.color}
                    strokeWidth="1.1"
                    strokeDasharray="3 3"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 12 : 9.5}
                  fill={isSelected ? node.color : '#111827'}
                  stroke="#EAE4D8"
                  strokeOpacity={isSelected ? 1 : 0.6}
                  strokeWidth="1.5"
                />
                <text
                  x={node.x}
                  y={node.y + 3.5}
                  textAnchor="middle"
                  fill={isSelected ? '#EAE4D8' : '#8993A4'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  {node.code}
                </text>
                <text
                  x={node.x}
                  y={node.y - 17}
                  textAnchor="middle"
                  fill="#EAE4D8"
                  fillOpacity={isSelected ? 1 : 0.75}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.2"
                  fontWeight={isSelected ? '600' : '400'}
                >
                  {node.label.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Marginalia Note */}
      <motion.div
        key={activeNode.id}
        className="canvas-marginalia"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        aria-live="polite"
      >
        <div className="marginalia-meta">
          <span
            className="marginalia-dot"
            style={{ backgroundColor: activeNode.color }}
            aria-hidden="true"
          />
          <span className="marginalia-code">
            NODE {activeNode.code} · {activeNode.label}
          </span>
        </div>
        <p className="marginalia-note">{activeNode.note}</p>
        <div className="marginalia-quick-tabs" aria-label="Quick node selector">
          {nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              className={`quick-tab ${activeNodeId === node.id ? 'is-active' : ''}`}
              onClick={() => setActiveNodeId(node.id)}
              aria-label={`Inspect ${node.label}`}
            >
              {node.code}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HeroEditorialArt;
