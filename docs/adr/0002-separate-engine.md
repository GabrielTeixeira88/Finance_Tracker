---
status: accepted
---
# One app with a separate engine

The engine (money, Free Money, installments, lots, taxes) is plain TypeScript. It knows nothing about Electron, React, SQL or Pluggy. Those sit around it and depend on it, never the reverse.

```
React screens -> App API -> engine <- SQLite, Pluggy, rates, files
                    |
     desktop: Electron messages    demo: ready-made answers
```

The screens reach everything through one interface, the **App API**. Every call is asynchronous and carries plain data only. The desktop and the demo are two versions of it, and a self-hosted server could be a third.

| Option | For | Against |
|---|---|---|
| **Separate engine, one App API** | Rules tested in milliseconds; desktop and demo share the screens | Some code to translate between layers |
| Logic inside React components | Least code | Hard to test; the demo would duplicate rules |
| Separate services | None for one user | Complexity with no benefit |

**Consequences.** Lint rules fail the build if the engine imports Electron, React or the database, or if a screen bypasses the App API. "Today" is passed in, never read from the clock inside the engine, which makes the frozen demo date (Q15) and known-answer tests possible.
