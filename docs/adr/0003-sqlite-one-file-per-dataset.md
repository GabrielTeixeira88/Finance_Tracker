---
status: accepted
---
# SQLite, with one file per dataset

The data belongs to one person on one machine, and real, demo and sandbox must never mix (Q9). With SQLite, each dataset is a separate file, nothing needs installing, and a backup is one file.

| Option | For | Against |
|---|---|---|
| **SQLite** | No server; a dataset and a backup are each one file | No decimal type; looser typing by default; single writer |
| PostgreSQL | Strong types, `NUMERIC`, very common in jobs | A server to install, secure, back up and upgrade on your own computer |

**Consequences.** We compensate for SQLite's typing: STRICT tables, CHECK constraints, foreign keys on for every connection (tested), and money as integers (ADR 0006). Backups use `VACUUM INTO`, never a raw file copy, and are verified by opening them. The database must not live in a cloud-synced folder. The main thing given up is PostgreSQL experience on the CV.
