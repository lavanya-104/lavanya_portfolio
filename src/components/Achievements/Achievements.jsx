import { useRef } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { useScrollReveal, revealUp } from '../../utils/scrollReveal';
import './Achievements.css';

const Achievements = () => {
  const items = portfolioData.recognitions ?? [];
  const sectionRef = useRef(null);

  useScrollReveal(sectionRef, (_gsap, _ST, scope) => {
    revealUp(scope.querySelector('.ed-section-head'), { y: 16, duration: 0.6 });
    const cards = scope.querySelectorAll('.milestone-card');
    if (cards.length) {
      revealUp(cards, {
        trigger: scope.querySelector('.milestones-grid'),
        y: 16,
        duration: 0.55,
        stagger: 0.08,
      });
    }
  });

  if (items.length === 0) {
    return null;
  }

  return (
    <section ref={sectionRef} id="milestones" className="milestones-section">
      <div className="milestones-inner">
        <div className="ed-section-head">
          <div>
            <span className="ed-label">Professional Milestones</span>
            <h2 className="ed-section-title milestones-title">
              Highlights &amp; <em>recognition</em>
            </h2>
          </div>
          <span className="ed-caption">Verified institutional, SSIP &amp; project milestones</span>
        </div>

        <div className="milestones-grid">
          {items.map((item) => (
            <article key={item.title} className="milestone-card">
              <div className="milestone-meta">
                <span className="milestone-cat">{item.category}</span>
                <span className="milestone-period">{item.period}</span>
              </div>
              <h3 className="milestone-title">{item.title}</h3>
              <p className="milestone-desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
