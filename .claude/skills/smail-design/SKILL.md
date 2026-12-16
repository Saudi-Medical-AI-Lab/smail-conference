---
name: smail-design
description: "Use when someone asks for slides (16:9) or an A4 PDF for the SMAIL conference: a proposal, a sponsor deck, a program, a one-pager, a report, or says 'in our style': it builds them in the SMAIL look, in English, Arabic or both. For a Word or Google Doc in Drive that the team edits, use smail-doc instead"
---

# SMAIL design: slides and PDFs in our look

This is the look of the conference site, on a page. You do not design from zero: you choose ready parts and write the words. The colours and type follow the site's tokens in `src/styles/index.css` (ink, the red from the logo, IBM Plex). The values in `assets/base.css` here are for print and may differ a little from the site.

## The look, in 6 rules

1. **Light page, dark ink, one red.** Slides use the site's page grey `#f7f7f8`, documents use white. Ink `#1a1a1a`, soft ink `#5a5a5a`, borders `#e0e0e0`, red `#CC3333`. Red is for the label, the dot, numbers and one key thing per page. Small red text uses the deep red `#8b1a16`, so it stays readable. No other colors.
2. **Plex for Latin and Arabic.** The site uses IBM Plex Sans and IBM Plex Sans Arabic. The builder uses the system sans for Latin, and the Arabic font it finds on this machine. Never download or bundle font files.
3. **Every page has the same top:** the logo and the page number, a small red label (`2 · Scope`), then a big title that ends in a red dot. The title is the idea of the page, said as a short claim: "Seven research tracks", not "Tracks".
4. **One idea per page.** If a page needs two titles, it is two pages.
5. **Few words.** Short B1 sentences. A card has a title and one line, two at most. A page has one key sentence, not a paragraph. If it needs explaining, the presenter says it.
6. **Show, then tell.** A number, a chart, a flow or a timeline first. One key sentence under it (`rule()`), with the important words in bold.

## Right-to-left and mixed pages

- `LANG = "ar"` in the spec makes every page `dir="rtl"`: the logo bar, cards, flows, timeline, tables and bars all mirror. A single page can set `lang="ar"` or `lang="en"` in `page()`, `cover()` or `statement()`.
- Inside one line, `ar("...")` and `en("...")` mark a piece in the other language. `ltr("...")` keeps a number, a URL or a code word in its own order.
- Write each language on its own pages when you can. Mixed lines are for names and terms.
- Arabic pages have no uppercase and no letter spacing (it breaks the joined letters). The builder handles this.
- Every deck for a public audience exists in English and Arabic, with the same pages in the same order. Take the Arabic text from `src/content/ar/` when the site already says it, and keep its formal Modern Standard Arabic register.
- Page numbers stay in Western digits.

## Choose the format

| Format | `FORMAT =` | Use it for |
|---|---|---|
| Slides, 16:9 | `"slides"` | Anything shown on a screen: a committee meeting, a sponsor pitch, a talk. The type is calm (12pt text, 31pt titles). Do not make it bigger: on a screen it looks zoomed in. |
| Document, A4 | `"doc"` | Anything read alone: a proposal, a program, a report, a one-pager. |

## Steps

1. **Plan the pages first, in chat.** One line per page: the label, the title (the claim), and which part shows it. A deck for a 20-minute talk is 8 to 12 slides; fewer is better. Merge two small ideas before you add a page.
2. **Get the facts.** Every number, date, name and description comes from a source in the repo (the page text in `src/content/en/`, the dates in `src/content/dates.json`, the people in `src/content/people.ts`) or from the owner, never from memory or a guess. Write the source of a number in a `small()` line. If a fact is not on the site, leave it out or ask the owner.
3. **Write the spec.** Copy `examples/conference-overview-slides.py` (slides) or `examples/one-pager-a4.py` (A4). Set `FORMAT`, `LANG`, `TITLE`, `OUT_PDF` and the list `PAGES`. Build each page from the parts below. A part only one file needs goes in `EXTRA_CSS`. Keep `OUT_PDF` outside the repo (a scratch folder): PDFs are not committed.
4. **Build:** `python3 <this skill's folder>/build.py <spec.py>`. It prints the PDF path and a folder of page images. It stops with "FIX" when a page overflows, something sticks out at the side, or the last line is too close to the bottom.
5. **Look at every page image** before you show anyone. Check: nothing wraps badly (a lone word on a line, a name broken in two), cards in one row look even, red is used once or twice per page, the page is not empty at the top and full at the bottom. On an Arabic page, check that the layout is mirrored and that numbers and URLs read in the right order.
6. **Fix by cutting words**, not by making the text smaller. A page that does not fit is two pages, or it says too much.
7. **Deliver** the PDF path and 3 lines: what is in it, and what you need the owner to decide.

