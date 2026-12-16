---
name: frontend-and-design-tokens
description: "Use when building or styling a page, a style rule, or text on the site: design tokens, Bootstrap use, right-to-left rules, the data-i18n pattern, contrast, focus, images and page speed."
---

# Frontend and design tokens

For a new page or screen, start with `ui-ux-foundations` (global): the visitor's need, the states, the structure. Then `anti-ui-slop` for direction and `unslop` to audit the finished page. This skill holds the working rules for this site. The tokens are the limit: a design skill never overrides them.

## Defaults

- **Plain HTML, CSS and a little JavaScript.** No build step, no framework, no new dependency. Bootstrap 5.3.3 and bootstrap-icons come from jsDelivr with SRI. Do not add another library.
- **Reuse first.** Look for an existing page part, class or key before you write one. Copy the structure of the nearest page.
- **The look is flat and table-driven**: grey page, white content, hairline borders, no card shadow, no motion, real `<table>` elements for dates and schedules. Red is the only accent, used for links, small labels and thin rules, never as a decorative fill.
- **Bootstrap utilities are fine** (`container`, `row`, `col-*`, `d-flex`, `gap-*`, `mb-*`). Custom classes in `styles.css` are for the site's own parts. Do not override Bootstrap with `!important` unless the file already does it for the same reason.
- **No inline `style=""`** and no inline script. The CSP blocks both (`security`).

## Design tokens

The tokens are CSS variables at the top of `assets/css/styles.css`. Read `tokens.md` when you add or change a colour, font, spacing or border.

1. Use a token, never a raw value. No new `#hex`, `rgb()` or named colour in CSS or HTML. If you need a colour that is not there, you probably need a different token, not a new colour. A new token needs the owner's yes and a row in `tokens.md`.
2. Name by job (`--ink-soft`), not by look.
3. Components read tokens only.

## Right to left

Arabic is a first-class language. The page flips with `dir="rtl"` on `<html>`, set by `i18n.js`.

- Use logical classes and properties: `text-start` and `text-end`, `ms-` and `me-`, `ps-` and `pe-`, `margin-inline-start`, `padding-inline`, `inset-inline-start`, `border-inline-start`. Never `text-left`, `text-right`, `ml-`, `mr-`, `left:` or `right:` for layout.
- Mixed text (an Arabic sentence with a name, a number or a URL): put `dir="auto"` on the element, or `dir="ltr"` on the Latin part.
- Icons and arrows that point (chevrons, "next", "→") flip in Arabic: add a `[dir="rtl"]` rule. Icons that do not point (a mail icon, a logo) stay.
- Arabic text uses Cairo (`--font-body-ar`), set by the `html[dir="rtl"]` rules. Do not set a font on an element in a way that skips it. Arabic needs a little more line height than English.
- Look at the Arabic page for every change, not only the English one.

## Text and `data-i18n`

- Every visible word goes through a key: `<h2 data-i18n="cfp_dates_heading">Key dates for authors</h2>`. The English fallback sits in the HTML.
- Add the key to `en` and to `ar` in `assets/js/i18n.js` in the same change, in the same position in both objects. `make check` fails when a key is missing in one.
- Key names: `page_section_part` (`cfp_dates_heading`), lower case with underscores. Reuse a key when the words are the same (`btn_view_dates`).
- Values may hold a little HTML (`<a>`, `<strong>`). Put the same tags and the same `href` in both languages. The text is set with `innerHTML` from our own file, so it must never hold text from a visitor.
- `i18n.js` only translates the text of elements with `data-i18n`. It does not translate attributes. `make check` already reads `data-i18n-placeholder`, `data-i18n-aria-label` and `data-i18n-title`, but nothing applies them yet. For an `aria-label` that must be Arabic, add that support to `i18n.js` in its own change, or use visible text.
- Text added after load (like the footer) must be translated again: `main.js` calls `applyLanguage` after the fetch.
- Dates and statuses say the same thing in both languages. Dates stay "proposed" or "TBA" until the committee confirms.

## Accessibility

- Text needs 4.5 to 1 against its background (WCAG AA). Large text (24 px, or 19 px bold) needs 3 to 1. Measured pairs are in `tokens.md`. Check any new pair.
- Red `#CC3333` passes as normal text on white (5.14 to 1) and on the page grey `#f7f7f8` (4.80 to 1). It does not pass on the table header grey `#ececec` (4.35 to 1): there use `--ink`, or `--primary-red-deep`, or only use red for large text.
- Focus must be visible. The site has a `:focus-visible` ring in red. Never remove it with `outline: none`.
- Every input has a visible label. Every icon-only link or button has an `aria-label` (the language button and the menu toggle have fixed English labels today: a known gap).
- Every image has `alt`. A decorative image has `alt=""`. A logo says what it is ("SMAIL Logo").
- One `<h1>` per page, headings in order, one `main` area. Links say where they go: not "click here".
- Colour never carries meaning alone. Pair it with a word or an icon.
- Motion: the stylesheet turns off all animation and transitions on purpose, so `prefers-reduced-motion` is met. Do not add motion. The countdown ticks, it does not animate.
- Tap targets are at least 44 px high on a phone.

## Images and page speed

- Give every `<img>` `width` and `height` (or an aspect ratio in CSS) so the page does not jump. Add `loading="lazy"` below the fold, never on the first screen.
- Keep images small: an SVG for logos and shapes, a compressed PNG or WebP for photos, resized to the largest size shown. Say the file size in the pull request when you add one over 100 KB.
- The Cairo font loads with `display=swap`, so text shows at once in the fallback. Do not load more weights than the pages use, and do not add another font.
- No layout shift: reserve space for the footer (it is fetched after load) and for the countdown.
- No new script for something CSS can do. Details are in `performance`.

## Layout

- Mobile first. Check 360 px, 768 px and 1280 px. The grid collapses at 992 px, 768 px and 576 px in the current CSS: reuse those breakpoints.
- No fixed pixel widths on text containers. Use `max-width` and let it shrink. A table wider than the phone scrolls inside its own box: wrap it in `<div class="data-table-wrap">` like the tables in `index.html`.
- Test with a very long English name and a long Arabic title (`pr-quality`).

## Checklist for page changes

- [ ] English and Arabic both read and look right
- [ ] 360 px and 1280 px, zoom 200 percent, no sideways scroll
- [ ] Keyboard only, focus visible
- [ ] No new hex, no inline style, no inline script
- [ ] Logical classes only (`text-start`, `ms-`, `me-`), no left or right
- [ ] Every image has `alt`, `width` and `height`
- [ ] Contrast measured for any new colour pair
- [ ] `make check` passes and you opened it in the running site (`make dev`)

## See also

- `structure`: where files and pages go
- `testing`: the manual matrix
- `security`: CSP, SRI and inline rules
- `performance`: images, fonts and scripts
- `writing-style`: the words on the page
- Global `ui-ux-foundations`, `anti-ui-slop`, `unslop`: new screens and design audits
