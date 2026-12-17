---
name: performance
description: "Use when a page is slow, or before adding images, fonts, a dependency, an animation or a heavy section: Web Vitals targets and speed rules for the pre-rendered React site."
---

# Performance

Two things matter: how fast a page appears and answers, and (later, with a backend) how fast the queries behind it are. Today only the first applies.

## Targets

Measured on real visits (75th percentile), from web.dev:

| Metric | Good |
|---|---|
| LCP, the main content appears | 2.5 s or less |
| INP, the page answers a tap or key | 200 ms or less |
| CLS, the page does not jump | 0.1 or less |

Locally you can check LCP and layout shift in the browser's performance panel and in Lighthouse. INP needs real interaction. Total Blocking Time is the lab stand-in.

## How the pages stay fast

1. **Pre-rendered HTML.** Every page is complete HTML before any script runs (`tools/prerender.mjs`), so content shows at once and a slow bundle never leaves a blank page. Do not move first-screen content behind a client-only effect.
2. **Images.** Resize to the size shown (and a bit more for sharp screens). People photos are 480 px webp in `public/images/people/`. Use WebP for photos, SVG for logos, icons and the hero art. Keep each image as small as the quality allows. Say the file size in the pull request when you add one over 100 KB.
3. **Set `width` and `height`** on every `<img>`, so the browser reserves the space before it loads.
4. **`loading="lazy"`** on images below the fold. Not on the main image at the top of the page. The header logo, the SDAIA logo on the first screen and the chair photos at the top of Organizers use `fetchPriority="high"` (React then writes a preload link). Keep SVG logos minified: no editor metadata.
5. **Fonts.** IBM Plex Sans and IBM Plex Sans Arabic are self-hosted in `public/fonts/` (woff2, weights 400 and 500) with `font-display: swap` and a `unicode-range` per file, so a page downloads only the script it uses. `index.html` preloads only the Latin 400 file. Do not add a weight, a style or another family.
6. **CSS.** Tailwind builds one stylesheet with only the classes the source uses. Do not add a stylesheet per page.
7. **JavaScript.** The code of each page loads on demand (`src/app/pages.tsx`). The first render waits for the page code, so the pre-rendered HTML is adopted as it is, and `tools/prerender.mjs` adds a `modulepreload` link for the page's files. Vite splits and hashes the rest. Do not render a page before its code has loaded. Every runtime dependency (react, react-dom, react-router, motion) costs the visitor bytes, so a new one is ask-first (`supply-chain`). Import only what you use from `motion`.
8. **Motion.** Animate `transform` and `opacity` only. One easing curve and durations of 150, 300 and 600 ms (`src/motion/tokens.ts`). Respect `prefers-reduced-motion`. Reveals hide content only below the fold and only after hydration, so the first screen never waits for JavaScript. A reveal also runs when the reader has already scrolled past it, so a `#section` link or a mid-page reload shows everything. Do not animate layout properties and do not run work on every frame when nothing moves.
9. **No layout shift.** Reserve space for anything that loads late (images, the countdown). The countdown uses tabular digits.
10. **No outside hosts.** The site loads nothing from another origin, and the CSP enforces it. A new outside file is ask-first (see `supply-chain`).
11. **Check Arabic too.** Right-to-left pages must not shift after the font loads.

## Later, with a backend

Read these only once a backend exists. The full query checklist is in `backend-and-data`.

- Time every new query. Name the columns, page the lists, no query in a loop, index the filters.
- Fetch independent data in parallel.
- Keep slow work (file parsing, emails) off the request that a person waits on.
- Add a cache only after you measure (see `caching-and-redis`).

## Measuring

Read `measuring.md` when you need to measure a page, and for what to write in a pull request.

## See also

- `frontend-and-design-tokens`: images, fonts and CSS rules
- `supply-chain`: a new dependency or outside file
- `backend-and-data`: query shape, later
- `adding-metrics`: counts and timings, later
