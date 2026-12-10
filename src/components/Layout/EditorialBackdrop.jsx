import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './EditorialBackdrop.css';

gsap.registerPlugin(ScrollTrigger);

const EditorialBackdrop = () => {
  const progressBarRef = useRef(null);

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return undefined;

    const appContainer = document.querySelector('.app-container') || document.body;

    const ctx = gsap.context(() => {
      const applyProgress = (p) => {
        const clamped = Math.max(0, Math.min(1, p));
        bar.style.transform = `scaleX(${clamped})`;
        bar.dataset.progress = clamped.toFixed(3);
      };

      applyProgress(0);

      ScrollTrigger.create({
        trigger: appContainer,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(self.progress),
        onRefresh: (self) => applyProgress(self.progress),
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="editorial-backdrop" aria-hidden="true">
        <div className="editorial-grid-guides">
          <span className="guide-line" />
          <span className="guide-line" />
          <span className="guide-line" />
        </div>
      </div>

      {/* Top Editorial Reading Progress Bar driven by GSAP ScrollTrigger */}
      <div ref={progressBarRef} className="editorial-progress-bar" aria-hidden="true" />
    </>
  );
};

export default EditorialBackdrop;
