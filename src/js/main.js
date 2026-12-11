import { gsap, ScrollTrigger, motionOK } from './motion/gsap.js';
import { initSmoothScroll } from './motion/smooth.js';
import { playIntro, initPageTransitions } from './motion/intro.js';
import { initHeader } from './ui/header.js';
import { initReveals } from './motion/reveal.js';
import { initHero } from './motion/hero.js';
import { initServicesPin, initProcess } from './motion/sections.js';
import { initInteractions } from './ui/interactions.js';
import { initForm } from './ui/form.js';

window.__cgReady = true;

const lenis = motionOK ? initSmoothScroll() : null;
initHeader(lenis);
initInteractions();
initForm();

if (motionOK) {
  initPageTransitions();
  // Split text only after web fonts load so line breaks are measured correctly.
  document.fonts.ready.then(async () => {
    initServicesPin();
    initProcess();
    initReveals();
    const hero = initHero();
    await playIntro();
    hero?.play();
    ScrollTrigger.refresh();
  });
} else {
  gsap.set('[data-split], [data-reveal], [data-fade]', { clearProps: 'all' });
}

// Restore state when a page is shown from the back/forward cache.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    document.documentElement.classList.remove('curtain-in');
    gsap.set('.curtain i', { scaleY: 0 });
  }
});
