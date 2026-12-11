import { gsap, motionOK } from '../motion/gsap.js';

// Front-end only for the pitch: validates and shows a success state, sends nothing.
// To go live, POST `new FormData(form)` to a form endpoint inside `submit`.
const rules = {
  name: (v) => (v.trim().length > 1 ? '' : 'Please enter your name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
  message: (v) => (v.trim().length > 9 ? '' : 'Tell us a little more (10+ characters).'),
};

export function initForm() {
  document.querySelectorAll('[data-form]').forEach((form) => {
    const validate = (input) => {
      const rule = rules[input.name];
      if (!rule) return true;
      const msg = rule(input.value);
      const field = input.closest('.field');
      field.classList.toggle('is-invalid', !!msg);
      field.querySelector('.field__error').textContent = msg;
      input.setAttribute('aria-invalid', String(!!msg));
      return !msg;
    };

    form.querySelectorAll('input, textarea').forEach((input) =>
      input.addEventListener('blur', () => input.value && validate(input))
    );

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = [...form.querySelectorAll('input, textarea')];
      const results = fields.map(validate);
      const firstBad = fields[results.indexOf(false)];
      if (firstBad) {
        firstBad.focus();
        if (motionOK) gsap.fromTo(form, { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
        return;
      }
      form.classList.add('is-sent');
      if (motionOK) {
        gsap.fromTo(form.querySelector('[data-success-ring]'), { drawSVG: 0 }, { drawSVG: '100%', duration: 1, ease: 'power2.inOut' });
        gsap.fromTo(form.querySelector('[data-success-check]'), { drawSVG: 0 }, { drawSVG: '100%', duration: 0.6, delay: 0.7, ease: 'power2.out' });
      }
    });
  });
}
