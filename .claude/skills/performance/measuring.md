# Measuring

| Question | Tool |
|---|---|
| Is the page slow to start? | Browser Network tab: time to first byte, then the biggest files |
| Is the main content late? | Performance panel: record a reload and read LCP |
| Does the page jump? | Performance panel, Layout Shifts, or Lighthouse CLS |
| Is it slow to respond? | Performance panel: record a click and look for long tasks |
| Overall score and hints | Lighthouse in the browser's developer tools, mobile mode |
| Is a query slow? (later) | The database's query plan, with timing |

## How to measure

1. Run `make build` and `npm run preview`, and open the page in a private window with no extensions. Measure the built site, not the dev server, which does not minify or pre-render.
2. Throttle to a mid-range phone and a slow connection in the developer tools.
3. Run Lighthouse in mobile mode three times and use the middle result. Numbers move a little between runs.
4. Do it for the English page and the Arabic page.

## What to write in a pull request

When you made a page faster, or added something heavy, write:

- The page and the language.
- Before and after for LCP, CLS and total transfer size.
- What you changed (for example "resized the hero image from 2.4 MB to 180 KB").

Do not "optimize" without a number.
