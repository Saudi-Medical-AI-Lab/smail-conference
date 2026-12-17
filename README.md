<p align="center">
  <img src="public/images/smail-logo.svg" alt="SMAIL logo" width="360">
</p>

<h1 align="center">SMAIL Conference website</h1>

<p align="center">
  The site of the first SMAIL conference: <a href="https://conference.smail.org.sa">conference.smail.org.sa</a>
</p>

## About the conference

The First SMAIL Conference is a one-day medical AI research conference in Riyadh, proposed for 28 September 2027, under the supervision of the Saudi Data and AI Authority (SDAIA). It is organized by the Specialized Medical AI Lab (SMAIL, [smail.org.sa](https://smail.org.sa)).

The dates can still change. The pages say "Subject to change" until they are confirmed.

## Quick start

You need Node 22 and Python 3.

```sh
git clone https://github.com/Saudi-Medical-AI-Lab/smail-conference.git
cd smail-conference
make setup    # npm ci, the exact versions in package-lock.json
make dev      # the site at http://localhost:5173 with live reload
make build    # the finished site in dist/
make check    # build, tests, lint and the page checks
```

## How the site is built

React 19 and TypeScript (strict), built with Vite, styled with Tailwind CSS v4, animated with Motion and routed with react-router 7. A small script renders every page to real HTML at build time, so each page reads well before any JavaScript runs. The code of each page loads on demand and is preloaded in that page's HTML. The site is in English and Arabic. The decision is in [ADR-004](docs/decisions/ADR-004-react-tailwind-prerendered.md).

```
src/app/         routes, page loading, layout, header, footer, language context
src/pages/       one component per page
src/components/  buttons, sections, cards, timeline, track explorer, countdown and the rest
src/motion/      hero art, reveals, count-up, motion tokens
src/content/     text in en/ and ar/ (one typed file per page), people, links, dates.json
src/lib/         dates, language and page helpers
src/styles/      Tailwind theme tokens, fonts, keyframes
public/          fonts (IBM Plex, self-hosted), images, people photos, robots.txt
tools/           prerender.mjs, check_site.py and its tests
docs/            decisions and who approves what
.claude/         skills and agent seats for AI coding tools
```

Pages: `/`, `/program/`, `/papers/`, `/registration/`, `/attend/`, `/organizers/`, `/sponsors/`, `/news/`, and the same under `/ar/`.

## Content

- Text lives in `src/content/en/<page>.ts` and `src/content/ar/<page>.ts`. The Arabic object is typed as the English one, so a missing key is a build error.
- Arabic is formal Modern Standard Arabic, in the register of the SDAIA website.
- Dates are written once, in `src/content/dates.json`, and shown through `formatDate` or a `{date:conference}` token in a string.
- People are in `src/content/people.ts`, with a photo path and the page the photo came from. A person without a photo shows an initials tile, and the build lists them.
- Page text is for visitors only. No internal process wording.

## Icons, link previews and search

- **Icons** come from the logo: `public/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, a padded `icon-maskable-512.png`, and `site.webmanifest`.
- **Link previews.** Every page has Open Graph and X card tags. The image is `public/images/og-en.png` or `og-ar.png` (1200 by 630, the logo, the title and the SDAIA line). It shows no date, so it stays true when dates change. If the title changes, draw the two images again at the same size.
- **Search engines.** `tools/prerender.mjs` writes a canonical link, `hreflang` links (en, ar, x-default), a sitemap with language alternates, and the 404 page with `noindex`.
- **AI assistants.** Each page carries JSON-LD from `src/lib/seo.ts`: the organization, website and event on the home page, a breadcrumb on inner pages, and the questions and answers of the Attend page as FAQ. `llms.txt` lists the pages with their descriptions. All of it is built from the same text and dates as the pages.
- **Other root files.** `robots.txt`, and `security.txt` at the root, written at build with an expiry one year ahead.

## Checks

`make check` builds the site, runs the unit tests (vitest) and the linter (eslint), then `tools/check_site.py` on the built pages in `dist/`, then the tests of the checks.

The page checks cover:

- every page in English and Arabic, with one h1 and the right `lang` and `dir`
- local links and anchors, and every page in `sitemap.xml`
- the same header and footer on every page
- dates that match `src/content/dates.json`, and no retired date
- no inline script, style element or handler, and nothing loaded from another host
- image `alt` text and `rel="noopener"`
- canonical and language links, link-preview tags, a 1200 by 630 preview image, icons, valid JSON-LD, and the root files above
- no internal wording, no em dash, no word we may not publish, no AI tool named as an author

After a change, open the pages in both languages, on a phone and on a wide screen.

## Publishing

Changes reach `main` by pull request, after the `check` workflow passes. The `deploy` workflow then builds `dist/` and publishes it with GitHub Pages at conference.smail.org.sa. The owner controls the repo settings, the Pages settings (source "GitHub Actions", custom domain, HTTPS) and DNS.

## Working with AI coding tools

Read [AGENTS.md](AGENTS.md). The rules are strict and short. The skills are in `.claude/skills/`, and `.claude/skills/team-operations/skill-map.md` says which one to read for which task.

## Contact

- Email: admin@smail.org.sa
- X: [@SMAILResearch](https://x.com/SMAILResearch)
- LinkedIn: [Saudi Medical AI Lab](https://www.linkedin.com/company/saudi-medical-ai-lab)

## License

The website code is under the [MIT License](LICENSE). The SMAIL name, logos and written content are not covered. See [NOTICE](NOTICE).
