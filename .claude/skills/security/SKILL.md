---
name: security
description: "Use when adding or changing a script, link, font, image host, form, embed, header, the CSP meta tag, or anything that handles text from a person or a URL: the static-site rules and the OWASP-style pull request checklist."
---

# Security

This site is plain files on GitHub Pages. There are no accounts, no server code and no database, so most classic attacks have nothing to hit. What is left: a script or style from a host we do not control, a page that puts untrusted text into HTML, a link that gives the new tab control of ours, and a secret or private email that lands in git. These rules cover those.

The hosting is the owner's: HTTPS enforced, branch protection, Pages settings, DNS. You do not change them. If one looks wrong, tell the owner.

## The model

| Who | What they can do | What protects the site |
|---|---|---|
| A visitor | Read pages, switch language, click links | CSP on every page, no inline script, no forms |
| A contributor | Open a pull request | Owner review, `make check`, branch protection (owner) |
| A third party host | None today: nothing loads from another origin | The CSP allows `'self'` only, and `make check` fails on a file from another host |

## Rules for every change

1. **CSP meta tag on every page**, the same text on all 8 pages. The current policy and what each directive allows is in `checklist.md`. It allows our own origin only. A new outside host is ask-first, goes in the policy on purpose, on every page, with a reason in the pull request. Never add `'unsafe-inline'` or `'unsafe-eval'`.
2. **Nothing from another host.** No CDN, no web font service, no remote image or script. `make check` fails on a link, script, stylesheet, image or CSS `url()` that points to another host. Fonts are self-hosted (`supply-chain`). SRI is needed only if a CDN is ever approved.
3. **No inline script and no inline event handler** (`onclick=`, `onload=`). Put code in a file under `assets/js/`. The CSP blocks inline code, and `make check` fails on it. The JSON-LD block in the head is data, not code, so it is allowed.
4. **No inline `style=""` and no `<style>` block.** The CSP has no `'unsafe-inline'` for styles, and `make check` fails on it. Use a class in `assets/css/`.
5. **Links that open a new tab** use `target="_blank" rel="noopener noreferrer"`. This includes `mailto:` and external links. Otherwise the new page can reach `window.opener`.
6. **No form posts to an unknown host.** `form-action 'self'` blocks it anyway. A form, an embedded service (a form builder, a map, a video, a chat widget, analytics) collects data from visitors. It is ask-first: the owner decides, and it needs a privacy note and a CSP change.
7. **No secrets and no private emails in the repo.** No keys, tokens, passwords, personal phone numbers or personal emails, in code, comments, `CNAME`, issues or screenshots. The only public contact is the lab address already on the site. No real attendee, author, reviewer or sponsor data.
8. **Never put text from a person or from the URL into the page with `innerHTML`.** Use `textContent`. One place uses `innerHTML` today and it is fine: `i18n.js` sets text from the strings files in `assets/js/strings/` (written by us, in the repo). `dates.js` uses `textContent`. If you add a feature that reads `location.search`, `location.hash` or `localStorage` into the page, it uses `textContent` and checks the value against a list.
9. **Dependencies.** None today. A new library, font or outside file is ask-first (`supply-chain`). Check its size, who maintains it and its licence.
10. **Fetch only from `'self'`.** `connect-src 'self'` means `fetch` can only read our own files (`content/dates.json`, the strings modules). Do not widen it.
11. **Errors.** A failed `dates.json` fetch logs to the console and the page still works with the English fallback dates. Keep it that way: a failed fetch must not show a stack trace or break the page.
12. **The header and footer are the same on every page.** `make check` fails if they differ (only `aria-current` may). A footer link that opens a new tab has `rel="noopener noreferrer"`.
13. **Model calls.** None today. Any future one goes through the privacy gateway with the owner's approval, and never carries attendee or author data (`ai-through-privacy`).

## OWASP-style checklist for a pull request

- [ ] **Access control:** no new page or file exposes something that should be private (a draft, a list of names, a spreadsheet). Everything in the repo is public.
- [ ] **Misconfiguration:** the CSP is unchanged, or changed on purpose, on all 8 pages. No debug code, no `console.log` of data.
- [ ] **Supply chain:** no new outside host. A new copied file is justified, pinned, licensed and has its sha256 recorded.
- [ ] **Cryptographic failures:** the site is HTTPS only (owner setting). No `http://` link to our own pages or to a script.
- [ ] **Injection:** no `innerHTML`, `document.write` or `eval` with text from a person or a URL.
- [ ] **Insecure design:** if the change adds a form, an embed or analytics, it was asked first and has a privacy note.
- [ ] **Authentication:** none exists. Do not add a login or a password field without the owner and an ADR.
- [ ] **Integrity:** nothing loaded from another host, `rel="noopener noreferrer"` on new-tab links, a font or other copied file has its hash recorded.
- [ ] **Logging:** nothing personal in console output, issues or the pull request.
- [ ] **Exceptional conditions:** `dates.json` fetch failed or JavaScript off: the page is still readable in English.

The longer list and the current CSP are in `checklist.md`. Read it when you change the CSP, add an outside host, or review a release.

## If you find a leak

Stop. Do not copy the secret or the data anywhere else, not into the issue, the pull request or chat. Tell the owner now. A leaked key is rotated by whoever issued it. Deleting the line in a new commit does not remove it from git history, so the owner decides about cleaning history. Report a hole in the site by the route in `SECURITY.md`.

## If a backend is added

Applies once this repo has a backend. Until then it is a reference. Access checks, validation and rate limits become the main job, and the rules move to `backend-and-data`. Model calls follow `ai-through-privacy`. The stack is chosen in an ADR first, and a new service is ask-first.

## See also

- `guardrails`: what no agent may do, hosted systems
- `supply-chain`: adding or updating an outside file
- `testing`: a security fix gets a check
- `pr-quality`: the break-it table before a pull request
