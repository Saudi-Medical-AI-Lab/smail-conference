---
name: frontend-and-design-tokens
description: "Use when building or styling a page, a component, a style or text on the site: Tailwind theme tokens, right-to-left utilities, the typed content files, Arabic register, motion, contrast, focus, images and page speed."
---

# Frontend and design tokens

For a new page or screen, start with `ui-ux-foundations` (global): the visitor's need, the states, the structure. Then `anti-ui-slop` for direction and `unslop` to audit the finished page. This skill holds the working rules for this site. The tokens are the limit: a design skill never overrides them.

## Defaults

- **React 19, TypeScript strict, Tailwind v4, Motion.** Styling is Tailwind utility classes in the component, with the theme tokens from `src/styles/index.css`. Motion is the Motion library and a few CSS keyframes. Routing is react-router 7. Do not add a library (`supply-chain`).
- **Reuse first.** Look for an existing component, token or text key before you write one. `Button` (`ButtonLink`, `ButtonMail`, `LinkArrow`, `SocialButtons`), `Section` and `PageHead`, `PersonCard`, `Rich`, `Icon`, `Timeline`, `TrackExplorer`, `DayPlan` and `Countdown` exist already.
- **The look:** a pure white page, warm ink text, hairline rules, two reds from the logo, no gradients, no glows, no shadows, sentence case, no uppercase tracked labels. A section has its title in a narrow column beside the content (a margin note). Signature idea: pixels turning into curves (the hero `Helix`). Buttons are rectangular, radius 2px, minimum height 44px: primary is solid ink and goes red-deep on hover, secondary is an outline, tertiary is a text link with an arrow.
- **Icons where an icon helps:** contact, place, date, people, social marks. They come from `Icon.tsx`, in one line style, never an emoji and never an icon font.
- **Static first.** The pre-rendered HTML is the real page. Code that needs `window` runs in an effect or behind a check, because the server render has none.
- **No `<style>` block and no inline script.** The CSP blocks both (`security`).

## Design tokens

The tokens are the `@theme` variables in `src/styles/index.css`. Tailwind turns them into classes (`bg-paper`, `text-ink-2`, `border-rule`, `text-red-deep`, `text-h1`). Read `tokens.md` when you add or change a colour, font, size or curve.

1. Use a token, never a raw value. No new `#hex`, `rgb()` or named colour in a component or in CSS. No arbitrary colour like `text-[#cc3333]`. If you need a colour that is not there, you probably need a different token, not a new colour. A new token needs the owner's yes and a row in `tokens.md`.
2. Name by job (`ink-2`, `rule`), not by look.
3. Components read tokens only.
4. A one-off pixel value (`w-[17px]`) is a sign something is off. Use the spacing scale.

## Right to left

Arabic is a first-class language. Each Arabic page is its own route (`/ar/...`), and `<html lang="ar" dir="rtl">` is written into the built file by `tools/prerender.mjs`, so there is no flash and no script that flips the page.

- Use logical Tailwind utilities only: `ms-`, `me-`, `ps-`, `pe-`, `text-start`, `text-end`, `start-0`, `end-0`, `border-s`, `border-e`, `inset-inline`. Never `ml-`, `mr-`, `pl-`, `pr-`, `text-left`, `text-right`, `left-`, `right-`, `border-l`, `border-r` for layout.
- Things that point flip with `rtl:` variants: an arrow gets `rtl:-scale-x-100`, a bar that grows from the start gets `origin-left rtl:origin-right`. Icons that do not point (a mail icon, a logo) stay.
- Mixed text (an Arabic sentence with a Latin name, a number or a URL): put `dir="auto"` on the element, or `dir="ltr"` on the Latin part. Names stay in Latin script in both languages.
- Arabic text uses IBM Plex Sans Arabic. `--font-sans` lists both families and each `@font-face` has a `unicode-range`, so the browser picks the right file per character. Do not set another font on an element. Arabic gets more line height (the `html[dir="rtl"]` rules in `index.css`) and no negative letter spacing: use `tracking-tight rtl:tracking-normal`.
- Look at the Arabic page for every change, not only the English one.

## Text

- Every visible word comes from `src/content/en/<page>.ts` (or `common.ts`) and `src/content/ar/<page>.ts`. A component reads it with `useCopy()`. Never type visible words in a component.
- Arabic is typed as the English object, so a missing or extra key is a type error. Add the key to both in the same change, in the same place.
- A string may hold a little markup: `<a href="...">`, `<strong>` and `{date:conference}`, shown by `Rich`. Internal links are `page:papers` or `page:papers#ethics` and follow the current language. Put the same tags and the same link in both languages.
- Dates are never typed as text. Write `{date:conference}` (keys `conference`, `submission`, `notification`, `finalPapers`) or use `formatDate`. The value comes from `src/content/dates.json`. While the dates are unconfirmed the page shows "Subject to change" (`common.proposed`).
- Only what a visitor needs. Never show how the organizers work: no "once the committee confirms", "pending", "TBA", "placeholder", "route your question". If something is not announced, say what the visitor can do or when to look again. `check_site.py` fails on these words.
- Arabic is formal Modern Standard Arabic, in the register of the SDAIA website. SDAIA is "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)", "under the supervision of" is "بإشراف", and the lab is "مختبر الذكاء الاصطناعي الطبي المتخصص (سمايل)". Skill `writing-style` has the rest.

