import { gsap, ScrollTrigger, motionOK, finePointer } from '../motion/gsap.js';

export function initInteractions() {
  // Cursor spotlight on cards.
  document.querySelectorAll('[data-spotlight]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // Magnetic buttons (mouse only).
  if (motionOK && finePointer) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const qx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const qy = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        qx((e.clientX - r.left - r.width / 2) * 0.28);
        qy((e.clientY - r.top - r.height / 2) * 0.4);
      });
      el.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }

  // Customer filter (About page).
  const list = document.querySelector('[data-customers]');
  if (list) {
    const buttons = document.querySelectorAll('[data-filter]');
    const items = [...list.children];
    buttons.forEach((btn) =>
      btn.addEventListener('click', () => {
        const g = btn.dataset.filter;
        buttons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        const show = items.filter((li) => g === 'all' || li.dataset.group === g);
        items.forEach((li) => li.classList.toggle('is-hidden', !show.includes(li)));
        if (motionOK) {
          gsap.fromTo(show, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.025, overwrite: true });
          ScrollTrigger.refresh();
        }
      })
    );
  }
}
