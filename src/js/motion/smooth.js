import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';

export function initSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -80 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Arriving with a hash (e.g. /contact.html#quote): jump after layout settles.
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) requestAnimationFrame(() => lenis.scrollTo(target, { offset: -80, immediate: true }));
  }
  window.__lenis = lenis;
  return lenis;
}
