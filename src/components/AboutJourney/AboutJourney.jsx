import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Compass, Layers, Cpu, Bookmark, TrendingUp } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import './AboutJourney.css';

const blockIcons = [Compass, Layers, Cpu, Bookmark];

const AboutJourney = () => {
  const { about } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="story-section">
      <div className="story-inner">
        {/* Section Header */}
        <motion.div
          className="story-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="ed-eyebrow story-eyebrow">02 // BACKGROUND &amp; APPROACH</span>
          <h2 className="story-heading">
            More than just <span className="ed-serif-italic story-heading-accent">code</span>
          </h2>
        </motion.div>

        {/* Asymmetric Editorial Spread: Hairline Essays + Charcoal Dossier */}
        <div className="story-spread">
          {/* Left: Numbered Editorial Notes separated by subtle horizontal rules */}
          <div className="story-notes-list">
            {about.blocks.map((block, index) => {
              const Icon = blockIcons[index % blockIcons.length];
              return (
                <motion.article
                  key={block.title}
                  className="story-essay-row"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="story-row-meta">
                    <span className="story-note-index">0{index + 1}</span>
                    <span className="story-row-icon" aria-hidden="true">
                      <Icon size={15} />
                    </span>
                  </div>
                  <div className="story-row-content">
                    <h3 className="story-note-title">{block.title}</h3>
                    <p className="story-note-text">{block.text}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Right: Deep Charcoal Academic Dossier */}
          <motion.aside
            className="academic-ledger"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Academic snapshot"
          >
            <div className="ledger-head">
              <div className="ledger-badge">
                <GraduationCap size={17} aria-hidden="true" />
                <span>Academic Record</span>
              </div>
              <span className="ed-mono-meta">{about.academics.timeline}</span>
            </div>

            <div className="ledger-degree-block">
              <h3 className="ledger-degree">{about.academics.degree}</h3>
              <p className="ledger-university">{about.academics.university}</p>
            </div>

            <div className="ledger-metrics">
              <div className="ledger-metric-card is-cgpa">
                <span className="metric-label">Overall CGPA</span>
                <span className="metric-number">{about.academics.overallCgpa}</span>
              </div>

              <div className="ledger-metric-card is-sgpa">
                <span className="metric-label">Semester 5 SGPA</span>
                <span className="metric-number">{about.academics.sem5Sgpa}</span>
              </div>
            </div>

            {/* Clean Terracotta Trajectory Line */}
            <div className="ledger-trajectory">
              <svg viewBox="0 0 280 56" fill="none" className="trajectory-svg" aria-hidden="true">
                <line x1="12" y1="44" x2="268" y2="44" stroke="#8993A4" strokeOpacity="0.22" strokeDasharray="4 4" />
                <motion.path
                  d="M16 40 C86 38, 134 26, 260 12"
                  stroke="#A64B3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
                <circle cx="16" cy="40" r="4" fill="#111827" stroke="#8993A4" strokeWidth="1.5" />
                <circle cx="260" cy="12" r="5" fill="#A64B3C" stroke="#EAE4D8" strokeWidth="1.5" />
              </svg>
              <div className="ledger-note-pill">
                <TrendingUp size={14} aria-hidden="true" />
                <span>{about.academics.note}</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default AboutJourney;
