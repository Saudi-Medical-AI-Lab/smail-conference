# Security checklist

One list to review a change or a release against. Status is what was true when this was written, from reading `vite.config.ts`, `src/` and the built pages in `dist/`. Change the status in the same pull request that changes the fact. **Yes** means seen in the files. **Owner** means it is a hosted setting only the owner can see or change. **Gap** is a known hole.

## The CSP today

`vite.config.ts` adds this meta tag to the head of every built page (production build only; the dev server injects inline styles, so it has none):

```
default-src 'self';
script-src 'self';
style-src 'self';
style-src-attr 'unsafe-inline';
font-src 'self';
img-src 'self' data:;
connect-src 'self';
base-uri 'self';
form-action 'self';
object-src 'none'
```

| Directive | What it allows | Why |
|---|---|---|
| `default-src 'self'` | Anything not listed below only from our own origin | The safe default |
| `script-src 'self'` | Our bundled scripts only | No inline script, no `eval` |
| `style-src 'self'` | Our CSS files only | No `<style>` block |
| `style-src-attr 'unsafe-inline'` | Inline `style=""` attributes | React and Motion set them (computed values and transforms). This is the one loosening, and it covers attributes only (ADR-004) |
| `font-src 'self'` | Our fonts only | IBM Plex Sans and IBM Plex Sans Arabic in `public/fonts/` |
| `img-src` | Our images and `data:` URLs | `data:` is kept for small inline images the build may produce |
| `connect-src 'self'` | `fetch` to our own files only | The site fetches nothing today |
| `base-uri 'self'` | A `<base>` tag only to us | Stops a planted `<base>` from rewriting links |
| `form-action 'self'` | Forms only post to us | There is no form today |
| `object-src 'none'` | No plugins or embedded objects | Nothing uses them |

Adding a host is ask-first. If the owner approves one, change the policy in `vite.config.ts` only, keep it to one host (no `https:` and no `*`), and say why. After the change, build, serve `dist/` with `npm run preview`, open every kind of page and check the console for a CSP message.

## Page and script rules

| Check | Status |
|---|---|
| Same CSP meta tag on all built pages | Yes (`grep -h -o 'Content-Security-Policy" content="[^"]*"' dist/index.html dist/*/index.html dist/ar/*/index.html \| sort \| uniq -c` gives one line) |
| The header and footer are the same on every page | Yes, one component. `check_site.py` fails otherwise (only `aria-current` and the language switch may differ) |
| `frame-ancestors` is not set | Gap: browsers ignore `frame-ancestors` (and `report-uri`, `sandbox`) in a meta tag. It only works as an HTTP header, which GitHub Pages does not let us set. The site can still be framed. If clickjacking matters, the owner moves behind a host that can set headers |
| Nothing is loaded from another host (script, stylesheet, image, font, CSS `url()`) | Yes, `check_site.py` fails otherwise |
| No CDN, so no SRI is needed | Yes. If a CDN is ever approved, SRI and a check rule come first (`supply-chain`) |
| No inline script (a JSON-LD data block is allowed), no inline event handler, no `<style>` block | Yes, `check_site.py` fails otherwise |
| Inline `style=""` attributes | Allowed by the policy. Used only for computed values (a CSS variable, a transform) |
| `target="_blank"` links have `rel="noopener noreferrer"` | Yes. `check_site.py` requires `noopener` |
| No form, no embed, no analytics | Yes. Any of these is ask-first |
| No `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `document.write` or `insertAdjacentHTML` | Yes. `Rich` builds React elements from strings we wrote |
| No `localStorage`, no cookies | Yes. The language is in the URL (`/ar/...`) |
| Dependencies | Exact versions, `package-lock.json` committed, `npm ci`, `npm audit` clean (`supply-chain`) |

## Repo and data

| Check | Status |
|---|---|
| No secrets, keys or tokens in files or history | Check on every pull request, and in history before the repo goes public |
| No private email or phone numbers. The public contact is the lab address on the site | Yes |
| No real attendee, author, reviewer or sponsor data in the repo | Yes by rule. Test and example data is synthetic |
| `public/CNAME` holds only `conference.smail.org.sa` | Yes |
| `SECURITY.md` says how to report a hole | Check |
| No AI tool name or AI trailer line in text files | Yes, `check_site.py` |

## Hosting (the owner's)

| Check | Status |
|---|---|
| HTTPS is enforced in Pages settings | Owner |
| Branch protection on `main`: pull request needed, the `ci` check required | Owner |
| Pages source is "GitHub Actions" (the `deploy` workflow publishes `dist/`) | Owner |
| The registrar and DNS account use two-step sign in | Owner |
| DNS has no old or dangling records that could be taken over (check `conference` and any other subdomain) | Owner |
| Only the owner can change repo settings and Pages | Owner |

## Privacy

| Check | Status |
|---|---|
| The site collects nothing today: no form, no analytics, no cookies | Yes |
| Before any form, registration or paper submission service: a privacy note, a CSP change, an ADR and the owner's yes | Ask first |
| Papers go through OpenReview (an outside service run by others). The site only links to it | Yes. Do not copy submission data into the repo |
