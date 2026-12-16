---
name: typescript-clean-code
description: "Use when writing or reviewing JavaScript in assets/js/ today, or TypeScript once it is added: clean code habits, strict types, errors, async."
---

# JavaScript and TypeScript clean code

Applies once this repo has a backend or adds TypeScript. Until then it is a reference. The habits in the first part apply today to `assets/js/`.

## Principles

| Principle | In practice |
|---|---|
| KISS | The simplest code that is correct |
| YAGNI | No option, parameter or file for a need that does not exist yet |
| DRY | One place for each rule. Wait for the third copy before you abstract |
| One job | A function does one thing. A file has one reason to change |
| Least surprise | Names say what the thing does. A function does not secretly write |

## Today: plain JavaScript in `assets/js/`

- Use `const` by default, `let` when it changes. Never `var`.
- No globals beyond what i18n needs. Wrap the rest in a module or a function.
- No inline handlers (`onclick="..."`). Attach listeners in the script. The CSP blocks inline scripts anyway.
- Small functions with early returns. More than two levels of nesting means split it.
- Name by meaning: `updateCountdown`, `applyLanguage`. No `data`, `temp`, `utils`.
- No silent `catch`. An error is shown to the caller or logged once. Never an empty catch.
- No dead code and no commented-out code. Delete what you replace.
- Comments say why (a trap, a constraint), not what.
- Text shown to people comes from `data-i18n` keys, in English and Arabic, not strings in code.
- Do not build HTML from untrusted text with `innerHTML`. Use `textContent`.
- A new library or script is ask-first (see `supply-chain`).

## When TypeScript is added

Adding TypeScript needs an ADR and the owner's yes. Then:

- `strict` is on, and `noUncheckedIndexedAccess`. Handle `undefined` from indexing.
- **No `any`.** Use `unknown` for outside data, then narrow with a schema or a type guard. No `as` to silence an error. `@ts-expect-error` only with a reason, and only in tests.
- **Types at the edges.** Parse input once where it enters (a form, a request, a file). Inside, trust the type.
- **Model states as unions** with a literal tag, not three optional fields. End a `switch` over a union with a `never` check.
- **Expected failures are values.** Return `{ ok: true, value }` or `{ ok: false, error }`. Throw only for bugs and impossible states.
- Prefer `readonly` and `as const` for fixed data. Derive types from schemas so type and validation cannot drift.
- Export the least. A function used in one file is not exported.
- Files are `kebab-case.ts`. Components are `PascalCase`. Functions are `camelCase`.
- Components draw. Rules live in plain functions beside them, with tests.

## Async and errors

- Run independent work together, not one `await` after another in a loop.
- No floating promises. Await it, or mark it `void` on purpose.
- Catch at a boundary (a handler, an event), turn the error into a message for a person, and log the detail once.

## Review checklist

- [ ] `const` and `let` only, no inline handlers, no stray globals
- [ ] No silent catch
- [ ] No `any`, no unexplained `as`, no `@ts-ignore` (TypeScript only)
- [ ] Outside data parsed once at the edge
- [ ] Shown text is in both languages
- [ ] No duplicated rule, no premature abstraction
- [ ] Old code, tests and docs for what you replaced are gone

## See also

- `structure`: where the file goes
- `testing`: types and tests catch the same bugs
- `security`: untrusted text and the CSP
