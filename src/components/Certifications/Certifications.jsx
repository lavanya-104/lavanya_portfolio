import { useRef, useState } from 'react';
import { BadgeCheck, Award, ArrowLeft, ArrowRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useScrollReveal, revealUp } from '../../utils/scrollReveal';
import './Certifications.css';

const CertCard = ({ cert }) => {
  return (
    <article className="cert-card">
      <div className="cert-media">
        <div className="cert-placeholder">
          <BadgeCheck className="placeholder-icon" size={44} strokeWidth={1.3} aria-hidden="true" />
        </div>
      </div>
      <div className="cert-info">
        <span className="cert-tag">{cert.tag}</span>
        <h3 className="cert-title">{cert.title}</h3>
        <div className="cert-footer">
          <Award size={15} className="issuer-icon" aria-hidden="true" />
          <span className="cert-issuer">{cert.issuer}</span>
        </div>
      </div>
    </article>
  );
};

const Certifications = () => {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const dragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);

  useScrollReveal(sectionRef, (_gsap, _ST, scope) => {
    revealUp(scope.querySelector('.cert-head'), { y: 16, duration: 0.6 });
    const cards = scope.querySelectorAll('.cert-card');
    if (cards.length) {
      revealUp(cards, {
        trigger: scope.querySelector('.cert-container'),
        y: 18,
        duration: 0.55,
        stagger: 0.05,
      });
    }
  });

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

  const handlePointerDown = (e) => {
    if (e.button !== 0 || e.target.closest('button')) return;
    const el = scrollRef.current;
    if (!el) return;
    dragRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const el = scrollRef.current;
    if (!dragRef.current.isDown || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragRef.current.startX) * 1.2;
    el.scrollLeft = dragRef.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragRef.current.isDown = false;
    setIsDragging(false);
  };

  const scrollByStep = (direction) => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    scrollRef.current?.scrollBy({
      left: direction * 340,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section ref={sectionRef} id="certifications" className="cert-section">
      <div className="cert-header-shell">
        <div className="ed-section-head cert-head">
          <div>
            <span className="ed-label">Verified Learning &amp; Credentials</span>
            <h2 className="ed-section-title cert-title-top">
              Certifications &amp; <em>programs</em>
            </h2>
          </div>

          <div className="cert-rail-controls">
            <span className="ed-caption scroll-hint">Scroll or drag to browse</span>
            <div className="cert-nav-buttons">
              <button
                type="button"
                className="cert-arrow-btn"
                onClick={() => scrollByStep(-1)}
                aria-label="Scroll certifications left"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="cert-arrow-btn"
                onClick={() => scrollByStep(1)}
                aria-label="Scroll certifications right"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preserved Netflix-Style Horizontal Certification Carousel */}
      <div
        className={`cert-container ${isDragging ? 'is-dragging' : ''}`}
        ref={scrollRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        aria-label="Horizontal certifications carousel"
      >
        <div className="cert-scroll-wrapper">
          {portfolioData.certifications.map((c) => (
            <CertCard key={c.title} cert={c} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
