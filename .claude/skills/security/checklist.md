# Security checklist

One list to review a change or a release against. Status is what was true when this was written, from reading `index.html`, the other pages and `assets/js/`. Change the status in the same pull request that changes the fact. **Yes** means seen in the files. **Owner** means it is a hosted setting only the owner can see or change. **Gap** is a known hole.

## The CSP today

Every page has this meta tag in the head, the same on all 8 pages:

```
default-src 'self';
script-src 'self';
style-src 'self';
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
| `script-src 'self'` | Our scripts only | No inline script, no `eval`. The JSON-LD block is data, not code |
| `style-src 'self'` | Our CSS only | No inline `style=""`, no `<style>` block |
| `font-src 'self'` | Our fonts only | IBM Plex Sans and IBM Plex Sans Arabic in `assets/fonts/` |
| `img-src` | Our images and `data:` URLs | No page needs `data:` today. Keep it only if a style needs one |
| `connect-src 'self'` | `fetch` to our own files only | `dates.js` fetches `content/dates.json`, `main.js` imports the strings |
| `base-uri 'self'` | A `<base>` tag only to us | Stops a planted `<base>` from rewriting links |
| `form-action 'self'` | Forms only post to us | There is no form today |
| `object-src 'none'` | No plugins or embedded objects | Nothing uses them |

Adding a host is ask-first. If the owner approves one, put it in the right directive on all 8 pages in one pull request, keep it to one host (no `https:` and no `*`), and say why. After the change, open every kind of page and check the console for a CSP message.

## Page and script rules

| Check | Status |
|---|---|
| Same CSP meta tag on all 8 pages | Yes (`grep -h -o 'Content-Security-Policy" content="[^"]*"' index.html */index.html \| sort \| uniq -c` gives one line) |
| The header and footer are the same on every page | Yes, `make check` fails otherwise (only `aria-current` may differ) |
| `frame-ancestors` is not set | Gap: browsers ignore `frame-ancestors` (and `report-uri`, `sandbox`) in a meta tag. It only works as an HTTP header, which GitHub Pages does not let us set. The site can still be framed. If clickjacking matters, the owner moves behind a host that can set headers |
| Nothing is loaded from another host (script, stylesheet, image, font, CSS `url()`) | Yes, `make check` fails otherwise |
| No CDN, so no SRI is needed | Yes. If a CDN is ever approved, SRI and a check rule come first (`supply-chain`) |
| No inline script, no inline event handler | Yes, `make check` fails otherwise. The JSON-LD block in the head is data, not code |
| No inline `style=""` in the HTML | Yes, `make check` fails otherwise |
| `target="_blank"` links have `rel="noopener noreferrer"` | Yes (the footer links). `make check` requires `noopener` |
| No form, no embed, no analytics | Yes. Any of these is ask-first |
| `innerHTML` only with text we wrote | Yes: `i18n.js`, from the strings files in `assets/js/strings/`. Do not widen. `dates.js` uses `textContent` |
| No `eval`, `document.write` or `insertAdjacentHTML` with page input | Yes |
| `localStorage` holds only the language (`smail_lang`) | Yes. No personal data in it |

## Repo and data

| Check | Status |
|---|---|
| No secrets, keys or tokens in files or history | Check on every pull request, and in history before the repo goes public |
| No private email or phone numbers. The public contact is the lab address on the site | Yes |
| No real attendee, author, reviewer or sponsor data in the repo | Yes by rule. Test and example data is synthetic |
| `CNAME` holds only `conference.smail.org.sa` | Yes |
| `SECURITY.md` says how to report a hole | Check |
| No AI tool name or AI trailer line in text files | Yes, `make check` |

## Hosting (the owner's)

| Check | Status |
|---|---|
| HTTPS is enforced in Pages settings | Owner |
| Branch protection on `main`: pull request needed, `make check` required | Owner |
| The registrar and DNS account use two-step sign in | Owner |
| DNS has no old or dangling records that could be taken over (check `conference` and any other subdomain) | Owner |
| Only the owner can change repo settings and Pages | Owner |

## Privacy

| Check | Status |
|---|---|
| The site collects nothing today: no form, no analytics, no cookies | Yes |
| Before any form, registration or paper submission service: a privacy note, a CSP change, an ADR and the owner's yes | Ask first |
| Papers go through OpenReview (an outside service run by others). The site only links to it | Yes. Do not copy submission data into the repo |
