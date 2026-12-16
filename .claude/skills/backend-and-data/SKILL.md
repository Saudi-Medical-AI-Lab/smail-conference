---
name: backend-and-data
description: "Use when writing a query, a server endpoint or a service for submissions, registration, scholarships or reviewers: access rules, input checks, query speed, personal data, retries."
---

# Backend and data

Applies once this repo has a backend. Until then it is a reference.

Today the site is static: no server, no database, no form handler. A backend may come later for paper submissions, registration, scholarship applications and reviewer assignments. Those hold personal data, so the rules below matter more than the stack. The stack is chosen in an ADR first (see "Decide first").

## Access rules

Know who may read and write before you write a query.

- **Every read and write is scoped.** A person sees only their own submission, registration or application. A reviewer sees only the papers assigned to them. Organizers see more, by role. Put the scope filter in every query, not only in the page.
- **Check the role on the server** before a write. A hidden button is not a check.
- **Public endpoints** have no signed-in person. The boundary there is validation: check every input and expose nothing else about the database.
- Any endpoint that a stranger can call again and again (login, forms, uploads) gets a rate limit. See `caching-and-redis`.

## Where queries live

- Reads in one place per feature, writes in another. Pages and handlers do not build queries inline.
- Map rows to the shapes the app uses in one mapper, so database column names stop at the edge.
- Every function that returns rows takes the scope it needs and applies it.

## Input at every boundary

- Forms, request bodies, query strings and URL ids are untrusted. Validate them once, at the edge, with one schema per input. Inside the code, trust the validated type.
- Rows from the database go through a mapper. Do not cast and hope.
- Set a maximum for every string, list and uploaded file.
- Never send a raw database message to the browser.

## Query speed checklist

For every new query and every list:

1. **Name the columns.** No `select *`.
2. **Page it.** Every list has a limit. For long or growing lists prefer keyset paging (a cursor made of the sort value and the id) over large offsets, which read and throw away every skipped row.
3. **Order explicitly, with a tiebreak.** Sort by a column, then by the id, so two rows with the same value always come in the same order and paging never skips or repeats a row.
4. **No query in a loop (N+1).** Fetch many at once with an `in` list or a join, then group in code.
5. **Filter and sort on indexed columns.** Look at the filter and the order. If the table will be large, a matching index should exist. An index costs on every write, so add one for a real query. Foreign key columns get an index (see `database-changes`).
6. **Count carefully.** Exact counts on big tables are slow. Show "50+" when an exact number is not needed.
7. **Run independent reads in parallel,** not one after the other.
8. **Measure.** For a slow query, ask the database for its plan and look for a full scan on a large table. Keep the before and after number in the pull request.
9. **Read the same thing once per request.**

## Personal data

Authors, attendees, reviewers and applicants are people. Saudi PDPL applies.

- **Store the minimum.** If a field has no use, do not ask for it and do not keep it.
- **Per table of people, write down two things:** how long we keep it, and how a person's rows are erased on request. If you cannot answer both, the table is not ready.
- Reviewer and applicant records are private by default. Reviewer names are not shown to authors.
- Real personal data never goes into git, logs, tests, fixtures, comments or chat. Test data is synthetic.
- Logs hold ids and counts, never names, emails or paper text.

## Writes that can repeat

- **Make writes idempotent.** A person who double-clicks Submit, or a browser that retries, must not create two registrations. Use a unique constraint plus an upsert, or an idempotency key.
- **Same call twice, same result.** Test it.
- **Same call at the same time.** Two requests at once must not break a rule (two reviewers taking the last slot, two payments for one seat). Put the rule in the database as a constraint or take a lock; do not rely on a check in code.
- Do several related writes in one transaction. A half-finished write is a bug.

## Errors

Expected failures (not found, not allowed, bad input) return a plain result the page can show, in English and Arabic. Unexpected ones are logged on the server without personal data and show a short generic message.

## Decide first

Before any backend code, the owner and the team write an ADR in `docs/decisions/` that answers:

- [ ] Where does it run, and who hosts it?
- [ ] What personal data does it hold, and for how long?
- [ ] How do people log in (authors, reviewers, organizers)?
- [ ] How is a person's data erased on request? Attendee and author data is personal data and Saudi PDPL applies. Ask the owner, and the supervisor through the owner.
- [ ] What stack and which dependencies? Name them here, because other skills only say "the database" and "the server".

Any hosting, new service or new dependency is ask-first. Hosted systems are the owner's (see `guardrails`).

## See also

- `database-changes`: before a new table, column or migration
- `caching-and-redis`: before you cache a result
- `security`: access checks and secrets
- `performance`: when a query or page is slow
- `testing`: logic with rules gets a test
