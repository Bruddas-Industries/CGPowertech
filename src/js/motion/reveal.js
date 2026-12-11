import { gsap, ScrollTrigger, SplitText } from './gsap.js';

export function initReveals() {
  // Headlines: masked line-by-line rise. autoSplit re-splits on resize.
  document.querySelectorAll('[data-split]').forEach((el) => {
    if (el.closest('.hero')) return; // hero has its own timeline
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });

  // Blocks & cards: batched fade-up so siblings entering together stagger.
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, stagger: 0.09, overwrite: true }),
  });

  gsap.utils.toArray('[data-fade]').forEach((el) =>
    gsap.to(el, { opacity: 1, duration: 1.2, scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
  );

  // Statement text: words light up as you scroll through it.
  document.querySelectorAll('[data-scrub-words]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'word' });
    gsap.to(split.words, {
      color: '#eef1f7',
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
    });
  });

  // Count-up numbers.
  document.querySelectorAll('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const n = { v: 0 };
    el.textContent = '0';
    gsap.to(n, {
      v: end,
      duration: 2,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = Math.round(n.v)),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // Parallax images: data-parallax="0.2" → moves ±20% of its height.
  document.querySelectorAll('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax) || 0.15;
    gsap.fromTo(
      el,
      { yPercent: -amt * 50 },
      {
        yPercent: amt * 50,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });

  // Line icons draw themselves in (skip ones inside hidden navigation).
  document.querySelectorAll('svg.icon').forEach((svg) => {
    const paths = svg.querySelectorAll('[data-draw]');
    if (!paths.length || svg.closest('.mega, .mobile-menu, .site-header')) return;
    gsap.from(paths, {
      drawSVG: 0,
      duration: 1.6,
      stagger: 0.12,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: svg, start: 'top 92%', once: true },
    });
  });

  // Rotating WOB / MOB seal text.
  gsap.to('[data-seal] svg', { rotation: 360, duration: 40, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });

  // Giant footer wordmark rises letter by letter.
  const word = document.querySelector('[data-footer-word]');
  if (word) {
    const split = SplitText.create(word, { type: 'chars', mask: 'chars' });
    gsap.from(split.chars, {
      yPercent: 100,
      duration: 1.4,
      stagger: 0.05,
      scrollTrigger: { trigger: word, start: 'top 95%', once: true },
    });
  }
}
