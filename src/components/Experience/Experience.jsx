import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import './Experience.css';

const Experience = () => {
  const pathContainerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: pathContainerRef,
    offset: ['start 82%', 'end 68%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="experience" className="chronology-section">
      <div className="chronology-inner">
        <motion.div
          className="chronology-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="ed-eyebrow chronology-eyebrow">03 // FIELD CHRONOLOGY</span>
          <h2 className="chronology-heading">
            Where ideas met <span className="ed-serif-italic chronology-accent">practice</span>
          </h2>
        </motion.div>

        <div className="chronology-axis-wrap" ref={pathContainerRef}>
          {/* Left Vertical Scroll-Drawn Axis */}
          <div className="chronology-rail" aria-hidden="true">
            <span className="rail-track" />
            <motion.span
              className="rail-fill"
              style={shouldReduceMotion ? { scaleY: 1 } : { scaleY }}
            />
          </div>

          <div className="chronology-list">
            {portfolioData.experiences.map((exp, i) => (
              <motion.article
                key={`${exp.title}-${exp.year}`}
                className="chronology-entry"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.58, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="chronology-marker" aria-hidden="true">
                  <span className="marker-dot" />
                </div>

                {/* Left Index Margin: Number, Period, Organization */}
                <div className="chronology-meta">
                  <span className="chronology-num">0{i + 1}</span>
                  <span className="chronology-year">{exp.year}</span>
                  <h4 className="chronology-company">{exp.company}</h4>
                </div>

                {/* Right Editorial Detail Panel */}
                <div className="chronology-card">
                  <h3 className="chronology-title">{exp.title}</h3>
                  <ul className="chronology-points">
                    {exp.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