## Motion

- Motion is for orientation and a little life, never for decoration that slows reading. One easing curve, `cubic-bezier(0.23, 1, 0.32, 1)` (`--ease-out`, `EASE_OUT` in `src/motion/tokens.ts`). Three durations: 150, 300 and 600 ms.
- Animate `transform` and `opacity` only.
- Everything respects `prefers-reduced-motion`: Motion code checks `prefersReducedMotion()` or `useReducedMotion`, and CSS keyframes have a reduce rule.
- The pre-rendered HTML is fully visible. Only reveals below the first screen are hidden, and only after hydration (`isOnFirstScreen` in `tokens.ts`). The first screen never waits for JavaScript.
- A reveal runs once, as soon as any part of it is on screen or the reader has already scrolled past it (`onReach` in `tokens.ts`), so a link to a `#section` or a reload in the middle of a page never leaves content hidden. The first page after a reload or a back step plays no entrance animation (`skipsEntrance`).
- Use the pieces in `src/motion/`: `Reveal`, `CountUp`, `RiseWords`, `Helix`. A new one needs a reason a visitor would feel.

## Accessibility

- Text needs 4.5 to 1 against its background (WCAG AA). Large text (24 px, or 19 px bold) needs 3 to 1. Measured pairs are in `tokens.md`. Check any new pair.
- `red` (`#cc3333`) is for actions and marks, and passes as normal text on white (5.14 to 1). Red text on white uses `red-deep` (`#932727`, 8.20 to 1).
- Focus must be visible. The site has a 2px `:focus-visible` ring in red. Never remove it with `outline: none`.
- Every input has a visible label. Every icon-only link or button has an `aria-label`, and the label comes from the content files in both languages.
- Every image has `alt`. A decorative image has `alt=""`. A logo says what it is ("SMAIL").
- One `<h1>` per page, headings in order, one `main` area. Links say where they go: not "click here".
- Colour never carries meaning alone. Pair it with a word or an icon.
- Motion follows the rules in the Motion section above, including `prefers-reduced-motion`. The page works with no motion at all.
- Tap targets are at least 44 px high on a phone.

## Images and page speed

- Give every `<img>` `width` and `height` (or an aspect ratio in CSS) so the page does not jump. Add `loading="lazy"` below the fold, never on the first screen.
- Keep images small: an SVG for logos and shapes, a compressed WebP for photos (people photos are 480 px webp), resized to the largest size shown. Say the file size in the pull request when you add one over 100 KB.
- The fonts are in `public/fonts/` and load with `font-display: swap`, so text shows at once in the fallback. Use only weights 400 and 500, and do not add another font (ask first, `supply-chain`).
- No layout shift: reserve space for images and for the countdown.
- No new package or script for something CSS can do. Details are in `performance`.

## Layout

- Mobile first. Check 360 px, 768 px and 1280 px. Use Tailwind's default `min-width` breakpoints (`sm`, `md`, `lg`, `xl`), unprefixed classes for the phone.
- No fixed pixel widths on text containers. Use `max-w-*` and let it shrink. A table wider than the phone scrolls inside its own box (`overflow-x-auto`).
- On a phone the site is centered: section titles, cards, facts and the footer, with full-width buttons and tap targets of 48 px. From `md` up it is start-aligned. Text inside a centered block that is a list or an answer stays `text-start`. Check 360 px and about 560 px in both languages, because Arabic wraps differently.
- Test with a very long English name and a long Arabic title (`pr-quality`).

## Checklist for page changes

- [ ] English and Arabic both read and look right
- [ ] 360 px and 1280 px, zoom 200 percent, no sideways scroll
- [ ] Keyboard only, focus visible
- [ ] No new hex, no `<style>` block, no inline script, no `any`
- [ ] Logical utilities only (`ms-`, `ps-`, `text-start`, `start-0`), no left or right
- [ ] Every image has `alt`, `width` and `height`
- [ ] Reduced motion on: nothing moves and nothing is hidden
- [ ] Text comes from `src/content/` in both languages, for visitors only
- [ ] Contrast measured for any new colour pair
- [ ] `make check` passes and you opened it in the running site (`make dev`, port 5173)

## See also

- `structure`: where files and pages go
- `testing`: the manual matrix
- `security`: CSP and inline rules
- `performance`: images, fonts, bundle and motion
- `typescript-clean-code`: React and TypeScript habits
- `writing-style`: the words on the page
- Global `ui-ux-foundations`, `anti-ui-slop`, `unslop`: new screens and design audits
