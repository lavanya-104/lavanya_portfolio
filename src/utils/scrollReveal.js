import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from '../context/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers clean GSAP ScrollTrigger entrance animations scoped to containerRef
 * with automatic ctx.revert() cleanup on unmount and reduced-motion bypass.
 */
export function useScrollReveal(containerRef, configure) {
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const scope = containerRef.current;
    if (!scope || prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      configure(gsap, ScrollTrigger, scope);
    }, scope);

    return () => ctx.revert();
    // configure is intentionally caller-defined inside component render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, prefersReducedMotion]);
}

export function revealUp(target, options = {}) {
  const {
    trigger = target,
    y = 18,
    duration = 0.65,
    delay = 0,
    stagger = 0,
    start = 'top 87%',
  } = options;

  return gsap.from(target, {
    opacity: 0,
    y,
    duration,
    delay,
    stagger,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });
}
