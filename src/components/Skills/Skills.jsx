import { useEffect, useRef, useState } from 'react';
import { skillCategories } from '../../data/skillsData';
import { useMindFocus } from '../../context/useMindFocus';
import { useSmoothScroll } from '../../context/useSmoothScroll';
import { useScrollReveal, revealUp } from '../../utils/scrollReveal';
import { ATLAS_CONFIG, renderAvatarPose } from './avatarAnimation';
import './Skills.css';

const BLINK_INTERVAL_MIN = 4200;
const BLINK_INTERVAL_MAX = 6500;
const BLINK_DURATION_MS = 210;
const MAX_GAZE_SPEED = 3.2; // Max gaze units/sec prevents tearing on fast mouse whips

const Skills = () => {
  const [hoveredCategoryId, setHoveredCategoryId] = useState(null);
  const [atlasLoaded, setAtlasLoaded] = useState(false);
  const [shouldLoadAtlas, setShouldLoadAtlas] = useState(false);

  const { focusedSkillId } = useMindFocus();
  const { isScrollingRef, prefersReducedMotion: shouldReduceMotion } = useSmoothScroll();

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const scratchCanvasRef = useRef(null);
  const avatarFrameRef = useRef(null);
  const atlasImgRef = useRef(null);
  const sectionVisibleRef = useRef(false);
  const startAnimationRef = useRef(null);
  const stopAnimationRef = useRef(null);

  useScrollReveal(sectionRef, (_gsap, _ST, scope) => {
    revealUp(scope.querySelector('.ed-section-head'), { y: 16, duration: 0.6 });
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!('IntersectionObserver' in window)) {
      const frameId = window.requestAnimationFrame(() => {
        sectionVisibleRef.current = true;
        setShouldLoadAtlas(true);
      });
      return () => window.cancelAnimationFrame(frameId);
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadAtlas(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '480px 0px' }
    );
    const visibilityObserver = new IntersectionObserver((entries) => {
      sectionVisibleRef.current = Boolean(entries[0]?.isIntersecting);
      if (sectionVisibleRef.current) startAnimationRef.current?.();
      else stopAnimationRef.current?.();
    });

    preloadObserver.observe(section);
    visibilityObserver.observe(section);

    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
      sectionVisibleRef.current = false;
      stopAnimationRef.current?.();
    };
  }, []);

  // Mutable rAF refs — keeps cursor tracking at 60fps with zero React re-renders
  const targetGazeRef = useRef({ x: 0, y: 0 });
  const currentGazeRef = useRef({ x: 0, y: 0 });
  const reduceMotionRef = useRef(Boolean(shouldReduceMotion));

  useEffect(() => {
    reduceMotionRef.current = Boolean(shouldReduceMotion);
  }, [shouldReduceMotion]);

  // Load the sprite atlas near the section and animate only while it is visible.
  useEffect(() => {
    if (!shouldLoadAtlas) return undefined;

    let cancelled = false;
    let rafId = 0;
    let isRunning = false;

    if (!scratchCanvasRef.current) {
      const offscreen = document.createElement('canvas');
      offscreen.width = ATLAS_CONFIG.cellW;
      offscreen.height = ATLAS_CONFIG.cellH;
      scratchCanvasRef.current = offscreen;
    }

    const img = new Image();
    img.decoding = 'async';
    img.src = ATLAS_CONFIG.atlasUrl;

    const startLoop = () => {
      if (cancelled) return;
      atlasImgRef.current = img;
      setAtlasLoaded(true);

      renderAvatarPose(
        canvasRef.current,
        scratchCanvasRef.current,
        img,
        currentGazeRef.current.x,
        currentGazeRef.current.y,
        0
      );

      let lastTime = performance.now();
      let idleAccumMs = 0;
      let nextBlinkAtMs =
        BLINK_INTERVAL_MIN + Math.random() * (BLINK_INTERVAL_MAX - BLINK_INTERVAL_MIN);
      let blinkElapsedMs = -1;

      const tick = (now) => {
        if (cancelled || !isRunning) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        const dtMs = dt * 1000;
        lastTime = now;

        const target = targetGazeRef.current;
        const curr = currentGazeRef.current;

        if (reduceMotionRef.current) {
          const reducedChanged =
            Math.abs(target.x - curr.x) > 0.001 || Math.abs(target.y - curr.y) > 0.001;
          if (reducedChanged) {
            curr.x = target.x;
            curr.y = target.y;
            renderAvatarPose(canvasRef.current, scratchCanvasRef.current, img, curr.x, curr.y, 0);
          }
          rafId = window.requestAnimationFrame(tick);
          return;
        }

        const easeFactor = 1 - Math.exp(-9.5 * dt);
        const dx = target.x - curr.x;
        const dy = target.y - curr.y;
        const dist = Math.hypot(dx, dy);
        const moved = dist > 0.001;

        if (moved) {
          const maxStep = MAX_GAZE_SPEED * dt;
          const desiredStep = dist * easeFactor;
          const stepRatio = desiredStep > maxStep ? maxStep / dist : easeFactor;
          curr.x += dx * stepRatio;
          curr.y += dy * stepRatio;
          if (Math.abs(target.x - curr.x) < 0.002) curr.x = target.x;
          if (Math.abs(target.y - curr.y) < 0.002) curr.y = target.y;
        }

        let blinkWeight = 0;
        const isAtCenterIdle =
          Math.hypot(curr.x, curr.y) < 0.06 && Math.hypot(target.x, target.y) < 0.06;

        if (isAtCenterIdle) {
          idleAccumMs += dtMs;
          if (blinkElapsedMs < 0 && idleAccumMs >= nextBlinkAtMs) {
            blinkElapsedMs = 0;
            idleAccumMs = 0;
            nextBlinkAtMs =
              BLINK_INTERVAL_MIN + Math.random() * (BLINK_INTERVAL_MAX - BLINK_INTERVAL_MIN);
          }
          if (blinkElapsedMs >= 0) {
            blinkElapsedMs += dtMs;
            if (blinkElapsedMs >= BLINK_DURATION_MS) {
              blinkElapsedMs = -1;
              blinkWeight = 0;
            } else {
              const p = blinkElapsedMs / BLINK_DURATION_MS;
              blinkWeight = Math.sin(p * Math.PI);
            }
          }
        } else {
          idleAccumMs = 0;
          blinkElapsedMs = -1;
        }

        if (moved || blinkWeight > 0 || blinkElapsedMs >= 0) {
          renderAvatarPose(
            canvasRef.current,
            scratchCanvasRef.current,
            img,
            curr.x,
            curr.y,
            blinkWeight
          );
        }

        rafId = window.requestAnimationFrame(tick);
      };

      const startAnimation = () => {
        if (cancelled || isRunning) return;
        isRunning = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      };
      const stopAnimation = () => {
        if (!isRunning) return;
        isRunning = false;
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      };

      startAnimationRef.current = startAnimation;
      stopAnimationRef.current = stopAnimation;
      if (sectionVisibleRef.current) startAnimation();
    };

    if (img.decode) {
      img.decode().then(startLoop).catch(() => {
        img.onload = startLoop;
      });
    } else {
      img.onload = startLoop;
    }

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      stopAnimationRef.current = null;
      startAnimationRef.current = null;
    };
  }, [shouldLoadAtlas]);

  const handleSectionPointerMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (isScrollingRef.current) return;
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));

    targetGazeRef.current = { x: nx, y: ny };
  };

  const handleSectionPointerLeave = () => {
    targetGazeRef.current = { x: 0, y: 0 };
  };

  const handleCategoryEnter = (cat) => {
    setHoveredCategoryId(cat.id);
  };

  const handleCategoryLeave = () => {
    setHoveredCategoryId(null);
  };

  const leftCategories = [skillCategories[0], skillCategories[2]]; // 01 Web Development, 03 Databases
  const rightCategories = [skillCategories[1], skillCategories[3]]; // 02 AI / ML, 04 Tools & Platforms

  const renderCategoryCard = (cat, indexNum) => {
    const isHovered = hoveredCategoryId === cat.id;
    return (
      <article
        key={cat.id}
        className={`skill-cat-box is-${cat.position} ${isHovered ? 'is-hovered' : ''}`}
        onMouseEnter={() => handleCategoryEnter(cat)}
        onMouseLeave={handleCategoryLeave}
      >
        <div className="cat-box-header">
          <div className="cat-box-top">
            <span className="cat-box-index">0{indexNum}</span>
            <span className="cat-box-count">{cat.skills.length} skills</span>
          </div>
          <h3 className="cat-box-title">{cat.label}</h3>
          {cat.summary && <p className="cat-box-summary">{cat.summary}</p>}
        </div>

        <ul className="cat-skill-tags" aria-label={`${cat.label} technologies`}>
          {cat.skills.map((skill) => (
            <li
              key={skill.id}
              className={`cat-skill-tag ${focusedSkillId === skill.id ? 'is-focused' : ''}`}
            >
              {skill.name}
            </li>
          ))}
        </ul>
      </article>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section"
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
    >
      <div className="skills-inner">
        <div className="ed-section-head">
          <div>
            <span className="ed-label">Skills &amp; Technologies</span>
            <h2 className="ed-section-title skills-heading">
              Technical capabilities &amp; <em>focus</em>
            </h2>
          </div>
          <span className="ed-caption">
            Move across this section to guide the avatar&apos;s gaze; hover a domain to explore its skills
          </span>
        </div>

        {/* Full-Width 3-Column Composition: Left Category Cards | Center 3D Avatar | Right Category Cards */}
        <div className="skills-stage">
          <div className="skills-flank-col is-left">
            {renderCategoryCard(leftCategories[0], 1)}
            {renderCategoryCard(leftCategories[1], 3)}
          </div>

          <div className="skills-avatar-col">
            <div ref={avatarFrameRef} className="avatar-canvas-card">
              {!atlasLoaded && (
                <div className="avatar-loading-placeholder" aria-hidden="true">
                  Loading avatar...
                </div>
              )}
              <canvas
                ref={canvasRef}
                width={ATLAS_CONFIG.cellW}
                height={ATLAS_CONFIG.cellH}
                className="avatar-pose-canvas"
                role="img"
                aria-label="Interactive developer avatar looking toward the pointer across the Skills section"
              />
            </div>
          </div>

          <div className="skills-flank-col is-right">
            {renderCategoryCard(rightCategories[0], 2)}
            {renderCategoryCard(rightCategories[1], 4)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
