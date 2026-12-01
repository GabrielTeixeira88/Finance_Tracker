---
status: accepted
---
# No network port, and a locked-down window

There is no server, so nothing on the network can reach the app. The remaining risk is hostile content running inside the window, for example through a malicious description in an imported file. So the window gets as little power as possible.

- **The window has no Node access:** `contextIsolation` and `sandbox` on, `nodeIntegration` off. Checked in a throwaway app.
- **It loads only our own files,** through a custom `app://` address instead of `file://`, with a content security policy that blocks outside scripts and connections.
- **It can't navigate away, open windows or get permissions** such as camera or location.
- **The main process** checks the sender and shape of every message. The preload script exposes only the App API, never general access.
- **Electron's switches** that let the program run as plain Node or be debugged are turned off in the release.
- **Only the main process uses the internet,** and only for Pluggy, the Banco Central and the Tesouro.
- **One copy at a time,** so two windows never write to the same file.

| Option | For | Against |
|---|---|---|
| **Locked-down window, no port** | Follows Electron's security checklist | Rules to keep when Electron changes |
| Electron's defaults only | Less work | Leaves navigation, messages and release switches open |
| Local web server | Standard browser protections | A port that hostile websites can call |

**Consequences.** A program already running on your computer can still read the data file; that risk was accepted in Q13. Old Electron means old Chromium, so upgrades are security work. Each rule gets an automated test where possible.
