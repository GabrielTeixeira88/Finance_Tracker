---
status: accepted
---
# Rates from official sources, tax rules as dated data

CDI and Selic come from the Banco Central's public API and Tesouro prices from Tesouro Transparente, both saved locally. CDB/RDB lots accrue daily with B3's formula. Tesouro Selic uses the official daily **sell** price, because that is what a redemption pays. IR and IOF are tables with validity dates, not constants.

| Option | For | Against |
|---|---|---|
| **Calculate from official rates** | Explainable, offline, any date | We own the correctness |
| Use the bank's values (Pluggy) | Less code | Can't be opened; needs a connection (R10b) |
| A paid market-data API | Broad coverage | Cost, credentials, a third party |

**Consequences.** A day without a published rate is treated as a non-business day only if a later rate exists; otherwise the value is dated to the last known day (Q8). IOF is taken before IR. Tesouro Direto redeems the oldest lot first; a CDB redeems the lot you choose. Custody above R$ 10,000 of Tesouro Selic appears as its own line. The Tesouro data needs ODbL attribution.
