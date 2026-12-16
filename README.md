<p align="center">
  <img src="assets/images/smail-logo.svg" alt="SMAIL logo" width="360">
</p>

<h1 align="center">SMAIL Conference website</h1>

<p align="center">
  The site of the first SMAIL conference: <a href="https://conference.smail.org.sa">conference.smail.org.sa</a>
</p>

## About the conference

The First SMAIL Conference is a one-day medical AI research conference in Riyadh, proposed for 28 September 2027, under the supervision of the Saudi Data and AI Authority (SDAIA). SMAIL is the Specialized Medical AI Lab ([smail.org.sa](https://smail.org.sa)).

The dates are proposed until the organizing committee confirms them. The pages say so.

## How the site is built

A plain static site. No build step, no framework, nothing to install. The site is in English and Arabic, with a language button in the menu. The decision and its limits are in [ADR-001](docs/decisions/ADR-001-plain-static-site.md).

```
*.html              the 12 pages
assets/css/         styles (design tokens at the top of styles.css)
assets/js/          i18n.js (English and Arabic text), main.js, navbarScript.js, countdown.js
assets/images/      logos and icons
footer.html         shared footer, loaded by main.js
tools/check_site.py the site checks
docs/               decisions and who approves what
.claude/            skills and agent seats for AI coding tools
```

Text for each page lives in `assets/js/i18n.js` under both `en` and `ar`. Every change to text is made in both.

## Run it on your computer

```sh
git clone https://github.com/Saudi-Medical-AI-Lab/smail-conference.git
cd smail-conference
make dev
```

Open http://localhost:8000. Use the local server rather than opening a file, because `main.js` loads `footer.html`.

## Checks

```sh
make check
```

It checks local links and anchors, that every page is in `sitemap.xml`, that every `data-i18n` key exists in English and Arabic, SRI on CDN tags, image `alt` text, `rel="noopener"`, em dashes, and that no AI tool is named as an author. Then open the changed pages in both languages, on a phone and a wide screen.

## Publishing

`main` is published by GitHub Pages at conference.smail.org.sa (the `CNAME` file holds the domain). The owner controls the repo settings, Pages and DNS. Do not push untested changes to `main`.

## Working on it with AI coding tools

Read [AGENTS.md](AGENTS.md). The rules are strict and short. The skills are in `.claude/skills/`, and `.claude/skills/team-operations/skill-map.md` says which one to read for which task.

## Contact

- Email: admin@smail.org.sa
- LinkedIn: [Saudi Medical AI Lab](https://www.linkedin.com/company/saudi-medical-ai-lab)

## License

The website code is under the [MIT License](LICENSE). The SMAIL name, logos and written content are not covered. See [NOTICE](NOTICE).
