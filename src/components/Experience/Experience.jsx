import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { useScrollReveal, revealUp } from '../../utils/scrollReveal';
import './Experience.css';

const EXP_VIDEO_URL = '/assets/Avatar_Exp.webm';
const EXP_FALLBACK_URL = '/assets/exp-avatar-fallback.webp';

const Experience = () => {
  const experiences = portfolioData.experiences;
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const railRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const isVisibleRef = useRef(false);

  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('16 / 9');
  const [isDragging, setIsDragging] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // Respect existing ScrollTrigger section entrance without hiding off-screen horizontal cards
  useScrollReveal(sectionRef, (_gsap, _ST, scope) => {
    revealUp(scope.querySelector('.ed-section-head'), { y: 16, duration: 0.6 });
    revealUp(scope.querySelector('.exp-avatar-col'), {
      trigger: scope.querySelector('.exp-split'),
      y: 18,
      duration: 0.6,
    });
    revealUp(scope.querySelector('.exp-timeline-col'), {
      trigger: scope.querySelector('.exp-split'),
      y: 18,
      duration: 0.6,
      delay: 0.08,
    });
  });

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const attemptPlay = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl || videoFailed || !isVisibleRef.current) return;
    if (videoEl.readyState < 2 || !videoEl.paused) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    const p = videoEl.play();
    if (p && typeof p.catch === 'function') {
      p.catch((err) => {
        if (err?.name !== 'AbortError') {
          console.warn('[Experience] Video autoplay deferred:', err?.name || err);
        }
      });
    }
  }, [videoFailed]);

  // Viewport-aware autoplay, pause on leave, and resume on re-entry
  useEffect(() => {
    const targetEl = sectionRef.current;
    const videoEl = videoRef.current;
    if (!targetEl || !videoEl) return undefined;

    let rafId = 0;
    if (videoEl.readyState >= 2) {
      rafId = window.requestAnimationFrame(() => setVideoReady(true));
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      isVisibleRef.current = true;
      rafId = window.requestAnimationFrame(() => setShouldLoadVideo(true));
      attemptPlay();
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '640px 0px' }
    );
    preloadObserver.observe(targetEl);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
          isVisibleRef.current = true;
          attemptPlay();
          return;
        }

        if (!entry.isIntersecting || entry.intersectionRatio < 0.05) {
          isVisibleRef.current = false;
          if (!videoEl.paused) {
            videoEl.pause();
          }
        }
      },
      {
        threshold: [0, 0.05, 0.12, 0.35],
        rootMargin: '40px 0px',
      }
    );

    observer.observe(targetEl);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      preloadObserver.disconnect();
      observer.disconnect();
    };
  }, [attemptPlay]);

  // Sync subtle chronological progress indicator and active milestone node on horizontal scroll
  const syncScrollMetrics = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    const maxScroll = rail.scrollWidth - rail.clientWidth;
    const ratio = maxScroll > 2 ? Math.min(1, Math.max(0, rail.scrollLeft / maxScroll)) : 1;
    setScrollProgress(ratio);

    const cards = Array.from(rail.querySelectorAll('.exp-card'));
    if (!cards.length) return;

    const railLeft = rail.scrollLeft;
    if (maxScroll > 2 && railLeft >= maxScroll - 4) {
      setActiveIndex(cards.length - 1);
      return;
    }

    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - railLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(syncScrollMetrics);
    window.addEventListener('resize', syncScrollMetrics, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncScrollMetrics);
    };
  }, [syncScrollMetrics]);

  // Translate vertical mouse-wheel deltas while hovering inside horizontal scroll bounds
  const handleWheel = (e) => {
    const rail = railRef.current;
    if (!rail || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const maxScroll = rail.scrollWidth - rail.clientWidth;
    if (maxScroll <= 2) return;

    const atStart = rail.scrollLeft <= 1 && e.deltaY < 0;
    const atEnd = rail.scrollLeft >= maxScroll - 2 && e.deltaY > 0;
    if (!atStart && !atEnd) {
      rail.scrollLeft += e.deltaY;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // Click-and-drag support (leaves interactive child tags/text selection usable)
  const handlePointerDown = (e) => {
    if (e.button !== 0 || e.pointerType === 'touch') return;
    const rail = railRef.current;
    if (!rail) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: rail.scrollLeft,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const rail = railRef.current;
    if (!dragRef.current.active || !rail) return;
    const delta = e.clientX - dragRef.current.startX;
    rail.scrollLeft = dragRef.current.startScrollLeft - delta * 1.15;
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleKeyDown = (e) => {
    const rail = railRef.current;
    if (!rail) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      rail.scrollBy({ left: 320, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      rail.scrollBy({ left: -320, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  const scrollToCard = (idx) => {
    const rail = railRef.current;
    const card = rail?.querySelectorAll('.exp-card')[idx];
    if (!rail || !card) return;
    rail.scrollTo({
      left: card.offsetLeft,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const handleLoadedMetadata = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (!videoEl.canPlayType('video/webm')) {
      setVideoFailed(true);
      return;
    }
    if (videoEl.videoWidth && videoEl.videoHeight) {
      setAspectRatio(`${videoEl.videoWidth} / ${videoEl.videoHeight}`);
    }
  };

  const handleLoadedData = () => {
    setVideoReady(true);
    attemptPlay();
  };

  const minSegment = experiences.length > 0 ? 1 / experiences.length : 1;
  const indicatorScale = Math.min(1, minSegment + scrollProgress * (1 - minSegment));

  return (
    <section ref={sectionRef} id="experience" className="exp-section">
      <div className="exp-inner">
        <div className="exp-header-shell">
          <div className="ed-section-head">
            <div>
              <span className="ed-label">Experience</span>
              <h2 className="ed-section-title exp-title">
                Roles, training &amp; <em>applied work</em>
              </h2>
            </div>
            <span className="ed-caption">Verified academic, industrial &amp; AI internships</span>
          </div>
        </div>

        <div className="exp-split">
          {/* Left Column — Continuously Looping Transparent Avatar Video */}
          <div className="exp-avatar-col">
            <div
              className={`exp-avatar-stage ${videoReady || videoFailed ? 'is-ready' : ''}`}
              style={{ aspectRatio }}
            >
              {videoFailed ? (
                <img
                  src={EXP_FALLBACK_URL}
                  alt="Lavanya Jain seated at a desk working on a laptop alongside checklists and goal targets"
                  className="exp-avatar-media"
                />
              ) : (
                <video
                  ref={videoRef}
                  src={shouldLoadVideo ? EXP_VIDEO_URL : undefined}
                  muted
                  loop
                  playsInline
                  preload={shouldLoadVideo ? 'auto' : 'none'}
                  disablePictureInPicture
                  controlsList="nodownload noplaybackrate noremoteplayback"
                  onLoadedMetadata={handleLoadedMetadata}
                  onLoadedData={handleLoadedData}
                  onCanPlay={attemptPlay}
                  onError={() => setVideoFailed(true)}
                  className="exp-avatar-media"
                  aria-label="Animated avatar at workspace"
                />
              )}
            </div>
          </div>

          {/* Right Column — Horizontally Scrollable Experience Timeline */}
          <div className="exp-timeline-col">
            <div className="exp-progress-bar-row" aria-label="Experience timeline progression">
              <div className="exp-progress-track" aria-hidden="true">
                <div
                  className="exp-progress-fill"
                  style={{ transform: `scaleX(${indicatorScale.toFixed(4)})` }}
                />
              </div>

              <div className="exp-milestones" role="tablist" aria-label="Jump to experience entry">
                {experiences.map((exp, idx) => (
                  <button
                    key={`${exp.title}-${exp.company}-dot`}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === idx}
                    aria-label={`${exp.title} at ${exp.company}`}
                    className={`exp-milestone-dot ${activeIndex === idx ? 'is-active' : ''}`}
                    onClick={() => scrollToCard(idx)}
                  >
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={railRef}
              className={`exp-rail ${isDragging ? 'is-dragging' : ''}`}
              role="region"
              aria-label="Horizontal professional experience timeline"
              tabIndex={0}
              onScroll={syncScrollMetrics}
              onWheel={handleWheel}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerLeave={endDrag}
              onPointerCancel={endDrag}
              onKeyDown={handleKeyDown}
            >
              {experiences.map((exp, idx) => (
                <article
                  key={`${exp.title}-${exp.company}`}
                  className={`exp-card ${activeIndex === idx ? 'is-current' : ''}`}
                >
                  <div className="exp-card-spine" aria-hidden="true">
                    <span className="exp-node-dot" />
                    <span className="exp-spine-line" />
                  </div>

                  {/* 1. Company / Organisation Name */}
                  <p className="exp-card-company">{exp.company}</p>

                  {/* 2. Role / Designation */}
                  <h3 className="exp-card-role">{exp.title}</h3>

                  {/* 3. Duration & 4. Role Type / Category */}
                  <div className="exp-card-meta-row">
                    <span className="exp-card-duration">{exp.year}</span>
                    {exp.type && <span className="exp-card-type">{exp.type}</span>}
                  </div>

                  {/* 5. Existing Overview / Description (rendered if present) */}
                  {(exp.overview || exp.description) && (
                    <p className="exp-card-overview">{exp.overview || exp.description}</p>
                  )}

                  {/* 6. Existing Responsibilities & Bullet Points */}
                  {exp.points?.length > 0 && (
                    <ul className="exp-card-points">
                      {exp.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}

                  {/* 7. Existing Technology & Skill Tags */}
                  {exp.tech?.length > 0 && (
                    <div className="exp-card-tags">
                      {exp.tech.map((tag) => (
                        <span key={tag} className="exp-card-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
