---
name: testing
description: "Use before finishing a task or opening a pull request, and when you change tools/check_site.py: what make check covers, the manual page matrix in both languages, show a check fail first, the pre-PR checklist."
---

# Testing

The site has no build and no framework, so there is little to unit test. The base is static: `make check` reads every page and file and fails on the mistakes that are easy to make and easy to find by machine. On top of that you look at the real page, in both languages, because layout, right to left and focus cannot be checked by a script.

| Layer | Tool | Covers |
|---|---|---|
| Static | `make check` (`tools/check_site.py`, standard library only) | Links, anchors, sitemap, i18n keys and text, identical header and footer, dates, CSP rules, banned words, alt text, new-tab links, dashes, AI-tool mentions |
| Checker tests | `tools/test_check_site.py`, Python `unittest` on synthetic pages | That each rule in `check_site.py` fails when it should |
| In the browser | `make dev`, then `http://localhost:8000` | The page you changed, both languages, widths, keyboard |

## What `make check` does

Run `make check` from the repo root. It prints one line per problem and "site checks passed" when clean. `make check` also runs the checker tests. Use `make dev` (a server), not `file://`, because the pages load modules and `content/dates.json`.

| Check | Fails when |
|---|---|
| links | A local `href` or `src` (folder URLs, root-absolute paths) points to a file that does not exist, or a `#anchor` is not an id on the target page. Also a CSS `url()` whose file is missing |
| sitemap | A page is not listed in `sitemap.xml` as `https://conference.smail.org.sa/<folder>/` |
| i18n | A `data-i18n` key (or its `-aria-label` or `-content` form) is missing in English or Arabic, `en` and `ar` have different keys, or the HTML text differs from the English string. Strings files must be one double-quoted string per line |
| shell | The header or the footer differs between pages (only `aria-current` may) |
| dates | A date in a page differs from `content/dates.json`, a `data-date` key is not in the file, or a retired date or a two-day wording is left |
| csp | An inline `style=""`, an inline script, an event handler attribute, or a file from another host |
| words | A word we may not publish yet (Springer, LNCS, CCIS, LNBIP, Crossref, DOI, open access) in a page or a strings file |
| structure | A page has not exactly one `<h1>`, or `<body data-page>` does not match the folder |
| alt | An `<img>` has no `alt` attribute. A decorative image needs `alt=""` |
| noopener | A `target="_blank"` link has no `rel="noopener"` |
| dashes | An em dash is in any text file |
| authors | An AI tool name or an AI trailer line is in any text file |

It does not check: layout, Arabic wording, the CSP text itself, colour contrast, or whether the Arabic says what the English says. That is the manual part.

## The manual matrix

For each page you changed, and any page that shares the file you changed (a stylesheet, a script or a shared string touches all 8):

- [ ] English and Arabic. Switch with the language button and look at every new element
- [ ] Wide (1280 px) and phone (360 px). No sideways scroll of the page
- [ ] Keyboard only: Tab through it, the focus ring is visible, menu and accordion work with Enter
- [ ] Zoom 200 percent: nothing overlaps or is cut
- [ ] Browser console is empty (no errors, no CSP message)
- [ ] Network panel: no 404, no blocked request
- [ ] Right to left: nothing stuck to the wrong side, pointing icons flipped
- [ ] Reload with the other language saved (`smail_lang` in `localStorage`): the page, the footer and the dates all come up in it

Use synthetic text for tests. Never real names or emails.

## Changing `tools/check_site.py`

- **Show the check fail first.** When you add or change a rule, first make a small page or file that breaks it and run the checker: see the line it prints. Then fix the page and see "site checks passed". A rule that never failed proves nothing. The `tdd` skill (global) describes the loop.
- **Tests use synthetic pages.** Build a temporary folder with a few tiny HTML files, one per rule (a missing alt, a bad anchor, a key only in English), point the checker at it and assert on the printed problems. Pages are invented. Never copy real pages with real names into a fixture.
- One behaviour per test, named as a sentence: `test_missing_arabic_key_is_reported`.
- Each rule has a test with a failing case and a passing case. Include an edge: a page with no `<img>`, an anchor on the same page, `target="_blank"` with `rel="noopener noreferrer"`.
- Keep it standard library only. A new dependency is ask-first.
- Run them: `python3 -m unittest discover tools` from the repo root, then `make check`.

## Fixing a bug

1. Make it visible: a failing check, or the exact steps in the browser (page, language, width).
2. Fix it.
3. Show it passes: the check output, or the same steps with the new result. If a check could have caught it, add the rule.

## Before you open a pull request

- [ ] `make check` passes (paste the last line)
- [ ] Every changed page was opened in English and Arabic, wide and at 360 px
- [ ] Keyboard, zoom and the console were checked on the changed pages
- [ ] New or changed rules in `check_site.py` failed first and have tests
- [ ] Every text change is in both languages, in the same order in both objects of the strings file
- [ ] No visible text without a `data-i18n` key (and a string in `assets/js/strings/`)
- [ ] No new hex colour, no commented-out code, no `TODO`
- [ ] The old way was deleted: old file, style, key and doc line
- [ ] README, `CHANGELOG.md` and the matching skill are true after the change
- [ ] No secret, private email or real attendee data in the diff
- [ ] The pull request says what you ran and what you did not run (`pr-quality`)

## See also

- `pr-quality`: the break-it table and the pull request text
- `frontend-and-design-tokens`: tokens, RTL, contrast
- `security`: the checks behind the CSP rules
- Global `tdd`: test-first loop. Global `break-ui`: feed a screen worst-case input
