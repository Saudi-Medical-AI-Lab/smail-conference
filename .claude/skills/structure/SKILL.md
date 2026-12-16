---
name: structure
description: "Use when adding or moving a file, or when you need to know where something lives: the repo layout, where a page, text, style, script or image goes, naming, size, and what is repeated across pages"
---

# Structure

A plain static site. No build step, no framework, no package manager. English and Arabic on every page.

```
*.html            12 pages: index, program, call-for-papers, registration,
                  scholarships, sponsors, organizers, venue-travel,
                  participants-info, ethics, faq, news
footer.html       shared footer, fetched by assets/js/main.js
assets/css/       normalize.css, styles.css (design tokens at the top)
assets/js/        i18n.js, main.js, navbarScript.js, countdown.js
assets/images/    images, kebab-case names
CNAME  robots.txt  sitemap.xml
docs/             decisions/ADR-NNN-*.md, team/roster.md
tools/            check_site.py
.github/          workflows/ci.yml, PULL_REQUEST_TEMPLATE.md, ISSUE_TEMPLATE/
.claude/          skills/, agents/, settings.json
Makefile          make dev, make check
```

Root files for people: `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `LICENSE`, `NOTICE`, `CHANGELOG.md`, `AGENTS.md`, `CLAUDE.md`.

## Where does X go?

| You are adding | Put it in |
|---|---|
| A new page | A new `kebab-case.html` in the root, copied from a similar page. Also add a nav link in every page, a link in `footer.html` and a line in `sitemap.xml` |
| New text | In the page and in `assets/js/i18n.js`, with a `data-i18n` key and both the English and the Arabic value |
| A style | `assets/css/styles.css`, using the tokens (skill `frontend-and-design-tokens`). Never a raw color or font in a page |
| A script | `assets/js/<what-it-does>.js`, loaded with `<script src>`. No inline script (the CSP blocks it) |
| An image | `assets/images/kebab-case-name.ext`, with `alt` text in both languages |
| A footer change | `footer.html` only |
| A decision about the layout, hosting or a new tool | `docs/decisions/ADR-NNN-what-it-decides.md`: context, decision, alternatives |
| A team change | `docs/team/roster.md` |
| A check | `tools/check_site.py`, with the reason in the pull request |
| A dependency or third-party host | Ask the owner first (skill `supply-chain`) |

## What is repeated today

Each page repeats the same `<head>` (CSP meta tag, Bootstrap links with SRI, styles) and the same navigation bar. Only the footer is shared. So a change to the nav, the CSP or the head must be made in all 12 pages, and a footer change in `footer.html` only. This stays until an ADR changes it. Do not add a build step or a template tool on your own. After a repeated change, run `make check` and open two or three pages to see they match.

## Naming

- Files: `kebab-case`, lower case, no spaces, no accents. Pages are `call-for-papers.html`, not `CallForPapers.html`.
- `data-i18n` keys: lower case with underscores, a short prefix for the page or part, then the name, like `nav_home`, `hero_subtitle`, `cfp_pub_body`. Keep one style.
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
