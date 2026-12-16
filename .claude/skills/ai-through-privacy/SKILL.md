---
name: ai-through-privacy
description: "Use when adding, changing or reviewing any call to a language model or embedding provider: every call goes through the MawHub privacy gateway, with owner approval first."
---

# Every model call goes through the privacy gateway

Applies once this repo has a backend. Until then it is a reference.

No code in this repo talks to a model provider directly. Every model call goes through the MawHub privacy gateway, one hop in front of the provider. The gateway swaps names, emails and phone numbers for tags and restores them in the reply. Read `ai-app-structure` too.

Today there is no model call in this repo and none is decided. Possible uses, as examples only: help for reviewers, search over the program, translation checks. None is approved.

## Rules

1. **Owner approval first.** A new model call, prompt or tool needs the owner's yes before you write it. Ask in the ticket.
2. **Gateway only.** No direct provider URL, no provider SDK, no provider key in this repo. The only secrets here are the gateway address and the token the owner gives, kept in the environment and never in git.
3. **No fallback.** If the gateway is down or refuses, show a plain message. Do not retry another route. Turn off client retries that would go around it.
4. **Send the minimum.** Only the fields the task needs. No keys, tokens or internal notes in a prompt.
5. **Never send** author, attendee, reviewer, speaker or sponsor personal data, or unpublished paper text, unless the owner approves in writing for that exact use. Real data is never used in tests or examples.
6. **Log counts and ids only.** No request text, no reply text, no names.
7. **No images, audio or files.** Extract text on our side first, and only text the rules above allow.
8. **Redacted text is never cached across people.**
9. A refusal from the gateway shows a plain sentence in English and Arabic. It is not retried.

## Adding a call

1. Ask the owner. Say what the call is for, what data goes in, and what it costs per call.
2. Check that the gateway supports the route and has a profile for the task. If it has none, the profile is added in the gateway repo, not here.
3. Put the call in the one model module (see `ai-app-structure`).
4. Test with a fake client and synthetic data. Have a person read some real output before release.
5. Document the new environment variables in `.env.example` (names only, no values).

## Red flags

- A provider host name, or a `/chat/completions` path, anywhere in the source.
- A catch block that calls another route when the gateway fails.
- A prompt built from a database row about a person.
- Paper text in a prompt before the paper is public.
- A provider key in any env file or doc.

## See also

- `ai-app-structure`: where the call sits in the code
- `security`: secrets and untrusted input
- `guardrails`: what no agent may do
