---
name: testing
description: "Use before finishing a task or opening a pull request, and when you change tools/check_site.py or add a vitest test: what make check covers, the manual page matrix in both languages, show a check fail first, the pre-PR checklist."
---

# Testing

The site is a React app that is built to plain HTML. Most mistakes can be found by machine, so `make check` runs four layers. On top of that you look at the real page, in both languages, because layout, right to left, motion and focus cannot be checked by a script.

| Layer | Tool | Covers |
|---|---|---|
| Types | `tsc --noEmit` (the first step of `make build`) | Strict TypeScript. A key in the English content that is missing in Arabic is a type error |
| Unit | `vitest` with the testing library and jsdom (`npm test`) | Logic and components: `Rich`, date helpers, the helix geometry |
| Lint | `eslint src` (`npm run lint`) | `typescript-eslint` strict and the React hooks rules |
| Built pages | `tools/check_site.py` and `tools/check_seo.py` on `dist/` (standard library only) | Links, anchors, sitemap, identical header and footer, dates, CSP rules, internal wording, banned words, alt text, new-tab links, dashes, AI-tool mentions, and the search and link-preview tags, icons and root files |
| Checker tests | `tools/test_check_site.py`, Python `unittest` on synthetic pages | That each rule in `check_site.py` and `check_seo.py` fails when it should |
| In the browser | `make dev`, then `http://localhost:5173` | The page you changed, both languages, widths, keyboard, motion |

## What `make check` does

Run `make check` from the repo root. It runs `make build` first, then `npm test`, `npm run lint`, `python3 tools/check_site.py` and `python3 -m unittest discover tools`. `check_site.py` prints one line per problem and "site checks passed" when clean. It reads `dist/`, so it needs a build. Unit tests live next to the code as `*.test.ts` and `*.test.tsx`.

| Check in `check_site.py` | Fails when |
|---|---|
| pages | A page is missing in English or Arabic, has not exactly one `<h1>`, or its `<html lang dir>` does not match its folder (`en` and `ltr`, or `ar` and `rtl` under `/ar/`) |
| links | A local `href` or `src` points to a file that does not exist, or a `#anchor` is not an id on the target page |
| sitemap | A page is not listed in `sitemap.xml` as `https://conference.smail.org.sa/<folder>/` |
| shell | The header or the footer differs between pages of a language (only `aria-current` and the language switch may) |
| dates | A `<time>` date is not one of the dates in `src/content/dates.json`, or a retired date or a two-day wording is left in the source |
| csp | An inline `<style>`, an inline script, an event handler attribute, or a file from another host. Inline `style=""` attributes and `application/ld+json` data blocks are allowed |
| words | Proceedings wording the organizer asked us not to publish yet (the word list is in `check_site.py`) in the source; internal wording in the visitor text (`once the committee confirms`, `pending`, `TBA`, `placeholder`, `route your question`) |
| seo | A page has no canonical link or no `hreflang` pair (`en`, `ar`, `x-default`), a missing Open Graph or X card tag, a title over 70 characters, a description over 320, an `og:image` that is not a 1200 by 630 PNG on this site, no icon or manifest link, or JSON-LD that does not parse. Also a missing root file (icons, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`, `security.txt`) and a 404 page without `noindex` |
| alt | An `<img>` has no `alt` attribute. A decorative image needs `alt=""` |
| noopener | A `target="_blank"` link has no `rel="noopener"` |
| dashes | An em dash is in any text file |
| authors | An AI tool name or an AI trailer line is in any text file |

It does not check: layout, motion, Arabic wording, the CSP text itself, colour contrast, or whether the Arabic says what the English says. That is the manual part.

## The manual matrix

For each page you changed, and any page that shares the file you changed (a token in `src/styles/index.css`, a shared component or a string in `common.ts` touches all 16):

- [ ] English and Arabic. Switch with the language button and look at every new element
- [ ] Wide (1280 px) and phone (360 px). No sideways scroll of the page
- [ ] Keyboard only: Tab through it, the focus ring is visible, menu and accordion work with Enter
- [ ] Reduced motion (the system setting on): nothing moves, nothing is hidden, all text is readable
- [ ] JavaScript off or blocked: the page is still complete (it is pre-rendered)
- [ ] Zoom 200 percent: nothing overlaps or is cut
- [ ] Browser console is empty (no errors, no CSP message)
- [ ] Network panel: no 404, no blocked request
- [ ] Right to left: nothing stuck to the wrong side, pointing icons flipped
- [ ] Open `/ar/<page>/` directly and reload: the page, the footer and the dates all come up in Arabic
- [ ] Hard reload (Cmd+Shift+R) on the page, and on a link with a `#section`: nothing stays hidden, no hydration error in the console

Use synthetic text for tests. Never real names or emails.

For a finished build, run `npm run preview` and look at the real `dist/` output, because the dev server has no CSP and no pre-rendered HTML.

## Changing `tools/check_site.py` or `tools/check_seo.py`

- **Show the check fail first.** When you add or change a rule, first make a small page or file that breaks it and run the checker: see the line it prints. Then fix the page and see "site checks passed". A rule that never failed proves nothing. The `tdd` skill (global) describes the loop.
- **Tests use synthetic pages.** Build a temporary folder with a few tiny HTML files, one per rule (a missing alt, a bad anchor, a key only in English), point the checker at it and assert on the printed problems. Pages are invented. Never copy real pages with real names into a fixture.
- One behaviour per test, named as a sentence: `test_missing_arabic_key_is_reported`.
- Each rule has a test with a failing case and a passing case. Include an edge: a page with no `<img>`, an anchor on the same page, `target="_blank"` with `rel="noopener noreferrer"`.
- Keep it standard library only. A new dependency is ask-first.
- Run them: `python3 -m unittest discover tools` from the repo root, then `make check`.
- Unit tests for TypeScript: `npm test`. Test what a visitor sees (text, roles), not component internals. No snapshot files.

## Fixing a bug

1. Make it visible: a failing check, or the exact steps in the browser (page, language, width).
2. Fix it.
3. Show it passes: the check output, or the same steps with the new result. If a check could have caught it, add the rule.

## Before you open a pull request

- [ ] `make check` passes (paste the last line of `check_site.py`)
- [ ] Every changed page was opened in English and Arabic, wide and at 360 px
- [ ] Keyboard, zoom and the console were checked on the changed pages
- [ ] New or changed rules in `check_site.py` or `check_seo.py` failed first and have tests. New logic has a vitest test
- [ ] Every text change is in `src/content/en/` and `src/content/ar/`, in the same order
- [ ] No visible text typed in a component: it comes from `src/content/`
- [ ] Text is for visitors only, and the Arabic is formal Modern Standard Arabic
- [ ] No new hex colour (use a token), no `any`, no commented-out code, no `TODO`
- [ ] The old way was deleted: old file, component, key and doc line
- [ ] README, `CHANGELOG.md` and the matching skill are true after the change
- [ ] No secret, private email or real attendee data in the diff
- [ ] The pull request says what you ran and what you did not run (`pr-quality`)

## See also

- `pr-quality`: the break-it table and the pull request text
- `frontend-and-design-tokens`: tokens, RTL, contrast
- `security`: the checks behind the CSP rules
- Global `tdd`: test-first loop. Global `break-ui`: feed a screen worst-case input
