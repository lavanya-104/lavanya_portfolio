import { useEffect, useRef } from 'react';
import './Navbar.css';

const Navbar = () => {
  const headerRef = useRef(null);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return undefined;

    let frameId = 0;

    const updateHeader = () => {
      frameId = 0;
      const aboutEl = document.getElementById('about');
      if (!aboutEl) return;

      const aboutStart = aboutEl.getBoundingClientRect().top + window.scrollY;
      const revealStart = aboutStart - 72;
      const aboutScroll = window.scrollY - revealStart;
      const progress = Math.max(0, Math.min(1, aboutScroll / 180));
      const detailProgress = Math.max(0, Math.min(1, (progress - 0.68) / 0.32));

      headerEl.style.setProperty('--nav-bg-alpha', (0.1 + progress * 0.86).toFixed(3));
      headerEl.style.setProperty('--nav-padding-y', `${12 - progress * 2}px`);
      headerEl.style.setProperty('--nav-border-alpha', (detailProgress * 0.22).toFixed(3));
      headerEl.style.setProperty('--nav-shadow-alpha', (detailProgress * 0.1).toFixed(3));
      headerEl.classList.toggle('is-visible', aboutScroll >= 0);
      headerEl.classList.toggle('is-scrolled', progress >= 0.94);
    };

    const handleScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateHeader);
    };

    updateHeader();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header ref={headerRef} className="ed-navbar">
      <div className="ed-nav-inner">
        <span className="ed-identity-line">✦ You&apos;re exploring Lavanya&apos;s portfolio</span>
      </div>
    </header>
  );
};

export default Navbar;
