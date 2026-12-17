---
name: security
description: "Use when adding or changing a dependency, link, font, image host, form, embed, the CSP (vite.config.ts), or anything that handles text from a person or a URL: the rules for the pre-rendered site and the OWASP-style pull request checklist."
---

# Security

This site is a React app built into plain HTML files on GitHub Pages. There are no accounts, no server code and no database, so most classic attacks have nothing to hit. What is left: a package or file from a source we do not control, a page that puts untrusted text into HTML, a link that gives the new tab control of ours, and a secret or private email that lands in git. These rules cover those.

The hosting is the owner's: HTTPS enforced, branch protection, Pages settings, DNS. You do not change them. If one looks wrong, tell the owner.

## The model

| Who | What they can do | What protects the site |
|---|---|---|
| A visitor | Read pages, switch language, click links | CSP on every page, React escapes text, no forms |
| A contributor | Open a pull request | Owner review, `make check`, `npm audit`, branch protection (owner) |
| A third party host | None today: nothing loads from another origin | The CSP allows `'self'` only, and `check_site.py` fails on a file from another host |
| An npm package | Runs in our build and, for four of them, in the visitor's browser | Exact versions, committed lockfile, `npm ci`, audit (`supply-chain`) |

## Rules for every change

1. **The CSP is set in one place:** `vite.config.ts` adds the meta tag to every built page, so all pages carry the same text. The current policy and what each directive allows is in `checklist.md`. It allows our own origin only, plus inline style attributes (`style-src-attr 'unsafe-inline'`), because React and Motion set them (ADR-004). A new outside host is ask-first, goes in the policy on purpose, with a reason in the pull request. Never add `'unsafe-inline'` to `script-src` or `style-src`, and never `'unsafe-eval'`.
2. **Nothing from another host.** No CDN, no web font service, no remote image or script. `check_site.py` fails on a link, script, stylesheet, image or CSS `url()` that points to another host. Fonts are self-hosted in `public/fonts/` (`supply-chain`). SRI is needed only if a CDN is ever approved.
3. **No inline `<script>` and no inline event handler attribute** (`onclick=`, `onload=`). Write handlers in TSX (`onClick={...}`), which React attaches from our bundle. The CSP blocks inline code, and `check_site.py` fails on it. The one exception is a `<script type="application/ld+json">` block: it is data, not code, the CSP does not block it, and `tools/prerender.mjs` writes it with `<` escaped.
4. **No `<style>` block.** Style with Tailwind classes or a rule in `src/styles/index.css`. A style attribute is allowed (the CSP permits it), but only for a value that is computed at run time, such as a CSS variable or a transform from Motion. A fixed look belongs in a class and a token.
5. **Links that open a new tab** use `target="_blank" rel="noopener noreferrer"`. This includes external links. Otherwise the new page can reach `window.opener`. `Rich` adds it for external links in strings.
6. **No form posts to an unknown host.** `form-action 'self'` blocks it anyway. A form or an embedded service (a form builder, a map, a video, a chat widget, analytics) collects data from visitors. It is ask-first: the owner decides, and it needs a privacy note and a CSP change.
7. **No secrets and no private emails in the repo.** No keys, tokens, passwords, personal phone numbers or personal emails, in code, comments, `public/CNAME`, issues or screenshots. The only public contact is the lab address (`src/content/links.ts`). No real attendee, author, reviewer or sponsor data.
8. **Never render text from a person or from the URL as HTML.** No `dangerouslySetInnerHTML`, `innerHTML`, `document.write` or `eval`. React escapes text. `Rich` understands only `<a href>`, `<strong>` and `{date:...}` in strings we wrote and builds React elements, not HTML. If a feature reads `location.search`, `location.hash` or `localStorage` into the page, it renders the value as text and checks it against a list. Today nothing reads them.
9. **Dependencies.** A new package, a version bump or an outside file is ask-first (`supply-chain`). Check its size, who maintains it, its licence and `npm audit`.
10. **Fetch only from `'self'`.** `connect-src 'self'` means `fetch` can only read our own files. Do not widen it. The site fetches nothing today: text and dates are in the bundle.
11. **Errors.** A failure must not show a stack trace or leave a blank page. The pre-rendered HTML is complete before any script runs, so a script that fails to load leaves a readable page. Keep it that way.
12. **The header and footer come from one component** (`src/app`), so they are the same on every page. `check_site.py` compares the built pages. A footer link that opens a new tab has `rel="noopener noreferrer"`.
13. **Model calls.** None today. Any future one goes through the privacy gateway with the owner's approval, and never carries attendee or author data (`ai-through-privacy`).

## OWASP-style checklist for a pull request

- [ ] **Access control:** no new page or file exposes something that should be private (a draft, a list of names, a spreadsheet). Everything in the repo is public.
- [ ] **Misconfiguration:** the CSP in `vite.config.ts` is unchanged, or changed on purpose. No debug code, no `console.log` of data.
- [ ] **Supply chain:** no new outside host. A new package has an exact version, a lockfile change and a clean `npm audit`. A new copied file is justified, licensed and has its sha256 recorded.
- [ ] **Cryptographic failures:** the site is HTTPS only (owner setting). No `http://` link to our own pages or to a script.
- [ ] **Injection:** no `dangerouslySetInnerHTML`, `innerHTML`, `document.write` or `eval` with text from a person or a URL.
- [ ] **Insecure design:** if the change adds a form, an embed or analytics, it was asked first and has a privacy note.
- [ ] **Authentication:** none exists. Do not add a login or a password field without the owner and an ADR.
- [ ] **Integrity:** nothing loaded from another host, `rel="noopener noreferrer"` on new-tab links, a font or other copied file has its hash recorded.
- [ ] **Logging:** nothing personal in console output, issues or the pull request.
- [ ] **Exceptional conditions:** JavaScript off or failed to load: the pre-rendered page is still complete and readable in its language.

The longer list and the current CSP are in `checklist.md`. Read it when you change the CSP, add an outside host, or review a release.

## If you find a leak

Stop. Do not copy the secret or the data anywhere else, not into the issue, the pull request or chat. Tell the owner now. A leaked key is rotated by whoever issued it. Deleting the line in a new commit does not remove it from git history, so the owner decides about cleaning history. Report a hole in the site by the route in `SECURITY.md`.

## If a backend is added

Applies once this repo has a backend. Until then it is a reference. Access checks, validation and rate limits become the main job, and the rules move to `backend-and-data`. Model calls follow `ai-through-privacy`. The stack is chosen in an ADR first, and a new service is ask-first.

## See also

- `guardrails`: what no agent may do, hosted systems
- `supply-chain`: adding or updating a package or an outside file
- `testing`: a security fix gets a check
- `pr-quality`: the break-it table before a pull request
