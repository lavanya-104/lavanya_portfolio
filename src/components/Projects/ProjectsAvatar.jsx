import { useCallback, useEffect, useRef, useState } from 'react';

const PROJECT_AVATAR_URL = '/assets/avatar_project.webm';

const ProjectsAvatar = ({ sectionRef }) => {
  const videoRef = useRef(null);
  const isVisibleRef = useRef(false);

  const [shouldLoad, setShouldLoad] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const attemptPlay = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl || videoFailed || !isVisibleRef.current) return;
    if (videoEl.readyState < 2 || !videoEl.paused) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        if (err?.name !== 'AbortError') {
          console.warn('[ProjectsAvatar] Video autoplay deferred:', err?.name || err);
        }
      });
    }
  }, [videoFailed]);

  // Preload near Projects and autoplay / pause based on viewport visibility
  useEffect(() => {
    const targetEl = sectionRef?.current;
    if (!targetEl) return undefined;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const rafId = window.requestAnimationFrame(() => {
        isVisibleRef.current = true;
        setShouldLoad(true);
        attemptPlay();
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          isVisibleRef.current = true;
          setShouldLoad(true);
          attemptPlay();
          return;
        }

        isVisibleRef.current = false;
        const videoEl = videoRef.current;
        if (videoEl && !videoEl.paused) {
          videoEl.pause();
        }
      },
      {
        threshold: [0, 0.05],
        rootMargin: '220px 0px',
      }
    );

    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [sectionRef, attemptPlay]);

  // Trigger decode & playback as soon as lazy src attaches
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!shouldLoad || !videoEl) return;
    if (videoEl.readyState >= 2) {
      attemptPlay();
    } else {
      videoEl.load();
    }
  }, [shouldLoad, attemptPlay]);

  const handleLoadedMetadata = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (!videoEl.canPlayType('video/webm')) {
      setVideoFailed(true);
    }
  };

  const handleLoadedData = () => {
    setVideoReady(true);
    attemptPlay();
  };

  if (videoFailed) {
    return null;
  }

  return (
    <div
      className={`projects-peek-stage ${videoReady ? 'is-ready' : ''}`}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        src={shouldLoad ? PROJECT_AVATAR_URL : undefined}
        muted
        loop
        playsInline
        preload={shouldLoad ? 'auto' : 'none'}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        onLoadedMetadata={handleLoadedMetadata}
        onLoadedData={handleLoadedData}
        onCanPlay={attemptPlay}
        onError={() => setVideoFailed(true)}
        className="projects-peek-video"
      />
    </div>
  );
};

export default ProjectsAvatar;
