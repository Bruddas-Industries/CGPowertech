import { gsap, SplitText } from './gsap.js';

/** Builds a paused hero timeline; main.js plays it once the intro finishes. */
export function initHero() {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return null;

  const title = hero.querySelector('h1');
  const split = SplitText.create(title, { type: 'lines,words', mask: 'lines', linesClass: 'split-line' });
  gsap.set(title, { visibility: 'visible' });

  const sch = hero.querySelector('[data-schematic]');
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });

  tl.from(hero.querySelector('.hero__bg img'), { scale: 1.18, duration: 2.4, ease: 'power3.out' }, 0)
    .from(split.lines, { yPercent: 115, duration: 1.3, stagger: 0.1 }, 0.1)
    .to(hero.querySelectorAll('[data-fade]'), { opacity: 1, duration: 1 }, 0.5)
    .from(hero.querySelectorAll('.hero__eyebrow, .hero__lede, .hero__actions > *, .hero__badges > *, .hero__readout'), {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.07,
    }, 0.45);

  if (sch) {
    const draw = sch.querySelectorAll('[data-draw-sch]');
    const flows = sch.querySelectorAll('[data-flow]');
    const needle = sch.querySelector('[data-needle]');
    gsap.set(flows, { opacity: 0 });
    tl.from(draw, { drawSVG: 0, duration: 1.8, stagger: 0.05, ease: 'power2.inOut' }, 0.3)
      .from(sch.querySelectorAll('[data-node]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.04, ease: 'back.out(3)' }, 1.2)
      .from(sch.querySelectorAll('.label, .sch-gauge'), { opacity: 0, duration: 0.8, stagger: 0.04 }, 1.2)
      .to(flows, { opacity: 1, duration: 1, stagger: 0.1 }, 1.6)
      .fromTo(needle, { rotation: -120, svgOrigin: '560 118' }, { rotation: 62, duration: 2.2, ease: 'elastic.out(1, 0.4)' }, 1.4)
      .add(() => {
        // Idle "live pressure" wobble.
        gsap.to(needle, { rotation: '+=random(-14, 14)', duration: 1.4, ease: 'sine.inOut', repeat: -1, repeatRefresh: true, svgOrigin: '560 118' });
      });

    // Schematic drifts on scroll and subtly follows the pointer.
    gsap.to(sch, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    if (matchMedia('(pointer: fine)').matches) {
      const qx = gsap.quickTo(sch, 'x', { duration: 1.2, ease: 'power3' });
      const qy = gsap.quickTo(sch, 'y', { duration: 1.2, ease: 'power3' });
      hero.addEventListener('pointermove', (e) => {
        qx((e.clientX / innerWidth - 0.5) * -24);
        qy((e.clientY / innerHeight - 0.5) * -16);
      });
    }
  }

  gsap.to(hero.querySelector('.hero__bg img'), {
    yPercent: 10,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });

  return tl;
}
