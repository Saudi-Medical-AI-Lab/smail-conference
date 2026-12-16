---
name: adding-metrics
description: "Use when adding or changing a feature, an endpoint or a background step on a backend: count and time it, without putting a person's text in a label."
---

# Metrics for features

Applies once this repo has a backend. Until then it is a reference.

Today a static site has no process to measure. When a backend exists, each feature (submit a paper, register, apply for a scholarship, assign a reviewer) adds a count and a timing in the same change. Which tool collects and shows them is chosen in the ADR for the backend.

## Rules

1. **Counts and timings only.** A metric says how many and how long. It never holds a person's name, email, phone, id, paper title, search word or error text.
2. **Labels are a short closed list.** A label value comes from our own code (an outcome like `ok` or `rejected`, a feature name, a route pattern). Never from user input or an id. A value outside the list is recorded as `other`, so a mistake cannot leak, but fix it.
3. **Low cardinality.** A label with thousands of values makes the system slow and costly. If it can grow with the number of people or papers, it is not a label.
4. **Name pattern.** `conference_<feature>_<what>_<unit>`. Counters end `_total`. Durations are in seconds and end `_seconds`. Names are lowercase with underscores.
5. **Define it in one place.** One file lists every metric, its labels and its helpers. Code calls the helper. Nobody makes a metric inline.
6. **Counting must never break a request.** The helper catches its own errors. Do not put a metric call where a throw would change the answer.
7. **Test it.** Check the count before and after an action, and that no personal text shows in the output.
8. **Restarts reset counters.** That is normal. If the app ever runs as more than one process behind one address, add a process label or an aggregator first, or you will see only one process.
9. A metrics endpoint is not public. It needs a token, or it is on a private network.

## Red flags

- A label built from a variable that holds user input or an id.
- A new endpoint or feature with no count and no timing.
- A log line for something that went wrong without failing the request, with no counted warning next to it.

## See also

- `backend-and-data`: where the code you measure lives
- `caching-and-redis`: cache hit and miss counts
- `performance`: measure before and after
- `testing`: a metric that is wrong is a bug, test it
