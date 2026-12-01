---
status: accepted
---
# Hand-written SQL with Node's built-in SQLite

SQL is written by hand through `node:sqlite`, which comes inside Electron. Schema changes are numbered SQL files applied in order inside a transaction, after a backup. SQLite's own `user_version` records the last one applied.

| Option | For | Against |
|---|---|---|
| **`node:sqlite`** | Nothing to install or compile; tested inside Electron 45.5.0 | Release candidate in Node 24, so its API may still change |
| better-sqlite3 | Mature; used by Actual | Compiled code that must be rebuilt for each Electron upgrade |
| Prisma, Drizzle, Kysely | Less SQL, typed queries | Another tool to learn and explain |

All database code sits in one module, so switching to better-sqlite3 touches one place.

**Data is validated three times, for different reasons:** its shape where it enters (App API, Pluggy, files) with Zod, business rules in the engine's constructors, and integrity in the database.

**Consequences.** SQLite returns numbers as `number` unless told otherwise, so every money query reads `bigint`, and a test proves it. STRICT tables reject text and fractions in an INTEGER column, but accept `2.0`; the engine's types are what stop that. The owner gives up ORM practice in this project.
