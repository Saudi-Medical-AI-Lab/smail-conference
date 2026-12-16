---
name: smail-doc
description: "Use when someone needs a Word or Google Doc for Drive for the SMAIL conference: a plan, a feature page, requirements, a guide, notes or a program draft, in the SMAIL look. You write plain Markdown, the builder makes a .docx, and Drive turns it into a Google Doc the team can edit. For slides or a PDF to present or read alone, use smail-design instead"
---

# SMAIL doc: Google Docs in our look

Every SMAIL doc looks the same because one builder makes them all. You do not style anything by hand. You write plain Markdown, and `build.py` adds the look.

## The look (the builder does it)

1. **The top:** the SMAIL icon, a small red uppercase label (`Conference · Feature page · Draft v0.1`), then the title, big and dark, with a red dot at the end.
2. **Colors:** ink `#1a1a1a`, red `#CC3333`, light grey boxes `#f7f7f8`. Links and small red text use the deep red `#8b1a16`. Arial for Latin and Arabic (Google Docs has it), Courier New for code. No other colors.
3. **Parts:** a red uppercase heading with a thin line under it. Sub-parts are bold and dark. Both show in the Doc's outline.
4. **Tables:** a dark header row and thin lines between rows. The facts table at the top has grey labels at the start of each row.
5. **Boxes:** light grey, with a red bar, for "how to use", warnings and open points.
6. **Footer:** `SMAIL Conference · <title> · page N`.
7. **Arabic:** a paragraph, heading, list, box or table that starts in Arabic runs right to left. A doc whose title is Arabic is right to left from the logo to the footer. A Latin word inside an Arabic line keeps its own order.

## The shape of a SMAIL doc

1. **The title line** is the Drive file name: `# <Area> - <Doc name>`, for example `# Conference website - Important dates`.
2. **The facts table** (its header row is empty: `| | |`): Status (Draft v0.1, In review or Approved, and who it waits for), Owner (one person), Covers (the parts, in a long doc), Last change, and Sources or Links.
3. **One "How to use" line** in italics: who reads it and what they do with it.
4. **Numbered parts:** `## 1. Why`, then `### 1.1 The visitor's question`.
5. **What is not decided** says `Open:` and who answers it, in a box or in the last part.

## What you write, what you get

| You write | You get |
|---|---|
| `# Title` (the first line only) | The big title with the red dot |
| `## 1. Part` | A red uppercase part heading with a line |
| `### 1.1 Sub-part` | A bold dark heading |
| `#### Name`, or a line that is only `**bold**` | A small bold subheading (not in the outline) |
| `Done means:` (a short line that ends in ":") | A lead-in that stays with the list under it |
| A table whose header row is empty (`\| \| \|`) | The facts table, grey labels at the start |
| A normal table | A dark header row |
| A column named `Swatch` with `#hex` values | Each cell filled with its color |
| `- item`, and `  - item` (2 spaces) | Bullets, two levels |
| `1. step` | Red numbers |
| `- [ ]` and `- [x]` | An empty box and a ticked box |
| `> text`, or `> [!warning] Title` on the first line | A grey box with a red bar |
| `*How to use ...*` (the whole line in italics) | The same box |
| Any other line all in italics | A grey note (guidance, a source) |
| A code fence (three backticks) | A grey box in Courier, lines kept as they are |
| `**bold**`, `*grey italic*`, `` `code` ``, `[text](https://...)` | Bold, grey italic, code, a red link |
| `![caption](picture.png)` (the path is from the .md file) | The picture, full width, the caption under it |
| `<!-- page break -->` | What comes next starts on a new page |

Not supported: Obsidian `![[embeds]]` and `[[wikilinks]]` (they print as text), merged cells, tables inside boxes.

## Steps

1. **Find the doc's home first.** Is there already a Google Doc with this name? Then edit it in Drive, do not rebuild it: Drive is the live version, and a rebuild loses the team's edits.
2. **Plan the parts in chat,** one line each. Shorter is better: a feature page is 1 page, a plan 4 at most.
3. **Get the facts.** Every number, date, name and description comes from a source in the repo (the page text in `src/content/`, `docs/`) or from the owner, never from memory. Name the source in the facts table or in a grey note.
4. **Write the Markdown** in a scratch folder, not in the repo. Start from `examples/Example - Feature page.md` to see every part, including an Arabic section.
5. **Build it:** `python3 <this skill's folder>/build.py "<file>.md" --label "<Area> · <Doc name> · Draft v0.1" --preview`. Without `--label`, the label is the title. The .docx lands next to the .md (or `--out <file.docx>`). Fix every `WARN` line it prints.
6. **Look at every page image** (it prints the folder; the preview needs Word or LibreOffice). Check: no table column squeezed to one word per line, no heading alone at the bottom of a page, red only on headings, numbers, boxes and links, and an Arabic part that reads right to left. Fix by cutting words or splitting a table, never by making text smaller.
7. **Give the .docx to the owner** to upload to Drive. In Drive, "Convert uploads to Google Docs editor format" must be on. The upload becomes a Google Doc with the same name as the file. You never upload or share it yourself: Drive is a hosted system.
8. **From then on, Drive is its home.** Edit the Google Doc there, and delete the local .md and .docx.

## Rules for the words

- Short, plain English (B1). Short sentences, one idea each. A table beats a long paragraph.
- **Dates are "proposed"** until the committee confirms them (the builder warns when `1-2 Feb 2027` has no "proposed" on the line). Speakers and session times stay "TBA".
- **No fees, prices or sponsorship amounts** unless the owner gives them for this doc. The builder warns on a money figure.
- **No real personal data** of attendees, authors, reviewers, speakers or sponsors. Invent examples and say so ("An invented example.").
- No em dashes, no en dashes.
- A draft says so in its Status row and leaves the owner's choices `Open`.
- Feature pages say **what and why, never how**: the engineer owns the how.
- If the doc is for the public, write it in English and Arabic, with the same parts.
- For a sheet (a tracker), use a Google Sheet, not this builder.

## Files

- `build.py`: the builder (Markdown to .docx, the checks, `--preview`).
- `assets/smail-icon.png`: the SMAIL icon at the top.
- `examples/Example - Feature page.md`: every part of the look in 2 pages, with an Arabic section. Its facts come from `src/content/en/home.ts` and `src/content/dates.json`.

**Needs:** Python 3 and `python-docx` (the owner installs it on their machine). The preview also needs Word or LibreOffice, and `pypdfium2` for page images. None of this is a dependency of the repo. Do not `pip install` it yourself: if it is missing, tell the owner.
