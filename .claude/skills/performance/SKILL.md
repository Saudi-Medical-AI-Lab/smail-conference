---
name: performance
description: "Use when a page is slow, or before adding images, fonts, scripts or a heavy section: Web Vitals targets and plain-HTML speed rules."
---

# Performance

Two things matter: how fast a page appears and answers, and (later, with a backend) how fast the queries behind it are. Today only the first applies.

## Targets

Measured on real visits (75th percentile), from web.dev:

| Metric | Good |
|---|---|
| LCP, the main content appears | 2.5 s or less |
| INP, the page answers a tap or key | 200 ms or less |
| CLS, the page does not jump | 0.1 or less |

Locally you can check LCP and layout shift in the browser's performance panel and in Lighthouse. INP needs real interaction. Total Blocking Time is the lab stand-in.

## How the pages stay fast

1. **Images.** Resize to the size shown (and a bit more for sharp screens). Use WebP or AVIF for photos, SVG for logos and icons. Keep each image as small as the quality allows.
2. **Set `width` and `height`** on every `<img>`, so the browser reserves the space before it loads.
3. **`loading="lazy"`** on images below the fold. Not on the main image at the top of the page.
4. **Fonts.** Use `font-display: swap`. Load only the weights and the languages you use. Cairo is for Arabic only.
5. **One stylesheet** for the site (`assets/css/styles.css`). Do not add a stylesheet per page, and no big inline style blocks.
6. **Scripts.** Use `defer`. No script in the `<head>` that blocks the page. Keep `assets/js/` small.
7. **No layout shift.** Reserve space for anything that loads late (the footer, images, the countdown). Animate `transform` and `opacity` only.
8. **CDN scripts and styles only when needed.** Each one is a new request, a new dependency and a new risk. A new one is ask-first and needs an SRI hash (see `supply-chain`).
9. **Do not block on the footer.** `main.js` fetches `footer.html`. Keep it small, and keep the page usable if it is slow.
10. **Check Arabic too.** Right-to-left pages must not shift after the font loads.

## Later, with a backend

Read these only once a backend exists. The full query checklist is in `backend-and-data`.

- Time every new query. Name the columns, page the lists, no query in a loop, index the filters.
- Fetch independent data in parallel.
- Keep slow work (file parsing, emails) off the request that a person waits on.
- Add a cache only after you measure (see `caching-and-redis`).

## Measuring

Read `measuring.md` when you need to measure a page, and for what to write in a pull request.

## See also

- `frontend-and-design-tokens`: images, fonts and CSS rules
- `supply-chain`: a new CDN script
- `backend-and-data`: query shape, later
- `adding-metrics`: counts and timings, later
