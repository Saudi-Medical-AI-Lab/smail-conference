# Design tokens

The source of truth is the `:root` block in `assets/css/tokens.css`. This table repeats it so you can see the jobs. If they disagree, the CSS is right: fix this file in the same pull request.

## Colour

| Token | Value | Use it for |
|---|---|---|
| `--paper` | `#faf8f4` | The page background (warm paper) |
| `--ink` | `#1b1a17` | Main text, the primary button fill |
| `--ink-2` | `#55524c` | Secondary text, captions |
| `--ink-3` | `#6b675f` | Tertiary text, list markers, the quietest text that still passes |
| `--rule` | `rgb(27 26 23 / 14%)` | Hairline rules and dividers |
| `--rule-strong` | `rgb(27 26 23 / 40%)` | A stronger edge: the base button border, the footer rule, link underlines |
| `--red` | `#cc3333` | The one accent: focus ring, the active-page mark, small rules |
| `--red-deep` | `#9e2222` | Red text (link hover, current menu item) and the primary button on hover |

## Type

| Token | Value | Use it for |
|---|---|---|
| `--font` | `"IBM Plex Sans"`, `"IBM Plex Sans Arabic"`, `system-ui`, `sans-serif` | All text. The browser picks the family per character through each file's `unicode-range` |
| `--text-sm` | `0.9375rem` | Small text, captions |
| `--text-md` | `1.0625rem` | Body text |
| `--text-lg` | `1.25rem` | Lead paragraphs |
| `--text-h3` | `1.25rem` | Third-level headings |
| `--text-h2` | `1.75rem` | Section headings |
| `--text-h1` | `clamp(2.25rem, 1.4rem + 3.6vw, 4rem)` | The page title |
| `--leading-body` | `1.6` | Line height, English |
| `--leading-body-ar` | `1.85` | Line height, Arabic |

Weights are 400 and 500 only. Sentence case everywhere, and no uppercase tracked labels.

## Fonts

Self-hosted in `assets/fonts/`, woff2, `font-display: swap`, declared in `tokens.css`. Both families are under the SIL Open Font License 1.1 (the licence texts are next to the files). Source: `@fontsource` v5.3.1 through jsDelivr, fetched once and committed. No Google Fonts and no CDN.

| File | sha256 |
|---|---|
| `plex-sans-latin-400.woff2` | `3b646991d30055a93a4ecc499713d4347953a74a947ecab435ab72070cbdab0e` |
| `plex-sans-latin-500.woff2` | `0717336fb31fcdcde4b8deb3675bb4a0f7f6d484864afcd6751ac29975962203` |
| `plex-sans-arabic-400.woff2` | `6010e7fd0dce5d527583951750728cbe3c895efbd16aa0f809ab8c824878c9d8` |
| `plex-sans-arabic-500.woff2` | `90aef64fea9794f232332e907d45810ab268d1a11721340025eba2a2cdb36d5c` |

Check a file with `shasum -a 256 assets/fonts/<file>`. A different hash means the file changed: tell the owner.

## Space, shape and motion

| Token | Value | Use it for |
|---|---|---|
| `--s-1` to `--s-9` | `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem`, `6rem` | All spacing, on a 4px grid |
| `--radius` | `2px` | Buttons and boxes. Nothing rounder |
| `--wrap` | `70rem` | Maximum page width |
| `--note-col` | `12.5rem` | The label column of the margin-note layout |
| `--ease` | `cubic-bezier(0.2, 0, 0, 1)` | Transitions |
| `--fast` | `120ms` | Transition length. `prefers-reduced-motion` shortens it further |

| Thing | Rule |
|---|---|
| Buttons | Rectangular, 2px radius. Primary: solid ink with paper text. Secondary: 1px ink outline. Tertiary: a text link with an arrow (`link-arrow`) |
| Layout | A margin-note grid: a narrow label column beside the content, mirrored by logical properties in right-to-left. Breakpoints are `min-width` at 40rem, 48rem, 56rem and 64rem |
| Edges | Hairline rules. No drop shadow, no gradient, no glow |
| Text width | `max-width` about 40 to 42rem for prose |
| Motion | Colour transitions only, `--fast` long |

## Measured contrast

Computed with the WCAG formula (relative luminance, `(L1 + 0.05) / (L2 + 0.05)`). Normal text needs 4.5 to 1, large text and UI parts need 3 to 1.

| Text | Background | Ratio | Result |
|---|---|---|---|
| `--ink` `#1b1a17` | `--paper` `#faf8f4` | 16.41 | Pass, all sizes |
| `--ink-2` `#55524c` | `--paper` | 7.34 | Pass, all sizes |
| `--ink-3` `#6b675f` | `--paper` | 5.31 | Pass, all sizes |
| `--red` `#cc3333` | `--paper` | 4.84 | Pass, all sizes |
| `--red-deep` `#9e2222` | `--paper` | 7.32 | Pass, all sizes |
| `--paper` | `--ink` (primary button text) | 16.41 | Pass, all sizes |

`--rule` and `--rule-strong` are for decoration. A hairline rule fails 3 to 1, so it is never the only sign of a control: the secondary button outline is `--ink`.

To check a new pair, compute it. Do not guess. A short Python snippet with the formula above is enough, and paste the ratio in the pull request.

## Rules

1. **Use a token, never a raw value.** No `#hex`, `rgb()` or named colour in a page or in a component rule. Only the `:root` block holds colour values.
2. **Name by job, not by look.** `--ink-2`, not `--grey`.
3. **Flow one way.** Components read the tokens. Nothing reads another component's colour.
4. **One accent.** Red marks accents and small emphasis. Do not add a second accent, a gradient, a glow, a shadow or a coloured card background.
5. **Contrast.** Every new text and background pair reaches 4.5 to 1. Add the row above.
6. **Colour never carries meaning alone.** Pair it with a word or an icon.
7. **Both languages.** A token or class works the same in English and Arabic. Check the Arabic page.

## Adding a token

Ask the owner first. Then:

1. Add the value to `:root` in `tokens.css`, with a name by job.
2. Measure contrast against every background it sits on and add the rows to the table above.
3. Use it in one place first, and remove any raw value it replaces.
4. Update this file in the same pull request.
