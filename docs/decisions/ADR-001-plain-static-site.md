# ADR-001: Plain static site

Status: accepted, 2026-12-17. Partly superseded by ADR-004: the site now has a build step (Vite, React, Tailwind) and is pre-rendered to static HTML. Still true: no backend, no outside host, GitHub Pages hosting, and `tools/check_site.py` using only the Python standard library.

## Context

The conference site is small and changes often before the event. The team is a few volunteers, and people will come and go. There is no backend and no database. The site is hosted on GitHub Pages at `conference.smail.org.sa`. It has 8 pages in English and Arabic. Anyone on the team must be able to change a page, see the result and open a pull request without learning a toolchain.

## Decision

Plain HTML, CSS and JavaScript. No build step, no framework, no new dependency.

- Each page is a folder with an `index.html` (see ADR-003). `make dev` serves the folder with `python3 -m http.server`.
- The header and footer are repeated in every page. There is no include. `make check` fails if they differ.
- No library and no outside host. Fonts are self-hosted (ADR-003).
- Text in two languages comes from `data-i18n` keys in `assets/js/strings/`.
- `tools/check_site.py` (run by `make check`) is the only check tool. It uses the Python standard library.

## Alternatives

- **A static site generator** (shared layouts, includes, one nav file). It removes the repeated nav, but it adds a build step, a version to keep, and a tool every volunteer must install. For 8 pages the gain is small. Not now.
- **A framework** (components, routing, a bundler). It adds a package manager, a lockfile, a build in CI and a large supply chain, for a site that is mostly text. Not now.

## Consequences

- A change to the header or footer touches all 8 pages. `make check` compares them, so a missed page fails.
- The pages load JavaScript modules and `content/dates.json`, so the site must be served over HTTP. Opening a file directly does not work.
- Nothing to install: Python 3 and a browser are enough. CI stays short and the supply chain stays small.
- No server code means no personal data is stored by us. Forms, if added, are a separate decision.

## Open points

- When the site passes about 20 pages, or the nav changes often, revisit a generator.
- If a backend is approved (paper submission, registration, scholarship applications), the stack is chosen in a new ADR first. A new dependency or a new service is ask-first.
