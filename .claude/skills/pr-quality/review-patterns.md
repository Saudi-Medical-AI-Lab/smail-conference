# Review patterns

Patterns that come back on a bilingual React site that is pre-rendered to HTML. Each line is what goes wrong and the check that finds it. Use the list as things to try on your own change. Add a line when a review finds a new kind of bug.

## Text and Arabic

- A key was added to `src/content/en/<page>.ts` but not to `ar`. This is a type error (`make build`), so it cannot ship. A key added to both but with the English text copied into Arabic is not caught. Check: open the Arabic page and look at every new element.
- New text was typed straight into a component. It never translates. Check: switch language and look for English words that stay. Search the component for quoted words.
- The two objects have the same keys but in a different order, so the next person cannot compare them by eye. Keep the same order in both.
- A string with markup (`<a href>`, `<strong>`) is written in English and lost in Arabic, or the link target differs. Check both values hold the same tags and the same `href` or `page:` target.
- The Arabic text is a loose translation that changes a fact (a number, a status, "subject to change" turned into "confirmed"). Read the Arabic line next to the English one.
- The Arabic is chatty or dialect, not formal Modern Standard Arabic in the register of the SDAIA website. Compare with how sdaia.gov.sa words the same kind of sentence.
- Visitor text that shows how the organizers work ("once the committee confirms", "pending", "TBA", "placeholder"). `check_site.py` fails on the known words. Read new text as a visitor and cut what they do not need.
- A person's private detail or a name nobody agreed to publish in `people.ts`. A photo without `photoSource`, or one that the person did not agree to.

## Dates and time

- A date typed as text in a string instead of `{date:...}` or `formatDate`. Dates live in `src/content/dates.json` only. `check_site.py` fails on a `<time>` date that is not in the file, but a date written in a sentence can slip by. Check: search the repo for the month name.
- The conference start in `src/content/dates.json` has an offset (`+03:00`). A time with no offset is read in the visitor's timezone, so people in other places see a different end. Check: `conference.offset` is set.
- A deadline stated as a date only, with no time or timezone. Say "23:59 (UTC+3)" once the committee sets it.
- A proposed date presented as final. Dates show "Subject to change" until the owner says the committee confirmed.
- The countdown shows a negative or stale value, or flashes wrong digits on load. The pre-rendered page shows dashes and the client fills it in (`Countdown`). Check with JavaScript off and on.

## Links and files

- A new page with no link from the menu or footer. `make check` fails when a page is missing from `sitemap.xml` and when the header differs, but it cannot tell that nobody links to the page.
- An anchor (`/papers/#tracks`) whose id was renamed. `check_site.py` checks anchors on the built pages.
- A hand-typed internal path instead of `PageLink` or `pathFor`. It loses the language (`/ar/`). Check: click the link in Arabic.
- A new file name with a capital letter or a space in `public/`. GitHub Pages is case sensitive, so it works on a Mac and breaks online.
- An image added at full camera size (several MB). Resize it (people photos are 480 px webp) and say the size.
- A `target="_blank"` link without `rel="noopener noreferrer"`. `check_site.py` requires `noopener`. Write both words.

## Security and hosts

- A new script, font or image from an outside host. `check_site.py` fails on it and the CSP blocks it. Self-host the file (`supply-chain`) or drop it. A new host is ask-first.
- A new dependency with a `^` range, no lockfile change, or an `npm audit` finding. Check: `git diff package.json package-lock.json` and `npm audit`.
- The CSP changed in `vite.config.ts` without a reason in the pull request. The meta tag has one source, so check that file only.
- An inline `onclick`, an inline `<script>` block or a `<style>` block. The CSP blocks them and `check_site.py` fails on them. Style attributes are allowed, but only for computed values.
- Text from the URL or from a person rendered with `dangerouslySetInnerHTML`. Render it as text.
- A private email or a name of a real participant in a comment or a sample.

## Layout and RTL

- `ml-`, `pr-`, `text-left`, `left-0` and other physical utilities. In Arabic it sticks to the wrong side. Use `ms-`, `pe-`, `text-start`, `start-0`.
- A fixed width in pixels (`w-[480px]`) on a card or a table. It breaks at 360 px. Use `max-w-*` and let it shrink.
- A table wider than the phone with no scroll box. Wrap it in an `overflow-x-auto` box.
- A long English name, or a long Arabic title with no spaces, pushes a card out. Check with a 60-character word.
- An arrow or chevron icon that points right in Arabic. Flip it with `rtl:-scale-x-100`.
- A bar or line that grows from the left edge in Arabic. Add `rtl:origin-right`.
- A number or a URL in an Arabic sentence moves to the wrong end. Wrap the mixed part in an element with `dir="auto"` or `dir="ltr"` as fits.
- `overflow-x: hidden` on the body hides a layout bug instead of fixing it. Find what is too wide.

## Look and accessibility

- A new hex colour or an arbitrary `text-[#...]` class. Use a token from `src/styles/index.css`.
- Red text in `red` (`#cc3333`) is 5.14 to 1 on white. Use `red-deep` for red text, and measure new pairs.
- Focus ring removed with `outline: none`. Keep the `:focus-visible` rule.
- An icon-only link or button with no `aria-label`, or an image with no `alt`.
- Motion that animates more than `transform` and `opacity`, uses another curve or duration, or ignores `prefers-reduced-motion`. Check with the system setting on.
- A reveal that hides content on the first screen, or before hydration. The pre-rendered page must be fully visible.
- A browser-only call (`window`, `document`) in the render path. The build fails or the server output differs from the client.
- A page where the only way to tell two states apart is colour.

## Shipping

- A pull request that mixed a restyle with a content change. One task.
- `CHANGELOG.md` or the README not updated for a new page.
- A comment that says one thing while the code does another. Docs and code must agree.
