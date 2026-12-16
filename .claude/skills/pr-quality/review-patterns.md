# Review patterns

Patterns that come back on a bilingual static site. Each line is what goes wrong and the check that finds it. Use the list as things to try on your own change. Add a line when a review finds a new kind of bug.

## Text and i18n

- A key was added to `en` in `assets/js/strings/<page>.js` but not to `ar`. The Arabic page shows the English fallback. `make check` catches this for keys written in HTML (`data-i18n`, `data-i18n-aria-label`, `data-i18n-content`) and when the two key sets differ, not for keys that JavaScript builds. Check: switch to Arabic and look at every new element.
- New text was typed straight into the HTML with no `data-i18n`. It never translates. Check: switch language and look for English words that stay.
- The two objects have the same keys but in a different order, so the next person cannot compare them by eye. Keep the same order in both.
- A `data-i18n` key has a typo. The element keeps its English fallback and no error shows. Check: for each new key, search `assets/js/strings/` and expect two hits in one file.
- A value with HTML (`<a>`, `<strong>`) is written in English and lost in Arabic, or the link target differs. Check both values hold the same tags and the same `href`.
- The Arabic text is a loose translation that changes a fact (a number, a status, "proposed" turned into "confirmed"). Read the Arabic line next to the English one.
- Text added to the page by a script after load is not translated because `applyLanguage` ran before it was added. Write text in the HTML with a `data-i18n` key where you can. A block a script adds needs `applyLanguage` called again.

## Dates and time

- A date typed as text in a page or a string instead of a `<time data-date="...">` element. Dates live in `content/dates.json` only. `make check` fails on a date that differs from the file, but a date written in a sentence can slip by. Check: search the repo for the month name.
- The countdown start in `content/dates.json` has an offset (`+03:00`). A time with no offset is read in the visitor's timezone, so people in other places see a different end. Check: `conference.offset` is set.
- A deadline stated as a date only, with no time or timezone. Say "23:59 (UTC+3)" once the committee sets it, or keep "TBA".
- A proposed date presented as final. The brief says dates stay "proposed" until the committee confirms.
- The structured data in the `<head>` (JSON-LD) holds a date that differs from the file. `make check` compares `startDate` and `endDate` with `content/dates.json`. Check the description text too.

## Links and files

- A new page with no link from the menu or footer. `make check` fails when a page is missing from `sitemap.xml` (as `https://conference.smail.org.sa/<folder>/`) and when the header differs, but it cannot tell that nobody links to the page.
- An anchor (`/papers/#tracks`) whose id was renamed. `make check` checks anchors, but not ones built in JavaScript.
- A link to an old flat address (`/program.html`) or a relative path. Links are folder URLs and root-absolute paths (`/program/`, `/assets/...`).
- A new file name with a capital letter or a space. GitHub Pages is case sensitive, so it works on a Mac and breaks online.
- An image added at full camera size (several MB). Resize it and say the size.
- A `target="_blank"` link without `rel="noopener noreferrer"`. `make check` requires `noopener`. Write both words.

## Security and hosts

- A new script, font or image from an outside host. `make check` fails on it and the CSP blocks it. Self-host the file (`supply-chain`) or drop it. A new host is ask-first.
- The CSP meta tag is missing or different on one page. `make check` does not compare it (it compares the header and footer, not the head). Check: `grep -h -o 'Content-Security-Policy" content="[^"]*"' index.html */index.html | sort | uniq -c` shows one line.
- An inline `onclick`, an inline `<script>` block or an inline `style=""`. The CSP has no `'unsafe-inline'`, so it is blocked, and `make check` fails on it. Put the code in `assets/js/` and the style in `assets/css/`.
- Text from the URL or from a person put into the page with `innerHTML`. Use `textContent`.
- A private email or a name of a real participant in a comment or a sample.

## Layout and RTL

- `margin-left`, `padding-right`, `text-align: left`, `left:` in CSS. In Arabic it sticks to the wrong side. Use logical properties (`margin-inline-start`, `text-align: start`).
- A fixed width in pixels (`width: 480px`) on a card or a table. It breaks at 360 px. Use `max-width` and let it shrink.
- A table wider than the phone with no scroll box. Wrap it in `table-wrap`, the class that already scrolls tables.
- A long English name, or a long Arabic title with no spaces, pushes a card out. Check with a 60-character word.
- An arrow or chevron icon that points right in Arabic. Flip it with a `[dir="rtl"]` rule.
- A number or a URL in an Arabic sentence moves to the wrong end. Wrap the mixed part in an element with `dir="auto"` or `dir="ltr"` as fits.
- `overflow-x: hidden` on the body hides a layout bug instead of fixing it. Find what is too wide.

## Look and accessibility

- A new hex colour in the CSS or the HTML. Use a token from `tokens.css`.
- Small red text in `--red` is 4.84 to 1 on the paper, close to the 4.5 to 1 needed. Use `--red-deep` for small red text, and measure new pairs.
- Focus ring removed with `outline: none`. Keep the `:focus-visible` rule.
- An icon-only link or button with no `aria-label`, or an image with no `alt`.
- Motion added. The site has colour transitions only, and none for reduced motion. Do not add animation.
- A page where the only way to tell two states apart is colour.

## Shipping

- A pull request that mixed a restyle with a content change. One task.
- `CHANGELOG.md`, the sitemap or the README not updated for a new page.
- A comment that says one thing while the code does another. Docs and code must agree.
