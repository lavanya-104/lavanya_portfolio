import { useCallback, useEffect, useRef, useState } from 'react';

const HERO_VIDEO_URL = '/assets/Avatar_hero.webm';
const HERO_FALLBACK_IMAGE_URL = '/assets/hero-avatar/hero-idle.webp';

const HeroAvatar = ({ sectionRef }) => {
  const videoRef = useRef(null);

  const isVisibleInViewportRef = useRef(false);
  const pendingPlayOnReadyRef = useRef(false);
  const isPlayingRef = useRef(false);
  const hasCompletedVisitRef = useRef(false);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [phase, setPhase] = useState('waiting');

  const triggerPlayback = useCallback(async () => {
    const videoEl = videoRef.current;
    if (!videoEl || !isVisibleInViewportRef.current) return;
    if (isPlayingRef.current || hasCompletedVisitRef.current) return;

    if (videoEl.readyState < 2) {
      pendingPlayOnReadyRef.current = true;
      return;
    }

    pendingPlayOnReadyRef.current = false;

    try {
      videoEl.currentTime = 0;
    } catch {
      // Ignore if seekable range is temporarily unavailable before first playback
    }

    isPlayingRef.current = true;

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        isPlayingRef.current = false;
        console.warn('[HeroAvatar] Video autoplay prevented:', err?.name || err);
        const dur = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : 5.35;
        try {
          videoEl.currentTime = Math.max(0, dur - 0.05);
        } catch {
          // Ignore seek fallback error
        }
        hasCompletedVisitRef.current = true;
        setPhase('idle');
      });
    }
  }, []);

  // Observe Hero section visibility (~30% entry threshold)
  useEffect(() => {
    const targetEl = sectionRef?.current;
    const videoEl = videoRef.current;
    if (!targetEl || !videoEl) return undefined;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const id = window.requestAnimationFrame(() => {
        isVisibleInViewportRef.current = true;
        triggerPlayback();
      });
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          isVisibleInViewportRef.current = true;
          triggerPlayback();
          return;
        }

        // Left Hero viewport: pause playback & reset to start so returning replays cleanly
        if (!entry.isIntersecting || entry.intersectionRatio < 0.08) {
          isVisibleInViewportRef.current = false;
          pendingPlayOnReadyRef.current = false;
          isPlayingRef.current = false;
          hasCompletedVisitRef.current = false;

          if (!videoEl.paused) {
            videoEl.pause();
          }
          try {
            videoEl.currentTime = 0;
          } catch {
            // Ignore reset before metadata load
          }
          setPhase('waiting');
        }
      },
      {
        threshold: [0, 0.08, 0.3, 0.6],
        rootMargin: '0px',
      }
    );

    observer.observe(targetEl);
    return () => {
      observer.disconnect();
    };
  }, [sectionRef, triggerPlayback]);

  const handleLoadedMetadata = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (!videoEl.canPlayType('video/webm')) {
      setVideoFailed(true);
      setPhase('idle');
    }
  };

  const handleLoadedData = () => {
    setVideoReady(true);
    if (
      (pendingPlayOnReadyRef.current || isVisibleInViewportRef.current) &&
      !isPlayingRef.current &&
      !hasCompletedVisitRef.current
    ) {
      triggerPlayback();
    }
  };

  const handlePlaying = () => {
    isPlayingRef.current = true;
    setPhase('greeting');
  };

  const handlePause = () => {
    if (!videoRef.current?.ended) {
      isPlayingRef.current = false;
    }
  };

  const handleEnded = () => {
    isPlayingRef.current = false;
    hasCompletedVisitRef.current = true;
    setPhase('idle');
  };

  const handleError = () => {
    isPlayingRef.current = false;
    setVideoFailed(true);
    setPhase('idle');
  };

  if (videoFailed) {
    return (
      <div className="hero-avatar-stage is-visible" data-phase="idle">
        <img
          src={HERO_FALLBACK_IMAGE_URL}
          alt="Illustrated avatar of Lavanya Jain peeking warmly from the right side"
          className="hero-avatar-media"
        />
      </div>
    );
  }

  return (
    <div
      className={`hero-avatar-stage ${videoReady ? 'is-visible' : ''}`}
      data-phase={phase}
    >
      <video
        ref={videoRef}
        src={HERO_VIDEO_URL}
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        onLoadedMetadata={handleLoadedMetadata}
        onLoadedData={handleLoadedData}
        onPlaying={handlePlaying}
        onPause={handlePause}
        onEnded={handleEnded}
        onError={handleError}
        className="hero-avatar-media"
        aria-label="Animated 3D avatar of Lavanya Jain greeting visitors"
      />
    </div>
  );
};

export default HeroAvatar;
