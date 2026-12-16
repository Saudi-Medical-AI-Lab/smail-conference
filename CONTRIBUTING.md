# Contributing

Thank you for helping with the SMAIL conference site. Fixes are welcome.

## Good first changes

- Fix a typo or a broken link.
- Improve the Arabic text.
- Fix how a page looks on a phone.
- Make a page easier to read or use.

## How to change something

1. Fork the repo and make a branch: `yourname/SC-12-few-words`.
2. Install and run the site (Node 22): `make setup`, then `make dev`, then open http://localhost:5173.
3. Open the pages you changed in English and Arabic, on a wide screen and on a phone.
4. Run `make check`.
5. Open a draft pull request and say what you changed and why. The owner merges it by squash after the `check` workflow passes.

## Rules

- Every text change is made in both English and Arabic (`src/content/en/` and `src/content/ar/`). Arabic is formal Modern Standard Arabic.
- Write only what a visitor needs. No internal process words in page text.
- Dates are written only in `src/content/dates.json`. Dates, fees, deadlines, speakers and sponsors come from the organizing committee through the owner. Dates show as "Subject to change" until the committee confirms them.
- Never add a person's name, photo or details without their permission. A photo also needs its source recorded in `src/content/people.ts`.
- Never add secrets, tokens or private emails. Test data is invented.
- Add a dependency, a font or an outside host only after the owner agrees (see `.claude/skills/supply-chain/SKILL.md`). Versions are pinned exactly.
- Be kind. See the [code of conduct](CODE_OF_CONDUCT.md).

By contributing you agree that your code is licensed under the MIT License (`LICENSE`). The SMAIL name, logos and written content are not covered (`NOTICE`).
