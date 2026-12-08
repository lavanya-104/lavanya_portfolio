import { Component, Suspense, lazy, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { MotionConfig, motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { RotateCcw, SkipForward } from 'lucide-react';
import VadodaraCityLayer from './VadodaraCityLayer';
import GlobeFallback from './GlobeFallback';
import './GlobeIntro.css';

const Globe3D = lazy(() => import('./Globe3D'));
const SESSION_KEY = 'lavanya_earth_intro_seen_v1';

function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'));
    if (gl) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

const INITIAL_WEBGL_SUPPORTED = typeof window !== 'undefined' ? checkWebGLSupport() : true;

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const GlobeIntro = () => {
  const shouldReduceMotion = useReducedMotion();

  const [isIntroOpen, setIsIntroOpen] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [scene, setScene] = useState(1);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [webglAvailable, setWebglAvailable] = useState(INITIAL_WEBGL_SUPPORTED);
  const [replaySeed, setReplaySeed] = useState(0);
  const [isSkipping, setIsSkipping] = useState(false);
  const skipTimerRef = useRef(null);
  const elapsedRef = useRef(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    return () => {
      if (skipTimerRef.current) {
        clearTimeout(skipTimerRef.current);
      }
    };
  }, []);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore sessionStorage restriction
    }
    if (skipTimerRef.current) {
      clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
    if (elapsedRef.current >= 8.95) {
      setIsSkipping(false);
      setIsIntroOpen(false);
      return;
    }
    setIsSkipping(true);
    skipTimerRef.current = setTimeout(() => {
      setIsIntroOpen(false);
      setIsSkipping(false);
      skipTimerRef.current = null;
    }, 360);
  }, []);

  const handleReplay = useCallback(() => {
    if (skipTimerRef.current) {
      clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
    setIsSkipping(false);
    elapsedRef.current = 0;
    setScene(1);
    setProgress(0);
    setElapsed(0);
    setWebglAvailable(INITIAL_WEBGL_SUPPORTED);
    setReplaySeed((n) => n + 1);
    setIsIntroOpen(true);
  }, []);

  // Lock html + body scroll while intro overlay is active; allow Esc to skip immediately
  useEffect(() => {
    if (!isIntroOpen || isSkipping) return undefined;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isIntroOpen, isSkipping, finishIntro]);

  const handleTimelineUpdate = useCallback((nextScene, nextProgress, nextElapsed) => {
    elapsedRef.current = nextElapsed;
    setScene(nextScene);
    setProgress(nextProgress);
    setElapsed(nextElapsed);
  }, []);

  const globeConfig = useMemo(
    () => ({
      isMobile,
      atmosphereColor: '#8DA1B9',
      atmosphereIntensity: 0.72,
      atmosphereBlur: 2.1,
      bumpScale: 5,
      autoRotateSpeed: 0.41,
    }),
    [isMobile]
  );

  // Only fall back to static 2D view if WebGL itself is unavailable or fails
  const useStaticFallback = !webglAvailable;
  const showOpeningLine = elapsed >= 0.25 && elapsed < 3.25;
  const showIndiaTag = elapsed >= 3.35 && elapsed < 4.65;
  const showVadodaraTag = elapsed >= 4.75 && elapsed < 8.6;
  const showCityLayer = elapsed >= 4.9;
  const showIntroText = elapsed >= 5.25;
  const isDissolving = elapsed >= 8.2;

  return (
    <MotionConfig reducedMotion="never">
      {isIntroOpen && (
        <motion.div
          key={`globe-intro-${replaySeed}`}
          className={`globe-intro-overlay ${isDissolving ? 'is-dissolving' : ''} ${
            isSkipping ? 'is-skipping' : ''
          }`}
          initial={{ opacity: 1 }}
          animate={{
            opacity: isSkipping
              ? 0
              : isDissolving
              ? Math.max(0, 1 - (elapsed - 8.2) / 1.1)
              : 1,
          }}
          transition={{ duration: isSkipping ? 0.34 : 0.12, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic Earth-to-Vadodara introduction"
        >
            {/* Skip Intro Control (always visible & accessible) */}
            <div className="intro-top-bar">
              <div className="intro-telemetry">
                <span className="telemetry-dot" aria-hidden="true" />
                <span>
                  {scene <= 2 && 'EARTH ORBIT · GLOBAL VIEW'}
                  {scene === 3 && 'APPROACHING WESTERN INDIA · GUJARAT'}
                  {scene >= 4 && '22.3072° N, 73.1812° E · VADODARA'}
                </span>
              </div>

              <button
                type="button"
                className="skip-intro-btn"
                onClick={finishIntro}
                aria-label="Skip introduction and enter portfolio (Escape)"
              >
                <span>Skip Intro</span>
                <SkipForward size={14} aria-hidden="true" />
              </button>
            </div>

            {useStaticFallback ? (
              <GlobeFallback
                onComplete={finishIntro}
                reducedMotion={Boolean(shouldReduceMotion)}
              />
            ) : (
              <>
                <WebGLErrorBoundary key={replaySeed} onError={() => setWebglAvailable(false)}>
                  <Suspense
                    fallback={
                      <div className="globe-loading-state" aria-live="polite">
                        <span className="loading-ring" aria-hidden="true" />
                        <span>Preparing Earth view...</span>
                      </div>
                    }
                  >
                    <Globe3D
                      key={replaySeed}
                      config={globeConfig}
                      pulseEnabled={!shouldReduceMotion}
                      onTimelineUpdate={handleTimelineUpdate}
                      onComplete={finishIntro}
                      onWebGLError={() => setWebglAvailable(false)}
                    />
                  </Suspense>
                </WebGLErrorBoundary>

                <VadodaraCityLayer visible={showCityLayer} progress={progress} />

                {/* Narrative Storyboard Typography */}
                <div className="intro-stage-captions">
                  <AnimatePresence>
                    {showOpeningLine && (
                      <motion.p
                        key="opening-line"
                        className="intro-opening-quote"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        Out of all the places in the world, somehow, you landed here.
                      </motion.p>
                    )}

                    {showIndiaTag && (
                      <motion.div
                        key="india-marker"
                        className="intro-region-badge"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.4 }}
                      >
                        <span className="region-rule" aria-hidden="true" />
                        <span>INDIA · GUJARAT</span>
                        <span className="region-rule" aria-hidden="true" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {showVadodaraTag && (
                    <motion.div
                      className="vadodara-caption-block"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="vadodara-coords">22.3072° N, 73.1812° E</span>
                      <div className="vadodara-city-name">VADODARA, GUJARAT, INDIA</div>
                    </motion.div>
                  )}

                  {showIntroText && (
                    <motion.div
                      className="personal-reveal-stack"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.38 }}
                    >
                      <motion.p
                        className="reveal-lead"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.42, delay: 0.04 }}
                      >
                        And here we are.
                      </motion.p>
                      <motion.h1
                        className="reveal-name"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.22 }}
                      >
                        Hi, I&apos;m Lavanya Jain.
                      </motion.h1>
                      <motion.p
                        className="reveal-role"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.42 }}
                      >
                        An engineer, an explorer and a creator.
                      </motion.p>
                    </motion.div>
                  )}
                </div>

                {/* Timeline Progress Bar */}
                <div className="intro-progress-wrap" aria-hidden="true">
                  <div
                    className="intro-progress-fill"
                    style={{ transform: `scaleX(${Math.min(1, progress)})` }}
                  />
                </div>
              </>
            )}
          </motion.div>
        )}

      {/* Subtle Replay Journey Control once portfolio is visible */}
      {(!isIntroOpen || isSkipping) && (
        <button
          type="button"
          className="replay-journey-btn"
          onClick={handleReplay}
          aria-label="Replay Earth-to-Vadodara introduction"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Replay Journey</span>
        </button>
      )}
    </MotionConfig>
  );
};

export default GlobeIntro;
