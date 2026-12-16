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
| A rule that can break on any page (a missing key, a bad link, a missing hash) | a new check in the script, so it fails on every page | `tools/check_site.py` |
| Wrong behaviour in one script function (a date, a language switch) | a small test that calls the function with fixed input | next to the script, see `testing` |
| A screen that breaks only in the browser | the steps to see it in English and Arabic, written in the PR | the PR text |
| Something no check can see (a host setting, a DNS record) | one sentence in the PR on why no check fits, and the issue goes to the owner | the issue |

Pick the cheapest row that fits. Prefer the row that catches the whole class of bug, not only this one.

## Case 1: the Arabic string is missing and the key shows

- **Seen:** in Arabic, the button shows `registration.cta` instead of text.
- **Cause:** the key was added to the English table in `assets/js/i18n.js` and not to the Arabic one.
- **Check that fails first:** extend `tools/check_site.py` to read every `data-i18n` key in the pages and fail when a key is missing from either language table. Run it before the fix: it fails and names the key.
- **Fix:** add the Arabic text. Run the check: it passes. Then open the page in Arabic to read it.

## Case 2: the countdown is off by a timezone

- **Seen:** the countdown shows one day too many, or ends hours early, for someone in another timezone.
- **Cause:** the target date is parsed in the local timezone of the browser.
- **Check that fails first:** a test of the date function in `assets/js/countdown.js` with a fixed "now" and a fixed target, run with `TZ` set to two zones. Before the fix the two results differ.
- **Fix:** write the target as a full UTC time and compute from that. Both runs give the same result. The dates stay "proposed" until the committee confirms them, so do not change the date itself.

## Case 3: the link works locally and gives a 404 on the host

- **Seen:** `make dev` opens `assets/images/Venue.png`, the live site gives 404.
- **Cause:** the file is `venue.png`. The local machine ignores case, the host does not. A space in a file name does the same kind of damage.
- **Check that fails first:** extend the link check in `tools/check_site.py` to compare the exact case of each local path with the real file name, and to fail on a space in a name. It fails on this link before the fix.
- **Fix:** rename the file or the link so they match, with lowercase names and hyphens. The check passes.

## Case 4: a CDN tag has no SRI hash

- **Seen:** a new page loads Bootstrap from jsDelivr with no `integrity` attribute.
- **Check that fails first:** `make check` already flags missing SRI on CDN tags. Run it on the page and see it fail.
- **Fix:** copy the tag, with its hash and `crossorigin`, from a page that already has it. Do not change the version. Run `make check` and see it pass.

## Who does what

- `engineering` writes the check and the fix.
- `checker` fails a bug fix that has no check and no written reason. A check added after the fix, which never failed, does not count.
- If the check lives in a gated area (`.github/`, `.claude/`), the step needs the owner. Vacant roster: the check is written and the issue goes `on-hold`.
