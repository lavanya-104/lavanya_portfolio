import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, Award, ArrowLeft, ArrowRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import './Certifications.css';

const CertCard = ({ cert, index, shouldReduceMotion }) => {
  return (
    <motion.article
      className="cert-card"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 36 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -4, zIndex: 10 }}
    >
      <div className="cert-media">
        <div className="cert-placeholder">
          <BadgeCheck className="placeholder-icon" size={48} strokeWidth={1.3} aria-hidden="true" />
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
    </motion.article>
  );
};

const Certifications = () => {
  const scrollRef = useRef(null);
  const dragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const shouldReduceMotion = useReducedMotion();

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
    scrollRef.current?.scrollBy({ left: direction * 350, behavior: 'smooth' });
  };

  return (
    <section id="certifications" className="cert-section">
      <div className="cert-header-shell">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <div className="header-badge">06 // Verified Learning &amp; Certifications</div>
            <h2 className="section-title">
              Professional <span className="ed-serif-italic cert-heading-accent">Milestones</span>
            </h2>
          </div>

          <div className="cert-rail-controls">
            <div className="scroll-hint">Scroll or drag to explore</div>
            <div className="cert-nav-buttons">
              <button
                type="button"
                className="cert-arrow-btn"
                onClick={() => scrollByStep(-1)}
                aria-label="Scroll certifications left"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                type="button"
                className="cert-arrow-btn"
                onClick={() => scrollByStep(1)}
                aria-label="Scroll certifications right"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </motion.div>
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
          {portfolioData.certifications.map((c, i) => (
            <CertCard
              key={c.title}
              cert={c}
              index={i}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
