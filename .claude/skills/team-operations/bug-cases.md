# Bug cases

Read this when the task is a bug. Goal: a bug is fixed when it cannot come back unnoticed. Why: a fix without a check relies on someone remembering, and the next person was not there.

## Steps

1. Issue first: what happens, what should happen, how to see it. No personal data in it.
2. Write the check that reproduces the bug and run it. See it fail. A check that never failed proves nothing.
3. Fix the bug. Run the same check. See it pass.
4. Attach both outputs to the pull request, under `What I tried to break`. Also run `make check` (it still passes) and break the fix on purpose once to see the new check fail.
5. If a rule was broken, also write the rule as a principle in the matching skill (see Corrections in `SKILL.md`). A check beats a rule, a rule beats memory.

## Which check

| The bug is | The check is | Where |
|---|---|---|
| A rule that can break on any page (a missing key, a bad link, a missing hash) | a new check in the script, so it fails on every built page | `tools/check_site.py` |
| Wrong behaviour in one function or component (a date, a language path, a countdown) | a vitest test that calls it with fixed input | next to the code as `*.test.ts(x)`, see `testing` |
| A screen that breaks only in the browser (layout, motion, hydration) | the steps to see it in English and Arabic, written in the PR | the PR text |
| Something no check can see (a host setting, a DNS record) | one sentence in the PR on why no check fits, and the issue goes to the owner | the issue |

Pick the cheapest row that fits. Prefer the row that catches the whole class of bug, not only this one.

## Case 1: the Arabic text is missing or still English

- **Seen:** the Arabic page shows an English sentence, or a section with no text.
- **Cause:** the key was added to `en` in `src/content/en/registration.ts` and left out of `ar`, or an Arabic value was copied from the English one.
- **Check that fails first:** a missing key already fails `tsc`, because the Arabic object is typed as the English one. Remove the Arabic key on purpose and run `make build`: it fails and names the key. A copied English value is not a type error: add a check to `tools/check_site.py` or a vitest test that compares the two files, and see it fail on this case.
- **Fix:** add the Arabic text in formal Modern Standard Arabic. Run the check: it passes. Then open `/ar/registration/` to read it.

## Case 2: the countdown is off by a timezone

- **Seen:** the countdown shows one day too many, or ends hours early, for someone in another timezone.
- **Cause:** the target date is parsed in the local timezone of the browser.
- **Check that fails first:** a vitest test of `timeToConference` in `src/lib/dates.ts` with a fixed "now" and the target from `src/content/dates.json`, run with `TZ` set to two zones. Before the fix the two results differ.
- **Fix:** build the target from the date, the time and the offset in `src/content/dates.json` (`2027-09-28T09:00:00+03:00`) and compute from that. Both runs give the same result. The dates stay "Subject to change" until the committee confirms them, so do not change the date itself.

## Case 3: the link works locally and gives a 404 on the host

- **Seen:** `make dev` shows `/images/Venue.png`, the live site gives 404.
- **Cause:** the file in `public/images/` is `venue.png`. The local machine ignores case, the host does not. A space in a file name does the same kind of damage.
- **Check that fails first:** extend the link check in `tools/check_site.py` to compare the exact case of each local path with the real file name, and to fail on a space in a name. It fails on this link before the fix.
- **Fix:** rename the file or the reference so they match, with lowercase names and hyphens. The check passes.

## Case 4: a page loads a file from another host

- **Seen:** a new component adds a stylesheet or a font from a CDN, and the browser console shows a Content Security Policy error.
- **Check that fails first:** `make check` already flags a file from another host. Run it and see it fail.
- **Fix:** remove it and use the site's own files (`src/styles/index.css`, `public/fonts/`). A new outside file is ask-first (`supply-chain`). Run `make check` and see it pass.

## Case 5: the page is blank until JavaScript loads

- **Seen:** with JavaScript blocked, a section or the whole page is empty or hidden.
- **Cause:** content that should be in the pre-rendered HTML is rendered in an effect, or hidden by a reveal on the first screen.
- **Check that fails first:** a vitest test that renders the component with the server renderer and expects the text, or a check in `tools/check_site.py` that the built page holds the text.
- **Fix:** render the content in the first pass. Only reveals below the first screen may hide content, and only after hydration.

## Who does what

- `engineering` writes the check and the fix.
- `checker` fails a bug fix that has no check and no written reason. A check added after the fix, which never failed, does not count.
- If the check lives in a gated area (`.github/`, `.claude/`), the step needs the owner. Vacant roster: the check is written and the issue goes `on-hold`.
