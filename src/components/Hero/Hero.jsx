import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Layers,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useSmoothScroll } from '../../context/useSmoothScroll';
import HeroAvatar from './HeroAvatar';
import './Hero.css';

// Six primary navigation nodes arranged along a symmetrical rightward-opening curve beside the avatar
const HERO_NAV_ITEMS = [
  { id: 'about', label: 'About', Icon: User, arcX: 132 },
  { id: 'experience', label: 'Experience', Icon: Briefcase, arcX: 56 },
  { id: 'projects', label: 'Projects', Icon: Code2, arcX: 16 },
  { id: 'skills', label: 'Skills', Icon: Layers, arcX: 0 },
  { id: 'certifications', label: 'Certifications', Icon: Award, arcX: 16 },
  { id: 'contact', label: 'Contact', Icon: Mail, arcX: 56 },
];

const Hero = () => {
  const { hero, contact, siteMeta } = portfolioData;
  const heroIntro = "I'm someone who believes there's always something new to learn, something meaningful to create, and another possibility worth exploring. This is a little collection of the things I've learned, built and imagined along the way.";
  const { prefersReducedMotion: shouldReduceMotion } = useSmoothScroll();
  const heroSectionRef = useRef(null);
  const hasRevealedRef = useRef(Boolean(shouldReduceMotion));

  const [navRevealed, setNavRevealed] = useState(() => Boolean(shouldReduceMotion));
  const [activeSection, setActiveSection] = useState('about');

  // Sync active indicator cleanly as visitor scrolls through sections
  useEffect(() => {
    const trackedIds = HERO_NAV_ITEMS.map((item) => item.id);
    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveSection('about');
        return;
      }
      const match = trackedIds.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 220 && r.bottom >= 160;
      });
      if (match) setActiveSection(match);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  // Detect Hero viewport entry once via IntersectionObserver to trigger the 1s stagger sequence
  useEffect(() => {
    if (shouldReduceMotion || hasRevealedRef.current) return undefined;

    const targetEl = heroSectionRef.current;
    if (!targetEl) return undefined;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const id = window.requestAnimationFrame(() => {
        hasRevealedRef.current = true;
        setNavRevealed(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25 && !hasRevealedRef.current) {
          hasRevealedRef.current = true;
          setNavRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: [0.25], rootMargin: '0px' }
    );

    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          'data-hero-reveal': 'true',
          style: { '--hero-reveal-delay': `${delay}s` },
        };

  return (
    <section ref={heroSectionRef} id="home" className="hero-section">
      <div className="hero-inner">
        <div className="hero-meta-strip" {...fadeUp(0.02)}>
          <span className="ed-label">{hero.identity}</span>
          <span className="hero-location">
            <MapPin size={13} aria-hidden="true" />
            <span>{siteMeta.location}</span>
          </span>
        </div>

        <div className="hero-grid">
          {/* LEFT — Personal Introduction */}
          <div className="hero-copy">
            <p className="hero-greeting" {...fadeUp(0.04)}>
              {hero.greeting}
            </p>

            <p className="hero-name" {...fadeUp(0.16)}>
              {siteMeta.name}
            </p>

            <h1 className="hero-headline ed-heading" {...fadeUp(0.3)}>
              <span className="hero-headline-logic">A little bit of logic,</span>{' '}
              <span className="hero-headline-imagination">a lot of imagination,</span>{' '}
              <span className="hero-headline-exploring">and a mind that never stops exploring.</span>
            </h1>

            <p className="hero-intro ed-body" {...fadeUp(0.44)}>
              {heroIntro}
            </p>

            <div className="hero-actions" {...fadeUp(0.58)}>
              <a href={hero.primaryCta.href} className="btn-primary">
                <span>{hero.primaryCta.label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a href={hero.secondaryCta.href} className="btn-secondary">
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            <div className="hero-socials" {...fadeUp(0.68)}>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <span className="hero-social-sep" aria-hidden="true">·</span>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* MIDDLE-RIGHT — Six Primary Navigation Pills on a Natural Semi-Circular Curve */}
          <nav
            className={`hero-arc-nav ${navRevealed ? 'is-revealed' : ''}`}
            aria-label="Primary portfolio sections"
          >
            <ul className="hero-arc-list">
              {HERO_NAV_ITEMS.map((item, idx) => {
                const Icon = item.Icon;
                const isActive = activeSection === item.id;
                return (
                  <li
                    key={item.id}
                    className="hero-arc-slot"
                    style={{
                      '--arc-x': `${item.arcX}px`,
                      '--reveal-delay': `${idx}s`,
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      className={`hero-arc-btn ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      <span className="hero-arc-btn-left">
                        <Icon size={15} className="hero-arc-icon" aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight size={14} className="hero-arc-arrow" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Protective right-column track prevents overlap with viewport-anchored avatar */}
          <div className="hero-avatar-spacer" aria-hidden="true" />
        </div>
      </div>

      {/* EXTREME RIGHT — Transparent Animated WebM Avatar */}
      <HeroAvatar sectionRef={heroSectionRef} />
    </section>
  );
};

export default Hero;
