// One-off helper: pulls page copy + images from the current cgpowertech.com
// so the redesign reuses the client's own content. Output:
//   content-source/*.txt      readable text per page (reference only, not shipped)
//   public/img/partners/*     manufacturer logos (converted to PNG/WebP)
//   public/img/brand/*        CG Powertech logo + their own photos
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const BASE = 'https://cgpowertech.com';
const PAGES = {
  home: '/',
  about: '/about-us/',
  hub: '/products-services/',
  capital: '/products-services/capital-equipment/',
  valves: '/products-services/valves-expansion-joints-and-steam-traps/',
  services: '/products-services/services/',
  contact: '/contact-us/',
};

const toText = (html) =>
  html
    .replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, '')
    .replace(/<img[^>]*src="([^"]+)"[^>]*>/gi, '\n[IMG $1]\n')
    .replace(/<a[^>]*href="([^"]+)"[^>]*>/gi, '[A $1] ')
    .replace(/<(h[1-6])[^>]*>/gi, '\n\n## ')
    .replace(/<(p|li|div|br|section|tr)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, "'").replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8220;|&#8221;|&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&#038;/g, '&')
    .split('\n').map((l) => l.trim()).filter(Boolean)
    .filter((l, i, a) => l !== a[i - 1])
    .join('\n');

await mkdir('content-source', { recursive: true });
await mkdir('public/img/partners', { recursive: true });
await mkdir('public/img/brand', { recursive: true });

const images = new Set();
for (const [key, path] of Object.entries(PAGES)) {
  const html = await (await fetch(BASE + path)).text();
  const s = html.indexOf('<main'), e = html.indexOf('</main>');
  const main = s > -1 ? html.slice(s, e > s ? e : undefined) : html;
  await writeFile(`content-source/${key}.txt`, toText(main));
  for (const m of html.matchAll(/wp-content\/uploads\/2025\/01\/[^"'\s)]+\.(?:png|jpe?g|gif|bmp)/gi)) images.add(m[0]);
  console.log('page', key);
}

// Prefer the largest variant of each upload (strip -300x67 style suffixes).
const originals = new Map();
for (const p of images) {
  const name = p.split('/').pop();
  const base = name.replace(/-\d+x\d+(?=\.\w+$)/, '');
  originals.set(base, p.replace(name, base));
}
if (process.argv.includes("--text-only")) process.exit(0);
for (const [name, path] of originals) {
  const res = await fetch(`${BASE}/${path}`);
  if (!res.ok) { console.warn('skip', name, res.status); continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  const stem = name.replace(/\.\w+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').toLowerCase();
  const isBrand = /cg-power|20160211|leslie-controls-authorized/i.test(name);
  const dir = isBrand ? 'public/img/brand' : 'public/img/partners';
  try {
    const img = sharp(buf, { animated: false }).resize({ width: isBrand ? 1600 : 480, withoutEnlargement: true });
    if (isBrand && !/logo/i.test(name)) await img.webp({ quality: 78 }).toFile(`${dir}/${stem}.webp`);
    else await img.png().toFile(`${dir}/${stem}.png`);
    console.log('img', stem);
  } catch (e) {
    await writeFile(`${dir}/${name}`, buf); // e.g. BMP sharp can't read — saved raw, convert manually
    console.warn('raw', name, e.message);
  }
}
