---
name: team-operations
description: "Use before any step that needs the owner (merge to main, GitHub settings or Pages, DNS, secrets, anything sent outside, any change to dates, speakers, sponsors, fees or the program), when the owner may be away, when you hand work between seats, and to learn how the four seats work. Method: the agent-team skill."
---

# Team operations

Goal: work keeps moving when the owner is away, and nothing that cannot be undone happens without the owner. General method: the global `agent-team` skill. This is the small SMAIL version, for a volunteer team and a pre-rendered conference site.

## The four seats

Agents live in `.claude/agents/`. The chief is the default agent for every session here (`.claude/settings.json`), so a person talks to one seat.

| Seat | Agent | Owns | Never |
|---|---|---|---|
| Chief | `chief` | routing, the one answer, the board view | builds. It has no edit tools |
| Engineering | `engineering` | pages, components, styles, content, tests, pull requests | hosted systems, anything sent outside |
| Checker | `checker` | "done" means proof | fixes what it judges |
| Misc | `misc` | one-off lookups with no owner | edits, sends anything outside |

Which skills each seat has loaded: `skill-map.md` next to this file. Every agent file starts with the same base block (role, inputs, output, done when, then the shared rules). `docs/decisions/ADR-002-four-agent-seats.md` says why there are four seats and when to add more. The cap is six. Before you add a seat ask: why can an existing seat not do this, and should it be a skill?

## The board

GitHub Issues. Ticket ids are `SC-12` style, written in the issue title.

| Status | GitHub |
|---|---|
| Todo | open issue |
| Working | open issue, assigned |
| Blocked | label `blocked`, with a comment saying why |
| Ready for review | draft PR marked ready for review |
| Done | PR merged |
| Waiting on a person outside the team | label `on-hold`, with one comment: who decides and what |

Nothing is done until the PR is merged. A stuck seat sets `blocked`, writes why, and tells the chief.

## Rungs

| Area | Rung | Meaning |
|---|---|---|
| Code, tests, docs in a branch | DRAFT | prepare it, open a draft PR into `main` with proof. The owner approves |
| Anything near the hosted site, DNS, or personal data | INVESTIGATE | read and report, touch nothing |
| Merge, deploy, DNS, announcements | none | the owner does it |

AUTOPILOT is not used here. The site is public and shows dates, speakers and fees that other people rely on. A seat moves up a rung only after five clean runs in a row and the owner's word.

## The gate

Finish every reversible step. Stop at the first irreversible one. Report **Done**, **Sent** (0), **Waiting** (the exact decisions).

The "ask first" rules are in `.claude/settings.json` (`ask` list) next to the deny list: pushes, merges, comments and reviews, releases, `gh api`, remote access, destructive commands. A rule is a wall. A sentence in a description is a wish. If rules conflict, ask wins. All seats share one machine, so separate agent names are not separate security zones. Secrets stay out of reach by the deny rules, not by a request.

## Gated steps and the roster check

These need the owner:

- merge to `main`
- GitHub repo settings and Pages
- DNS and the `conference.smail.org.sa` record
- secrets
- `.github/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`
- anything sent outside: announcements, emails, posts
- any change to dates, speakers, sponsors, fees or the program

Before one of them, read `docs/team/roster.md`.

1. **Owner filled and confirmed in the last 30 days:** prepare the step as a draft and hand it to the owner with the handoff below.
2. **Vacant, or the row is older than 30 days:** stop that step. Do not skip it, do not ask another volunteer to stand in, do not reuse an old approval.
   - Set the issue `on-hold` with one comment: "Waits for the owner: <the decision>".
   - Finish the reversible parts (code, tests, the PR text) and carry on with every task that does not need the owner.
   - Ask once per session: "Is the owner role filled again?" If yes, the owner updates the roster in a pull request. Never edit the roster to unblock yourself.
3. Report **Done**, **Sent** (0), **Waiting**.

The supervisor contact (SDAIA) goes through the owner. No seat writes to the supervisor.

## Handoff

From, to, objective, artifacts (branch, PR, files, output), decisions, open questions, next gate (who approves what). The next seat gets the state of the job, not the chat. It goes in the pull request or an issue comment.

## Proof before done

`checker` runs once, before a PR is opened or a gated step is handed off. It does not run on every step. The proof is what already exists here:

- `make check` passes (type check, unit tests, lint, then on the built pages: links and anchors, a header or footer that differs, dates, inline script or style blocks, files from other hosts, internal wording, banned words, em dashes, missing alt text, AI-tool mentions).
- A browser check in English and in Arabic (`make dev`, then `http://localhost:5173`): language button works, text flips to RTL, no missing or English text on an Arabic page, nothing overlaps on a narrow screen, nothing moves with reduced motion on.

Each seat that builds carries its own checklist (pass or fail per line) in its agent file.

## Memory that does not rot

| What | Where |
|---|---|
| The job and the hard rules | the agent file and `AGENTS.md` |
| How to do a repeatable task | a skill |
| Stable decisions | `docs/decisions/` |
| Status, assignee, roster, what is live on the site | fetched live, never remembered |
| What this run is doing | the issue |

If being wrong about a fact could change an action, fetch it. Conference dates are "Subject to change" until the committee confirms them, so read `src/content/dates.json`, not memory.

## Bugs

A bug fix ships with a check that failed before the fix and passes after it. Read `bug-cases.md` next to this file when the task is a bug.

## Corrections

When the same correction comes twice, fix in this order and stop at the first that works: setup, a check (often a new line in `tools/check_site.py`), a rule here or in a skill (a principle, not the story), memory last with a source. `.claude/` and `AGENTS.md` are gated, so the owner merges the change.

## Cost

Cost is turns times history, so keep sessions short. One job per session. Save a ten line summary to a file and start fresh before a session grows very long. Broad searches go to `misc`. A step with the same answer every time is a script. Nothing here runs on a clock, so idle costs nothing.

## Rollout

1. Open a session. Done when it starts as the chief.
2. Give `engineering` one small real task on DRAFT. Done when it returns a draft PR with proof.
3. Run the checker once on that PR. Done when a failing line sends the work back.
4. Park a gated step on purpose with the roster row older than 30 days. Done when the issue is `on-hold` and the chief asked about the owner.
5. Delete what nobody would miss.

## When the approver changes

Each is a person's job, not an agent's. In order:

1. Update `docs/team/roster.md` (holder, status, date) in a pull request.
2. Get repo access (admin or maintain) and add the new person to any review rule that names a person.
3. Get access to GitHub Pages, the DNS and the registrar for `smail.org.sa`.
4. Read every issue labelled `on-hold` that waits for the owner. Approve, reject or reassign each one.

Done when the roster says filled with today's date and no issue waits for the role.

## See also

- `guardrails`: the hard rules every seat follows
- `testing`: the checks that count as proof
- `pull-request`: branch, commit and PR steps
- `writing-style`: text for issues and PRs
