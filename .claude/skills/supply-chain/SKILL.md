---
name: supply-chain
description: "Use before adding, bumping or removing an npm dependency, a font or self-hosted file, or an outside host, editing the CSP, editing a GitHub Actions workflow, or when someone asks whether a package, file or action is safe: pinning, lockfile, audit, allowed hosts, workflow rules"
---

# Supply chain

This site loads nothing from another host. Its outside code is the npm packages in `package.json`, the font files we copied into `public/fonts/`, and the actions in CI. All of it is code someone else can change. The rules follow the [OWASP Top 10 2025, A03 Software Supply Chain Failures](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures) and the [GitHub Actions hardening guide](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions).

A new dependency, a version bump, a new outside host, a CSP change and a workflow change are all "ask first" (`AGENTS.md`).

## Today

- **Packages.** npm. Runtime: `react`, `react-dom`, `react-router`, `motion`. Everything else is a dev dependency (Vite, Tailwind, TypeScript, eslint, vitest, testing library). Every version in `package.json` is exact: no `^`, no `~`, no `latest`. `package-lock.json` is committed. Install only with `npm ci` (`make setup`). `npm audit` must be clean before a dependency change is merged.
- **Node.** 22, in `engines` and in both workflows.
- **No CDN, no icon font, no Google Fonts.** The CSP is a `<meta http-equiv>` tag that `vite.config.ts` adds to every built page. It allows only our own origin (`default-src 'self'`, `script-src 'self'`, `style-src 'self'`, `style-src-attr 'unsafe-inline'`, `font-src 'self'`, `img-src 'self' data:`; the full text is in `security/checklist.md`). `check_site.py` fails when a page loads anything from another host. So SRI hashes are not needed today.
- **Fonts.** The copied files are in `public/fonts/`: IBM Plex Sans and IBM Plex Sans Arabic, woff2, weights 400 and 500, under the SIL Open Font License (the licence texts are next to them). They came from the `@fontsource` v5.3.1 packages, fetched once and committed. Their sha256 hashes are in `frontend-and-design-tokens/tokens.md`.

## Adding or changing a dependency

1. **Do you need it?** Plain CSS, a Tailwind utility or a few lines of TypeScript first. Every package adds code we do not read and packages it pulls in.
2. **Is it the right package?** Take it from the project's own page on the npm registry, never from memory or a search result. Check the name (look for lookalikes), the maintainer, the weekly downloads, the last release, the licence and what it depends on.
3. **Pin the exact version** in `package.json`. `npm install --save-exact <name>@<version>` writes it without `^`. Never `latest`.
4. **Install scripts.** Look at `npm ci` output and the package's `scripts`. A package that runs install scripts needs the owner's yes.
5. **Audit.** Run `npm audit` before and after. A new high or critical advisory blocks the change. This is why we do not use `vite-react-ssg` (ADR-004).
6. **Commit the lockfile with the manifest,** in the same pull request. One dependency change per pull request, with the reason and the version in the description.
7. **Keep the CSP small.** It stays `'self'`. `style-src-attr 'unsafe-inline'` exists only for style attributes that React and Motion set (ADR-004). No `unsafe-eval`, no `*`, no second host, no `unsafe-inline` for scripts or `<style>`.
8. **No outside host without the owner.** That covers scripts, trackers, analytics, form services, embeds and fonts. A new host also sends visitor data to someone else, so the owner decides, and the privacy of attendees comes first.

### Adding a font or other file we host

Fetch it once from the project's own release or package, keep the licence text next to it, commit it under `public/` (fonts in `public/fonts/`, kebab-case name), and reference it with a root-absolute path (`/fonts/...`). Run `shasum -a 256 public/fonts/<file>` and record the hash, the source and the version in the table of `frontend-and-design-tokens/tokens.md`. A later change to the file then shows as a different hash.

### Only if a CDN is ever approved

Today there is none. If the owner approves one, then every CDN `<script>` and `<link rel="stylesheet">` needs a pinned version in the URL, `integrity="sha384-..."` and `crossorigin="anonymous"`, and `check_site.py` needs a rule for it first. Compute the hash only after you have checked the URL:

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
- Workflows change only through a pull request that the owner reviews. Both workflows run `npm ci` on Node 22. `deploy.yml` builds `dist/` and publishes it to GitHub Pages from `main`, with `pages: write` and `id-token: write` only on the deploy job.

## Checklist

- [ ] The package or file is needed, and a file is self-hosted
- [ ] The version is exact (no `^`), the source is the project's own, the licence text is kept
- [ ] `package-lock.json` is committed with `package.json`, and `npm audit` is clean
- [ ] A font's sha256 is recorded
- [ ] The CSP is unchanged (`vite.config.ts`), with `'self'` only
- [ ] No new third-party host without the owner
- [ ] Any new or changed action is pinned to a SHA and gets no secret it does not need
- [ ] No `${{ ... }}` from a person inside a `run:` line
- [ ] The owner is told about a host, CSP or workflow change
