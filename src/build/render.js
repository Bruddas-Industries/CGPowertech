// Build-time HTML renderers. Called from the include plugin in vite.config.js.
// Everything here outputs static markup, so pages work without JavaScript and
// convert cleanly to WordPress block patterns later.
import { ICONS, BARS } from './icons.js';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const chips = (list = []) =>
  list.length ? `<ul class="chips">${list.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : '';

const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export function brandCards(list) {
  return list
    .map((b, i) => {
      const plate = b.photo
        ? `<div class="brand-card__plate is-photo"><img src="${b.photo}" alt="Cooling tower installation" loading="lazy" width="768" height="432"></div>`
        : `<div class="brand-card__plate${b.plate === 'dark' ? ' is-dark' : ''}"><img src="${b.logo}" alt="${esc(b.name)} logo" loading="lazy"></div>`;
      const link = b.url
        ? `<a class="brand-card__link" href="${b.url}" target="_blank" rel="noopener">${esc(host(b.url).split('/')[0])} ${ICONS.external}</a>`
        : `<span class="brand-card__link is-static">Represented by CG Powertech</span>`;
      return `<article class="brand-card" data-spotlight data-reveal>
  <span class="brand-card__index mono">${String(i + 1).padStart(2, '0')}</span>
  ${plate}
  <h3 class="brand-card__name">${esc(b.name)}</h3>
  <p class="brand-card__body">${esc(b.body)}</p>
  ${chips(b.specs)}
  ${link}
</article>`;
    })
    .join('\n');
}

export function servicePanels(lines) {
  return lines
    .map(
      (s) => `<article class="svc-panel" id="svc-${s.id}">
  <div class="svc-panel__media">
    <img src="${s.image}-sm.webp" srcset="${s.image}-sm.webp 900w, ${s.image}.webp 2000w" sizes="(min-width: 1024px) 40vw, 100vw" alt="" loading="lazy">
  </div>
  <div class="svc-panel__body">
    <div class="svc-panel__head">
      <span class="svc-panel__num mono">${s.num} <em>/ 0${lines.length}</em></span>
      <span class="svc-panel__icon">${ICONS[s.icon]}</span>
    </div>
    <h3 class="svc-panel__title">${esc(s.title)}</h3>
    <p>${esc(s.body)}</p>
    ${chips(s.tags)}
    <a class="link-arrow" href="${s.href}">Explore ${ICONS.arrow}</a>
  </div>
</article>`
    )
    .join('\n');
}

export function serviceList(lines) {
  return `<ol class="offer-list">${lines
    .map(
      (s) => `<li data-reveal><a href="${s.href}"><span class="mono">${s.num}</span><span class="offer-list__icon">${ICONS[s.icon]}</span><span class="offer-list__title">${esc(s.title)}</span>${ICONS.arrow}</a></li>`
    )
    .join('')}</ol>`;
}

function marqueeRow(items, dir) {
  const tiles = (hidden) =>
    items
      .map(
        (b) =>
          `<li class="logo-tile${b.plate === 'dark' ? ' is-dark' : ''}"${hidden ? ' aria-hidden="true"' : ''}><img src="${b.logo}" alt="${hidden ? '' : esc(b.name)}" loading="lazy"></li>`
      )
      .join('');
  return `<div class="marquee" data-marquee style="--dir:${dir}"><ul class="marquee__track">${tiles(false)}${tiles(true)}</ul></div>`;
}

export function logoMarquee(list) {
  const half = Math.ceil(list.length / 2);
  return marqueeRow(list.slice(0, half), 1) + marqueeRow(list.slice(half), -1);
}

export function nameMarquee(customers) {
  const row = (hidden) =>
    customers
      .map(([n]) => `<li${hidden ? ' aria-hidden="true"' : ''}>${esc(n)}${BARS}</li>`)
      .join('');
  return `<div class="marquee marquee--names" data-marquee style="--dir:1"><ul class="marquee__track">${row(false)}${row(true)}</ul></div>`;
}

export function customerGrid(customers, groups) {
  const filters = [['all', 'All customers'], ...Object.entries(groups)]
    .map(
      ([k, v], i) =>
        `<button type="button" class="filter${i === 0 ? ' is-active' : ''}" data-filter="${k}" aria-pressed="${i === 0}">${esc(v)}<span class="mono">${
          k === 'all' ? customers.length : customers.filter((c) => c[1] === k).length
        }</span></button>`
    )
    .join('');
  const items = customers
    .map(([n, g]) => `<li data-group="${g}"><span class="customers__dot"></span>${esc(n)}<small>${esc(groups[g])}</small></li>`)
    .join('');
  return `<div class="filters" role="group" aria-label="Filter customers by sector">${filters}</div><ul class="customers" data-customers>${items}</ul>`;
}

export function teamCards(team, site) {
  return team
    .map((p) => {
      const initials = p.name.split(' ').map((w) => w[0]).join('');
      return `<article class="team-card" data-spotlight data-reveal>
  <span class="team-card__mono" aria-hidden="true">${initials}</span>
  <div>
    <span class="eyebrow">${esc(p.group)}</span>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.role)}</p>
  </div>
  <a class="team-card__call" href="${site.phoneHref}" aria-label="Call ${esc(p.name)}">${ICONS.phone}</a>
</article>`;
    })
    .join('\n');
}

export { ICONS, BARS };
