# Contributing

Thank you for helping with the SMAIL conference site. Fixes are welcome.

## Good first changes

- Fix a typo or a broken link.
- Improve the Arabic text.
- Fix how a page looks on a phone.
- Make a page easier to read or use.

## How to change something

1. Fork the repo and make a branch: `yourname/SC-12-few-words`.
2. Run the site: `make dev`, then open http://localhost:8000.
3. Open the pages you changed in English and Arabic, on a wide screen and on a phone.
4. Run `make check`.
5. Open a draft pull request and say what you changed and why.

## Rules

- Every text change is made in both English and Arabic (`assets/js/strings/`).
- Dates are written only in `content/dates.json`. Dates, fees, deadlines, speakers and sponsors come from the organizing committee through the owner. Dates stay "proposed" until the committee confirms them.
- Never add a person's name, photo or details without their permission.
- Never add secrets, tokens or private emails. Test data is invented.
- Add a script, a font or a CDN link only after the owner agrees (see `.claude/skills/supply-chain/SKILL.md`).
- Be kind. See the [code of conduct](CODE_OF_CONDUCT.md).

By contributing you agree that your code is licensed under the MIT License (`LICENSE`). The SMAIL name, logos and written content are not covered (`NOTICE`).
