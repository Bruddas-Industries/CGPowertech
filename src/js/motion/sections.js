import { gsap } from './gsap.js';

/** Home "What we do": pin the section and scroll the five panels horizontally (desktop only). */
export function initServicesPin() {
  const section = document.querySelector('[data-services-pin]');
  if (!section) return;
  const track = section.querySelector('.services-h__track');
  const bar = section.querySelector('.services-h__progress i');

  gsap.matchMedia().add('(min-width: 1024px)', () => {
    section.classList.add('is-pinnable');
    const distance = () => track.scrollWidth - window.innerWidth;

    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 0.8,
        start: 'top top',
        end: () => `+=${distance()}`,
        invalidateOnRefresh: true,
        onUpdate: (st) => bar && gsap.set(bar, { scaleX: st.progress }),
      },
    });

    // Images drift inside their frames while the track moves.
    section.querySelectorAll('.svc-panel').forEach((panel) => {
      const img = panel.querySelector('img');
      gsap.set(img, { scale: 1.2 });
      gsap.fromTo(img, { xPercent: -7 }, {
        xPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
      });
    });

    return () => section.classList.remove('is-pinnable');
  });
}

/** "Through the outage" strip: an amber line flows along the pipe as the steps light up. */
export function initProcess() {
  const wrap = document.querySelector('[data-process]');
  if (!wrap) return;
  const steps = wrap.querySelectorAll('.process__step');

  gsap.matchMedia()
    .add('(min-width: 1000px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
      });
      tl.fromTo(wrap.querySelector('.process__pipe i'), { scaleX: 0 }, { scaleX: 1, duration: steps.length, ease: 'none' }, 0);
      steps.forEach((s, i) => {
        tl.from(s, { opacity: 0.2, y: 24, duration: 0.6, ease: 'power2.out' }, i * 0.9);
        tl.from(s.querySelector('.process__node'), { borderColor: 'rgba(255,255,255,0.16)', scale: 0.8, duration: 0.4 }, i * 0.9);
      });
    })
    .add('(max-width: 999px)', () => {
      steps.forEach((s) =>
        gsap.from(s, { opacity: 0, x: -24, duration: 1, scrollTrigger: { trigger: s, start: 'top 88%', once: true } })
      );
    });
}
