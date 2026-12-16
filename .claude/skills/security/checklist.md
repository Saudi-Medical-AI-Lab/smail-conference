# Security checklist

One list to review a change or a release against. Status is what was true when this was written, from reading `index.html`, `footer.html` and `assets/js/`. Change the status in the same pull request that changes the fact. **Yes** means seen in the files. **Owner** means it is a hosted setting only the owner can see or change. **Gap** is a known hole.

## The CSP today

Every page has this meta tag in the head, the same on all 12 pages:

```
default-src 'self';
script-src 'self' https://cdn.jsdelivr.net;
style-src 'self' https://cdn.jsdelivr.net https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net;
img-src 'self' data:;
connect-src 'self';
base-uri 'self';
form-action 'self';
frame-ancestors 'self';
```

| Directive | What it allows | Why |
|---|---|---|
| `default-src 'self'` | Anything not listed below only from our own origin | The safe default |
| `script-src` | Our scripts and jsDelivr (Bootstrap bundle) | No inline script, no `eval` |
| `style-src` | Our CSS, jsDelivr (Bootstrap, icons) and Google Fonts CSS | No inline `style=""` |
| `font-src` | Our fonts, Google Fonts files and the icon font from jsDelivr | Cairo and Bootstrap Icons |
| `img-src` | Our images and `data:` URLs | The navbar toggler icon is a `data:` SVG in the CSS |
| `connect-src 'self'` | `fetch` to our own files only | `main.js` fetches `footer.html` |
| `base-uri 'self'` | A `<base>` tag only to us | Stops a planted `<base>` from rewriting links |
| `form-action 'self'` | Forms only post to us | There is no form today |
| `frame-ancestors 'self'` | Only we may frame the page | See the gap below |

Adding a host: put it in the right directive on all 12 pages in one pull request, keep it to one host (no `https:` and no `*`), and say why. After the change, open every kind of page and check the console for a CSP message.

## Page and script rules

| Check | Status |
|---|---|
| Same CSP meta tag on all 12 pages | Yes (`grep -h -o 'Content-Security-Policy" content="[^"]*"' *.html \| sort \| uniq -c` gives one line) |
| `frame-ancestors` works in a meta tag | Gap: browsers ignore `frame-ancestors` (and `report-uri`, `sandbox`) in a meta tag. It only works as an HTTP header, which GitHub Pages does not let us set. The site can still be framed. Do not rely on this line. If clickjacking matters, the owner moves behind a host that can set headers |
| CDN scripts and styles carry `integrity` and `crossorigin` | Yes, `make check` fails otherwise. Google Fonts is exempt |
| Versions are pinned in CDN URLs | Yes (`bootstrap@5.3.3`, `bootstrap-icons@1.11.1`) |
| No inline script, no inline event handler | Yes. The JSON-LD block in the head is data, not code |
| No inline `style=""` in the HTML | Yes (0 found) |
| `target="_blank"` links have `rel="noopener noreferrer"` | Yes in `footer.html`. `make check` requires `noopener` |
| No form, no embed, no analytics | Yes. Any of these is ask-first |
| `innerHTML` only with text we wrote or a same-origin file | Yes: `i18n.js` (its own table) and `main.js` (`footer.html`). Do not widen |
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
