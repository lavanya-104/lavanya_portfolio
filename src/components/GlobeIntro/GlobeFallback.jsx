import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

const GlobeFallback = ({ onComplete, reducedMotion }) => {
  return (
    <div className="globe-fallback" role="region" aria-label="Introduction">
      <div className="fallback-card">
        <div className="fallback-orbit" aria-hidden="true">
          <svg viewBox="0 0 220 220" className="fallback-globe-svg">
            <circle cx="110" cy="110" r="82" fill="#0B1424" stroke="#8DA1B9" strokeWidth="1.4" />
            <ellipse cx="110" cy="110" rx="82" ry="30" fill="none" stroke="#8DA1B9" strokeOpacity="0.35" strokeDasharray="4 4" />
            <ellipse cx="110" cy="110" rx="34" ry="82" fill="none" stroke="#8DA1B9" strokeOpacity="0.35" strokeDasharray="4 4" />
            <path d="M44 82 C88 64, 138 72, 182 104" stroke="#B7C6E3" strokeOpacity="0.65" strokeWidth="1.5" fill="none" />
            <circle cx="144" cy="94" r="12" fill="#B7C6E3" fillOpacity="0.2" />
            <circle cx="144" cy="94" r="4.5" fill="#721010" stroke="#EDE3C8" strokeWidth="1.5" />
          </svg>
        </div>

        <motion.p
          className="fallback-kicker"
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Out of all the places in the world, somehow, you landed here.
        </motion.p>

        <div className="fallback-location">
          <MapPin size={14} aria-hidden="true" />
          <span>VADODARA, GUJARAT, INDIA · 22.3072° N, 73.1812° E</span>
        </div>

        <motion.div
          className="fallback-intro-text"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <p className="intro-lead">And here we are.</p>
          <h1 className="intro-name">Hi, I&apos;m Lavanya Jain.</h1>
          <p className="intro-role">An engineer, an explorer and a creator.</p>
        </motion.div>

        <button type="button" className="fallback-enter-btn" onClick={onComplete}>
          <span>Enter the Portfolio</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default GlobeFallback;
