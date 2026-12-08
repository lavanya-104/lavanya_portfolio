import { motion } from 'framer-motion';

const VadodaraCityLayer = ({ visible, progress }) => {
  if (!visible) return null;

  return (
    <motion.div
      className="vadodara-city-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: progress > 0.88 ? Math.max(0, 1 - (progress - 0.88) / 0.12) : 1 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      {/* Atmospheric Horizon & Stylized Skyline Silhouette */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="vadodara-skyline-svg"
      >
        <defs>
          <linearGradient id="city-mist-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070C17" stopOpacity="0" />
            <stop offset="55%" stopColor="#0E192B" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#050811" stopOpacity="0.96" />
          </linearGradient>
          <radialGradient id="vadodara-beacon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B7C6E3" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#8DA1B9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#070C17" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="420" fill="url(#city-mist-grad)" />
        <circle cx="720" cy="245" r="260" fill="url(#vadodara-beacon-glow)" />

        {/* Subtle longitude / latitude horizon arcs */}
        <path
          d="M0 325 C360 288, 1080 288, 1440 325"
          stroke="#8DA1B9"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="5 7"
        />
        <path
          d="M0 355 C420 330, 1020 330, 1440 355"
          stroke="#B7C6E3"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        {/* Stylized Heritage Dome, Arches & Modern Skyline Silhouette */}
        <path
          d="M0 420 L0 358 L95 358 L112 332 L145 332 L145 348 L220 348 L220 318 L275 318 L275 344 L360 344 L360 302 L408 302 L408 338 L480 338 L480 292 L515 292 L515 332 L575 332 L592 278 C606 254, 636 254, 650 278 L666 332 L704 332 L714 258 C717 244, 723 244, 726 258 L736 332 L776 332 L794 288 C808 268, 836 268, 848 288 L866 332 L932 332 L932 300 L982 300 L982 340 L1055 340 L1055 314 L1115 314 L1115 346 L1190 346 L1190 322 L1248 322 L1248 352 L1340 352 L1340 335 L1440 335 L1440 420 Z"
          fill="#0B1322"
          fillOpacity="0.88"
          stroke="#8DA1B9"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />

        {/* Subtle river contour */}
        <path
          d="M160 392 C420 368, 980 412, 1280 384"
          stroke="#B7C6E3"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />

        {/* Center Pulsing Beacon */}
        <circle cx="720" cy="244" r="32" stroke="#8DA1B9" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="720" cy="244" r="14" stroke="#B7C6E3" strokeOpacity="0.8" strokeWidth="1.4" />
        <circle cx="720" cy="244" r="4.5" fill="#721010" stroke="#EDE3C8" strokeWidth="1.5" />
      </svg>
    </motion.div>
  );
};

export default VadodaraCityLayer;
