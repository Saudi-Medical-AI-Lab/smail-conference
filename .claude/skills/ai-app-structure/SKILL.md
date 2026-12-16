---
name: ai-app-structure
description: "Use when reading, reviewing or planning code that calls a language model: where the code lives, prompts, limits, cost, failure, tests."
---

# Structure for code that calls a model

Applies once this repo has a backend. Until then it is a reference.

A new model call, prompt or tool needs the owner's approval first. Every call goes through the privacy gateway: read `ai-through-privacy`. This skill says how to lay out the code and how to review it.

## Where the code lives

| Part | Rule |
|---|---|
| Model call | One module talks to the gateway. Timeouts, limits and token counting live there and nowhere else. Changing the model touches one file |
| One function per task | Each task (for example "summarize a call for papers") is one function with a typed input and a typed output. No model call inside a page or a route handler |
| Prompts | Prompts are files or plain functions that return text, with a version. No prompt text inside handlers |
| Output | The reply is untrusted input. Validate it against a schema before use. Never run it as code, put it in a query, or render it as raw HTML |
| Tests | Tests use a fake client that returns fixed replies. No network in tests. Cover the happy path, an empty result, bad output and a refusal |

## Limits and cost

- Every call has a token limit, a time limit and a cost estimate. Log the count per call.
- Every person-facing route that triggers a call has a rate limit (see `caching-and-redis`).
- Send less: only the fields the task needs, capped list sizes, no old turns that do not matter.
- Put the stable part of a prompt first and the changing part last.
- Use a cheaper model for simple steps.

## When it fails

- The model is down, slow, or returns nonsense: the page shows a plain message in English and Arabic and offers the normal way to do the task.
- The log holds counts and ids only: which prompt version, how many tokens, how long, which error type. No request or reply text.
- No retry to another route. No silent fallback.

## Security rules

1. **Prompt injection is expected.** Anything the model reads (a paper, an email, a web page, a database row) can contain instructions. Treat it as data. Telling the model to ignore injections does not work. Limit what it can do instead.
2. **Fewest powers.** Give the model the fewest tools and the narrowest scope. A write is a proposal that a person confirms.
3. **Sensitive data.** Follow `ai-through-privacy`. System prompts hold no secrets, because they can leak.
4. **Answers about data** come from a real source and say which. If there is nothing, say so.

## Keep the structure light

Every rule, tool or check you add costs money and time. Before you add a prompt line, a tool, a reviewer step or a sub-agent, name the failure it fixes, and measure with and without it.

- Give the goal, the reason and when it is done, not a fixed list of steps.
- No "double-check your work" lines, no shouting words (MUST, CRITICAL), no scripted reasoning.
- One completion check at the end of a task, not one after every step.
- Prefer a few general tools over many narrow ones. Keep a narrow tool when it protects a boundary (permission, scope, a confirm step).
- Say the real time and token limits in the prompt, sized for the task.
- Re-check old structure when the model changes.

## When you add a model feature (after the owner agrees)

- [ ] One model module, one function per task, typed input and output
- [ ] Prompts in files, with a version
- [ ] Token, time, cost and rate limits
- [ ] Output validated, outside text treated as data
- [ ] Logs hold counts and ids only
- [ ] Fake client in tests, no network, failure path tested
- [ ] No personal data or unpublished paper text sent without written approval

## See also

- `ai-through-privacy`: the gateway rule
- `security`: untrusted text in prompts
- `testing`: test the parts around the model call
