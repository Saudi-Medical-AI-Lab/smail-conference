# Skill map

Read this to know which skills go together and which agent already has which. Goal: every task uses the skills that fit it, even when the model is weak. Why: a weaker model forgets, so the setup does not depend on remembering.

## Task to skills

Read the first column's skill, then the "also read" ones. Load only what matches, never all. If none matches, say so in the reply. Rows marked "later" apply once the repo has a backend, or once the matching need exists. Until then they are a reference.

| The task touches | Read | Also read |
|---|---|---|
| A bug | `testing`, `bug-cases.md` (in `team-operations`) | `pr-quality`, the skill of the area the bug is in |
| A page, a component, styles, design tokens, motion, the language button, Arabic text | `frontend-and-design-tokens` | `structure`, `smail-design`, `typescript-clean-code`, `writing-style` |
| How a page or figure should look | `smail-design` | `frontend-and-design-tokens`, `ui-ux-foundations` (global) |
| Where a file goes, how it is named | `structure` | `typescript-clean-code` |
| React and TypeScript style, types | `typescript-clean-code` | `structure`, `testing` |
| Writing or fixing tests or `tools/check_site.py` | `testing` | `typescript-clean-code`, `pull-request` |
| A dependency or version bump, a font, an outside host, a workflow | `supply-chain` | `security`, `guardrails` |
| CSP, links, forms, headers, secrets | `security` | `guardrails`, `supply-chain` |
| Slow pages, image size, bundle size, load time | `performance` | `frontend-and-design-tokens` |
| A metric or analytics | `adding-metrics` (later) | `security`, `guardrails` (a new service is ask-first) |
| Queries, server code, data shapes | `backend-and-data` (later) | `security`, `caching-and-redis`, `database-changes` |
| A database or a migration | `database-changes` (later) | `backend-and-data`, `testing`, `guardrails` |
| A cache or rate limits | `caching-and-redis` (later) | `backend-and-data`, `security` |
| A model call or an AI feature (needs the owner first) | `ai-app-structure`, `ai-through-privacy` | `security`, `testing` |
| Dev server, ports, env files, fake data | `dev-environment` | `guardrails` |
| Commit, branch, pull request, or a request to review one | `pull-request`, `pr-quality` | `testing`, `writing-style`, `security` |
| Text you write (docs, issues, PRs, site copy) | `writing-style` | `smail-doc`, `pull-request` for commit and PR text |
| A README, an ADR, a CHANGELOG entry, a doc page | `smail-doc` | `writing-style` |
| A gated step, a vacant owner role, a handoff, "is this done" | `team-operations` | `guardrails` |
| A rule blocks you | `guardrails` | `team-operations` |
| A new person joins (run by hand with `/onboarding`, it cannot be preloaded) | `onboarding` | `team-operations`, `dev-environment` |

Global skills that may help: `tdd`, `pr-reviewer`, `pr-security-gate`, `ui-ux-foundations`, `anti-ui-slop`, `unslop`, `humanizer`, `apple-design`, `typed-service-contracts`, `agent-team`. Project rules win over them.

## What each agent already has

Listed in the `skills:` line of its file, so the full text is loaded at startup. The rest it reads from the table above when the task matches.

| Agent | Loaded at startup | Reads when it matches |
|---|---|---|
| `chief` | nothing. The default agent does not get `skills:` | opens this map before its first handoff, then names the skills in the handoff (below) |
| `engineering` | `guardrails`, `structure`, `typescript-clean-code`, `testing` (the core every code task needs, kept small because every turn re-reads it) | `pull-request` and `pr-quality` before a commit or PR, `team-operations` before a gated step or handoff, `writing-style` before any text, then `frontend-and-design-tokens`, `smail-design`, `smail-doc`, `security`, `supply-chain`, `dev-environment`, and the "later" skills when their need exists |
| `checker` | `team-operations`, `guardrails`, `testing`, `pull-request`, `pr-quality` | the skills the work should have used |
| `misc` | `writing-style` | any skill, to answer a question about it |

The `skills:` line works for subagents. It does not work for the chief, so the chief's file tells it to open this map itself. Re-test this after a tool upgrade.

## The chief names the skills

In every handoff the chief writes a "Skills to read" line, taken from the table above. The agent does not have to guess. If no row matches the task, the chief writes "none match" and says why.

## How it is checked

1. **Preload:** the `skills:` line puts the core skills in front of the agent before its first step.
2. **Handoff:** the chief's "Skills to read" line.
3. **Reply:** `engineering` names the skills it read in its reply (`AGENTS.md`).
4. **Checker:** compares the skills named with the table. A reply that names none, or misses one that clearly matches, is a FAIL. The FIX line names the missing skill.
5. **Links:** each skill ends with a "See also" list that points to the skills it works with, so reading one leads to the others.

A missing or renamed skill in a `skills:` line is skipped without a visible error. When a skill is renamed or removed, change its name in this map, the agent files and the "See also" lists in the same pull request.
