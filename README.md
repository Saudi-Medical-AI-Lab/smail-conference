<p align="center">
  <img src="assets/images/smail-logo.svg" alt="SMAIL logo" width="360">
</p>

<h1 align="center">SMAIL Conference website</h1>

<p align="center">
  The site of the first SMAIL conference: <a href="https://conference.smail.org.sa">conference.smail.org.sa</a>
</p>

## About the conference

The First SMAIL Conference is a one-day medical AI research conference in Riyadh, proposed for 28 September 2027, under the supervision of the Saudi Data and AI Authority (SDAIA). It is organized by the Specialized Medical AI Lab (SMAIL, [smail.org.sa](https://smail.org.sa)).

The dates are proposed until the organizing committee confirms them. The pages say so.

## How the site is built

A plain static site. No build step, no framework, nothing to install. The site is in English and Arabic, with a language button in the menu. The decision and its limits are in [ADR-001](docs/decisions/ADR-001-plain-static-site.md).

```
index.html          home
program/ papers/ registration/ attend/ organizers/ sponsors/ news/
                    one folder per page, each with an index.html (URL: /program/)
content/dates.json     every date of the conference, the only place dates are written
assets/css/         tokens.css, base.css, components.css, layout.css
assets/js/          main.js, i18n.js, dates.js, nav.js, strings/ (English and Arabic text)
assets/fonts/       IBM Plex Sans and IBM Plex Sans Arabic (self-hosted, SIL OFL)
assets/images/      logos and icons
tools/              check_site.py and its tests
docs/               decisions and who approves what
.claude/            skills and agent seats for AI coding tools
```

Text lives in `assets/js/strings/`: `common.js` for the menu and footer, one file per page, each with `en` and `ar`. Every change to text is made in both. Dates are written once in `content/dates.json` and shown by `assets/js/dates.js`.

## Run it on your computer

```sh
git clone https://github.com/Saudi-Medical-AI-Lab/smail-conference.git
cd smail-conference
make dev
```

Open http://localhost:8000. Use the local server rather than opening a file, because the pages load JavaScript modules and `content/dates.json`.

## Checks

```sh
make check
```

It checks local links and anchors, that every page is in `sitemap.xml`, that every `data-i18n` key exists in English and Arabic and the HTML text equals the English string, that the header and footer are the same on every page, that dates match `content/dates.json` and no retired date is left, that nothing is loaded from another host and no inline style or script is used, image `alt` text, `rel="noopener"`, em dashes, words we may not publish yet, and that no AI tool is named as an author. Then open the changed pages in both languages, on a phone and a wide screen.

## Publishing

`main` is published by GitHub Pages at conference.smail.org.sa (the `CNAME` file holds the domain). The owner controls the repo settings, Pages and DNS. Do not push untested changes to `main`.

## Working on it with AI coding tools

Read [AGENTS.md](AGENTS.md). The rules are strict and short. The skills are in `.claude/skills/`, and `.claude/skills/team-operations/skill-map.md` says which one to read for which task.

## Contact

- Email: admin@smail.org.sa
- LinkedIn: [Saudi Medical AI Lab](https://www.linkedin.com/company/saudi-medical-ai-lab)

## License

The website code is under the [MIT License](LICENSE). The SMAIL name, logos and written content are not covered. See [NOTICE](NOTICE).
