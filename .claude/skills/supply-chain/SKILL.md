---
name: supply-chain
description: "Use before adding or changing a script, style or font from outside (CDN), editing the CSP, editing a GitHub Actions workflow, or when someone asks whether an external file or action is safe: SRI, pinned versions, allowed hosts, workflow rules"
---

# Supply chain

This site has no package manager. Its outside code is the CDN files in the page `<head>` and the actions in CI. Both are code someone else can change. The rules follow the [OWASP Top 10 2025, A03 Software Supply Chain Failures](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures) and the [GitHub Actions hardening guide](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions).

A new outside script, style, font or tracker host, a CSP change and a workflow change are all "ask first" (`AGENTS.md`).

## Today

Bootstrap 5.3.3 and bootstrap-icons come from jsDelivr, with SRI hashes. Arabic text uses the Cairo font. The CSP is a `<meta http-equiv>` tag in each page and lists the hosts that are allowed.

## Adding or changing an outside file

1. **Do you need it?** Plain CSS or a small file in `assets/js/` first. Prefer **self-hosting** the file under `assets/` over a new CDN. A file you host cannot change behind your back.
2. **Is it the right file?** Copy the URL from the project's own docs, never from memory or a search result. Check the name, the maintainer and the licence.
3. **Pin the version.** `bootstrap@5.3.3`, never `@latest` or `@5`.
4. **Add SRI.** Every CDN `<script>` and `<link rel="stylesheet">` has `integrity="sha384-..."` and `crossorigin="anonymous"`. `make check` fails when one is missing.
5. **Keep the CSP small.** `script-src` and `style-src` list only the hosts the page really needs. Remove a host when its last use is gone. No `unsafe-inline`, no `unsafe-eval`, no `*`.
6. **No new third-party host without the owner.** That covers scripts, trackers, analytics, form services, embeds and fonts. A new host also sends visitor data to someone else, so the owner decides, and the privacy of attendees comes first.
7. **One new file per pull request.** Say why it is needed and what it adds.

The CSP and the CDN tags are repeated in all 12 pages (`structure`). Change them in every page in one commit.

### Compute an SRI hash

Only a person who has checked the URL runs this:

```bash
curl -s https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css \
  | openssl dgst -sha384 -binary | openssl base64 -A
```

Put the result after `sha384-`. Compare it with the hash the project publishes when it has one. If the browser later blocks the file, the file changed. Do not remove the hash to make it load. Stop and tell the owner.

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

- [ ] The file is needed, and self-hosting was considered first
- [ ] The version is pinned and the URL comes from the project's docs
- [ ] Every CDN tag has `integrity` and `crossorigin="anonymous"`
- [ ] The CSP lists only the hosts the page needs, in all 12 pages
- [ ] No new third-party host without the owner
- [ ] Any new or changed action is pinned to a SHA and gets no secret it does not need
- [ ] No `${{ ... }}` from a person inside a `run:` line
- [ ] The owner is told about a host, CSP or workflow change
