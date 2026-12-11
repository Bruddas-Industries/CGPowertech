# CG Powertech — website redesign concept

A modern, motion-driven redesign of [cgpowertech.com](https://cgpowertech.com/), built by Bruddas Industries as a pitch. It reuses CG Powertech's own copy, brand colors (navy `#244289`, amber `#FFBA24`), logo and manufacturer logos.

## Stack

- **Vite** (vanilla, multi-page). There is no framework, and the output is plain HTML/CSS/JS in `dist/`.
- **GSAP 3** with ScrollTrigger, SplitText and DrawSVG for animation.
- **Lenis** for smooth scrolling.
- **Fonts:** Archivo (variable width) and JetBrains Mono, both self-hosted.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # static build → dist/
npm run preview   # serve the build
```

## How the pages are put together

- Each top-level `*.html` file is one page.
- Shared markup lives in `partials/`. At build time, a small plugin in `vite.config.js` expands these markers:
  - `<!-- @include header -->`: pulls in a partial.
  - `<!-- @render brands:capital -->`: renders markup from the data in `src/data/`.
  - `{{phone}}`, `{{years}}` and the like: fills in site facts from `src/data/site.js`.
- `src/data/site.js` holds phone, email, years in business, the service lines, the customers and the team.
- `src/data/brands.js` holds every manufacturer and service partner (logo, link, copy and spec chips).

Because everything is rendered at build time, the pages work without JavaScript, and they can be converted to a WordPress block theme later.

## Motion

| Where | What happens |
| --- | --- |
| Every page | A preloader on first visit (the logo's bar-graph mark), curtain wipes between pages, masked headline reveals and staggered card reveals. |
| Home hero | An animated P&ID-style schematic: pipes draw in, amber flow lines run through them, and a live pressure gauge moves. |
| Home "What we do" | On desktop the section pins and the five service lines scroll horizontally. |
| Home "Through the outage" | A line fills in as you scroll and lights up each stage. |
| Home | Logo marquees and the customer-name marquee. |
| WOB / MOB seals | The seal text rotates. |
| Cards | A cursor spotlight follows the pointer. |
| Buttons | Magnetic CTAs. |

All motion respects `prefers-reduced-motion`. If the scripts fail to load, the content stays visible.

## Contact form

The form is front-end only for the pitch: it validates and shows a success state but sends nothing. To make it live, post `new FormData(form)` to a form endpoint in `src/js/ui/form.js`.

## To confirm with the client

- **Years in business:** their homepage says "Over 29 Years" and their About page says "over 28 years". Change `years` in `src/data/site.js` once confirmed.
- **WOB / MOB:** the site describes the company as a Women-Owned and Minority-Owned business. Add the certifying bodies (for example WBENC or NMSDC) and certificate details if they want them shown.
- **Photography:** real project and shop photos would replace the stock images.

## Image credits

| Use | Credit |
| --- | --- |
| Company logo, manufacturer logos, cooling-tower photo, Leslie service-center photo | CG Powertech's current website |
| Stock photos | [Unsplash](https://unsplash.com/license), free under the Unsplash License |

The stock photos, by file in `public/img/stock/`:

| File | Photographer |
| --- | --- |
| `plant-dusk` | Jacob McGowin |
| `stacks-river` | Alex Buyanov |
| `valves-piping` | Attila Lénert |
| `handwheel` | Rob Wingate |
| `welding` | Cemrecan Yurtman |
| `cooling-towers` | Lukáš Lehotský |
| `tube-sheet` | Michael Evans |
| `tower-interior` | Phil Hearing |

## Deploying to Vercel

Import this repo in Vercel. `vercel.json` already sets the framework (Vite), the build command (`npm run build`) and the output folder (`dist`).
