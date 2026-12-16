# ADR-004: React, Tailwind and pre-rendered pages

Status: accepted, 2026-12-17. Supersedes the "no build step" parts of ADR-001 and ADR-003.

## Context

The plain static site (ADR-001, ADR-003) was clean but judged too plain. The owner wants a richer conference site with motion, a stronger look and a live countdown, in English and Arabic. The site still has no backend, is hosted on GitHub Pages, and must work and read well before JavaScript runs, for search engines and slow phones.

## Decision

Vite, React 19, TypeScript (strict), Tailwind CSS v4, Motion and react-router 7. Every route is rendered to real HTML at build time.

- **Pre-rendering by our own script.** `tools/prerender.mjs` renders each route with `react-dom/server` to `dist/<page>/index.html` and `dist/ar/<page>/index.html`, and writes `sitemap.xml` and `404.html`. It lists people who still have no photo. We did not use `vite-react-ssg`, because it depends on react-router v6, which has high advisories that are not fixed. The script is short and uses only Node.
- **Typed text.** Text is in `src/content/en/<page>.ts` and `src/content/ar/<page>.ts`. Arabic is typed as the English object, so a missing key is a build error. Dates are only in `src/content/dates.json`.
- **Tokens in Tailwind.** Colors, fonts, easing and sizes are `@theme` tokens in `src/styles/index.css`. Right to left uses logical utilities only (`ms-`, `ps-`, `text-start`, `start-0`).
- **Motion.** The Motion library and CSS keyframes. One easing curve, durations of 150, 300 and 600 ms, only `transform` and `opacity`, and everything respects `prefers-reduced-motion`. The pre-rendered HTML is fully visible. Only below-the-fold reveals are hidden, after hydration.
- **Page code on demand.** `src/app/pages.tsx` loads each page's code when it is needed. The server build and the first client render wait for it, so the pre-rendered markup is adopted as it is. `prerender.mjs` adds a `modulepreload` link for the page's files from the Vite manifest, so the browser fetches them while it reads the HTML.
- **Reloads and links.** A reveal runs once when any part of its element is on screen or the reader has already scrolled past it, so a link to a section or a reload in the middle of a page never leaves content hidden. The first page after a reload or a back step shows without entrance animation.
- **Fonts and hosts.** IBM Plex Sans and IBM Plex Sans Arabic stay self-hosted in `public/fonts`. No CDN and no outside host.
- **CSP.** A meta tag added by `vite.config.ts` at build: `default-src 'self'; script-src 'self'; style-src 'self'; style-src-attr 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'`.
- **Checks.** `make check` builds, runs vitest and eslint, then `tools/check_site.py` on `dist/`, then the tests of the checks.
- **Supply chain.** npm with exact versions (no `^`), `package-lock.json` committed, `npm ci` only, `npm audit` clean, Node 22 in CI, GitHub Actions pinned to full commit SHAs. Skill `supply-chain`.
- **Deploy.** The `deploy` workflow builds `dist/` and publishes it to GitHub Pages from `main`. The Pages source is "GitHub Actions". With that source the custom domain is set in the Pages settings, not by a `CNAME` file, and HTTPS is enforced there once GitHub has issued the certificate. The owner controls these settings.

## Alternatives

- **Keep the plain static site and add CSS and a little script.** It keeps the toolchain at zero, but it cannot give the richer result the owner wants with a small effort.
- **A client-only React app.** Simpler, but pages are empty until JavaScript runs. That is worse for search and for slow phones.
- **`vite-react-ssg`, or a framework such as Next.js or Astro.** More than a one-day conference site needs. `vite-react-ssg` pulls react-router v6 with unfixed high advisories. A framework adds a larger supply chain and server concepts we do not use.

## Consequences

- There is a build step, and Node 22 is needed to work on the site. Python 3 is still needed for the checks.
- The dependency tree is larger. Every dependency change is ask-first and goes through `supply-chain`.
- The CSP needs `style-src-attr 'unsafe-inline'`, because React and Motion set inline style attributes. Inline `<style>` blocks, inline scripts, event handler attributes and outside hosts stay blocked, and `check_site.py` fails on them.
- The header and footer come from one component, so the page checks compare the built pages rather than hand-copied HTML.
- ADR-001 and ADR-003 keep their history. Their status lines say which parts no longer apply.

## Open points

- If the site needs many more pages, or content written by people who do not code, revisit a content system.
- If a backend is approved (paper submission, registration, scholarship applications), its stack is chosen in a new ADR first.
