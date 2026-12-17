# ADR-005: Search, link previews and AI assistants

Status: accepted, 2026-12-17.

## Context

A conference site is found by search, shared in chat and read by AI assistants. The pages were pre-rendered but had no icons, no preview image, no structured data and no guide for assistants.

## Decision

Everything is written into the pre-rendered HTML at build, from the same content and dates as the pages. Nothing is typed twice.

- **Icons.** Made from the logo: `favicon.ico`, a 32 px PNG, an Apple touch icon, 192 and 512 px app icons, a maskable icon and `site.webmanifest`.
- **Link preview.** Open Graph and X card tags on every page. Two fixed images, one per language, 1200 by 630. They show no date, because dates live only in `src/content/dates.json`.
- **Search.** A canonical link, `hreflang` links with `x-default`, a sitemap with language alternates, and `noindex` on the 404 page.
- **Structured data.** JSON-LD built by `src/lib/seo.ts`: Organization, WebSite and Event on the home page, BreadcrumbList on inner pages, FAQPage on the Attend page (its questions are visible on the page). The Event uses the proposed date and Riyadh only, with no venue until it is confirmed.
- **AI assistants.** `llms.txt` lists the pages and their descriptions in both languages.
- **Security contact.** `security.txt` at the root (the RFC 9116 location besides `/.well-known/`, which the Pages upload skips as a hidden folder), written at build so its expiry date never goes stale.
- **CSP.** Unchanged. A JSON-LD block is data, not code, so `script-src 'self'` does not block it. `check_site.py` allows an inline script only of type `application/ld+json`, and requires that it parses.
- **Checks.** `tools/check_seo.py` fails the build if a page lacks a tag, a link, an icon or valid JSON-LD, if the preview image is not 1200 by 630, or if a root file is missing.

## Consequences

- When a page title, description or date changes, the tags, JSON-LD, sitemap and `llms.txt` follow, with no second edit. The two preview images change only when the conference title changes.
- The Event data says the conference is scheduled on the proposed date. The pages still say "Subject to change". When the dates are confirmed, only `dates.json` and its status change.
- Search ranking is not guaranteed by any of this. It gives search engines and assistants clean, consistent facts.
