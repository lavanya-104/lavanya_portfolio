import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCw, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { skillCategories } from '../../data/skillsData';
import { useMindFocus } from '../../context/useMindFocus';
import { useScrollReveal, revealUp } from '../../utils/scrollReveal';
import ProjectArtwork from '../Illustrations/ProjectArtwork';
import ProjectsAvatar from './ProjectsAvatar';
import './Projects.css';

const ORDERED_PROJECT_IDS = [
  'vividyou',
  'hazardeye',
  'modular-ugv',
  'urbancool-ai',
  'customer-complaint-ai',
  'tourism-platform',
  'e-commerce',
  'smart-pill-box',
  'caloriecraft',
  'event-countdown',
];

const SKILL_ALIAS_RULES = [
  { match: (label) => label.includes('react native'), id: 'react-native' },
  { match: (label) => label.includes('react'), id: 'react' },
  { match: (label) => label.includes('asp.net'), id: 'aspnet-core' },
  { match: (label) => label.includes('tailwind'), id: 'tailwind' },
  { match: (label) => label.includes('postgresql'), id: 'postgresql' },
  { match: (label) => label === 'js' || label.includes('javascript'), id: 'javascript' },
  { match: (label) => label.includes('node.js'), id: 'nodejs' },
  { match: (label) => label.includes('arduino') || label.includes('esp8266'), id: 'arduino' },
  { match: (label) => label.includes('sqlite'), id: 'sqlite' },
  { match: (label) => label === 'sql', id: 'sql' },
  { match: (label) => label === 'css', id: 'css' },
  { match: (label) => label === 'html', id: 'html' },
  { match: (label) => label === 'python', id: 'python' },
  { match: (label) => label === 'c++', id: 'cpp' },
  { match: (label) => label.includes('pytorch'), id: 'pytorch' },
  { match: (label) => label.includes('hugging face'), id: 'hugging-face' },
  { match: (label) => label.includes('recommendation'), id: 'recommendation-systems' },
  { match: (label) => label.includes('computer vision'), id: 'computer-vision' },
  { match: (label) => label.includes('generative ai'), id: 'generative-ai' },
  { match: (label) => label.includes('data analysis'), id: 'data-analysis' },
  { match: (label) => label.includes('nlp'), id: 'nlp' },
  { match: (label) => label.includes('ai/ml'), id: 'machine-learning' },
];

const SKILL_NAME_BY_LOWER = new Map(
  skillCategories.flatMap((c) => c.skills.map((s) => [s.name.toLowerCase(), s.id]))
);

const resolveSkillId = (techLabel) => {
  const normalized = techLabel.toLowerCase();
  const matchedRule = SKILL_ALIAS_RULES.find((rule) => rule.match(normalized));
  return matchedRule ? matchedRule.id : SKILL_NAME_BY_LOWER.get(normalized) ?? null;
};

const buildOrderedProjects = () => {
  const byId = new Map();
  portfolioData.caseStudies.forEach((p) => {
    byId.set(p.id, { ...p });
  });
  portfolioData.otherProjects.forEach((p) => {
    byId.set(p.id, {
      id: p.id,
      number: p.number || '',
      tier: p.tier || 'Selected',
      title: p.title,
      category: p.cat,
      highlight: p.highlight,
      tech: p.tech,
      linkedSkills: p.linkedSkills,
      summary: p.desc,
      problem: null,
      features: null,
      contribution: null,
      repoUrl: null,
      liveUrl: null,
    });
  });

  return ORDERED_PROJECT_IDS.map((id) => byId.get(id)).filter(Boolean);
};

const getVisibleCardsCount = (width) => {
  if (width <= 640) return 1;
  if (width <= 1080) return 2;
  return 4;
};

