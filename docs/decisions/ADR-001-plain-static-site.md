# ADR-001: Plain static site

Status: accepted, 2026-12-17

## Context

The conference site is small and changes often before the event. The team is a few volunteers, and people will come and go. There is no backend and no database. The site is hosted on GitHub Pages at `conference.smail.org.sa`. It has 12 pages in English and Arabic. Anyone on the team must be able to change a page, see the result and open a pull request without learning a toolchain.

## Decision

Plain HTML, CSS and JavaScript. No build step, no framework, no new dependency.

- Each page is a `.html` file in the repo root. `make dev` serves the folder with `python3 -m http.server`.
- The shared footer is `footer.html`. `assets/js/main.js` fetches it into each page.
- The navigation is repeated in every page. There is no include.
- Bootstrap and bootstrap-icons come from jsDelivr with SRI hashes. We add no other library.
- Text in two languages comes from `data-i18n` keys in `assets/js/i18n.js`.
- `tools/check_site.py` (run by `make check`) is the only check tool. It uses the Python standard library.

## Alternatives

- **A static site generator** (shared layouts, includes, one nav file). It removes the repeated nav, but it adds a build step, a version to keep, and a tool every volunteer must install. For 12 pages the gain is small. Not now.
- **A framework** (components, routing, a bundler). It adds a package manager, a lockfile, a build in CI and a large supply chain, for a site that is mostly text. Not now.

## Consequences

- A change to the nav touches all 12 pages. A script check can compare the nav blocks, so a missed page fails `make check`.
- The footer is fetched at load time, so it needs the site to be served over HTTP. Opening a file directly does not show it.
- Nothing to install: Python 3 and a browser are enough. CI stays short and the supply chain stays small.
- No server code means no personal data is stored by us. Forms, if added, are a separate decision.

## Open points

- When the site passes about 20 pages, or the nav changes often, revisit a generator.
- If a backend is approved (paper submission, registration, scholarship applications), the stack is chosen in a new ADR first. A new dependency or a new service is ask-first.
- Not decided: whether to add a check that compares the nav block across pages.
