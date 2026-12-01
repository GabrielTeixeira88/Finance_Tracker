---
status: accepted
---
# Pluggy behind an interface, polled, without its widget

Electron's main process calls Pluggy when you ask, with Pluggy's official Node SDK. The window never sees the credentials. They stay in a `.env` file: the project's uncommitted one during development, and one in the app's data folder once installed. Sandbox connections are created through the API with Pluggy's published test login; a real connection is made in MeuPluggy and its item ID pasted into the app, the same way Actual does it.

| Option | For | Against |
|---|---|---|
| **Polling, item ID pasted** | No public address needed; no external script | One manual step |
| Webhooks | Automatic updates | Needs a public address for a local app |
| Connect widget | Smoother connection | Loads a third-party script next to your finances |

**Consequences.** Pluggy says credentials should stay on a server. Here the "server" is your own computer and your own credentials, so they must never ship inside the installer; a release check looks for them. Client secrets expire after 180 days, and the app says so instead of failing without a reason. Items are recognised by `providerId`, then Pluggy's `id`, then the fingerprint (R5). Disconnecting calls `DELETE /items/{id}`, which Pluggy documents as permanent. Real use depends on MeuPluggy remaining free (Q9). Tests use invented messy files, since the sandbox won't show every fault. **Unconfirmed:** whether the sandbox works after the 15-day trial, so the import must also be testable from saved sandbox-shaped files.
