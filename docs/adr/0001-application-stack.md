---
status: accepted
---
# Electron, TypeScript, React and SQLite

A Windows desktop app in one language. The financial engine is plain TypeScript, React draws the screens, and SQLite holds the data. The window has no server behind it and no network port.

**Constraints from the owner:** local-first, single user, offline, SQLite, no cloud backend, React + TypeScript preferred, a real desktop window. Architecture is judged first and career value separately. Java is not favoured because the owner wants to learn it.

## Comparison

| | Node / Electron | Rust / Tauri | Java / Spring Boot | Python / FastAPI |
|---|---|---|---|---|
| Complexity | **Low: one language** | High: a second, harder language | Medium: two languages and an API between them | Medium: same as Java |
| Real window | **Built in** | **Built in** | Installed browser page, or a second program inside Electron or Tauri | Same as Java |
| Packaging | Large: Electron 45.5.0 is 358 MB unpacked | **Smallest, uses Windows' WebView2** | Java runtime of about 51 MB plus the app | PyInstaller bundle |
| Performance | Enough | Best | Enough | Enough |
| Security | No port, but Chromium must be kept updated | **No port, permissions per command** | Local HTTP port to defend | Same as Java |
| Maintainability | One codebase, frequent Electron updates | Strong compiler, steep to learn | Stable, long support | Types checked only by extra tools |
| Financial correctness | Compiler-checked with our own types; gaps closed by rules (ADR 0006) | **Compiler-checked** | **Compiler-checked, decimals built in** | Decimals built in, weaker typing |
| Developer experience | **Best with React** | Slowest to learn | Good | Good |
| Pluggy | **Official SDK** | No official SDK | **Official SDK** | No official SDK |
| Brazilian fixed income | Equal | Equal | Equal | Equal |

The online demo didn't decide this: a looks-only demo is easy with any stack that uses React.

## Evidence

- The same CDI calculation over 2,507 real daily rates gave identical results to 16 places in four languages, in 0.03 to 3.5 ms. Exactness and speed don't decide.
- A throwaway Electron app passed these checks: isolated window without Node access, SQLite in strict mode, and a whole number above the limit of `number` crossing to the window intact. It opened in about 0.2 s. A real app will be slower.
- Actual Budget has the same shape: TypeScript, Electron, SQLite and Pluggy. Securo, Sure and Ghostfolio use PostgreSQL, Redis and containers because they are servers. Details in `docs/research/technical.md`.

## Career value, kept separate

Java, Spring, PostgreSQL and Docker appear together in Brazilian ads, and TypeScript, React and Node are also common. The search was small and had few internships. **This project won't show Java, Spring, PostgreSQL or Docker. That is the main cost of this decision**, and the owner accepted it.

## Rejected alternatives

- **Java/Spring Boot:** strong money types, but a server for one person on one computer, two languages, and either a browser window or a second program to start and stop.
- **JavaFX without Spring:** the most coherent Java desktop option. It gives up React and has fewer ready-made interface parts.
- **Rust/Tauri:** the best finished program, but the owner must be able to write and explain it, and Pluggy has no Rust SDK.
- **Python/FastAPI:** Java's shape with weaker types.
- **Next.js and Supabase:** made for online apps with accounts. Supabase also conflicts with local-first and SQLite.
- **Desktop app and self-hosted server together:** syncing them is the expensive part, and nothing needs it now.

## Self-hosting later

Out of scope, and kept possible by ADR 0002: the same engine can run inside a small Node server, in Docker, started with one command. It would need login and HTTPS, which section 4 and ADR 0009 don't cover, and the owner's approval. It would not sync with the desktop app; data would move by backup file.

## Consequences

Electron supports only its three latest major versions, with a new one every eight weeks, so upgrades are regular work. Unsigned Windows downloads show a warning.
