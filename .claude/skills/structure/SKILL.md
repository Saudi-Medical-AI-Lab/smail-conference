---
name: structure
description: "Use when adding or moving a file, or when you need to know where something lives: the repo layout, where a page, text, component, style, date, person or image goes, naming and size"
---

# Structure

A React 19 and TypeScript (strict) site built with Vite and Tailwind v4, rendered to one HTML file per page at build time. English and Arabic on every page. The decision is in ADR-004.

```
index.html          the template Vite fills in (head, font preload, #root)
src/app/            App.tsx (routes), pages.tsx (page code loaded on demand), Layout, Header, Footer, lang-context
src/pages/          one component per page (Home, Program, Papers, Registration,
                    Attend, Organizers, Sponsors, News) and NotFound
src/components/     Button, Section, content blocks, PersonCard, Rich, Icon, Timeline,
                    TrackExplorer, DayPlan, Countdown, PageLink ...
src/motion/         Helix (hero art), Reveal, CountUp, RiseWords, tokens.ts
src/content/        en/<page>.ts and ar/<page>.ts (typed text), common.ts, tracks.ts,
                    people.ts, links.ts, dates.json, index.ts
src/lib/            dates.ts, lang.ts (PAGES, pathFor), meta.ts, seo.ts (JSON-LD, llms.txt)
src/styles/         index.css: Tailwind @theme tokens, @font-face, keyframes
src/entry-server.tsx, src/main.tsx   server render and browser entry
public/             CNAME, robots.txt, site.webmanifest, favicon and app icons, fonts/ (with licences),
                    images/ (logos, og-en.png, og-ar.png), images/people/
tools/              prerender.mjs, check_site.py, check_seo.py, site_parser.py, test_check_site.py
docs/               decisions/ADR-NNN-*.md, team/roster.md
.github/            workflows/ci.yml, deploy.yml, PULL_REQUEST_TEMPLATE.md, ISSUE_TEMPLATE/
.claude/            skills/, agents/, settings.json
Makefile            make setup, dev, build, check
dist/, dist-server/ build output (git-ignored)
```

URLs: `/`, `/program/`, `/papers/`, `/registration/`, `/attend/`, `/organizers/`, `/sponsors/`, `/news/`, and the same under `/ar/`. `tools/prerender.mjs` writes `dist/<page>/index.html`, `dist/ar/<page>/index.html`, `sitemap.xml`, `llms.txt`, `security.txt` and `404.html`. Nothing in `dist/` is edited by hand.

Root files for people: `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `LICENSE`, `NOTICE`, `CHANGELOG.md`, `AGENTS.md`, `CLAUDE.md`. Root config: `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `eslint.config.js`.

## Where does X go?

| You are adding | Put it in |
|---|---|
| A new page | Add its id to `PAGES` in `src/lib/lang.ts`. Add `src/content/en/<page>.ts` and `src/content/ar/<page>.ts` (each with `meta.title` and `meta.description`) and register both in `src/content/index.ts`. Add `src/pages/<Page>.tsx`, a loader in `src/app/pages.tsx` (`LOADERS`, with the page id in `RouteId`), and a nav or footer link if it needs one. The prerender and the sitemap pick it up. Add the page name to `PAGE_NAMES` in `tools/check_site.py`. A new page type is ask-first |
| New text | `src/content/en/<page>.ts` (or `common.ts` for the menu, footer and shared words) and the same key in `src/content/ar/`. Arabic is typed as the English object, so a missing key fails `tsc`. Never type visible words in a component |
| A date | `src/content/dates.json` only. In text, write `{date:conference}` (keys `conference`, `submission`, `notification`, `finalPapers`) and let `Rich` show it. In code, use `formatDate` from `src/lib/dates.ts` |
| A person | `src/content/people.ts`: name, roles, affiliation in both languages. A photo only with the person's agreement: put a 480 px webp in `public/images/people/` and set `photo` and `photoSource`. Without a photo, an initials tile shows and the build lists the person |
| A contact point or social link | `src/content/links.ts` |
| A component | `src/components/PascalCase.tsx`. Search for an existing one first (`Button`, `Section`, `PersonCard`, `Rich`, `Icon`...) |
| An icon | `src/components/Icon.tsx`, in the same line style as the others. No icon font, no icon package without the owner |
| Motion | `src/motion/`, using the easing and durations in `src/motion/tokens.ts` |
| A style | Tailwind classes in the component, using the theme tokens in `src/styles/index.css` (skill `frontend-and-design-tokens`). A new token needs the owner. Never a raw color or font |
| An image | `public/images/kebab-case-name.ext`, with `alt` text in both languages (from the content files) |
| An icon of the site, or the link preview image | Icons and `site.webmanifest` are in `public/`, made from the logo. The preview images are `public/images/og-en.png` and `og-ar.png`, 1200 by 630, with no date on them. Change them only when the conference title changes (ADR-005) |
| What search engines and assistants read | `src/lib/seo.ts` (JSON-LD, `llms.txt`) and the head tags in `tools/prerender.mjs`. They are built from the content files and `dates.json`, so a text change needs no second edit. A new page needs its menu word in `common.nav` for the breadcrumb |
| A font | `public/fonts/` with its licence text, and `@font-face` in `src/styles/index.css`. Ask first (`supply-chain`) |
| A header or footer change | `src/app/Header.tsx` or `Footer.tsx`. One component, so every page changes. `check_site.py` compares the built pages |
| A decision about the stack, hosting or a new tool | `docs/decisions/ADR-NNN-what-it-decides.md`: context, decision, alternatives |
| A team change | `docs/team/roster.md` |
| A check | `tools/check_site.py` with a test in `tools/test_check_site.py`, or a vitest test next to the code, with the reason in the pull request |
| A dependency or outside host | Ask the owner first (skill `supply-chain`) |

## What is shared

The shell (header, footer, language switch, page width, section layout) is one set of components in `src/app` and `src/components`. The head of each page (title, description, canonical and alternate links, link-preview tags, JSON-LD) comes from `pageMeta` in `src/lib/meta.ts`, `src/lib/seo.ts` and `tools/prerender.mjs`. The CSP meta tag comes from `vite.config.ts`. So there is nothing to copy between pages. After a change to shared parts, run `make check` and open two or three pages in both languages.

## Naming

- Files: `kebab-case`, lower case, no spaces, no accents. React components and the page files in `src/pages/` are `PascalCase.tsx`. A page is a component, and its URL is a folder (`/program/`).
- Content keys: `camelCase` object keys, grouped by part of the page (`common.footer.x`, `papers.dates`). Keep the same shape in `en` and `ar`.
- Components `PascalCase`, hooks `useThing`, constants `UPPER_CASE` only for true constants.
- Docs: lower case with hyphens. Only root files that GitHub looks for are upper case.
- No ticket id, pull request number or date in a file name.
- Branches and commits: skill `pull-request`.

## Size

About 300 lines per file and about 40 per function. A longer component or content file is a reason to split by what it does: extract a component, or a content block per section.

## See also

- `frontend-and-design-tokens`: styles, tokens, motion
- `typescript-clean-code`: React and TypeScript habits
- `writing-style`: text in both languages
- `supply-chain`: packages, fonts and hosts from outside
