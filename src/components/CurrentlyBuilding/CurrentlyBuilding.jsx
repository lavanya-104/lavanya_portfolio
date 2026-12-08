import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, Palette, Fingerprint, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useMindFocus } from '../../context/useMindFocus';
import './CurrentlyBuilding.css';

const featureIcons = [Sparkles, Palette, Fingerprint, ShieldCheck];

const CurrentlyBuilding = () => {
  const { currentlyBuilding } = portfolioData;
  const [activeToneId, setActiveToneId] = useState(currentlyBuilding.tonePresets[0].id);
  const shouldReduceMotion = useReducedMotion();
  const { jumpToSkillInUniverse } = useMindFocus();

  const activeTone =
    currentlyBuilding.tonePresets.find((t) => t.id === activeToneId) ||
    currentlyBuilding.tonePresets[0];

  return (
    <section id="building" className="workbench-section">
      <div className="workbench-inner">
        <div className="workbench-grid">
          {/* Left Column: Narrative & Features */}
          <motion.div
            className="workbench-copy"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="workbench-eyebrow-row">
              <span className="ed-eyebrow workbench-num">04 // IN THE LAB</span>
              <span className="workbench-badge">
                <span className="badge-pulse" aria-hidden="true" />
                <span>{currentlyBuilding.badge}</span>
              </span>
            </div>

            <h2 className="workbench-heading">
              {currentlyBuilding.title.split(' ')[0]}{' '}
              <span className="ed-serif-italic workbench-accent">
                {currentlyBuilding.title.split(' ')[1]}
              </span>
            </h2>
            <p className="workbench-subtitle">{currentlyBuilding.subtitle}</p>

            <ul className="workbench-feature-list">
              {currentlyBuilding.features.map((feat, idx) => {
                const Icon = featureIcons[idx % featureIcons.length];
                return (
                  <li key={feat} className="workbench-feature-item">
                    <span className="feature-icon-box" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <span>{feat}</span>
                  </li>
                );
              })}
            </ul>

            <div className="workbench-skill-links">
              <span className="ed-mono-meta">CONNECTED NODES:</span>
              <button
                type="button"
                className="workbench-node-link"
                onClick={() => jumpToSkillInUniverse('computer-vision', 'Computer Vision')}
              >
                Computer Vision →
              </button>
              <button
                type="button"
                className="workbench-node-link"
                onClick={() => jumpToSkillInUniverse('generative-ai', 'Generative AI')}
              >
                Generative AI →
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Color-Science Prototype Card */}
          <motion.div
            className="workbench-visual"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="workbench-card">
              <div className="wb-card-header">
                <div className="wb-tags">
                  <span>AI</span>
                  <span>Color Theory</span>
                  <span>Web App</span>
                </div>
                <div className="wb-live-pill">
                  <span className="wb-live-dot" aria-hidden="true" />
                  <span>Interactive Preview</span>
                </div>
              </div>

              <h3 className="wb-app-title">{currentlyBuilding.appTitle}</h3>

              {/* Tone Switcher */}
              <div className="wb-tone-picker" role="group" aria-label="Try skin tone color theory presets">
                <span className="wb-picker-label">Test Skin Tone Preset</span>
                <div className="wb-tone-buttons">
                  {currentlyBuilding.tonePresets.map((preset) => {
                    const isActive = preset.id === activeTone.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        className={`wb-tone-btn ${isActive ? 'is-active' : ''}`}
                        onClick={() => setActiveToneId(preset.id)}
                        aria-pressed={isActive}
                      >
                        <span
                          className="wb-tone-dot"
                          style={{ backgroundColor: preset.swatch }}
                          aria-hidden="true"
                        />
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Color Recommendation Readout */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTone.id}
                  className="wb-preview-box"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="wb-detected-row">
                    <div
                      className="wb-swatch-large"
                      style={{ backgroundColor: activeTone.swatch }}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="wb-detected-title">{activeTone.label}</div>
                      <div className="wb-detected-sub">{activeTone.undertone}</div>
                    </div>
                  </div>

                  <p className="wb-theory-note">{activeTone.theoryNote}</p>

                  <div className="wb-rec-grid">
                    <div className="wb-rec-card">
                      <span
                        className="wb-rec-circle"
                        style={{ backgroundColor: activeTone.lipstick.color }}
                        aria-hidden="true"
                      />
                      <div>
                        <span className="wb-rec-type">Lipstick</span>
                        <strong className="wb-rec-name">{activeTone.lipstick.name}</strong>
                      </div>
                    </div>

                    <div className="wb-rec-card">
                      <span
                        className="wb-rec-circle"
                        style={{ backgroundColor: activeTone.foundation.color }}
                        aria-hidden="true"
                      />
                      <div>
                        <span className="wb-rec-type">Foundation</span>
                        <strong className="wb-rec-name">{activeTone.foundation.name}</strong>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="wb-card-footer">
                <div className="wb-progress-track" aria-hidden="true">
                  <div className="wb-progress-fill" />
                </div>
                <span className="wb-version">{currentlyBuilding.version}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CurrentlyBuilding;
