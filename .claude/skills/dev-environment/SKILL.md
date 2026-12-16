---
name: dev-environment
description: "Use to start, stop or debug the local dev server: make dev, port 8000, footer not loading, env files once a backend exists."
---

# Dev environment

Today the site is static, so the dev environment is one command. The backend parts below apply once this repo has a backend. Until then they are a reference.

## Start the site

```bash
make dev        # serves the site at http://localhost:8000
make check      # run the site checks before you push
```

`make dev` runs `python3 -m http.server 8000`. Use a server, not `file://`, because the pages load JavaScript modules and `content/dates.json`, and the browser blocks both from a file. Pages use root-absolute paths (`/assets/...`), which also need a server.

Stop it with Ctrl-C. Start only one server. A second one fights for the port.

## Rules

- **Local only.** The dev server listens on your machine. Do not expose it to the network, and do not open a tunnel to share it.
- **Fake data only.** No real attendee, author, reviewer or sponsor data in the repo, a fixture or a screenshot.
- **Never point the app at a hosted service.** Not a hosted database, not a hosted form or analytics service. Hosted systems are the owner's (see `guardrails`).
- Check both languages on the page you changed: switch with the language button and look at the right-to-left layout.

## When something breaks

| Symptom | Fix |
|---|---|
| "Address already in use" | Another server owns port 8000. Find it with `lsof -nP -iTCP:8000 -sTCP:LISTEN`. Stop that process if it is yours, or run on another port: `python3 -m http.server 8001` |
| Styles, dates or Arabic text do not load | You opened the file directly. Use `make dev` and the `http://localhost` address |
| The page shows old CSS or JS | Hard reload (Shift + Reload). The browser cached the file |
| Arabic text or direction looks wrong | Check `data-i18n` keys exist in both languages in `assets/js/strings/common.js` or the page's file in `assets/js/strings/` |
| `make check` reports a broken link | Fix the path. Links are relative to the page |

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
