import { useState, useMemo } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { RotateCcw, Sparkles, Layers, ArrowRight } from 'lucide-react';
import { skillCategories } from '../../data/skillsData';
import { portfolioData } from '../../data/portfolioData';
import { useMindFocus } from '../../context/useMindFocus';
import avatarImg from '../../assets/creative-avatar.png';
import './Skills.css';

const UNIVERSE_W = 1000;
const UNIVERSE_H = 680;
const AVATAR_CENTER = { x: 500, y: 300 };

const buildCurvePath = (x1, y1, x2, y2, curveSign = 1) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const cx = mx - dy * 0.16 * curveSign;
  const cy = my + dx * 0.16 * curveSign;
  return `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
};

const getTilt = (index) => {
  const tilts = [-1.8, 1.4, -1.1, 1.9, -0.8, 1.2];
  return tilts[index % tilts.length];
};

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredSkillId, setHoveredSkillId] = useState(null);
  const [pinnedSkillId, setPinnedSkillId] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const { focusedSkillId, jumpToProjectsForSkill, clearMindFocus } = useMindFocus();

  // Subtle cursor-responsive motion for the central avatar
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  const avatarX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const avatarY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const avatarRotate = useTransform(smoothX, [-1, 1], [-1.5, 1.5]);
  const haloX = useTransform(smoothX, [-1, 1], [12, -12]);
  const haloY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handleStagePointerMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleStagePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const allSkills = useMemo(
    () =>
      skillCategories
        .flatMap((cat, catIndex) =>
          cat.skills.map((skill, skillIndex) => ({
            ...skill,
            catIndex,
            skillIndex,
            categoryId: cat.id,
            categoryLabel: cat.label,
            categoryColor: cat.color,
            categoryTint: cat.tint,
            hub: cat.hub,
            tilt: getTilt(skillIndex),
          }))
        )
        .map((item, seqIndex) => ({ ...item, seqIndex })),
    []
  );

  const effectivePinnedId = pinnedSkillId ?? focusedSkillId;
  const activeSkillId = hoveredSkillId || effectivePinnedId;
  const activeSkill = allSkills.find((s) => s.id === activeSkillId) || null;
  const activeCatObj =
    selectedCategory !== 'all'
      ? skillCategories.find((c) => c.id === selectedCategory) || null
      : null;

  const isFiltering = selectedCategory !== 'all' || Boolean(activeSkillId);
  const hasLinkedProjects = activeSkill
    ? portfolioData.projects.some((p) => p.linkedSkills?.includes(activeSkill.id))
    : false;

  const handleSelectCategory = (catId) => {
    setPinnedSkillId(null);
    clearMindFocus();
    setSelectedCategory((prev) => (prev === catId ? 'all' : catId));
  };

  const handleReset = () => {
    setSelectedCategory('all');
    setPinnedSkillId(null);
    setHoveredSkillId(null);
    clearMindFocus();
  };

  const handleSkillClick = (skill) => {
    clearMindFocus();
    setPinnedSkillId((prev) => (prev === skill.id ? null : skill.id));
  };

  const isSkillHighlighted = (skill) => {
    if (activeSkill) {
      if (activeSkill.id === skill.id) return true;
      if (selectedCategory === 'all') return skill.categoryId === activeSkill.categoryId;
    }
    if (selectedCategory !== 'all') {
      return skill.categoryId === selectedCategory;
    }
    return true;
  };

  const mobileVisibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="toolkit-section">
      <div className="toolkit-inner">
        {/* Editorial Section Header */}
        <motion.div
          className="toolkit-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="toolkit-title-group">
            <span className="ed-eyebrow toolkit-eyebrow">07 // MY CREATIVE TOOLKIT</span>
            <h2 className="toolkit-heading">
              The Skill <span className="ed-serif-italic toolkit-heading-accent">Universe</span>
            </h2>
          </div>
          <p className="toolkit-subtitle">
            Select a category or click any node to inspect how languages, models, and frameworks connect across my projects.
          </p>
        </motion.div>

        {/* Category Filter Controls */}
        <div className="toolkit-controls" role="toolbar" aria-label="Filter skills by category">
          <button
            type="button"
            className={`toolkit-filter-btn is-all ${selectedCategory === 'all' && !pinnedSkillId ? 'is-active' : ''}`}
            onClick={handleReset}
            aria-pressed={selectedCategory === 'all' && !pinnedSkillId}
          >
            <Layers size={14} aria-hidden="true" />
            <span>All Skills ({allSkills.length})</span>
          </button>

          {skillCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`toolkit-filter-btn ${isSelected ? 'is-active' : ''}`}
                onClick={() => handleSelectCategory(cat.id)}
                aria-pressed={isSelected}
                style={{ '--cat-accent': cat.color }}
              >
                <span
                  className="filter-dot"
                  style={{ backgroundColor: cat.color }}
                  aria-hidden="true"
                />
                <span>{cat.label}</span>
                <span className="filter-count">{cat.skills.length}</span>
              </button>
            );
          })}

          {isFiltering && (
            <button
              type="button"
              className="toolkit-reset-btn"
              onClick={handleReset}
              aria-label="Reset skill selection"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Interactive Inspector Banner */}
        <div className="toolkit-inspector" aria-live="polite">
          <AnimatePresence mode="wait">
            {activeSkill ? (
              <motion.div
                key={activeSkill.id}
                className="inspector-content"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="inspector-main">
                  <span
                    className="inspector-badge"
                    style={{
                      backgroundColor: activeSkill.categoryColor,
                      color:
                        activeSkill.categoryColor === '#D8CFC0' ||
                        activeSkill.categoryColor === '#B89B72'
                          ? '#080D18'
                          : '#EAE4D8',
                    }}
                  >
                    {activeSkill.categoryLabel}
                  </span>
                  <strong className="inspector-name">{activeSkill.name}</strong>
                  <span className="inspector-desc">{activeSkill.description}</span>
                </div>
                {activeSkill.projectContext && (
                  <div className="inspector-context">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>{activeSkill.projectContext}</span>
                  </div>
                )}
                {hasLinkedProjects && (
                  <button
                    type="button"
                    className="inspector-jump-btn"
                    onClick={() => jumpToProjectsForSkill(activeSkill)}
                  >
                    <span>See in Projects</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                )}
              </motion.div>
            ) : activeCatObj ? (
              <motion.div
                key={activeCatObj.id}
                className="inspector-content"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="inspector-main">
                  <span
                    className="inspector-badge"
                    style={{
                      backgroundColor: activeCatObj.color,
                      color:
                        activeCatObj.color === '#D8CFC0' ||
                        activeCatObj.color === '#B89B72'
                          ? '#080D18'
                          : '#EAE4D8',
                    }}
                  >
                    {activeCatObj.label}
                  </span>
                  <span className="inspector-desc">{activeCatObj.summary}</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="default-inspector"
                className="inspector-content is-idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <span className="ed-mono-meta">
                  HOVER OR CLICK ANY NODE TO INSPECT EXPERIENCE &amp; PROJECT CONTEXT
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* DESKTOP: Spatial Skill Universe around 3D Avatar */}
        <div
          className="universe-desktop-stage"
          onPointerMove={handleStagePointerMove}
          onPointerLeave={handleStagePointerLeave}
        >
          {/* Registration Marks */}
          <span className="uni-crop uni-tl" aria-hidden="true">+</span>
          <span className="uni-crop uni-tr" aria-hidden="true">+</span>
          <span className="uni-crop uni-bl" aria-hidden="true">+</span>
          <span className="uni-crop uni-br" aria-hidden="true">+</span>

          {/* SVG Connection Lines Layer (draws outward from Avatar -> Hubs -> Skill Nodes) */}
          <svg
            className="universe-svg"
            viewBox={`0 0 ${UNIVERSE_W} ${UNIVERSE_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Subtle orbital rings around center avatar */}
            <circle
              cx={AVATAR_CENTER.x}
              cy={AVATAR_CENTER.y}
              r="165"
              fill="none"
              stroke="#8993A4"
              strokeOpacity="0.16"
              strokeWidth="1.1"
              strokeDasharray="6 6"
            />
            <circle
              cx={AVATAR_CENTER.x}
              cy={AVATAR_CENTER.y}
              r="255"
              fill="none"
              stroke="#A64B3C"
              strokeOpacity="0.18"
              strokeWidth="1"
              strokeDasharray="3 8"
            />

            {/* Primary Avatar-to-Category Hub Lines */}
            {skillCategories.map((cat, idx) => {
              const hx = cat.hub.x * (UNIVERSE_W / 100);
              const hy = cat.hub.y * (UNIVERSE_H / 100);
              const pathD = buildCurvePath(
                AVATAR_CENTER.x,
                AVATAR_CENTER.y,
                hx,
                hy,
                idx % 2 === 0 ? 1 : -1
              );
              const isCatActive =
                selectedCategory === cat.id ||
                activeSkill?.categoryId === cat.id;
              const dimmed = isFiltering && !isCatActive;

              return (
                <g key={`hub-${cat.id}`}>
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke={isCatActive ? cat.color : '#8993A4'}
                    strokeWidth={isCatActive ? 2.4 : 1.25}
                    strokeOpacity={dimmed ? 0.08 : isCatActive ? 0.9 : 0.3}
                    strokeLinecap="round"
                    initial={shouldReduceMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      pathLength: { duration: 0.75, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] },
                      strokeOpacity: { duration: 0.25 },
                    }}
                  />
                  <motion.circle
                    cx={hx}
                    cy={hy}
                    r={isCatActive ? 6 : 4.2}
                    fill={cat.color}
                    fillOpacity={dimmed ? 0.2 : 1}
                    stroke="#080D18"
                    strokeWidth="1.4"
                    initial={shouldReduceMotion ? false : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.3, delay: 0.25 + idx * 0.08 }}
                  />
                </g>
              );
            })}

            {/* Category Hub-to-Skill Branch Lines */}
            {allSkills.map((skill) => {
              const hx = skill.hub.x * (UNIVERSE_W / 100);
              const hy = skill.hub.y * (UNIVERSE_H / 100);
              const sx = skill.x * (UNIVERSE_W / 100);
              const sy = skill.y * (UNIVERSE_H / 100);
              const branchD = buildCurvePath(
                hx,
                hy,
                sx,
                sy,
                skill.seqIndex % 2 === 0 ? -0.7 : 0.7
              );
              const highlighted = isSkillHighlighted(skill);
              const isExact = activeSkill?.id === skill.id;
              const isCatHighlighted =
                selectedCategory === skill.categoryId ||
                activeSkill?.categoryId === skill.categoryId;
              const dimmed = isFiltering && !highlighted;

              return (
                <motion.path
                  key={`line-${skill.id}`}
                  d={branchD}
                  fill="none"
                  stroke={isExact || isCatHighlighted ? skill.categoryColor : '#8993A4'}
                  strokeWidth={isExact ? 2.4 : highlighted && isFiltering ? 1.8 : 1.1}
                  strokeOpacity={dimmed ? 0.08 : isExact ? 0.95 : highlighted && isFiltering ? 0.78 : 0.26}
                  strokeDasharray={isExact || isCatHighlighted ? 'none' : '4 4'}
                  initial={shouldReduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    pathLength: {
                      duration: 0.6,
                      delay: 0.2 + skill.catIndex * 0.08 + skill.skillIndex * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    },
                    strokeOpacity: { duration: 0.25 },
                  }}
                />
              );
            })}
          </svg>

          {/* Center 3D Avatar Anchor (Enlarged ~18% + subtle cursor parallax) */}
          <div className="universe-avatar-center">
            <motion.div
              className="universe-avatar-motion"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 26, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="avatar-halo"
                style={shouldReduceMotion ? undefined : { x: haloX, y: haloY }}
                aria-hidden="true"
              />
              <motion.div
                className="avatar-cursor-layer"
                style={
                  shouldReduceMotion
                    ? undefined
                    : { x: avatarX, y: avatarY, rotate: avatarRotate }
                }
              >
                <motion.div
                  className="avatar-float-wrapper"
                  animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img
                    src={avatarImg}
                    alt="3D stylized character of Lavanya Jain wearing glasses, a blue jacket, lime hair clip, headphones, and holding a laptop"
                    width={682}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="creative-avatar-img"
                  />
                </motion.div>
              </motion.div>
              <span className="avatar-caption-pill">
                <span className="caption-dot" aria-hidden="true" />
                <span>CURIOUS BUILDER · {allSkills.length} TOOLS</span>
              </span>
            </motion.div>
          </div>

          {/* 30 Interactive Sticker Skill Nodes (Sequential pop-out + Subtle float + Polished hover) */}
          {allSkills.map((skill) => {
            const highlighted = isSkillHighlighted(skill);
            const isSelected = effectivePinnedId === skill.id || hoveredSkillId === skill.id;
            const isCategoryHighlighted =
              isFiltering && highlighted && selectedCategory === skill.categoryId;
            const floatSign = skill.seqIndex % 2 === 0 ? 1 : -1;
            const shouldFloat = !shouldReduceMotion && !isSelected;

            return (
              <motion.div
                key={skill.id}
                className={`sticker-slot ${isSelected ? 'is-front' : ''}`}
                style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 19,
                  delay: 0.24 + skill.seqIndex * 0.032,
                }}
              >
                <motion.div
                  className="sticker-float-shell"
                  animate={
                    shouldFloat
                      ? {
                          x: [0, 2.2 * floatSign, 0],
                          y: [0, -3.5 * floatSign, 0],
                        }
                      : { x: 0, y: 0 }
                  }
                  transition={
                    shouldFloat
                      ? {
                          x: {
                            duration: 5.2 + (skill.seqIndex % 4) * 0.5,
                            delay: 1.1 + (skill.seqIndex % 6) * 0.18,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          },
                          y: {
                            duration: 4.4 + (skill.seqIndex % 5) * 0.45,
                            delay: 1.1 + (skill.seqIndex % 6) * 0.18,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          },
                        }
                      : { duration: 0.2 }
                  }
                >
                  <motion.button
                    type="button"
                    className={`skill-sticker ${isSelected ? 'is-selected' : ''} ${
                      isCategoryHighlighted ? 'is-cat-highlighted' : ''
                    } ${isFiltering && !highlighted ? 'is-dimmed' : ''}`}
                    style={{
                      '--sticker-accent': skill.categoryColor,
                      '--sticker-tint': skill.categoryTint,
                    }}
                    initial={{ rotate: skill.tilt }}
                    animate={{ rotate: isSelected || isCategoryHighlighted ? 0 : skill.tilt }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { y: -4, scale: 1.07, rotate: 0 }
                    }
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    onMouseEnter={() => setHoveredSkillId(skill.id)}
                    onMouseLeave={() => setHoveredSkillId(null)}
                    onFocus={() => setHoveredSkillId(skill.id)}
                    onBlur={() => setHoveredSkillId(null)}
                    onClick={() => handleSkillClick(skill)}
                    aria-pressed={effectivePinnedId === skill.id}
                  >
                    <span
                      className="sticker-dot"
                      style={{ backgroundColor: skill.categoryColor }}
                      aria-hidden="true"
                    />
                    <span className="sticker-label">{skill.name}</span>
                  </motion.button>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* MOBILE & TABLET: Simplified Interactive Avatar + Sticker Cluster */}
        <div className="universe-mobile-layout">
          <div className="mobile-avatar-stage">
            <div className="mobile-avatar-ring" aria-hidden="true" />
            <motion.img
              src={avatarImg}
              alt="3D stylized character of Lavanya Jain holding a laptop"
              width={682}
              height={1024}
              loading="lazy"
              decoding="async"
              className="mobile-avatar-img"
              animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div className="mobile-categories-stack">
            {mobileVisibleCategories.map((cat, catIdx) => (
              <div key={cat.id} className="mobile-category-card">
                <div className="mobile-cat-header">
                  <span
                    className="filter-dot"
                    style={{ backgroundColor: cat.color }}
                    aria-hidden="true"
                  />
                  <h3>{cat.label}</h3>
                </div>
                <div className="mobile-sticker-wrap">
                  {cat.skills.map((skill, idx) => {
                    const isSelected = effectivePinnedId === skill.id;
                    const enrichedSkill = {
                      ...skill,
                      categoryId: cat.id,
                      categoryLabel: cat.label,
                      categoryColor: cat.color,
                      categoryTint: cat.tint,
                    };
                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        className={`skill-sticker mobile-sticker ${isSelected ? 'is-selected' : ''}`}
                        style={{
                          '--sticker-accent': cat.color,
                          '--sticker-tint': cat.tint,
                        }}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{
                          type: 'spring',
                          stiffness: 270,
                          damping: 20,
                          delay: 0.06 + catIdx * 0.06 + idx * 0.03,
                        }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => handleSkillClick(enrichedSkill)}
                        aria-pressed={isSelected}
                      >
                        <span
                          className="sticker-dot"
                          style={{ backgroundColor: cat.color }}
                          aria-hidden="true"
                        />
                        <span className="sticker-label">{skill.name}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
