# Examples of "What I tried to break"

Same form each time: one line per check, "what I tried, result". Paste the command and output for the key ones. Copy the form, not the content. Only write what you ran. These examples are illustrations: do not copy their numbers.

## Example 1: a new row on the papers page, in both languages

Issue SC-12: show the decisions window on `papers/index.html`. Risk: low. Undo: revert the pull request.

- Assumption: the date is the acceptance notification, `notification` in `content/dates.json`. I did not invent a date. The row uses `<time data-date="notification">`, so the check compares it with the file.
- Text: added `cfp_dates_row_decisions` and `cfp_dates_row_decisions_window` to `en` and to `ar` in `assets/js/strings/papers.js`, in the same place in both objects. `grep -c "cfp_dates_row_decisions" assets/js/strings/papers.js` gave 4 (two keys, two languages).
- Arabic: the Arabic line says "مخطط" for planned, same fact as English. A second person who reads Arabic checked it.
- Static checks: `make check` printed "site checks passed". Before that I left out the Arabic key on purpose and it printed `papers/index.html: data-i18n key 'cfp_dates_row_decisions' is missing in ar` and "1 problem(s)". I added the key.
- Empty and long: used a 60-character word in the milestone name in a scratch copy. It wrapped inside the cell, no overflow.
- RTL: in Arabic the row is on the right side, the status badge is on the left, the arrow icon is flipped. Dates stay in the same order as English.
- Phone 360 px: the table scrolls inside its own box, the page itself does not scroll sideways. At zoom 200 percent the rows stay readable.
- Keyboard: Tab reaches the "View Important Dates" button with a visible ring.
- JS blocked: the English row is in the HTML and readable. The language button does nothing, as expected.
- Console and network: no errors, no 404, no CSP message.
- Not run: no real phone, only the browser's 360 px mode. No screen reader.

## Example 2: a new outside link in the footer (a CSP and security change)

Issue SC-20: add the proceedings link. Risk: low. Undo: revert the pull request.

- Host: the link goes to a page on `smail.org.sa`, a normal link, not a script or an image. No CSP change is needed, because `default-src` does not limit links people click.
- Link attributes: `target="_blank"` with `rel="noopener noreferrer"`.
- Text: key `footer_proceedings` in both languages, in `assets/js/strings/common.js`. The Arabic link text is shorter and fits at 360 px.
- Footer on every page: the footer is written in each page, not loaded. I edited only `index.html` first, and `make check` printed `<footer> differs from index.html. Copy it exactly.` I copied the same footer to all 8 pages and it printed "site checks passed".
- Sitemap: not needed, it is an outside page.
- Not run: the target page was not live yet, so I clicked the link and got a 404 from the real site. I wrote that in the pull request and set the issue to `blocked` until the owner publishes it.
