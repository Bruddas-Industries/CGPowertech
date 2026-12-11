import { gsap } from './gsap.js';

const root = document.documentElement;
const store = {
  get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } },
  del: (k) => { try { sessionStorage.removeItem(k); } catch { /* private mode */ } },
};

/** First visit: equalizer preloader. Later navigations: curtain wipes out. Resolves when content should animate in. */
export function playIntro() {
  if (root.classList.contains('first-visit')) return preloader();
  if (root.classList.contains('curtain-in')) return curtainOut();
  return Promise.resolve();
}

function preloader() {
  const el = document.querySelector('.preloader');
  const bars = el.querySelectorAll('.bars i');
  const count = el.querySelector('[data-preload-count]');
  const n = { v: 0 };
  store.set('cg-visited', '1');

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => {
        root.classList.remove('first-visit');
        resolve();
      },
    });
    tl.from(bars, { scaleY: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(2)' })
      .to(bars, { scaleY: () => gsap.utils.random(0.35, 1.25), duration: 0.22, repeat: 3, yoyo: true, stagger: 0.05, ease: 'sine.inOut' }, 0.4)
      .to(n, {
        v: 100,
        duration: 1.3,
        ease: 'power2.inOut',
        onUpdate: () => (count.textContent = String(Math.round(n.v)).padStart(3, '0')),
      }, 0)
      .to(el.querySelector('.preloader__inner'), { y: -30, autoAlpha: 0, duration: 0.5, ease: 'power3.in' }, '+=0.05')
      .to(el, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.15')
      .add(resolve, '-=0.55');
  });
}

function curtainOut() {
  store.del('cg-curtain');
  return new Promise((resolve) => {
    gsap.to('.curtain i', {
      scaleY: 0,
      transformOrigin: 'top',
      duration: 0.8,
      ease: 'expo.inOut',
      stagger: 0.06,
      onComplete: () => root.classList.remove('curtain-in'),
    });
    gsap.delayedCall(0.35, resolve);
  });
}

/** Intercept internal page links and play the curtain before navigating. */
export function initPageTransitions() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname) return; // same page (incl. #hash) — let Lenis/anchors handle it

    e.preventDefault();
    store.set('cg-curtain', '1');
    gsap.fromTo(
      '.curtain i',
      { scaleY: 0, transformOrigin: 'bottom' },
      {
        scaleY: 1,
        duration: 0.6,
        ease: 'expo.inOut',
        stagger: 0.05,
        onComplete: () => (location.href = url.href),
      }
    );
  });
}
