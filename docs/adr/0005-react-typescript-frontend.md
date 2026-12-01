---
status: accepted
---
# Plain React and TypeScript, built with Vite

The interface needs keyboard entry in under 10 seconds, batch review with undo, and numbers that open into their calculation. The same screens run in the desktop app and the online demo.

| Option | For | Against |
|---|---|---|
| **React + TypeScript + Vite** | Suits rich interaction; the owner knows a little React | Build tools to understand |
| Next.js | Popular | Its server and page features go unused in a local app |
| Angular | Complete framework | More concepts to learn for a small app |

**Consequences.** The owner must be able to explain all of it, so the frontend stays plain: function components, built-in hooks and no state library. Any further frontend library needs a reason and the owner's approval. Money reaches the screens as text, and screens format it but never calculate with it. All interface text lives in two language files, and a missing translation fails CI (Q14).
