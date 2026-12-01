---
status: accepted
---
# Known answers first, then properties, then the real app

| Level | Tool | Proves |
|---|---|---|
| Known answers | Vitest | Each calculation, against official sources or hand-worked cases |
| Properties | fast-check | Rules that always hold: both Free Money equations agree every day, installments add up, importing twice changes nothing |
| Types | TypeScript | Code that mixes money and rates doesn't compile; tests keep examples that must fail |
| Boundaries | ESLint | Engine stays separate, no `any`, no floating point in the engine |
| Persistence | Real SQLite files | Migrations, constraints, backup and restore |
| Whole app | Playwright | The tour, keyboard entry, both languages, accessibility checks |

| Option | For | Against |
|---|---|---|
| **Vitest + fast-check** | Vitest shares Vite's setup; fast-check shrinks a failure to its simplest case | Two libraries to learn |
| Node's test runner | Nothing to install | Less convenient with React and TypeScript |
| Examples only | Simplest | Misses cases nobody thought of |

**Consequences.** Playwright's Electron support is marked experimental, so the whole-app tests run mostly against the screens in a browser, with a small set in the real app. Tests run on the Node version inside Electron. Mutation testing is worth trying in phase 8 as evidence for `experiment/metrics.md`.
