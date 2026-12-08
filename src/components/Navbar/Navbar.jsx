import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleBtnRef = useRef(null);

  const primaryLinks = portfolioData.navigation.filter((item) =>
    ['home', 'about', 'experience', 'projects', 'skills'].includes(item.id)
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sectionIds = portfolioData.navigation.map((item) => item.id);
      const current = sectionIds.find((section) => {
        const el = document.getElementById(section);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 180 && rect.bottom >= 180;
      });
      if (current) setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className={`ed-navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="ed-nav-inner">
          <a href="#home" className="ed-brand" aria-label="Lavanya Jain — Back to cover">
            <span className="ed-monogram" aria-hidden="true">
              {portfolioData.siteMeta.monogram}
            </span>
            <span className="ed-brand-meta">
              <span className="ed-brand-name">{portfolioData.siteMeta.name}</span>
              <span className="ed-brand-issue">
                {portfolioData.siteMeta.edition} · {portfolioData.siteMeta.year}
              </span>
            </span>
          </a>

          <nav className="ed-nav-links" aria-label="Primary navigation">
            {primaryLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`ed-nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className="ed-nav-num">{link.number}</span>
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="ed-nav-actions">
            <a href="#contact" className="ed-nav-cta">
              <span>Say Hello</span>
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              className="ed-menu-toggle"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="ed-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
          >
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="ed-mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="ed-drawer-header">
                <span className="ed-eyebrow">
                  {portfolioData.siteMeta.edition} / INDEX
                </span>
                <button
                  type="button"
                  className="ed-drawer-close"
                  aria-label="Close navigation menu"
                  onClick={closeDrawer}
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="ed-drawer-nav" aria-label="Mobile sections">
                {portfolioData.navigation.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`ed-drawer-link ${activeSection === link.id ? 'is-active' : ''}`}
                    onClick={closeDrawer}
                  >
                    <span className="ed-drawer-num">{link.number}</span>
                    <span className="ed-drawer-label">{link.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </nav>

              <div className="ed-drawer-footer">
                <span className="ed-eyebrow">Direct Channels</span>
                <div className="ed-drawer-socials">
                  <a
                    href={portfolioData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeDrawer}
                  >
                    GitHub
                  </a>
                  <a
                    href={portfolioData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeDrawer}
                  >
                    LinkedIn
                  </a>
                  <a href={portfolioData.contact.mailto} onClick={closeDrawer}>
                    {portfolioData.contact.email}
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
