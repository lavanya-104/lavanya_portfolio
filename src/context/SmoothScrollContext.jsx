import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmoothScrollContext } from './useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const SmoothScrollProvider = ({ children }) => {
  const lenisRef = useRef(null);
  const isScrollingRef = useRef(false);
  const scrollIdleTimerRef = useRef(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const markScrolling = () => {
      isScrollingRef.current = true;
      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current);
      }
      scrollIdleTimerRef.current = setTimeout(() => {
        isScrollingRef.current = false;
      }, 130);
    };

    if (prefersReducedMotion) {
      window.addEventListener('scroll', markScrolling, { passive: true });
      ScrollTrigger.refresh();
      return () => {
        window.removeEventListener('scroll', markScrolling);
        if (scrollIdleTimerRef.current) {
          clearTimeout(scrollIdleTimerRef.current);
        }
      };
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.25,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      markScrolling();
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts and layout settle
    const rafRefresh = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafRefresh);
      gsap.ticker.remove(onTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current);
        scrollIdleTimerRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      const { offset = -72, duration = 0.95, immediate = false } = options;
      const el =
        typeof target === 'string'
          ? document.getElementById(target.replace(/^#/, '')) || document.querySelector(target)
          : target;

      if (!el) return;

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(el, {
          offset,
          duration: immediate ? 0 : duration,
          immediate,
        });
      } else {
        const rect = el.getBoundingClientRect();
        const top = window.scrollY + rect.top + offset;
        window.scrollTo({ top, behavior: 'auto' });
      }
    },
    [prefersReducedMotion]
  );

  // Intercept in-page anchor links cleanly so every #section link uses Lenis
  useEffect(() => {
    const handleAnchorClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length <= 1) return;

      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      event.preventDefault();
      scrollTo(targetEl, { offset: targetId === 'home' ? 0 : -72, duration: 0.95 });
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, [scrollTo]);

  const value = useMemo(
    () => ({
      scrollTo,
      prefersReducedMotion,
      isScrollingRef,
    }),
    [scrollTo, prefersReducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
