import { useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useScrollReveal, revealUp } from '../../utils/scrollReveal';
import './AboutJourney.css';

const AboutJourney = () => {
  const { about } = portfolioData;
  const sectionRef = useRef(null);

  useScrollReveal(sectionRef, (_gsap, _ST, scope) => {
    revealUp(scope.querySelector('.ed-section-head'), { y: 16, duration: 0.6 });
    revealUp(scope.querySelector('.about-narrative'), { y: 18, duration: 0.65 });
    revealUp(scope.querySelector('.about-sidebar'), { y: 20, duration: 0.65, delay: 0.08 });
  });

  return (
    <section ref={sectionRef} id="about" className="about-section">
      <div className="about-inner">
        <div className="ed-section-head">
          <div>
            <span className="ed-label">{about.eyebrow}</span>
            <h2 className="ed-section-title about-title">{about.heading}</h2>
          </div>
          <span className="ed-caption">{about.academics.timeline}</span>
        </div>

        <div className="about-spread">
          {/* Editorial Storytelling Column */}
          <div className="about-narrative">
            <p className="about-lead">{about.lead}</p>
            <div className="about-paragraphs">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)} className="ed-body">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Companion: Interests & Academic Snapshot */}
          <aside className="about-sidebar">
            <div className="about-pillars">
              {about.highlights.map((item) => (
                <article key={item.title} className="pillar-row">
                  <h3 className="pillar-title">{item.title}</h3>
                  <p className="pillar-text">{item.text}</p>
                </article>
              ))}
            </div>

            <div className="academic-card" aria-label="Educational background">
              <div className="academic-top">
                <span className="academic-tag">
                  <GraduationCap size={16} aria-hidden="true" />
                  <span>Education</span>
                </span>
                <span className="academic-timeline">{about.academics.timeline}</span>
              </div>

              <h3 className="academic-degree">{about.academics.degree}</h3>
              <p className="academic-uni">{about.academics.university}</p>

              <div className="academic-scores">
                <div className="score-box">
                  <span className="score-label">Overall CGPA</span>
                  <span className="score-value">{about.academics.overallCgpa}</span>
                </div>
                <div className="score-box is-accent">
                  <span className="score-label">{about.academics.latestSgpaLabel || 'Latest SGPA'}</span>
                  <span className="score-value">{about.academics.latestSgpa}</span>
                </div>
              </div>

              <p className="academic-note">{about.academics.note}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default AboutJourney;
