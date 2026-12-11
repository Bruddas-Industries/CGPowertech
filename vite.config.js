import { defineConfig } from 'vite';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const pages = readdirSync(root).filter((f) => f.endsWith('.html'));

// Fresh import each time so data edits show up in dev without a restart.
const load = (p) => import(`${pathToFileURL(resolve(root, p)).href}?t=${Date.now()}`);

/**
 * Static-site templating, done at build time:
 *   <!-- @include header -->        partials/header.html (recursive)
 *   <!-- @render brands:capital --> markup from src/build/render.js + src/data
 *   {{phone}} {{email}} {{years}}…   values from SITE
 *   <body data-page="about">        marks matching [data-nav="about"] links as current
 */
function staticPartials() {
  return {
    name: 'static-partials',
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const [{ SITE, SERVICE_LINES, CUSTOMERS, CUSTOMER_GROUPS, TEAM }, brands, R] = await Promise.all([
          load('src/data/site.js'),
          load('src/data/brands.js'),
          load('src/build/render.js'),
        ]);

        const include = (src, depth = 0) =>
          src.replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) =>
            depth > 5 ? '' : include(readFileSync(resolve(root, 'partials', `${name}.html`), 'utf8'), depth + 1)
          );

        const renderers = {
          'brands:capital': () => R.brandCards(brands.CAPITAL),
          'brands:valves': () => R.brandCards(brands.VALVES),
          'brands:services': () => R.brandCards(brands.SERVICES),
          'services:panels': () => R.servicePanels(SERVICE_LINES),
          'services:list': () => R.serviceList(SERVICE_LINES),
          'marquee:logos': () => R.logoMarquee(brands.MARQUEE),
          'marquee:customers': () => R.nameMarquee(CUSTOMERS),
          customers: () => R.customerGrid(CUSTOMERS, CUSTOMER_GROUPS),
          team: () => R.teamCards(TEAM, SITE),
        };

        const vars = {
          ...SITE,
          address: SITE.address.join('<br>'),
          brandCount: brands.COUNT,
          customerCount: CUSTOMERS.length,
          lineCount: SERVICE_LINES.length,
          year: new Date().getFullYear(),
        };

        let out = include(html)
          .replace(/<!--\s*@render\s+([\w:-]+)\s*-->/g, (_, k) => {
            if (!renderers[k]) throw new Error(`Unknown @render "${k}"`);
            return renderers[k]();
          })
          .replace(/<!--\s*@icon\s+([\w-]+)\s*-->/g, (_, k) => R.ICONS[k] ?? '')
          .replace(/<!--\s*@bars\s*-->/g, R.BARS)
          .replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

        const page = out.match(/<body[^>]*data-page="([\w-]+)"/)?.[1];
        if (page) out = out.replace(new RegExp(`data-nav="${page}"`, 'g'), `data-nav="${page}" aria-current="page"`);
        return out;
      },
    },
    handleHotUpdate({ file, server }) {
      if (/[\\/](partials|src[\\/]data|src[\\/]build)[\\/]/.test(file)) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [staticPartials()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p.replace('.html', ''), resolve(root, p)])),
    },
  },
});
