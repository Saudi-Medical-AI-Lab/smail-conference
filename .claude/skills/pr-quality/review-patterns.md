# Review patterns

Patterns that come back on a bilingual static site. Each line is what goes wrong and the check that finds it. Use the list as things to try on your own change. Add a line when a review finds a new kind of bug.

## Text and i18n

- A key was added to `en` in `assets/js/i18n.js` but not to `ar`. The Arabic page shows the English fallback. `make check` catches this for keys written in HTML (`data-i18n` and its placeholder, aria-label and title forms), not for keys that JavaScript builds. Check: switch to Arabic and look at every new element.
- New text was typed straight into the HTML with no `data-i18n`. It never translates. Check: switch language and look for English words that stay.
- The two objects have the same keys but in a different order, so the next person cannot compare them by eye. Keep the same order in both.
- A `data-i18n` key has a typo. The element keeps its English fallback and no error shows. Check: for each new key, search `i18n.js` and expect two hits.
- A value with HTML (`<a>`, `<strong>`) is written in English and lost in Arabic, or the link target differs. Check both values hold the same tags and the same `href`.
- The Arabic text is a loose translation that changes a fact (a number, a status, "proposed" turned into "confirmed"). Read the Arabic line next to the English one.
- Text injected after load (the footer) is not translated because `applyLanguage` ran before it was added. `main.js` calls it again after the fetch. A new injected block needs the same.

## Dates and time

- A date written as "1-2 Feb 2027" in English and "٢٠٢٧-٢-١" in Arabic, or a month in one and a day in the other. Check: put both lines side by side.
- The countdown reads `data-target` with an offset (`+03:00`). A target with no offset is read in the visitor's timezone, so people in other places see a different end. Check: the target ends with `+03:00`.
- A deadline stated as a date only, with no time or timezone. Say "23:59 (UTC+3)" once the committee sets it, or keep "TBA".
- A proposed date presented as final. The brief says dates stay "proposed" until the committee confirms.
- The structured data in the `<head>` (JSON-LD) still holds the old date after the page text changed. Search the date in the whole repo.

## Links and files

- A new page with no link from the nav or footer. `make check` fails when a page is missing from `sitemap.xml`, but it cannot tell that nobody links to the page.
- An anchor (`index.html#dates`) whose id was renamed. `make check` checks anchors, but not ones built in JavaScript.
- A new file name with a capital letter or a space. GitHub Pages is case sensitive, so it works on a Mac and breaks online.
- An image added at full camera size (several MB). Resize it and say the size.
- A `target="_blank"` link without `rel="noopener noreferrer"`. `make check` requires `noopener`. Write both words.

## Security and hosts

- A new script, font or image from an outside host, and the CSP meta tag still blocks it. The page works in your head and fails in the browser. Check: the console shows a "Content Security Policy" error. Add the host on purpose, on every page, and explain why.
- A CDN tag added with no `integrity` hash. `make check` fails on it. Google Fonts is exempt because its CSS changes per browser.
- The CSP meta tag is missing or different on one page. `make check` does not compare them. Check: `grep -h -o 'Content-Security-Policy" content="[^"]*"' *.html | sort | uniq -c` shows one line.
- An inline `onclick` or an inline `<script>` block. The CSP has no `'unsafe-inline'`, so it is blocked. Put the code in a file under `assets/js/`.
- Text from the URL or from a person put into the page with `innerHTML`. Use `textContent`.
- A private email or a name of a real participant in a comment or a sample.

## Layout and RTL

- `text-left`, `text-right`, `ml-`, `me-` mixed up, `left:` in CSS. In Arabic it sticks to the wrong side. Use `text-start`, `ms-`, `me-` and logical properties.
- A fixed width in pixels (`width: 480px`) on a card or a table. It breaks at 360 px. Use `max-width` and let it shrink.
- A table wider than the phone with no scroll box. Wrap it in `data-table-wrap`, the class that already scrolls tables.
- A long English name, or a long Arabic title with no spaces, pushes a card out. Check with a 60-character word.
- An arrow or chevron icon that points right in Arabic. Flip it with a `[dir="rtl"]` rule.
- A number or a URL in an Arabic sentence moves to the wrong end. Wrap the mixed part in an element with `dir="auto"` or `dir="ltr"` as fits.
- `overflow-x: hidden` on the body hides a layout bug instead of fixing it. Find what is too wide.

## Look and accessibility

- A new hex colour in the CSS or the HTML. Use a token from the top of `styles.css`.
- A red text on the grey table header (`#ececec`) is 4.35 to 1, under the 4.5 to 1 needed for normal text. Measure new pairs.
- Focus ring removed with `outline: none`. Keep the `:focus-visible` rule.
- An icon-only link or button with no `aria-label`, or an image with no `alt`.
- Motion added. The stylesheet turns off all animation on purpose. Do not fight it.
- A page where the only way to tell two states apart is colour.

## Shipping

- A pull request that mixed a restyle with a content change. One task.
- `CHANGELOG.md`, the sitemap or the README not updated for a new page.
- A comment that says one thing while the code does another. Docs and code must agree.
