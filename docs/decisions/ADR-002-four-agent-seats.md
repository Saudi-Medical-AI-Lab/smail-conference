# ADR-002: Four agent seats

Status: accepted, 2026-12-17

## Context

The repo is worked on by a few volunteers and by coding agents. The owner is the only approver and may be away. We want agents to do the reversible work and stop at the first step that cannot be undone. The method is in the global `agent-team` skill, which describes six seats. Our work is small: a pre-rendered conference site, no backend, a short issue board.

## Decision

Four seats, in `.claude/agents/`:

- `chief`: the default agent. Routes, never builds. Tools: `Agent(engineering, checker, misc)`, Read, Grep, Glob.
- `engineering`: pages, components, styles, content, tests, pull requests.
- `checker`: "done means proof". Runs once before a PR or a gated handoff. Never fixes what it judges.
- `misc`: one-off lookups. No edit tools. Sends nothing outside.

The method of work is in the skill `team-operations`. The skill that tells each seat what to read is `team-operations/skill-map.md`.

## Seats we cut

- **`ops`** (board view, standup sweep, cost receipt). The board is a short list of GitHub Issues. The chief can read it, and nothing here runs on a clock, so there is nothing to sweep or price.
- **`data-infra`** (database files, deploy and monitoring docs, privacy). There is no database and no server.

## When to add them

- Add `data-infra` when a backend is approved in an ADR (for example paper submissions or registration). It would own the database files, the hosted-data rules and the privacy checks, and never touch a hosted database.
- Add `ops` when the issue board gets busy: many open issues, several volunteers, and standing questions about what is stuck.
- The cap is six seats. Before any new seat, ask why an existing seat cannot do the job, and whether it should be a skill.

## Consequences

- Fewer files to keep true. Every agent file is read at the start of each task, so fewer seats means less cost per task.
- The chief has no shell. It asks `misc` to read an issue and `engineering` to change labels. This is slower for board work and is accepted at this size.
- The rungs are DRAFT and INVESTIGATE only. There is no AUTOPILOT.
- Gated steps need the owner (merge to `main`, repo settings and Pages, DNS, secrets, `.github/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`, anything sent outside, any change to dates, speakers, sponsors, fees or the program). `docs/team/roster.md` says who holds the role.

## Open points

- The skills line in an agent file does not reach the default agent, so the chief reads the skill map by hand. Re-test after a tool upgrade.
- Not decided: who approves when the owner is away for a long time. For now the step stays `on-hold`.
