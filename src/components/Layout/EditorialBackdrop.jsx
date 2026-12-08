import { motion, useScroll, useSpring } from 'framer-motion';
import './EditorialBackdrop.css';

const EditorialBackdrop = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      <div className="editorial-backdrop" aria-hidden="true">
        <div className="editorial-grid-guides">
          <span className="guide-line" />
          <span className="guide-line" />
          <span className="guide-line" />
        </div>
        <svg className="editorial-grain" width="100%" height="100%">
          <filter id="editorial-paper-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#editorial-paper-grain)" opacity="0.035" />
        </svg>
      </div>
      <motion.div
        className="editorial-progress-bar"
        style={{ scaleX }}
        aria-hidden="true"
      />
    </>
  );
};

export default EditorialBackdrop;
