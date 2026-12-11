import { gsap, motionOK } from '../motion/gsap.js';

export function initHeader(lenis) {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  // Scrolled state + hide on scroll down / reveal on scroll up.
  let lastY = window.scrollY;
  const mega = header.querySelector('[data-mega]');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const goingDown = y > lastY && y > 480;
    header.classList.toggle('is-hidden', goingDown && !mega?.classList.contains('is-open'));
    lastY = y;
  };
  if (lenis) lenis.on('scroll', onScroll);
  else window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  initMega(mega);
  initMobileMenu(lenis);
}

function initMega(li) {
  if (!li) return;
  const btn = li.querySelector('button');
  let timer;
  const set = (open) => {
    clearTimeout(timer);
    li.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => set(!li.classList.contains('is-open')));
  if (matchMedia('(hover: hover)').matches) {
    li.addEventListener('pointerenter', () => set(true));
    li.addEventListener('pointerleave', () => (timer = setTimeout(() => set(false), 180)));
  }
  li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && li.classList.contains('is-open')) { set(false); btn.focus(); }
  });
  document.addEventListener('click', (e) => { if (!li.contains(e.target)) set(false); });
}

function initMobileMenu(lenis) {
  const menu = document.querySelector('[data-mobile-menu]');
  const openBtn = document.querySelector('[data-menu-open]');
  if (!menu || !openBtn) return;
  const closeBtn = menu.querySelector('[data-menu-close]');
  const links = menu.querySelectorAll('nav a, .mobile-menu__foot > *');

  const open = () => {
    menu.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    if (motionOK) gsap.fromTo(links, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.04, delay: 0.25 });
    closeBtn.focus();
  };
  const close = () => {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    lenis?.start();
    document.body.style.overflow = '';
    openBtn.focus();
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      // Keep focus inside the dialog.
      const f = menu.querySelectorAll('a, button');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
