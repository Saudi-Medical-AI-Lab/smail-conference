# Changelog

Dates are in ISO format.

## Unreleased

- Redesign (SC-5): the site is rebuilt with Vite, React 19, TypeScript (strict), Tailwind CSS v4, Motion and react-router 7. Every page is rendered to real HTML at build time by `tools/prerender.mjs`, so pages read well before JavaScript runs. Pure white page, two reds from the logo, a hero where pixels turn into curves, and motion that follows `prefers-reduced-motion`.
- A live countdown to the conference on the home page.
- The conference X account and LinkedIn page are linked in the footer and on the home page, and icons are used where they help.
- Text is for visitors only: no internal process wording. Dates read "Subject to change" while they are not confirmed.
- Arabic text is formal Modern Standard Arabic, in the register of the SDAIA website. Arabic is typed from the English text, so a missing key is a build error.
- People get a photo only with their agreement. Those without one show an initials tile, and the build lists them.
- `make setup`, `make dev` and `make build` now use npm. `make check` builds, runs vitest and eslint, then `tools/check_site.py` on `dist/`, then the tests of the checks. The checks now also fail on internal wording in the visitor text.
- New `ci` workflow (npm ci and `make check` on Node 22) and `deploy` workflow (builds `dist/` and publishes it to GitHub Pages from `main`). Actions are pinned to full commit SHAs.
- ADR-004 records the stack. It supersedes the "no build step" parts of ADR-001 and ADR-003.
- Removed: the hand-written HTML pages, `assets/`, the `data-i18n` text engine and the Python dev server.
- One folder per page (`/program/`, `/papers/`, `/registration/`, `/attend/`, `/organizers/`, `/sponsors/`, `/news/`). 12 pages are merged into 8. Old `.html` addresses are gone.
- The conference is one day, proposed for 28 September 2027 in Riyadh. Dates live only in `src/content/dates.json`. The two-day February dates and the publisher wording are removed.
- Name is Specialized Medical AI Lab and contact is admin@smail.org.sa.
- `make check` now also compares the header and footer across pages, dates with `src/content/dates.json`, and the CSP rules.

- The conference site moves out of the main SMAIL website repo into its own repo, for conference.smail.org.sa.
- Added the site check (`make check`), the repo rules (`AGENTS.md`), the skills and the agent seats in `.claude/`.
