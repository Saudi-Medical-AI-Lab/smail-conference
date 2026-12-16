# ADR-003: Folder pages, hand-written CSS, dates in one file

Status: accepted, 2026-12-17. Updates ADR-001. Partly superseded by ADR-004: the CSS is now Tailwind tokens in `src/styles/index.css`, text and dates are in `src/content/`, and the header and footer are one component. Still true: one folder URL per page, no Bootstrap, self-hosted fonts, dates written once, and no publisher wording.

## Context

The first version of the site looked like a stock Bootstrap template. Body text was small and grey, labels were tiny and uppercase, and many sections showed empty placeholders. There were 12 small pages in the repo root and an 11-link menu. The conference date was typed in about eight places and three versions disagreed (1 and 2 February 2027, 21 September 2027, 28 September 2027). The organizer's proposal form, dated 2026-12-17, gives the current facts: one day, 28 September 2027, Riyadh.

## Decision

- **One folder per page.** `program/index.html` is served as `/program/`. The 12 pages are merged into 8: home, program, papers (call for papers and ethics), registration (and scholarships), attend (venue, participant information and FAQ), organizers, sponsors, news.
- **Hand-written CSS, no Bootstrap.** Four small files: `tokens.css`, `base.css`, `components.css`, `layout.css`. Colors, type and spacing come from `tokens.css`. The layout is a narrow label column beside the content (a margin note), which mirrors in right-to-left.
- **Self-hosted fonts.** IBM Plex Sans for Latin and IBM Plex Sans Arabic, weights 400 and 500, woff2 files in `assets/fonts/` under the SIL Open Font License. No Google Fonts and no CDN, so the CSP is `default-src 'self'`.
- **Dates in one file.** `content/dates.json` holds every date. `assets/js/dates.js` writes them into `data-date` elements in the page language. The English date in the HTML is a fallback, and `make check` fails if it differs from the file or if a retired date appears.
- **Text per page.** `assets/js/strings/common.js` and one `assets/js/strings/<page>.js` per page hold the English and Arabic text. `make check` compares the HTML text with the English string.
- **The header and footer are written in each page.** `make check` fails if they differ.
- **Proceedings wording.** The site does not name a publisher or a book series, and says nothing about how the proceedings are published. The organizer asked for this until it is confirmed.

## Alternatives

- **Keep Bootstrap and restyle it.** The stock look comes from its defaults, and we would override most of it. It also costs two outside hosts and a large CSS file for 8 pages.
- **A static site generator.** Still not worth a build step for 8 pages (ADR-001).
- **Keep flat `.html` files.** Folder URLs read better and leave room for each page to grow.

## Consequences

- Old `.html` addresses stop working. The site is not yet linked from anywhere else, so nothing is redirected.
- Every page repeats the header and footer, kept equal by the check.
- Page weight falls: no framework, two font families of about 135 KB cached once.

## Open points

- The dates stay "proposed" until the organizing committee confirms them. Then `status` in `content/dates.json` and the "proposed" lines change together.
- Which publisher name and wording to show once the proceedings are confirmed.
- The LICENSE copyright line is the owner's call.
