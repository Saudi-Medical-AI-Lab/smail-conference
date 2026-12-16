---
name: typescript-clean-code
description: "Use when writing or reviewing React and TypeScript in src/: strict types, no any, components and hooks, server-render safety, errors, async."
---

# React and TypeScript clean code

For all code in `src/`, `vite.config.ts` and `tools/prerender.mjs`. The site is React 19 and TypeScript in `strict` mode.

## Principles

| Principle | In practice |
|---|---|
| KISS | The simplest code that is correct |
| YAGNI | No option, prop or file for a need that does not exist yet |
| DRY | One place for each rule. Wait for the third copy before you abstract |
| One job | A function does one thing. A component has one reason to change |
| Least surprise | Names say what the thing does. A function does not secretly write |

## TypeScript

- `strict` is on, and `noUncheckedIndexedAccess`. Handle `undefined` from indexing.
- **No `any`.** Use `unknown` for outside data, then narrow with a type guard. No `as` to silence an error. `@ts-expect-error` only with a reason, and only in tests. eslint runs `typescript-eslint` strict, so it fails on these.
- **Types at the edges.** Parse input once where it enters. Inside, trust the type.
- **Model states as unions** with a literal tag, not three optional fields. End a `switch` over a union with a `never` check.
- **Derive types from the data:** `PageId` comes from `PAGES`, `Copy` from the English content, so type and data cannot drift. Prefer `readonly` and `as const` for fixed data.
- Export the least. A function used in one file is not exported.
- Files are `kebab-case.ts`. Components and their files are `PascalCase.tsx`. Functions and hooks are `camelCase`, hooks start with `use`.
- Use `const` by default, `let` when it changes. Never `var`.

## React

- **Components draw, functions decide.** Rules live in plain functions in `src/lib` with tests. A component takes props, reads text with `useCopy()` and the language with `useLang()`, and returns markup.
- **Function components only,** one component per file unless the second is tiny and private.
- **Text never lives in a component.** It comes from `src/content/` in both languages. A date comes from `formatDate` or a `{date:...}` token (`Rich`).
- **Server render must work.** Every page is rendered by `react-dom/server` at build time, so no `window`, `document` or `localStorage` in the render path. Read them in an effect, or through `useSyncExternalStore` with a server snapshot (see `Countdown`). Output must be the same on the server and the first client render.
- **Hooks follow the rules** (`eslint-plugin-react-hooks` is on). No effect for something you can compute in render. No state copied from props.
- **Lists have a stable `key`,** not the index, unless the list never changes.
- **No `dangerouslySetInnerHTML`.** Use `Rich` for links and bold in strings (`security`).
- **Accessible by default:** real `button`, `a`, `h1` to `h3`, a label on every icon-only control.
- **Style with Tailwind tokens** and logical utilities (`frontend-and-design-tokens`). No inline `style` for a fixed look, only for computed values.
- **Small:** about 300 lines per file, about 40 per function, two levels of nesting at most.
- No silent `catch`. No dead code, no commented-out code, no `TODO`. Delete what you replace.
- Comments say why (a trap, a constraint), not what.
- A new dependency is ask-first (see `supply-chain`).

## Async and errors

- Run independent work together, not one `await` after another in a loop.
- No floating promises. Await it, or mark it `void` on purpose.
- Catch at a boundary (a handler, an event), turn the error into a message for a person, and log the detail once.

## Review checklist

- [ ] `tsc` and `npm run lint` pass: no `any`, no unexplained `as`, no `@ts-ignore`
- [ ] No silent catch
- [ ] Nothing browser-only runs during the server render
- [ ] Outside data parsed once at the edge
- [ ] Shown text is in `src/content/` in both languages
- [ ] No duplicated rule, no premature abstraction
- [ ] Old code, tests and docs for what you replaced are gone

## See also

- `structure`: where the file goes
- `testing`: types and tests catch the same bugs
- `security`: untrusted text and the CSP
