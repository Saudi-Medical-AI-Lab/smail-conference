---
name: dev-environment
description: "Use to set up, start, stop or debug the local site: make setup, make dev (Vite, port 5173), Node 22, a build that fails, env files once a backend exists."
---

# Dev environment

The site is a Vite and React project, so the dev environment is two commands. The backend parts below apply once this repo has a backend. Until then they are a reference.

## Start the site

You need Node 22 (`engines` in `package.json`; CI uses 22) and Python 3 (the checks).

```bash
make setup      # npm ci: installs the exact versions in package-lock.json
make dev        # Vite dev server at http://localhost:5173 with live reload
make build      # type check, build, and write one HTML file per page into dist/
make check      # build, vitest, eslint, tools/check_site.py on dist/, then the checker tests
```

Use `npm ci` (through `make setup`), never `npm install`, so the lockfile stays as committed. Stop the dev server with Ctrl-C. Start only one: a second one takes the next port and you look at the wrong one.

The dev server shows the app rendered in the browser. The finished pages, with the CSP and the pre-rendered HTML, exist only after `make build`. Run `npm run preview` to see `dist/` served.

## Rules

- **Local only.** The dev server listens on your machine. Do not expose it to the network, and do not open a tunnel to share it.
- **Fake data only.** No real attendee, author, reviewer or sponsor data in the repo, a fixture or a screenshot.
- **Never point the app at a hosted service.** Not a hosted database, not a hosted form or analytics service. Hosted systems are the owner's (see `guardrails`).
- Check both languages on the page you changed: `/program/` and `/ar/program/`, and the right-to-left layout.

## When something breaks

| Symptom | Fix |
|---|---|
| "Port 5173 is in use" and Vite moves to 5174 | Another server owns 5173. Find it with `lsof -nP -iTCP:5173 -sTCP:LISTEN`. Stop it if you started it |
| `make dev` fails with a module error | Run `make setup`. A pulled change may have added or bumped a dependency |
| Wrong Node version, or syntax errors from a dependency | Use Node 22 (`node -v`) |
| `make check` says `dist/ is missing` | Run `make build`. `check_site.py` reads the built pages |
| The page shows old CSS or text | Hard reload (Shift + Reload). If the build output looks stale, delete `dist/` and `dist-server/` and run `make build` |
| Arabic text is missing or the build fails on a type error in `src/content/ar/` | The Arabic object must have every key of the English one. Add the key in both |
| Styles do not apply to a new class | Tailwind reads class names from the source as plain strings. Write the full class name, not one built from parts |
| `make check` reports a broken link | Fix the link. Internal links use the page helper (`pathFor`, `PageLink`), not hand-typed paths |

## Env files (only when a backend exists)

- Real values live in `.env.local`, which is git-ignored. Never commit it. Agents do not read it.
- `.env.example` is committed. It lists every variable name with a comment and a fake or empty value. No real key, token or address in it.
- Adding a variable: add it to `.env.example` with a comment, add it to the one place in code that reads env, and document it in the README. Remove it everywhere when you delete it.
- Code reads env in one module and fails with a clear message where a missing value is used.
- A deployed app gets its values from its host, never from this file.
- The local database is local (see `database-changes`). The app refuses to start if its database address is not `localhost`.

## See also

- `guardrails`: never point an app at a hosted service
- `caching-and-redis`: running a cache locally, once there is one
- `frontend-and-design-tokens`: checking a page in both languages
