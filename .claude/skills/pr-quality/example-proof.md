# Examples of "What I tried to break"

Same form each time: one line per check, "what I tried, result". Paste the command and output for the key ones. Copy the form, not the content. Only write what you ran. These examples are illustrations: do not copy their numbers.

## Example 1: a new row on the papers page, in both languages

Issue SC-12: show the decisions window on the papers page. Risk: low. Undo: revert the pull request.

- Assumption: the date is the acceptance notification, `notification` in `src/content/dates.json`. I did not invent a date. The row uses `{date:notification}`, so `Rich` shows it from the file in the page language.
- Text: added `decisions.label` and `decisions.window` to `src/content/en/papers.ts` and to `src/content/ar/papers.ts`, in the same place in both. Before that I left the Arabic key out on purpose and `make build` printed a type error naming `decisions`. I added the key.
- Arabic: the Arabic line is formal Modern Standard Arabic and says the same fact as the English. A second person who reads Arabic checked it.
- Checks: `make check` printed "site checks passed" (tsc, vitest, eslint, then the built pages).
- Empty and long: used a 60-character word in the milestone name in a scratch copy. It wrapped inside the cell, no overflow.
- RTL: in `/ar/papers/` the row is on the right side and the arrow is flipped. Dates stay in the same order as English.
- Phone 360 px: the table scrolls inside its own box, the page itself does not scroll sideways. At zoom 200 percent the rows stay readable.
- Keyboard: Tab reaches the new button with a visible ring.
- JavaScript blocked: the row is in the pre-rendered HTML and readable.
- Reduced motion: with the system setting on, nothing moves and the row is visible.
- Console and network: no errors, no 404, no CSP message.
- Not run: no real phone, only the browser's 360 px mode. No screen reader.

## Example 2: a new outside link in the footer

Issue SC-20: add a link to the main SMAIL site. Risk: low. Undo: revert the pull request.

- Host: the link goes to a page on `smail.org.sa`, a normal link, not a script or an image. No CSP change is needed, because the policy does not limit links people click. The URL is in `src/content/links.ts`.
- Link attributes: `target="_blank"` with `rel="noopener noreferrer"`.
- Text: key `footer.mainSite` in both languages, in `src/content/en/common.ts` and `src/content/ar/common.ts`. The Arabic link text is shorter and fits at 360 px.
- Footer on every page: the footer is one component (`src/app/Footer.tsx`), so I edited it once. `make check` printed "site checks passed", which includes the header and footer comparison on all 16 built pages.
- Sitemap: not needed, it is an outside page.
- Not run: the target page was not live yet, so I clicked the link and got a 404 from the real site. I wrote that in the pull request and set the issue to `blocked` until the owner publishes it.
