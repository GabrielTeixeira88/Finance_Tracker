---
status: accepted
---
# Windows installer, with a looks-only online demo

| Need | Choice | Alternatives rejected |
|---|---|---|
| Your real use | Windows installer on GitHub Releases | Microsoft Store: review and an account |
| A recruiter trying it | **The same installer, opening fictional data with no setup** | Docker: no reason for a desktop app |
| A recruiter just looking | Static page on GitHub Pages with ready-made answers (first to cut) | A hosted server: cost, upkeep and an attack surface |

The demo's answers are generated in CI by the real engine from the fictional data, so they can't drift from the app. The date is frozen, visitors can't save, and numbers open; buttons that would change data say they are disabled in the demo. Q15 asks for a review stop in the tour: the installed app does it fully, and the page only shows it.

**Replaces part of Q17:** "the tour works from one command on a clean machine" becomes "the tour works on a clean machine after running the Windows installer, with fictional data and no setup". Accepted by the owner.

**Consequences.** Without a paid signing certificate, Windows warns before running the installer and Smart App Control may block it, so the README explains this and gives a checksum. There is no automatic update: it would contact a server by itself. New versions are downloaded by hand, and each upgrade takes a backup first. The installer tool is chosen in phase 8.
