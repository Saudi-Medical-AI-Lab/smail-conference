# Design tokens

The source of truth is the `:root` block at the top of `assets/css/styles.css`. This table repeats it so you can see the jobs. If they disagree, the CSS is right: fix this file in the same pull request.

## Colour

| Token | Value | Use it for |
|---|---|---|
| `--primary-red` | `#CC3333` | The one accent: links, small labels, thin rules, focus ring, primary button, text selection. Never a big decorative fill |
| `--primary-red-deep` | `#8b1a16` | Hover on the primary button. Red text where the contrast is low (for example on a grey table header) |
| `--ink` | `#1a1a1a` | Main text |
| `--ink-soft` | `#5a5a5a` | Secondary text, captions, footer links |
| `--bg` | `#f7f7f8` | The page background and the footer |
| `--surface` | `#ffffff` | Content areas, navbar, tables, dropdowns |
| `--border` | `#e0e0e0` | Hairline borders and dividers |
| `--border-strong` | `#cfcfcf` | A stronger border (navbar toggler) |
| `--table-header-bg` | `#ececec` | Table header cells |
| `--white` | `#ffffff` | Text on red (buttons, selection) |
| `--text-dark` | `#1a1a1a` | Same value as `--ink`. Prefer `--ink` in new code |

## Type

| Token | Value | Use it for |
|---|---|---|
| `--font-body` | system stack (`-apple-system`, `Segoe UI`, `Roboto`, `Helvetica Neue`, `Arial`) | English text. No web font is loaded for English |
| `--font-body-ar` | `"Cairo"` then the system stack | Arabic text. Loaded from Google Fonts with `display=swap`, applied by the `html[dir="rtl"]` rules |
| `--font-mono` | `ui-monospace`, `SF Mono`, `Menlo`, `Consolas` | Code and ids |

Sizes are in `rem`, set on the classes. The section heading is `1.7rem` (`1.45rem` on a phone), the hero title uses `clamp(1.8rem, 3.4vw, 2.6rem)`. Reuse the existing classes (`section-heading`, `section-description`, `hero-title`) before you set a size.

## Shape, space and motion

| Thing | Rule |
|---|---|
| Radius | 3px on buttons, 4px on menus and small cards, 50% only for the small dot. Nothing rounder |
| Border | 1px solid `--border`. No card shadow, no hover lift |
| Layout | Bootstrap 5.3.3 grid (`container`, `row`, `col-*`). Breakpoints in the CSS: 992px, 768px, 576px, and 480px for the countdown |
| Text width | `max-width` 720px for intro text |
| Motion | None. A rule at the top of `styles.css` sets `animation: none`, `transition: none` and `scroll-behavior: auto` for everything |

## Measured contrast

Computed with the WCAG formula (relative luminance, `(L1 + 0.05) / (L2 + 0.05)`). Normal text needs 4.5 to 1, large text and UI parts need 3 to 1.

| Text | Background | Ratio | Result |
|---|---|---|---|
| `--ink` `#1a1a1a` | `--surface` `#ffffff` | 17.40 | Pass, all sizes |
| `--ink` | `--bg` `#f7f7f8` | 16.26 | Pass, all sizes |
| `--ink-soft` `#5a5a5a` | `--surface` | 6.90 | Pass, all sizes |
| `--ink-soft` | `--bg` | 6.44 | Pass, all sizes |
| `--ink-soft` | `--table-header-bg` `#ececec` | 5.84 | Pass, all sizes |
| `--primary-red` `#CC3333` | `--surface` | 5.14 | Pass, all sizes |
| `--primary-red` | `--bg` | 4.80 | Pass, all sizes |
| `--primary-red` | `--table-header-bg` | 4.35 | Fail for normal text. Pass for large text (24px, or 19px bold) |
| `--white` on `--primary-red` | | 5.14 | Pass, all sizes (button text) |
| `--primary-red-deep` `#8b1a16` | `--surface` | 9.30 | Pass, all sizes |
| `--primary-red-deep` | `--bg` | 8.69 | Pass, all sizes |
| `--border` `#e0e0e0` | `--surface` | 1.32 | Fine for a decorative hairline. Fails 3 to 1, so never the only edge of a form field or button |
| `--border-strong` `#cfcfcf` | `--surface` | 1.56 | Same. A future form field needs a darker border (3 to 1 or more) |

To check a new pair, compute it. Do not guess. A short Python snippet with the formula above is enough, and paste the ratio in the pull request.

## Rules

1. **Use a token, never a raw value.** No `#hex`, `rgb()` or named colour in a page or in a component rule. Only the `:root` block holds hex values.
2. **Name by job, not by look.** `--ink-soft`, not `--grey`.
3. **Flow one way.** Components read the tokens. Nothing reads another component's colour.
4. **One accent.** Red marks links and small labels. Do not add a second accent, a gradient, a glow or a coloured card background.
5. **Contrast.** Every new text and background pair reaches 4.5 to 1. Add the row above.
6. **Colour never carries meaning alone.** Pair it with a word or an icon.
7. **Both languages.** A token or class works the same in English and Arabic. Check the Arabic page.

## Adding a token

Ask the owner first. Then:

1. Add the value to `:root` in `styles.css`, with a name by job.
2. Measure contrast against every background it sits on and add the rows to the table above.
3. Use it in one place first, and remove any raw value it replaces.
4. Update this file in the same pull request.
