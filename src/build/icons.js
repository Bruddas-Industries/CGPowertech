// Line icons drawn in a P&ID (piping & instrumentation diagram) style.
// All use currentColor so they pick up text color; `data-draw` paths animate in.
const svg = (body, vb = '0 0 64 64') =>
  `<svg class="icon" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const ICONS = {
  // Shell & tube heat exchanger
  exchanger: svg(`
    <path data-draw d="M14 22h36a8 8 0 0 1 8 8v4a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8v-4a8 8 0 0 1 8-8Z"/>
    <path data-draw d="M14 28h36M14 32h36M14 36h36"/>
    <path data-draw d="M20 22v-8h-6M44 42v8h6M12 22v20M52 22v20"/>`),
  // Gate valve (bowtie) with handwheel
  valve: svg(`
    <path data-draw d="M4 40h10M50 40h10"/>
    <path data-draw d="M14 30l18 10-18 10Z M50 30L32 40l18 10Z"/>
    <path data-draw d="M32 40V18"/>
    <path data-draw d="M22 14h20"/>
    <circle data-draw cx="32" cy="14" r="2"/>`),
  // Wrench over a gear
  wrench: svg(`
    <circle data-draw cx="26" cy="38" r="9"/>
    <path data-draw d="M26 23v4M26 49v4M11 38h4M37 38h4M15.4 27.4l2.8 2.8M33.8 45.8l2.8 2.8M15.4 48.6l2.8-2.8M33.8 30.2l2.8-2.8"/>
    <path data-draw d="M40 24l12-12M46 8a7 7 0 0 0 9.9 9.9l-3.5-1-1.4-3.6-3.6-1.4Z"/>`),
  // Hard hat — outage labor & support
  outage: svg(`
    <path data-draw d="M10 42h44M8 46h48v-4H8Z"/>
    <path data-draw d="M14 42c0-11 8-20 18-20s18 9 18 20"/>
    <path data-draw d="M27 22v-4h10v4M32 18v24"/>`),
  // Bellows expansion joint between flanges
  bellows: svg(`
    <path data-draw d="M4 32h6M54 32h6"/>
    <path data-draw d="M10 18v28M14 18v28M50 18v28M54 18v28"/>
    <path data-draw d="M14 22l4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4M14 42l4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4"/>`),
  arrow: svg(`<path d="M12 32h38M36 18l14 14-14 14"/>`),
  external: svg(`<path d="M24 16h-8a4 4 0 0 0-4 4v28a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-8M36 12h16v16M52 12L28 36"/>`),
  phone: svg(`<path d="M22 10l-8 2c-2 9 2 20 10 28s19 12 28 10l2-8-11-5-5 5c-6-3-10-7-13-13l5-5Z"/>`),
  mail: svg(`<path d="M10 16h44v32H10Z"/><path d="M10 18l22 16 22-16"/>`),
  fax: svg(`<path d="M18 26V10h22l6 6v10"/><path d="M12 26h40v20H12Z"/><path d="M18 38h28v16H18Z"/>`),
  pin: svg(`<path d="M32 56s16-16 16-28a16 16 0 0 0-32 0c0 12 16 28 16 28Z"/><circle cx="32" cy="28" r="5"/>`),
  check: svg(`<path d="M14 34l12 12 24-26"/>`),
  plus: svg(`<path d="M32 14v36M14 32h36"/>`),
  menu: svg(`<path d="M10 22h44M10 32h44M10 42h28"/>`),
  close: svg(`<path d="M16 16l32 32M48 16L16 48"/>`),
};

// The logo's signature "bar graph" mark, reused as a motif.
export const BARS = `<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>`;
