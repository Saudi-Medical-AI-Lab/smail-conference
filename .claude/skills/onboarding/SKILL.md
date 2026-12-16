---
name: onboarding
description: "Day-one setup for a new person: tools, make dev, the checks, a first change in both languages, a first pull request. Run by hand with /onboarding"
disable-model-invocation: true
---

# Onboarding

Goal: by the end the site runs on your machine, `make check` is green, and you made one small change in English and Arabic. Nobody needs a hosted account, a key or real attendee data, ever.

You need `python3`, `git`, the GitHub CLI (`gh`) and `make`. No Node and no package install.

## Step 1. Know the project

Read, in this order:

1. `README.md`: what the site is, the layout, how to run it.
2. `AGENTS.md`: the rules for people and AI tools.
3. `docs/decisions/`: the ADRs. They say why things are the way they are.
4. `docs/team/roster.md`: who does what. The owner is the only approver.

**Check:** you can say why a date on the site stays "proposed" until the committee confirms, and who you ask.

## Step 2. Run the site

```bash
make dev
```

It starts `python3 -m http.server 8000`. Open http://localhost:8000. Switch the language with the language button and see the page flip to right to left.

**Check:** the home page loads in English and in Arabic, the footer shows, the dates are filled in, and the browser console has no red error.

## Step 3. Run the checks

```bash
make check
```

**Check:** it passes. If it fails on a fresh checkout, say so before you change anything.

## Step 4. Make a first change

1. Pick a typo or one word on a page.
2. Find it: `rg -n "the text" --glob '*.html' --glob 'assets/js/strings/*.js'`.
3. Fix it in both languages. The text lives in the page (the English) and in `assets/js/strings/`: `common.js` for the menu and footer, otherwise the page's own file, with `en` and `ar`. `make check` fails if the English in the page and in the file differ.
4. Reload the page in English and in Arabic.
5. Run `make check` again.

**Check:** you see the change in both languages and the checks are still green.

## Step 5. Open a pull request

Follow the `pull-request` skill: branch `yourname/SC-12-few-words`, commit `type(SC-12): ...`, open a draft into `main`.

## Then read

1. `structure`, so you know where things go.
2. `guardrails`, before you touch anything that reaches past your machine.
3. `writing-style`, for text in both languages.
4. The skill that matches your first task.

## Stuck?

Ask the owner with the command you ran and the last lines of its output.