const Projects = () => {
  const sectionRef = useRef(null);
  const railRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });

  const [flippedIds, setFlippedIds] = useState({});
  const [activePage, setActivePage] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(() =>
    typeof window !== 'undefined' ? getVisibleCardsCount(window.innerWidth) : 4
  );
  const [isDragging, setIsDragging] = useState(false);

  const projects = useMemo(() => buildOrderedProjects(), []);
  const pageCount = Math.max(1, Math.ceil(projects.length / cardsPerView));

  const {
    focusedSkillId,
    focusedSkillName,
    jumpToSkillInUniverse,
    clearMindFocus,
  } = useMindFocus();

  useScrollReveal(sectionRef, (_gsap, _ST, scope) => {
    revealUp(scope.querySelector('.ed-section-head'), { y: 16, duration: 0.6 });
  });

  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCardsCount(window.innerWidth);
      setCardsPerView(nextCount);
      const nextPages = Math.max(1, Math.ceil(projects.length / nextCount));
      setActivePage((prev) => Math.min(prev, nextPages - 1));
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [projects.length]);

  const getPageTargetLeft = useCallback(
    (rail, pageIdx) => {
      const clamped = Math.max(0, Math.min(pageCount - 1, pageIdx));
      const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
      if (pageCount <= 1 || clamped === 0) return 0;
      if (clamped >= pageCount - 1) return maxScroll;
      const cards = rail.querySelectorAll('.project-flip-card');
      const anchorIndex = Math.min(Math.max(0, cards.length - cardsPerView), clamped * cardsPerView);
      const targetCard = cards[anchorIndex];
      if (!targetCard) return (clamped / (pageCount - 1)) * maxScroll;
      const padLeft = parseFloat(getComputedStyle(rail).paddingLeft) || 0;
      const left = rail.scrollLeft + (targetCard.getBoundingClientRect().left - rail.getBoundingClientRect().left) - padLeft;
      return Math.min(maxScroll, Math.max(0, left));
    },
    [cardsPerView, pageCount]
  );

  const syncPageFromScroll = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    let closestPage = 0;
    let smallestDist = Infinity;
    for (let i = 0; i < pageCount; i += 1) {
      const target = getPageTargetLeft(rail, i);
      const dist = Math.abs(rail.scrollLeft - target);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestPage = i;
      }
    }
    setActivePage(closestPage);
  }, [getPageTargetLeft, pageCount]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    rail.addEventListener('scroll', syncPageFromScroll, { passive: true });
    return () => rail.removeEventListener('scroll', syncPageFromScroll);
  }, [syncPageFromScroll]);

  const scrollToPage = (pageIdx) => {
    const rail = railRef.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(pageCount - 1, pageIdx));
    const targetLeft = getPageTargetLeft(rail, clamped);
    rail.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActivePage(clamped);
  };

  const isProjectMatch = (project) => {
    if (!focusedSkillId) return true;
    return project.linkedSkills?.includes(focusedSkillId);
  };

  const matchCount = focusedSkillId
    ? projects.filter((p) => isProjectMatch(p)).length
    : projects.length;

  useEffect(() => {
    if (!focusedSkillId || !railRef.current) return;
    const matchIndex = projects.findIndex((p) => p.linkedSkills?.includes(focusedSkillId));
    if (matchIndex >= 0) {
      const targetPage = Math.floor(matchIndex / cardsPerView);
      const left = getPageTargetLeft(railRef.current, targetPage);
      railRef.current.scrollTo({ left, behavior: 'smooth' });
    }
  }, [focusedSkillId, projects, cardsPerView, getPageTargetLeft]);

  const toggleFlip = (projectId) => {
    if (dragStateRef.current.moved) return;
    setFlippedIds((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const rail = railRef.current;
    if (!rail) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: rail.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const rail = railRef.current;
    if (!rail) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
      setIsDragging(true);
    }
    rail.scrollLeft = dragStateRef.current.startScrollLeft - dx;
  };

  const handlePointerEnd = () => {
    dragStateRef.current.active = false;
    setTimeout(() => {
      dragStateRef.current.moved = false;
      setIsDragging(false);
    }, 0);
  };

  return (
    <section ref={sectionRef} id="projects" className="projects-section">
      <div className="projects-inner">
        <div className="ed-section-head projects-head">
          <div className="projects-head-copy">
            <span className="ed-label">Projects &amp; Case Studies</span>
            <h2 className="ed-section-title projects-title">
              Selected builds &amp; <em>applied systems</em>
            </h2>
          </div>

          <ProjectsAvatar sectionRef={sectionRef} />

          <div className="projects-nav-cluster">
            <span className="ed-caption projects-hint">
              Hover or tap any card to flip for full details
            </span>
            <div className="projects-arrows">
              <button
                type="button"
                className="projects-arrow-btn"
                onClick={() => scrollToPage(activePage - 1)}
                disabled={activePage === 0}
                aria-label="Previous projects"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="projects-arrow-btn"
                onClick={() => scrollToPage(activePage + 1)}
                disabled={activePage >= pageCount - 1}
                aria-label="Next projects"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {focusedSkillId && (
          <div className="mind-connection-bar" role="status" aria-live="polite">
            <div className="mind-connection-text">
              <Sparkles size={15} aria-hidden="true" />
              <span>
                Filtered from Skills: <strong>{focusedSkillName || focusedSkillId}</strong> ({matchCount}{' '}
                {matchCount === 1 ? 'project' : 'projects'} matched)
              </span>
            </div>
            <button type="button" className="mind-clear-btn" onClick={clearMindFocus}>
              Show all
            </button>
          </div>
        )}

        {/* Horizontal 4-Card Edge-to-Edge Sliding Gallery with Flip Cards */}
        <div
          ref={railRef}
          className={`projects-carousel-rail ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          aria-label="Projects horizontal gallery"
        >
          {projects.map((project, idx) => {
            const isFlipped = Boolean(flippedIds[project.id]);
            const matched = isProjectMatch(project);
            const tierSlug = project.tier.toLowerCase().replace(/\s+/g, '-');
            const frontTech = project.tech.slice(0, 3);

            return (
              <article
                key={project.id}
                className={`project-flip-card is-tier-${tierSlug} is-accent-${idx % 4} ${
                  isFlipped ? 'is-flipped' : ''
                } ${focusedSkillId && !matched ? 'is-dimmed' : ''} ${
                  focusedSkillId && matched ? 'is-matched' : ''
                }`}
              >
                <div
                  className="project-flip-inner"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`${project.title} project card. ${
                    isFlipped ? 'Showing back details. Activate to show front.' : 'Activate to flip for details.'
                  }`}
                  onClick={() => toggleFlip(project.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFlip(project.id);
                    }
                  }}
                >
                  {/* FRONT FACE */}
                  <div className="project-card-face is-front">
                    <div className="pcard-top-row">
                      <span className={`pcard-tier-badge is-${tierSlug}`}>{project.tier}</span>
                      <span className="pcard-cat">{project.category}</span>
                    </div>

                    <div className="pcard-artwork-frame">
                      <ProjectArtwork projectId={project.id} />
                    </div>

                    <div className="pcard-front-body">
                      <h3 className="pcard-title">
                        {project.title}
                        {project.subtitle && (
                          <span className="pcard-subtitle"> · {project.subtitle}</span>
                        )}
                      </h3>
                      <p className="pcard-summary">{project.summary}</p>
                    </div>

                    <div className="pcard-front-footer">
                      {project.highlight && (
                        <p className="pcard-highlight">{project.highlight}</p>
                      )}
                      <div className="pcard-bottom-strip">
                        <div className="pcard-tech-row">
                          {frontTech.map((t) => (
                            <span key={t} className="pcard-tech-pill">
                              {t}
                            </span>
                          ))}
                        </div>
                        <span className="pcard-flip-cue" aria-hidden="true">
                          <RotateCw size={13} />
                          <span>Details</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div className="project-card-face is-back">
                    <div className="pcard-back-head">
                      <div>
                        <span className="pcard-back-meta">
                          {project.number ? `${project.number} · ` : ''}
                          {project.tier}
                        </span>
                        <h3 className="pcard-back-title">{project.title}</h3>
                      </div>
                      <span className="pcard-flip-cue" aria-hidden="true">
                        <RotateCw size={13} />
                        <span>Front</span>
                      </span>
                    </div>

                    <div className="pcard-back-scroll">
                      <div className="pcard-back-block">
                        <span className="pcard-back-label">Overview</span>
                        <p className="pcard-back-text">{project.summary}</p>
                      </div>

                      {project.problem && (
                        <div className="pcard-back-block">
                          <span className="pcard-back-label">Problem Addressed</span>
                          <p className="pcard-back-text">{project.problem}</p>
                        </div>
                      )}

                      {project.features && project.features.length > 0 && (
                        <div className="pcard-back-block">
                          <span className="pcard-back-label">Key Features</span>
                          <ul className="pcard-back-features">
                            {project.features.map((feat) => (
                              <li key={feat}>{feat}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {project.contribution && (
                        <div className="pcard-back-block">
                          <span className="pcard-back-label">My Contribution</span>
                          <p className="pcard-back-text">{project.contribution}</p>
                        </div>
                      )}

                      <div className="pcard-back-block">
                        <span className="pcard-back-label">Technology Stack</span>
                        <div className="pcard-tech-row">
                          {project.tech.map((tech) => {
                            const skillId = resolveSkillId(tech);
                            return skillId ? (
                              <button
                                key={tech}
                                type="button"
                                className="pcard-tech-pill is-linkable"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  jumpToSkillInUniverse(skillId, tech);
                                }}
                                title={`Locate ${tech} in Skills`}
                              >
                                {tech}
                              </button>
                            ) : (
                              <span key={tech} className="pcard-tech-pill">
                                {tech}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="pcard-back-footer">
                      {project.liveUrl || project.repoUrl ? (
                        <a
                          href={project.liveUrl || project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pcard-ext-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{project.liveUrl ? 'Live preview' : 'Repository'}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href={portfolioData.contact.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pcard-ext-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>GitHub Profile</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div className="projects-pagination" role="tablist" aria-label="Project gallery pages">
          {Array.from({ length: pageCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activePage === idx}
              aria-label={`Page ${idx + 1} of ${pageCount}`}
              className={`projects-dot ${activePage === idx ? 'is-active' : ''}`}
              onClick={() => scrollToPage(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
