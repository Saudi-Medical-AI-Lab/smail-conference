---
name: pull-request
description: "Use when you branch, commit, push or open a pull request: branch name, SC- ticket id, commit message, PR text from the template, draft PR, squash merge to main"
---

# Branch, commit and pull request

One task, one branch, one draft pull request into `main`. The rules in `CONTRIBUTING.md` apply. This skill is the step by step.

Do not commit, push, open, merge or delete anything unless the person asked you to. Show them the text first, then ask before you send it.

## 1. Branch from `main`

```bash
git fetch origin
git switch -c yourname/SC-12-few-words origin/main
```

The branch has your name, the ticket id (`SC-12`, from the GitHub issue) and a few words, like `hassan/SC-12-fix-arabic-footer`. Never work on `main`.

## 2. Keep it small

One task only. If it grows into a second task, split it. Do not tidy code the task does not touch.

## 3. Check before you commit

Run `make check`. It builds the site, runs the unit tests and the linter, then checks the built pages for broken links and anchors, a header or footer that differs between pages, dates that differ from `src/content/dates.json`, inline script or style blocks and files from other hosts, internal wording in visitor text, words we may not publish, em dashes, missing alt text and AI tool names. A missing Arabic key fails the type check. If a check fails, fix it first. If you could not run one, say so in the pull request.

Then open the pages you changed with `make dev` (http://localhost:5173), in English and in Arabic, on a wide screen and on a phone width. The checks do not see a broken layout or a wrong translation.

## 4. Commit

```bash
git add <the files you changed>
git commit -m "fix(SC-12): align the Arabic footer links"
```

- Format: `type(SC-12): what changed`. Types: feat, fix, docs, chore, refactor.
- Say what changed, in the present tense, under 70 characters. Add a body only to say why.
- Add files by name. Never `git add .` or `git add -A`: they pick up `.env` files and exports.
- No AI co-author line or AI tool name in commits, pull requests or issues, unless the user's own instruction says so.

## 5. Push and open a draft

```bash
git push -u origin yourname/SC-12-few-words
gh pr create --base main --draft --title "fix(SC-12): align the Arabic footer links" --body-file pr.md
```

- Open it as a draft early. Mark it ready when `make check` and CI are green.
- The title uses the same format as the commit. We **squash merge**, so the title becomes the commit on `main`.
- Delete the branch after the merge. Do not commit `pr.md`.

## 6. Write the body

The repo fills in `.github/PULL_REQUEST_TEMPLATE.md`. Keep its lines and answer each in plain words.

| Line | What to write |
|---|---|
| What changed and why | What a visitor sees now, and the ticket. Not a list of files |
| Pages checked | Which pages, in English and Arabic, wide and phone |
| `make check` | Passes, or what you could not run |
| No attendee or author data, secrets or private emails included | Tick only after you looked at the diff |

Add these when they apply:

- A text change: say it is in both languages (skill `writing-style`).
- A screen change: before and after screenshots, English and Arabic, and a note that you checked reduced motion if you changed motion.
- A new dependency, font or host: why, the exact version, `npm audit` result, the CSP change if any, and the sha256 of any new self-hosted file (skill `supply-chain`). `package-lock.json` goes in the same pull request.
- A change to dates, fees, speakers or the program: who gave the word.

Write it the way the `writing-style` skill says: short sentences, plain words, no em dashes, nothing you did not do.

## 7. Review

- Answer review comments with a new commit, not a force push.
- Run `pr-reviewer` (global skill) on your own diff before you ask for a review. It calls `pr-security-gate`.
- The owner reviews and merges. Anything touching `.github/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`, a new third-party host or hosting is the owner's call.
