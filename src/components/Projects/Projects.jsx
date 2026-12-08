import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { skillCategories } from '../../data/skillsData';
import { useMindFocus } from '../../context/useMindFocus';
import ProjectArtwork from '../Illustrations/ProjectArtwork';
import './Projects.css';

const Projects = () => {
  const scrollRef = useRef(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const {
    focusedSkillId,
    focusedSkillName,
    jumpToSkillInUniverse,
    clearMindFocus,
  } = useMindFocus();

  const allSkillLookup = skillCategories.flatMap((c) =>
    c.skills.map((s) => ({ id: s.id, name: s.name }))
  );

  // Find matching skill ID for a card's tech badge label
  const resolveSkillId = (techLabel) => {
    const normalized = techLabel.toLowerCase();
    if (normalized.includes('react')) return 'react';
    if (normalized === 'js' || normalized.includes('javascript')) return 'javascript';
    if (normalized === 'node') return 'nodejs';
    if (normalized === 'sqlite') return 'sqlite';
    if (normalized === 'sql') return 'sql';
    if (normalized === 'css') return 'css';
    if (normalized === 'python') return 'python';
    if (normalized === 'c++') return 'cpp';
    const found = allSkillLookup.find((s) => s.name.toLowerCase() === normalized);
    return found ? found.id : null;
  };

  const isProjectMatch = (project) => {
    if (!focusedSkillId) return true;
    return project.linkedSkills?.includes(focusedSkillId);
  };

  const matchCount = focusedSkillId
    ? portfolioData.projects.filter((p) => isProjectMatch(p)).length
    : portfolioData.projects.length;

  // Close modal on Escape
  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  // Smart wheel scroll: scroll horizontally only while inside track bounds
  const handleWheel = (e) => {
    const el = scrollRef.current;
    if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const atStart = el.scrollLeft <= 1 && e.deltaY < 0;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 && e.deltaY > 0;

    if (!atStart && !atEnd) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };

  // Real click-and-drag scrolling
  const handlePointerDown = (e) => {
    if (e.button !== 0 || e.target.closest('button, a')) return;
    const el = scrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const state = dragStateRef.current;
    const el = scrollRef.current;
    if (!state.isDown || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - state.startX) * 1.25;
    if (Math.abs(walk) > 6) state.moved = true;
    el.scrollLeft = state.scrollLeft - walk;
  };

  const endDrag = () => {
    dragStateRef.current.isDown = false;
    setIsDragging(false);
  };

  const scrollByCards = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 390, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="exhibition-section">
      <div className="exhibition-inner">
        <motion.div
          className="exhibition-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="exhibition-title-wrap">
            <span className="ed-eyebrow exhibition-eyebrow">05 // SELECTED WORK</span>
            <h2 className="exhibition-title">
              Studio <span className="ed-serif-italic exhibition-accent">Exhibition</span>
            </h2>
          </div>

          <div className="exhibition-controls">
            <span className="exhibition-hint">Scroll, drag, or inspect cards</span>
            <div className="rail-nav-buttons">
              <button
                type="button"
                className="rail-arrow-btn"
                onClick={() => scrollByCards(-1)}
                aria-label="Scroll projects left"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="rail-arrow-btn"
                onClick={() => scrollByCards(1)}
                aria-label="Scroll projects right"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* MindFocus Cross-Section Banner */}
        {focusedSkillId && (
          <div className="mind-connection-bar" role="status" aria-live="polite">
            <div className="mind-connection-text">
              <Sparkles size={15} aria-hidden="true" />
              <span>
                Connected from Skill Universe: <strong>{focusedSkillName || focusedSkillId}</strong> ({matchCount}{' '}
                {matchCount === 1 ? 'project' : 'projects'} highlighted)
              </span>
            </div>
            <button type="button" className="mind-clear-btn" onClick={clearMindFocus}>
              Show all work
            </button>
          </div>
        )}
      </div>

      {/* Horizontal Exhibition Rail */}
      <div
        ref={scrollRef}
        className={`exhibition-rail ${isDragging ? 'is-dragging' : ''}`}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        aria-label="Horizontal project gallery"
      >
        <div className="exhibition-track">
          {portfolioData.projects.map((project, index) => {
            const matched = isProjectMatch(project);
            return (
              <motion.article
                key={project.id}
                className={`exhibition-card ${project.isHighlight ? 'is-highlight' : ''} ${
                  focusedSkillId && !matched ? 'is-dimmed' : ''
                } ${focusedSkillId && matched ? 'is-mind-matched' : ''}`}
                style={{ '--card-accent': project.accent }}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: index * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                onClick={() => {
                  if (!dragStateRef.current.moved) {
                    setSelectedProject(project);
                  }
                }}
              >
                <div className="exhibition-card-top">
                  <span className="exhibition-num">{project.number}</span>
                  <span className="exhibition-cat">{project.cat}</span>
                </div>

                <div className="exhibition-media">
                  <ProjectArtwork projectId={project.id} accent={project.accent} />
                </div>

                <div className="exhibition-body">
                  <h3 className="exhibition-card-title">{project.title}</h3>
                  <p className="exhibition-card-desc">{project.desc}</p>

                  <div className="exhibition-card-footer">
                    <div className="exhibition-tech-list">
                      {project.tech.map((tech) => {
                        const skillId = resolveSkillId(tech);
                        return skillId ? (
                          <button
                            key={tech}
                            type="button"
                            className="exhibition-tech-chip is-linkable"
                            onClick={(e) => {
                              e.stopPropagation();
                              jumpToSkillInUniverse(skillId, tech);
                            }}
                            title={`Locate ${tech} in Skill Universe`}
                          >
                            {tech}
                          </button>
                        ) : (
                          <span key={tech} className="exhibition-tech-chip">
                            {tech}
                          </span>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      className="exhibition-inspect-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      aria-label={`Inspect details for ${project.title}`}
                    >
                      <span>Notes</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Quick-Inspect Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="exhibition-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="exhibition-modal"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="ed-eyebrow">
                    PLATE {selectedProject.number} · {selectedProject.cat}
                  </span>
                  <h3 id="project-modal-title" className="modal-title">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project notes"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-artwork">
                <ProjectArtwork projectId={selectedProject.id} accent={selectedProject.accent} />
              </div>

              <p className="modal-desc">{selectedProject.desc}</p>

              <div className="modal-skills-block">
                <span className="ed-eyebrow">Related Nodes in Skill Universe</span>
                <div className="modal-skill-links">
                  {selectedProject.tech.map((tech) => {
                    const skillId = resolveSkillId(tech);
                    return skillId ? (
                      <button
                        key={tech}
                        type="button"
                        className="exhibition-tech-chip is-linkable"
                        onClick={() => {
                          setSelectedProject(null);
                          jumpToSkillInUniverse(skillId, tech);
                        }}
                      >
                        <span>{tech} → View in Skills</span>
                      </button>
                    ) : (
                      <span key={tech} className="exhibition-tech-chip">
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="modal-links-footer">
                {selectedProject.repoUrl || selectedProject.liveUrl ? (
                  <div className="modal-external-links">
                    {selectedProject.repoUrl && (
                      <a href={selectedProject.repoUrl} target="_blank" rel="noopener noreferrer">
                        Repository <ArrowUpRight size={14} />
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer">
                        Live Demo <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                ) : (
                  <span className="ed-mono-meta">
                    Case notes published · Repository &amp; live demo links not yet linked
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
