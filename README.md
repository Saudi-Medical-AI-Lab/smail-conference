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

## How the site is built

A React 19 and TypeScript (strict) site, built with Vite and styled with Tailwind CSS v4. Motion is the Motion library plus a few CSS keyframes. Routing is react-router 7. A small script renders every page to real HTML at build time, so each page works and reads well before any JavaScript runs. The site is in English and Arabic, with a language button in the menu. The decision is in [ADR-004](docs/decisions/ADR-004-react-tailwind-prerendered.md).

```
index.html           the page template Vite fills in
src/app/             App (routes), Layout, Header, Footer, language context
src/pages/           one component per page, and NotFound
src/components/      Button, Section, PersonCard, Rich, Icon, Timeline, TrackExplorer, DayPlan, Countdown
src/motion/          Helix (hero art), Reveal, CountUp, RiseWords, motion tokens
src/content/         en/ and ar/ text (one typed file per page), people.ts, links.ts, dates.json
src/lib/             dates, language and page helpers, page meta
src/styles/          index.css: Tailwind theme tokens, fonts, keyframes
public/              CNAME, robots.txt, fonts (IBM Plex, self-hosted), images, people photos (480 px webp)
tools/               prerender.mjs, check_site.py and its tests
docs/                decisions and who approves what
.claude/             skills and agent seats for AI coding tools
```

URLs: `/`, `/program/`, `/papers/`, `/registration/`, `/attend/`, `/organizers/`, `/sponsors/`, `/news/`, and the same under `/ar/`.

Text lives in `src/content/en/<page>.ts` and `src/content/ar/<page>.ts`. The Arabic object is typed as the English one, so a missing key is a build error. Dates are written once, in `src/content/dates.json`, and shown through `formatDate` or a `{date:conference}` token in a string. Arabic is formal Modern Standard Arabic, in the register of the SDAIA website.

## Run it on your computer

You need Node 22 and Python 3.

```sh
git clone https://github.com/Saudi-Medical-AI-Lab/smail-conference.git
cd smail-conference
make setup    # npm ci, the exact versions in package-lock.json
make dev      # the site at http://localhost:5173 with live reload
```

`make build` writes the finished site to `dist/`.

## Checks

```sh
make check
```

It builds the site, then runs the unit tests (vitest), the linter (eslint) and `tools/check_site.py` on the built pages in `dist/`, then the tests of the checks. The page checks cover: every page exists in English and Arabic with one h1 and the right `lang` and `dir`; local links and anchors; every page in `sitemap.xml`; the same header and footer on every page; dates match `src/content/dates.json` and no retired date is left; no inline style element, script or handler and nothing loaded from another host; image `alt` text; `rel="noopener"`; no internal wording in the visitor text; no em dash; no words we may not publish; no AI tool named as an author. Then open the changed pages in both languages, on a phone and a wide screen.

## Publishing

`main` is built and published by GitHub Pages at conference.smail.org.sa (`public/CNAME` holds the domain) through the `deploy` workflow. The owner controls the repo settings, Pages (its source is "GitHub Actions") and DNS. Do not push untested changes to `main`.

## Working on it with AI coding tools

Read [AGENTS.md](AGENTS.md). The rules are strict and short. The skills are in `.claude/skills/`, and `.claude/skills/team-operations/skill-map.md` says which one to read for which task.

## Contact

- Email: admin@smail.org.sa
- LinkedIn: [Saudi Medical AI Lab](https://www.linkedin.com/company/saudi-medical-ai-lab)

## License

The website code is under the [MIT License](LICENSE). The SMAIL name, logos and written content are not covered. See [NOTICE](NOTICE).
