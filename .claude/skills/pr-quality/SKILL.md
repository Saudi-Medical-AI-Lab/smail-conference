---
name: pr-quality
description: "Use when you are asked to open a pull request, mark one ready, review one, or check that a change is done: the self-review that tries to break the change so the owner can approve it the first time."
---

# Pull request quality

Goal: the owner opens your pull request and approves it with no change requests. A good review does not only read the code. It tries to break the change on the running site, in both languages, and checks that `make check` would fail if the change were wrong. Do that first. Write what you tried in the pull request under `What I tried to break`.

Done means: every section below has an answer with proof. Proof is a command and its output, or a file and line. Reading your own diff again is not proof. "Not run" is fine if you say it and why. A skipped check that you do not mention is what gets a pull request sent back.

If the task is thin, do not guess and do not stop. Read the issue, the nearest page that already does something similar, and its files in `src/content/`. Write your assumptions in one line in the pull request. Build only what the issue says. Report a bug only if you saw it. If you only reasoned it, write "likely, not run" and the command that would show it. If a command fails, read the error and change the approach. If a guardrail blocks you, stop and say what you need.

Read once before your first pull request: `review-patterns.md` (real patterns for this site) and `example-proof.md` (how the section looks).

## Read these skills first

Name the ones you read in your reply, before you start.

| Change | Skills |
|---|---|
| Any change | `guardrails`, `pull-request`, `writing-style` |
| New link, dependency, font, form or outside host | `security`, `supply-chain` |
| Page, component, text or style | `frontend-and-design-tokens`, `typescript-clean-code`, `writing-style` |
| New page or moved file | `structure` |
| Tests or `tools/check_site.py` | `testing` |

## 1. Who may change it

The site has no accounts, so the question is: which steps need the owner?

- Hosted systems are the owner's: GitHub repo settings and Pages, DNS and the registrar, any server, any analytics or form service. You never touch them. If your change needs one, stop and write what you need.
- Ask first: a new outside host or file (a CDN, a font, an embed), a form or a service that collects data, a new dependency or a version bump, anything that changes the CSP.
- Dates, fees, speakers and the venue stay as they are in `src/content/` until the owner says the committee confirmed them. Dates show as "Subject to change". Do not write a firm date because it looks likely.
- Contact with SDAIA goes through the owner.
- No real attendee, author, reviewer or sponsor data in the diff, in a screenshot, in a comment or in chat.

## 2. Try to break it

Do each row that fits your change. Write down what happened.

| Input or situation | What you expect |
|---|---|
| Empty text, a single word, a very long title or name | No overflow, no clipped text, the layout holds |
| Arabic, and Arabic mixed with Latin (a name, a URL, a number) | Lines up, `dir="auto"` where mixed, `text-start` and not `text-left` |
| Right to left layout | Nothing sticks to the wrong side, arrows and icons point the right way |
| A missing Arabic key | `make build` fails the type check. Also open the Arabic page and look for English text that stayed, or text that is not formal Arabic |
| JavaScript off, or the bundle blocked in the browser tools | The page is pre-rendered: all text and dates are in the HTML and readable, no blank page |
| Reduced motion on (system setting) | Nothing moves, nothing stays hidden, the page reads the same |
| Internal wording in a visitor text | `check_site.py` fails on words like "pending" or "TBA". Also read the text as a visitor: only what they need |
| Phone width 360 px | No sideways scroll, tap targets are large enough, wide content scrolls inside its own box |
| Zoom 200 percent and large text | Nothing overlaps or is cut off |
| Keyboard only (Tab, Enter, Esc) | Focus is visible, order makes sense, the menu opens and closes |
| A broken link or anchor | `make check` finds it. Click the new links too |
| An image without `alt` | `make check` finds it. A decorative image has `alt=""` |
| The date in both languages | Same day, same month, same year. Arabic uses the same facts, not a different date |

A font that fails to load must not leave the page unusable: text shows in the fallback (`font-display: swap`).

## 3. What the person sees

- Minimal text, only what a visitor needs. No build notes, no "coming soon" links to pages that do not exist, no row that looks clickable and does nothing. Leave it out until it works.
- Every text change exists in English and Arabic (`src/content/en/` and `ar/`), in the same pull request, in the same place in both files.
- Open it in both languages. At about 1280 px and at 360 px. Put a screenshot or one line on what you clicked in the pull request.
- Colour alone never carries meaning. The look comes from the tokens: no new hex value (`frontend-and-design-tokens`).
- The countdown ticks, and any date says "Subject to change" while it is not confirmed.

## 4. Docs and shipping

- A new page: it follows the steps in `structure` (`PAGES`, both content files, the page component, its loader in `src/app/pages.tsx`, its word in `common.nav` for the breadcrumb, `PAGE_NAMES` in `check_site.py`), it is linked from the menu or footer, it is in `sitemap.xml` (`make check` fails if not), and its content has a `meta` title and description (the link-preview tags, JSON-LD and `llms.txt` are built from them, and `check_seo.py` fails on a title over 70 or a description over 320 characters).
- A new outside host: it is ask-first, it is in the CSP in `vite.config.ts`, and the pull request says why. A new package has an exact version and a lockfile change. A new self-hosted file has its sha256 recorded.
- A change that affects how people work updates `README.md`, `CONTRIBUTING.md` or the matching skill. A user-visible change gets a line in `CHANGELOG.md`.
- One task per pull request. A restyle is never mixed with a content change, and a dependency bump has its own pull request. About 400 changed lines or 20 files is the most anyone can review well: split, or say why you cannot.
- `make check` is green on the last commit. Merge `main` into your branch before you mark ready.

## 5. Write the pull request

- **What changed and Why**, in your own words: what a visitor sees now, why now, and the weak spots of your approach. Under **Risk** write low, medium or high and how to undo it (usually: revert the pull request).
- **What I tried to break**: one line per row of sections 1 to 3 that applies, in the form "what I tried, result". Paste the command and its output for the key ones. Name what you did not run. `example-proof.md` shows the form.
- Read your own diff once before you ask for review and add a note on each line that is not obvious.
- Last step: ask a fresh session that has not seen your code to check the diff against the issue, skip style, and give file and line. Fix what it proves. Its clean answer is not approval. The owner still reviews.
- No AI co-author line or AI tool name in commits, pull requests or issues, unless the user's own instruction says so.

## See also

- `pull-request`: branch, commit and draft pull request steps
- `testing`: the checks and the manual matrix
- `security`: the checklist for links, dependencies and hosts
- `frontend-and-design-tokens`: tokens, RTL, contrast
