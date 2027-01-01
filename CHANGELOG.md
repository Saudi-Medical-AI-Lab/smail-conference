# Changelog

Dates are in ISO format.

## Unreleased

- The conference is named SMAIL Conference 2027 (مؤتمر سميل ٢٠٢٧), including both link preview images.
- Prof. Aamna Al Shehhi is the second area chair of the trustworthy and responsible medical AI track. Professors are titled Prof.
- The footer year is 2027.
- Icons from the logo (favicon, Apple touch icon, app icons, web app manifest) and a link preview image in English and Arabic.
- Every page has Open Graph and X card tags, a canonical link and `hreflang` links, JSON-LD (organization, website, event, breadcrumbs, FAQ), and the sitemap lists the language alternates. The 404 page is `noindex`.
- New `llms.txt` and `security.txt`, both written at build.
- The page checks now cover all of this.
- The Papers page no longer lists a short paper type. It says accepted full papers are published in the proceedings, planned to be ready by the conference day.
- The skills and docs match the site: page loading, reload behavior, the phone layout, icons and link previews, search metadata, and the new checks.
- The home page has a Registration section that says fees and the opening date will be announced and links to the registration page.

## 2026-12-17: new site (SC-5)

Look and feel
- The site is rebuilt with Vite, React 19, TypeScript (strict), Tailwind CSS v4, Motion and react-router 7. Every page is rendered to real HTML at build time, so pages read well before JavaScript runs. ADR-004 records the stack and supersedes the "no build step" parts of ADR-001 and ADR-003.
- White page, the two reds of the logo, a hero where pixels turn into curves, a live countdown, a track explorer, and motion that follows `prefers-reduced-motion`.
- Registration, Attend and Papers use cards, a jump bar and smooth question panels. Organizers are grouped by role with each area chair's track. The day program cards say that times are announced later.
- Phones get a centered layout, larger tap targets and full-width buttons.
- Icons where they help. The X account and LinkedIn page are linked in the footer and on the home page. The SDAIA logo is on the home page, the footer and the Program, Organizers and Sponsors pages.

Content
- Text is for visitors only: no internal process wording. Dates read "Subject to change" while they are not confirmed.
- Arabic is formal Modern Standard Arabic, in the register of the SDAIA website. It is typed from the English text, so a missing key is a build error.
- Photos of ten of the eleven people, each with its source in `src/content/people.ts`. One person shows an initials tile, and the build lists those.
- One folder per page (`/program/`, `/papers/`, `/registration/`, `/attend/`, `/organizers/`, `/sponsors/`, `/news/`). Twelve pages are merged into eight. Old `.html` addresses are gone.
- The conference is one day, proposed for 28 September 2027 in Riyadh. Dates live only in `src/content/dates.json`. The two-day February dates and the publisher wording are removed.
- The name is Specialized Medical AI Lab and the contact is admin@smail.org.sa.

Speed and reliability
- The code of each page loads on demand and is preloaded in the page HTML. Logos and the first photos load first, and the footer images load lazily.
- A link to a section or a reload in the middle of a page no longer leaves content hidden.

Tools
- `make setup`, `make dev` and `make build` use npm. `make check` builds, runs vitest and eslint, then `tools/check_site.py` on `dist/`, then the tests of the checks. The checks compare the header and footer across pages, dates, the CSP rules and internal wording.
- New `ci` workflow (npm ci and `make check` on Node 22) and `deploy` workflow (builds `dist/` and publishes it to GitHub Pages). Actions are pinned to full commit SHAs.
- Removed: the hand-written HTML pages, `assets/`, the `data-i18n` text engine and the Python dev server.

## Earlier

- The conference site moves out of the main SMAIL website repo into its own repo, for conference.smail.org.sa.
- Added the site check (`make check`), the repo rules (`AGENTS.md`), the skills and the agent seats in `.claude/`.
