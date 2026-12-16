---
name: structure
description: "Use when adding or moving a file, or when you need to know where something lives: the repo layout, where a page, text, style, script or image goes, naming, size, and what is repeated across pages"
---

# Structure

A plain static site. No build step, no framework, no package manager. English and Arabic on every page.

```
index.html        home
<page>/index.html 7 more pages, one folder each, served as /program/ etc.:
                  program, papers, registration, attend, organizers,
                  sponsors, news
content/dates.json  every date, the only place dates are written
assets/css/       tokens.css (the :root tokens), base.css, components.css, layout.css
assets/js/        main.js, i18n.js (engine only), dates.js, nav.js,
                  strings/ (common.js and one <page>.js, English and Arabic)
assets/fonts/     IBM Plex Sans and IBM Plex Sans Arabic, woff2, with licences
assets/images/    images, kebab-case names
CNAME  robots.txt  sitemap.xml
docs/             decisions/ADR-NNN-*.md, team/roster.md
tools/            check_site.py, site_parser.py, test_check_site.py
.github/          workflows/ci.yml, PULL_REQUEST_TEMPLATE.md, ISSUE_TEMPLATE/
.claude/          skills/, agents/, settings.json
Makefile          make dev, make check
```

Root files for people: `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `LICENSE`, `NOTICE`, `CHANGELOG.md`, `AGENTS.md`, `CLAUDE.md`.

## Where does X go?

| You are adding | Put it in |
|---|---|
| A new page | A new `kebab-case/index.html` folder, copied from a similar page, with `<body data-page="kebab-case">`. Also a new `assets/js/strings/kebab-case.js`, the same header and footer written in the page (with the new nav link in every page), and a line in `sitemap.xml` as `https://conference.smail.org.sa/kebab-case/`. A new page type is ask-first |
| New text | In the page and in `assets/js/strings/common.js` (menu, footer, shared) or `assets/js/strings/<page>.js`, with a `data-i18n` key and both the English and the Arabic value |
| A date | `content/dates.json` only. In a page, a `<time data-date="...">` element with the English date as its text |
| A style | `assets/css/components.css` or `layout.css`, using the tokens in `tokens.css` (skill `frontend-and-design-tokens`). Never a raw color or font in a page |
| A script | `assets/js/<what-it-does>.js`, imported from `main.js`. No inline script (the CSP blocks it) |
| An image | `assets/images/kebab-case-name.ext`, with `alt` text in both languages |
| A header or footer change | In every page, the same text. `make check` fails if two pages differ (only `aria-current` may) |
| A decision about the layout, hosting or a new tool | `docs/decisions/ADR-NNN-what-it-decides.md`: context, decision, alternatives |
| A team change | `docs/team/roster.md` |
| A check | `tools/check_site.py`, with the reason in the pull request |
| A dependency or third-party host | Ask the owner first (skill `supply-chain`) |

## What is repeated today

Each page repeats the same `<head>` (CSP meta tag, font preload, four stylesheets, `main.js`), the same header with the navigation, and the same footer, written inline. So a change to the nav, the footer, the CSP or the head must be made in all 8 pages. `make check` fails if the header or the footer differs between pages (only `aria-current` may). This stays until an ADR changes it (ADR-003). Do not add a build step or a template tool on your own. After a repeated change, run `make check` and open two or three pages to see they match.

## Naming

- Files: `kebab-case`, lower case, no spaces, no accents. A page is a folder with an `index.html`, like `program/index.html`, not `Program.html`.
- `data-i18n` keys: `snake_case`, a short prefix for the part, then the name, like `nav_program`, `cfp_title`, `deadline_submission`. `meta_title` is the page title. Keep one style.
- CSS classes: lower case with hyphens, named by what they are (`speaker-card`).
- Docs: lower case with hyphens. Only root files that GitHub looks for are upper case.
- No ticket id, pull request number or date in a file name.
- Branches and commits: skill `pull-request`.

## Size

About 300 lines per file. A longer script or style file is a reason to split by what it does. A page is long by nature, so split content into a section or a new page when it keeps growing.

## See also

- `frontend-and-design-tokens`: styles and tokens
- `writing-style`: text in both languages
- `supply-chain`: scripts, styles and hosts from outside
