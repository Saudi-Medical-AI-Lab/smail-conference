# Design tokens

The source of truth is the `@theme` block in `src/styles/index.css`. Tailwind v4 turns each variable into classes (`--color-ink-2` gives `text-ink-2`, `bg-ink-2`, `border-ink-2`). This table repeats the file so you can see the jobs. If they disagree, the CSS is right: fix this file in the same pull request.

## Colour

| Token | Value | Use it for |
|---|---|---|
| `paper` | `#ffffff` | The page background. Pure white |
| `ink` | `#1a1714` | Main text, the primary button fill |
| `ink-2` | `#4f4a44` | Secondary text, leads, captions |
| `ink-3` | `#6b655e` | Tertiary text, small labels. The quietest text that still passes |
| `rule` | `#e9e5e0` | Hairline rules and dividers |
| `rule-strong` | `#c9c3bb` | A stronger edge: link underlines, the growing rule |
| `red` | `#cc3333` | Actions and marks: focus ring, the small bar above a section title, the scroll bar. From the logo |
| `red-deep` | `#932727` | Red text on white, link and button hover. From the logo |
| `wash` | `#fbf1f1` | A very light red tint for a highlighted band or the text selection |

## Type

| Token | Value | Use it for |
|---|---|---|
| `font-sans` | `"IBM Plex Sans"`, `"IBM Plex Sans Arabic"`, `system-ui`, `sans-serif` | All text. The browser picks the family per character through each file's `unicode-range` |
| `text-display` | `clamp(3rem, 1.4rem + 5.2vw, 6.75rem)` | The home hero title |
| `text-h1` | `clamp(2.5rem, 1.3rem + 4vw, 5rem)` | The page title |
| `text-h2` | `clamp(1.625rem, 1.2rem + 1.4vw, 2.25rem)` | Large section headings |

Body text is `1.0625rem`, line height 1.6 in English and 1.85 in Arabic. Headings are weight 500 with line height 1.12 in English and 1.4 in Arabic. Other sizes use Tailwind's scale (`text-sm`, `text-xl`...). Weights are 400 and 500 only. Sentence case everywhere, and no uppercase tracked labels.

## Fonts

Self-hosted in `public/fonts/`, woff2, `font-display: swap`, declared in `src/styles/index.css` and served at `/fonts/...`. Both families are under the SIL Open Font License 1.1 (the licence texts are next to the files). Source: the `@fontsource` v5.3.1 packages, fetched once and committed. No Google Fonts and no CDN.

| File | sha256 |
|---|---|
| `plex-sans-latin-400.woff2` | `3b646991d30055a93a4ecc499713d4347953a74a947ecab435ab72070cbdab0e` |
| `plex-sans-latin-500.woff2` | `0717336fb31fcdcde4b8deb3675bb4a0f7f6d484864afcd6751ac29975962203` |
| `plex-sans-arabic-400.woff2` | `6010e7fd0dce5d527583951750728cbe3c895efbd16aa0f809ab8c824878c9d8` |
| `plex-sans-arabic-500.woff2` | `90aef64fea9794f232332e907d45810ab268d1a11721340025eba2a2cdb36d5c` |

Check a file with `shasum -a 256 public/fonts/<file>`. A different hash means the file changed: tell the owner.

## Space, shape and motion

| Token | Value | Use it for |
|---|---|---|
| spacing | Tailwind's default scale (4px steps) | All spacing |
| `container-page` | `100rem` | Maximum page width (`max-w-(--container-page)`) |
| `ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | The one easing curve for entrances and hovers |
| `ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Only for a movement that starts and ends on screen |
| durations | 150, 300 and 600 ms (`DURATION` in `src/motion/tokens.ts`) | Hover, panel and entrance |

| Thing | Rule |
|---|---|
| Buttons | Rectangular, radius 2px, minimum height 44px (`min-h-11`). Primary: solid ink with paper text, `red-deep` on hover. Secondary: 1px ink outline. Tertiary: a text link with an arrow (`LinkArrow`) |
| Layout | A section has its title in a narrow column (16rem) beside the content, stacked on a phone. Mirrored by logical utilities in right to left |
| Edges | Hairline rules. No drop shadow, no gradient, no glow |
| Text width | `max-w-3xl` or about 40 to 42rem for prose |
| Motion | `transform` and `opacity` only. Everything respects `prefers-reduced-motion` |

## Measured contrast

Computed with the WCAG formula (relative luminance, `(L1 + 0.05) / (L2 + 0.05)`). Normal text needs 4.5 to 1, large text and UI parts need 3 to 1.

| Text | Background | Ratio | Result |
|---|---|---|---|
| `ink` `#1a1714` | `paper` `#ffffff` | 17.85 | Pass, all sizes |
| `ink-2` `#4f4a44` | `paper` | 8.77 | Pass, all sizes |
| `ink-3` `#6b655e` | `paper` | 5.76 | Pass, all sizes |
| `red` `#cc3333` | `paper` | 5.14 | Pass, all sizes |
| `red-deep` `#932727` | `paper` | 8.20 | Pass, all sizes |
| `red-deep` | `wash` `#fbf1f1` | 7.40 | Pass, all sizes |
| `ink` | `wash` | 16.11 | Pass, all sizes |
| `paper` | `ink` (primary button text) | 17.85 | Pass, all sizes |
| `paper` | `red-deep` (primary button on hover) | 8.20 | Pass, all sizes |

`rule` and `rule-strong` are for decoration. A hairline rule fails 3 to 1, so it is never the only sign of a control: the secondary button outline is `ink`.

To check a new pair, compute it. Do not guess. A short Python snippet with the formula above is enough, and paste the ratio in the pull request.

## Rules

1. **Use a token, never a raw value.** No `#hex`, `rgb()`, named colour or arbitrary `text-[#...]` class in a component. Only the `@theme` block holds colour values.
2. **Name by job, not by look.** `ink-2`, not `grey`.
3. **Flow one way.** Components read the tokens. Nothing reads another component's colour.
4. **Two reds, one job each.** `red` marks actions and small emphasis, `red-deep` is red text. Do not add a second accent, a gradient, a glow, a shadow or a coloured card background. `wash` is the one tint.
5. **Contrast.** Every new text and background pair reaches 4.5 to 1. Add the row above.
6. **Colour never carries meaning alone.** Pair it with a word or an icon.
7. **Both languages.** A token or class works the same in English and Arabic, with logical utilities. Check the Arabic page.

## Adding a token

Ask the owner first. Then:

1. Add the value to `@theme` in `src/styles/index.css`, with a name by job.
2. Measure contrast against every background it sits on and add the rows to the table above.
3. Use it in one place first, and remove any raw value it replaces.
4. Update this file in the same pull request.
