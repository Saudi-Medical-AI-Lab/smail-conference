---
name: frontend-and-design-tokens
description: "Use when building or styling a page, a style rule, or text on the site: design tokens, the hand-written CSS, right-to-left rules, the data-i18n pattern, contrast, focus, images and page speed."
---

# Frontend and design tokens

For a new page or screen, start with `ui-ux-foundations` (global): the visitor's need, the states, the structure. Then `anti-ui-slop` for direction and `unslop` to audit the finished page. This skill holds the working rules for this site. The tokens are the limit: a design skill never overrides them.

## Defaults

- **Plain HTML, CSS and a little JavaScript.** No build step, no framework, no new dependency, no CDN. The CSS is hand-written in four files (`tokens.css`, `base.css`, `components.css`, `layout.css`) and the fonts are self-hosted. Do not add a library.
- **Reuse first.** Look for an existing page part, class or key before you write one. Copy the structure of the nearest page.
- **The look is plain and editorial**: warm paper page, ink text, hairline rules, a margin-note layout (a narrow label column beside the content), no shadows, no gradients, sentence case, no uppercase tracked labels. Buttons are rectangular with a 2px radius: primary is solid ink, secondary a 1px outline, tertiary a text link with an arrow. Red (`--red`) is the one accent, and `--red-deep` is for red text.
- **Reuse the classes** in `components.css` and `layout.css` (for example `wrap`, `prose`, `table-wrap`) before you write a new one.
- **No inline `style=""`** and no inline script. The CSP blocks both (`security`).

## Design tokens

The tokens are the `:root` variables in `assets/css/tokens.css`. Read `tokens.md` when you add or change a colour, font, spacing or border.

1. Use a token, never a raw value. No new `#hex`, `rgb()` or named colour in CSS or HTML. If you need a colour that is not there, you probably need a different token, not a new colour. A new token needs the owner's yes and a row in `tokens.md`.
2. Name by job (`--ink-2`, `--rule`), not by look.
3. Components read tokens only.

## Right to left

Arabic is a first-class language. The page flips with `dir="rtl"` on `<html>`, set by `i18n.js`. The CSS uses logical properties, so most rules need nothing extra.

- Use logical properties: `margin-inline-start`, `padding-inline`, `inset-inline-start`, `border-inline-start`, `text-align: start`. Never `margin-left`, `padding-right`, `text-align: left`, `left:` or `right:` for layout.
- Mixed text (an Arabic sentence with a name, a number or a URL): put `dir="auto"` on the element, or `dir="ltr"` on the Latin part.
- Icons and arrows that point (chevrons, "next", "→") flip in Arabic: add a `[dir="rtl"]` rule. Icons that do not point (a mail icon, a logo) stay.
- Arabic text uses IBM Plex Sans Arabic. `--font` lists both families, and each `@font-face` has a `unicode-range`, so the browser picks the right file per character. Do not set another font on an element. Arabic body text uses `--leading-body-ar` (more line height than English).
- Look at the Arabic page for every change, not only the English one.

## Text and `data-i18n`

- Every visible word goes through a key: `<h2 data-i18n="cfp_dates_heading">Key dates for authors</h2>`. The English fallback sits in the HTML.
- `i18n.js` is only the engine. The text is in `assets/js/strings/common.js` (menu, footer, shared) and `assets/js/strings/<page>.js`. Each is `export default { en: {...}, ar: {...} }`, one double-quoted string per line. `<body data-page="program">` picks the page file and `main.js` loads it.
- Add the key to `en` and to `ar` in the same change, in the same position in both objects. `make check` fails when a key is missing in one, when the key sets differ, or when the text in the HTML differs from the English string.
- Key names: `snake_case` with a prefix for the part (`cfp_title`, `deadline_submission`). `meta_title` sets `document.title`. Reuse a key when the words are the same.
- Values may hold a little HTML (`<a>`, `<strong>`). Put the same tags and the same `href` in both languages. The text is set with `innerHTML` from our own file, so it must never hold text from a visitor.
- Supported attributes: `data-i18n` (text), `data-i18n-aria-label` (the `aria-label`) and `data-i18n-content` (a meta `content`). Anything else needs support added to `i18n.js` in its own change.
- Dates are never typed as text in a string. Use `<time data-date="conference" datetime="2027-09-28">28 September 2027</time>` (keys: `conference`, `submission`, `notification`, `finalPapers`). `dates.js` fills it from `content/dates.json` in the page language, and the English text is the fallback that `make check` compares with the file. The countdown is `<p data-countdown></p>`.
- Dates and statuses say the same thing in both languages. Dates stay "proposed" until the committee confirms.

## Accessibility

- Text needs 4.5 to 1 against its background (WCAG AA). Large text (24 px, or 19 px bold) needs 3 to 1. Measured pairs are in `tokens.md`. Check any new pair.
- Red `--red` passes as normal text on the paper (4.84 to 1). For small red text prefer `--red-deep` (7.32 to 1). Measured pairs are in `tokens.md`.
- Focus must be visible. The site has a 2px `:focus-visible` ring in red. Never remove it with `outline: none`.
- Every input has a visible label. Every icon-only link or button has an `aria-label` (the nav and the language button translate their label with `data-i18n-aria-label`).
- Every image has `alt`. A decorative image has `alt=""`. A logo says what it is ("SMAIL").
- One `<h1>` per page, headings in order, one `main` area. Links say where they go: not "click here".
- Colour never carries meaning alone. Pair it with a word or an icon.
- Motion: almost none. Transitions are short (`--fast`) and `prefers-reduced-motion` shortens them further. Do not add animation.
- Tap targets are at least 44 px high on a phone.

## Images and page speed

- Give every `<img>` `width` and `height` (or an aspect ratio in CSS) so the page does not jump. Add `loading="lazy"` below the fold, never on the first screen.
- Keep images small: an SVG for logos and shapes, a compressed PNG or WebP for photos, resized to the largest size shown. Say the file size in the pull request when you add one over 100 KB.
- The fonts load with `font-display: swap`, so text shows at once in the fallback. Use only weights 400 and 500, and do not add another font (ask first, `supply-chain`).
- No layout shift: reserve space for images and for the countdown.
- No new script for something CSS can do. Details are in `performance`.

## Layout

- Mobile first. Check 360 px, 768 px and 1280 px. The breakpoints in the CSS are `min-width` at 40rem, 48rem, 56rem and 64rem: reuse those.
- No fixed pixel widths on text containers. Use `max-width` and let it shrink. A table wider than the phone scrolls inside its own box: wrap it in `<div class="table-wrap">` like the table in `organizers/index.html`.
- Test with a very long English name and a long Arabic title (`pr-quality`).

## Checklist for page changes

- [ ] English and Arabic both read and look right
- [ ] 360 px and 1280 px, zoom 200 percent, no sideways scroll
- [ ] Keyboard only, focus visible
- [ ] No new hex, no inline style, no inline script
- [ ] Logical properties only (`margin-inline-start`, `text-align: start`), no left or right
- [ ] Every image has `alt`, `width` and `height`
- [ ] Contrast measured for any new colour pair
- [ ] `make check` passes and you opened it in the running site (`make dev`)

## See also

- `structure`: where files and pages go
- `testing`: the manual matrix
- `security`: CSP and inline rules
- `performance`: images, fonts and scripts
- `writing-style`: the words on the page
- Global `ui-ux-foundations`, `anti-ui-slop`, `unslop`: new screens and design audits
