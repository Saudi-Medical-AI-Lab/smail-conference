# Changelog

Dates are in ISO format.

## Unreleased

- New design: warm paper and ink, IBM Plex Sans and IBM Plex Sans Arabic (self-hosted), a margin-note layout, plain rectangular buttons. Bootstrap, bootstrap-icons, Google Fonts and every other outside host are removed.
- One folder per page (`/program/`, `/papers/`, `/registration/`, `/attend/`, `/organizers/`, `/sponsors/`, `/news/`). 12 pages are merged into 8. Old `.html` addresses are gone.
- The conference is one day, proposed for 28 September 2027 in Riyadh. Dates live only in `content/dates.json`. The two-day February dates and the open-access wording are removed.
- Name is Specialized Medical AI Lab and contact is admin@smail.org.sa.
- `make check` now also compares the header and footer across pages, dates with `content/dates.json`, English text with its string, and the CSP rules.

- The conference site moves out of the main SMAIL website repo into its own repo, for conference.smail.org.sa. Pages are unchanged. Assets are now under `assets/`.
- Added the site check (`make check`), the repo rules (`AGENTS.md`), the skills and the agent seats in `.claude/`.
