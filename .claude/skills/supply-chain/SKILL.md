---
name: supply-chain
description: "Use before adding or changing a script, style or font, a self-hosted file or an outside host, editing the CSP, editing a GitHub Actions workflow, or when someone asks whether an external file or action is safe: self-hosting and hashes, allowed hosts, workflow rules"
---

# Supply chain

This site has no package manager and loads nothing from another host. Its outside code is the files we copied into `assets/` (the fonts) and the actions in CI. Both are code someone else can change. The rules follow the [OWASP Top 10 2025, A03 Software Supply Chain Failures](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures) and the [GitHub Actions hardening guide](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions).

A new outside script, style, font or tracker host, a CSP change and a workflow change are all "ask first" (`AGENTS.md`).

## Today

No CDN. No Bootstrap, no icon font, no Google Fonts. The CSP is a `<meta http-equiv>` tag in each page and allows only our own origin (`default-src 'self'`, `script-src 'self'`, `style-src 'self'`, `font-src 'self'`, `img-src 'self' data:`; the full text is in `security/checklist.md`). `make check` fails when a page loads anything from another host. So SRI hashes are not needed today.

The only copied files are the fonts in `assets/fonts/`: IBM Plex Sans and IBM Plex Sans Arabic, woff2, weights 400 and 500, under the SIL Open Font License (the licence texts are next to them). They came from `@fontsource` v5.3.1 through jsDelivr, fetched once and committed. Their sha256 hashes are in `frontend-and-design-tokens/tokens.md`.

## Adding or changing an outside file

1. **Do you need it?** Plain CSS or a small file in `assets/js/` first. A file we host cannot change behind our back, and the CSP stays `'self'`.
2. **Is it the right file?** Take it from the project's own release or its package, never from memory or a search result. Check the name, the maintainer, the version and the licence. Keep the licence text next to the file.
3. **Pin the version.** Write the exact version (`v5.3.1`) in the pull request, never `latest`.
4. **Self-host it.** Fetch it once, commit it under `assets/` (fonts in `assets/fonts/`, kebab-case name), and reference it with a root-absolute path. `make check` fails when a link or a CSS `url()` points to a missing file.
5. **Record its hash.** Run `shasum -a 256 assets/fonts/<file>` and write the sha256, the source and the version in the table of `frontend-and-design-tokens/tokens.md` (for a font) or in the pull request. A later change to the file then shows as a different hash.
6. **Keep the CSP small.** It stays `'self'`. No `unsafe-inline`, no `unsafe-eval`, no `*`, no second host. If a host is ever approved, it goes in the right directive on every page in one commit, with the reason.
7. **No outside host without the owner.** That covers scripts, trackers, analytics, form services, embeds and fonts. A new host also sends visitor data to someone else, so the owner decides, and the privacy of attendees comes first.
8. **One new file per pull request.** Say why it is needed and what it adds.

The CSP is repeated in all 8 pages (`structure`). Change it in every page in one commit.

### Only if a CDN is ever approved

Today there is none. If the owner approves one, then every CDN `<script>` and `<link rel="stylesheet">` needs a pinned version in the URL, `integrity="sha384-..."` and `crossorigin="anonymous"`, and `make check` needs a rule for it first. Compute the hash only after you have checked the URL:

```bash
curl -s <the pinned file URL> | openssl dgst -sha384 -binary | openssl base64 -A
```

Put the result after `sha384-`. If the browser later blocks the file, the file changed. Do not remove the hash to make it load. Stop and tell the owner.

## GitHub Actions

- **Pin every third-party action to a full commit SHA,** with the tag as a comment (`uses: actions/checkout@<40 hex> # v4`). A tag can be moved to malicious code. Take the SHA from the action's own repository, not a fork.
- **Never put `${{ ... }}` from a person into a `run:` line.** PR titles, bodies, branch names, issue text and manual inputs are text someone typed. Pass each through `env:` and use the quoted shell variable.
- **Token permissions.** Each workflow starts with `permissions: contents: read`. A job that needs more asks for exactly that.
- **Triggers.** `pull_request`, never `pull_request_target` or `workflow_run` with code from a branch.
- **Secrets.** The site needs none. If one is ever added, only the job that needs it gets it, as an `env:` on the step, and it is never echoed or uploaded.
- **Prefer `actions/*`** and the tools' own actions. Do not add an action that one shell command replaces.
- Workflows change only through a pull request that the owner reviews.

## If a package manager is added later

- The stack choice goes in an ADR first, and the owner approves it.
- Commit the manifest and the lockfile together, install from the lockfile, and run the tool's audit before and after.
- Install only from the official registry, one dependency per pull request.

## Checklist

- [ ] The file is needed, and it is self-hosted
- [ ] The version is pinned, the source is the project's own, the licence text is kept
- [ ] The sha256 is recorded
- [ ] The CSP is still `'self'` only, in all 8 pages
- [ ] No new third-party host without the owner
- [ ] Any new or changed action is pinned to a SHA and gets no secret it does not need
- [ ] No `${{ ... }}` from a person inside a `run:` line
- [ ] The owner is told about a host, CSP or workflow change
