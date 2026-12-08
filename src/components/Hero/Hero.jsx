import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import HeroEditorialArt from '../Illustrations/HeroEditorialArt';
import './Hero.css';

const Hero = () => {
  const { hero, contact, siteMeta } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  const handlePointerMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="home"
      className="cm-hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Sweeping background ink thread connecting text and canvas */}
      <svg
        className="cm-ambient-thread"
        viewBox="0 0 1200 620"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M-40 420 C240 240, 490 540, 790 290 C960 150, 1110 210, 1240 120"
          stroke="#8993A4"
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeDasharray="5 7"
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      <div className="cm-hero-inner">
        {/* Top Margin Metadata Strip */}
        <motion.div
          className="cm-kicker-bar"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="cm-issue-tag">{hero.issueTag}</span>
          <span className="cm-location-note">
            <span className="cm-coral-dot" aria-hidden="true" />
            <span>{siteMeta.location}</span>
          </span>
        </motion.div>

        {/* Overlapping Asymmetric Stage */}
        <div className="cm-stage">
          <motion.div
            className="cm-copy-column"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p className="ed-eyebrow cm-eyebrow" variants={itemVariants}>
              {hero.eyebrow}
            </motion.p>

            <motion.h1 className="cm-trio-headline" variants={itemVariants}>
              {hero.trio.map((line, index) => (
                <span
                  key={line.accent}
                  className={`cm-trio-line cm-step-${index}`}
                >
                  <span className={`cm-accent-word is-${line.style}`}>
                    <span className="ed-serif-italic">{line.accent}</span>
                    {line.style === 'terracotta' && (
                      <svg
                        className="cm-coral-swoosh"
                        viewBox="0 0 180 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M4 13 C58 17, 122 5, 175 11"
                          stroke="#A64B3C"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          initial={shouldReduceMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </svg>
                    )}
                  </span>{' '}
                  <span className="cm-rest-words">{line.rest}</span>
                </span>
              ))}
            </motion.h1>

            <motion.p className="cm-subline" variants={itemVariants}>
              {hero.subline}
            </motion.p>

            <motion.div className="cm-actions" variants={itemVariants}>
              <motion.a
                href={hero.primaryCta.href}
                className="cm-btn-primary"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight size={18} aria-hidden="true" />
              </motion.a>

              <motion.a
                href={hero.secondaryCta.href}
                className="cm-btn-secondary"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{hero.secondaryCta.label}</span>
              </motion.a>
            </motion.div>

            <motion.div className="cm-channels" variants={itemVariants}>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cm-channel-link"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <span className="cm-channel-sep" aria-hidden="true">/</span>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cm-channel-link"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <span className="cm-channel-sep" aria-hidden="true">/</span>
              <a href={contact.mailto} className="cm-channel-link">
                <span>{contact.email}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          {/* Overlapping Interactive Centerpiece */}
          <div className="cm-canvas-column">
            <HeroEditorialArt smoothX={smoothX} smoothY={smoothY} />
          </div>
        </div>

        {/* Bottom Index Strip */}
        <motion.div
          className="cm-bottom-ledger"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="cm-ledger-cells">
            {hero.editorialNotes.map((note) => (
              <div key={note.label} className="cm-ledger-cell">
                <span className="cm-ledger-label">{note.label}</span>
                <span className="cm-ledger-value">{note.value}</span>
              </div>
            ))}
          </div>
          <a href="#about" className="cm-scroll-cue">
            <span>Scroll to explore</span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              ↓
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