## The parts (`parts.py`)

| Part | Use it for |
|---|---|
| `cover(kicker, title, sub, facts, left, right)` | The first page. Up to 4 facts: `("2", "conference days")`. |
| `page(label, title, *parts, lead=..., top=..., lang=...)` | Every content page. `lead` is one sentence under the title. `top` is HTML that stays right under the title. `side=True` puts the title at the start and the content after it. |
| `statement(big, sub)` | The last page ("Questions?") or one big message. |
| `cards(items, cols)` | 2 to 7 equal boxes. Each item is a dict: `n` (red number), `k` (kicker), `t` (title), `d` (text), `lines` (a ruled list), `who` (a grey footer), `cls` (`dark`, `top-red`, `top-ink`, `flat`, `dash`). |
| `flow(items)` | Steps with arrows between them. 5 at most in a row. Make the last one `dark` when it is the goal. |
| `timeline(items)` | Dates on a line. `cls="now"` is red, `cls="next"` is hollow. Use it for the proposed dates. |
| `bigs(items)` / `hbars(rows)` | Big numbers, or a simple bar chart. Red for the number that matters. |
| `table(head, rows, widths)` | A ruled table, 6 rows at most. A cell can be `(text, small text)`. |
| `checklist(items, cols=2)` / `numbered(items, big=False)` | Empty boxes people will tick, or a list with red numbers. |
| `two(left, right, ratio)` | Two columns. |
| `window(url, body)` | A browser frame for a mock screen of the site. Invented data only. |
| `rule(text)` | The one key sentence, with a red bar. |
| `caption`, `small`, `h3`, `kicker`, `pill`, `gap` | Text helpers. `small()` is for sources and "invented example". |
| `ar`, `en`, `ltr` | Language helpers for one piece of a line. |

Text in the parts is HTML: use `<b>` for bold and `<code>` for a file name. Use `esc()` for text that may hold `<` or `&`.

## Rules for the content

- **Dates are "proposed"** until the committee confirms them. Write "proposed 1-2 Feb 2027", never a bare date. Speakers and session times stay "TBA".
- **No prices, fees or sponsorship amounts** unless the owner gives them for this document.
- **No real personal data** of attendees, authors, reviewers, speakers or sponsors, unless the person's name is already public on the site. Invent people and numbers in a mock, and say so on the page.
- No em dashes. Use a comma, a colon or a full stop.
- Private things (review scores, committee notes, sponsor talks) never go on a slide.
- Work for the supervisor (SDAIA) goes through the owner before it is sent.

## Files

- `build.py`: the builder (HTML pages, printed to PDF with Chrome, then checked and rendered to PNG).
- `parts.py`: the parts.
- `assets/`: `smail-logo.svg` (the SMAIL logo, keep it as it is), `base.css` (the look and every part), `slides.css` and `doc.css` (the sizes).
- `examples/conference-overview-slides.py`: 8 slides about the conference, from the repo pages.
- `examples/one-pager-a4.py`: a 2-page A4 document.
- `examples/bilingual-pages.py`: an Arabic page, an English page and a mixed page.

**Needs:** Python 3, and Playwright with Chrome (optionally `pypdfium2` for the page images). This is a tool the owner installs on their own machine. It is not a dependency of this repo. Do not `pip install` it yourself: if it is missing, tell the owner.
