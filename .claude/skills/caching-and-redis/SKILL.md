---
name: caching-and-redis
description: "Use when adding a cache or a rate limit: what to cache, keys, expiry, invalidation, what must never be cached."
---

# Caching

Applies once this repo has a backend. Until then it is a reference.

Today the site is static files, so the only caching is the browser and the host's file cache. This skill is for a later backend. Which cache or store to use (an in-process map, a cache server, or a store like Redis) is chosen in the ADR for the backend, not here.

## What a cache is for

A cache holds a copy of something that is slow to build and safe to share. It also holds short-lived counters for rate limits. A page may be cached only if it looks the same for everyone and holds no personal data. Programme and news data can be cached. A person's submission, registration status or review is not.

Apply rate limits to anything a stranger can trigger again and again: login, password reset, registration, paper upload, public forms.

## Rules

1. **The cache is never the source of truth.** If it is down, the app still works. Caches fall back to the database. Rate limits fall back to a counter in memory, so a limit still holds on one server. A broken cache must not log people out or remove a limit.
2. **Every key has an expiry.** Nothing lives forever. Add about 10% random jitter to expiries set in bulk, so keys do not all expire in the same second.
3. **Key names are `prefix:area:id`.** Use a different prefix in development. Put the person's id in the key for anything personal, so one person's value can never reach another. For lists, include every filter and the page in the key.
4. **Hash anything personal in a key.** A rate limiter stores a hash of the email or IP, not the value.
5. **Never list all keys.** Use a scan with a pattern, not a command that walks the whole store.
6. **Do not cache** another person's data across people, anything that must be live, or anything you cannot rebuild.
7. **Invalidate on write.** When a write changes cached data, delete that key in the same action. A short expiry is the safety net, not the plan.
8. A cache holds no real personal data in tests or fixtures. Use synthetic data.

## Pattern: cache-aside

1. Read the key. If there is a value, return it.
2. If not, load from the database.
3. Store the result with an expiry, then return it.

If the cache cannot count (for a rate limit), treat that as "use the fallback", not as "allow everything".

## Other caches

- **Per request:** read the same thing once per request and share it.
- **HTTP headers** decide what a CDN or the browser may keep. Public pages that are the same for everyone may use a short `max-age` or `s-maxage`. Anything per person is `private, no-store`.
- **Static files** (CSS, JS, images) can be cached long if the file name changes when the content changes.

## Operating a cache

Read `operating-a-cache.md` when the cache is down, full or slow.

## See also

- `backend-and-data`: what is being cached
- `security`: what must never be cached or shared
- `performance`: measure before you add a cache
- `dev-environment`: running a cache locally
