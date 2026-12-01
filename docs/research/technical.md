# Technical research

2026-11-30. Facts behind the ADRs in `docs/adr/`. Each fact names its source. Versions change, so phase 8 pins them.

## 1. Fixed-income rules

| Fact | Source | Confidence |
|---|---|---|
| IR: 22.5% to 180 days, 20% to 360, 17.5% to 720, 15% above, counted from the application date | [Lei 11.033/2004, art. 1](https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm) | High |
| MP 1.303/2025 (flat 17.5%) is marked "Vigência encerrada" there; no later law found | Same page; news searches | High for the MP; medium that nothing newer exists |
| IOF: 1% a day of the redemption value, limited to a share of the yield: 96% on day 1, 93, 90, ... 3% on day 29, 0 from day 30 | [Decreto 6.306/2007, art. 32 and Anexo](https://planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/D6306compilado.htm), table read literally | High |
| IOF comes off before IR: the base is the positive difference between the value "líquida do IOF" and the amount invested | [Receita's IRRF manual, 2018](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/irrf/mafon-2018.pdf) | High, but an old edition |
| Daily CDI is series 12 and daily Selic is series 11, in % a day, free and without a key; at most 10 years per request | [BCB SGS API](https://api.bcb.gov.br/dados/serie/bcdata.sgs.12/dados/ultimos/3?formato=json), called directly | High |
| Holidays have no rate (20/11/2026 is missing), so the series itself tells which past days are business days | Same | High |
| CDB/RDB at a % of CDI: TDI rounded to 8 places; each daily factor and running product truncated to 16; final factor rounded to 8; unit interest truncated to 8; interest in reais truncated to centavos | [B3 formula book, 2021](https://www.b3.com.br:443/data/files/7D/A3/B2/BB/2054A710D25F12A7AC094EA8/CDBs-DIs-DPGE-LAM-LC-LF-LFS-LFSC-LFSN-IECI-RDB.pdf), sections 6.1 and 6.2.3 | High for the factor. Medium for the last step: 6.2.3 follows the Selic variant and we read it as covering chapter 6. A bank may round differently |
| Tesouro Selic: quote truncated to 4 places, unit price to 6, amount to 2 | [Tesouro Nacional methodology](https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/26310_1658601/Metodologia%20de%20Calculo%20-%20290424.pdf) | High |
| Official daily prices as CSV; *PU Venda* is what the investor gets when selling back to the Tesouro. ODbL licence (attribution needed) | [Tesouro Transparente](https://www.tesourotransparente.gov.br/ckan/dataset/taxas-dos-titulos-ofertados-pelo-tesouro-direto) | High |
| Custody: 0.20% a year on Tesouro Selic, only above R$ 10,000 per CPF. Accrues daily from D+1; charged on the first business day of January or July, or on a sale, when it is deducted from the amount received; under R$ 10 (with the agent's fee) it carries to the next semester | [B3 fees](https://www.b3.com.br/pt_br/produtos-e-servicos/tarifas/tarifas-de-tesouro-direto/), [B3 FAQ](https://www.b3.com.br/pt_br/produtos-e-servicos/tesouro-direto/tesouro-direto/perguntas-frequentes/) | High |
| Shares use a weighted average cost; the Receita's example gives R$ 8.25 | [IN SRF 84/2001](https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=14400), [Receita](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel/bolsa-de-valores-1/ganho-liquido), search extracts | Medium; nothing specific to FIIs found |
| Tesouro Direto sells the oldest titles first, automatically | [B3 FAQ](https://www.b3.com.br/pt_br/produtos-e-servicos/tesouro-direto/tesouro-direto/perguntas-frequentes/) | High |
| Which deposit a *caixinha* redeems first | No source found | Unknown |
| How a bank rounds IOF and IR to centavos | No source found | Unknown |

**Checks run.** The BCB's 27/11/2026 CDI (0.050788% a day) equals B3's formula applied to the 13.65% annual rate (0.00050788). The Tesouro's LFT example rounds to 100.1158 with its truncation rules; the PDF's printed result is garbled, so this is not an independent confirmation.

## 2. Pluggy

| Fact | Source |
|---|---|
| Sandbox connector has synthetic data with production's field structure, refreshed weekly | [Sandbox](https://docs.pluggy.ai/en/docs/guides/sandbox.md) |
| The API costs from R$ 2,500 a month, with a 15-day trial | [Pricing](https://www.pluggy.ai/pricing) |
| MeuPluggy is free for your own data: connect during the trial, and pulling continues afterwards | [MeuPluggy](https://github.com/pluggyai/meu-pluggy) |
| `DELETE /items/{id}` wipes credentials, revokes consent and permanently deletes the item's data at Pluggy | [Data protection](https://docs.pluggy.ai/en/docs/security/data-protection.md) |
| Open Finance consents have no expiry by default and can be revoked in the bank's app | [Consents](https://docs.pluggy.ai/en/docs/connections/consents.md) |
| Pluggy's `id` can change; `providerId` is the only stable one, and only on Open Finance connectors | [Statement cycle](https://docs.pluggy.ai/en/docs/products/credit-card-statement-cycle.md) |
| MeuPluggy is for personal use, up to 5 connections, and doesn't expire with the trial. Its authorization lasts one year; after that, reads come back empty while the item may still say `UPDATED` | [Personal use](https://docs.pluggy.ai/en/docs/guides/meu-pluggy-personal-use.md) |
| Card purchases are `PENDING` until their bill is due, then `POSTED`. A bank may hide an item for 1 to 3 days | [Installments](https://docs.pluggy.ai/en/docs/products/credit-card-installments.md) |
| Open Finance sends no installment total and no series ID | Same |
| Transactions cover up to 12 months, with UTC dates; scheduled payments come as `PENDING` with a future date | [Transactions](https://docs.pluggy.ai/en/docs/products/transactions.md) |
| A bill's finance charges may repeat card transactions and must not create new ones | [Bills](https://docs.pluggy.ai/en/docs/products/credit-card-bills.md) |
| For fixed income, `issueDate` is the date the position was opened | [Investments](https://docs.pluggy.ai/en/docs/products/investments.md) |
| Credentials belong on your server; client secrets expire 180 days after they are generated | [Security overview](https://docs.pluggy.ai/en/docs/security/overview.md) |

**Refines R5:** use `providerId` before Pluggy's `id`, then the fingerprint. **Not confirmed:** whether the sandbox works after the trial ends, and how long Pluggy keeps data if an item is never deleted.

## 3. Platform

**Chosen stack**

| Fact | Source |
|---|---|
| Electron 45.5.0 contains Node 24.22.3 and Chromium 156; 358 MB unpacked | [Releases](https://releases.electronjs.org/releases.json), local check |
| The three latest major versions are supported, with a new one every 8 weeks | [Timelines](https://www.electronjs.org/docs/latest/tutorial/electron-timelines) |
| Security checklist: isolation, sandbox, custom protocol instead of `file://`, limited navigation, checked message senders, release switches ("fuses") | [Security](https://www.electronjs.org/docs/latest/tutorial/security), [fuses](https://www.electronjs.org/docs/latest/tutorial/fuses) |
| Compiled modules usually need rebuilding after an Electron upgrade | [Native modules](https://www.electronjs.org/docs/latest/tutorial/using-native-node-modules) |
| `node:sqlite` is a release candidate in Node 24 | [Node 24](https://nodejs.org/docs/latest-v24.x/api/sqlite.html) |
| Electron messages use structured clone, which carries `bigint`; JSON doesn't | [IPC](https://www.electronjs.org/docs/latest/tutorial/ipc), local check |
| Playwright's Electron support is experimental | [Playwright](https://playwright.dev/docs/api/class-electron) |
| Windows keys in Electron's safeStorage protect from other users, not from other programs of the same user | [safeStorage](https://www.electronjs.org/docs/latest/api/safe-storage) |
| Unsigned Windows apps need extra manual steps to run | [Code signing](https://www.electronjs.org/docs/latest/tutorial/code-signing), [Tauri](https://v2.tauri.app/distribute/sign/windows/) |
| React, Vite, Vitest, fast-check, Zod, ESLint, Electron and pluggy-sdk are MIT; TypeScript and Playwright are Apache-2.0 (as declared in the npm registry) | [npm registry](https://registry.npmjs.org/) |
| pluggy-sdk 0.98.0 needs Node 22.23.4 or 24.22.1 and above. This machine has 22.19, so phase 8 upgrades it | [npm registry](https://registry.npmjs.org/pluggy-sdk), local check |
| SQLite has no decimal type; STRICT tables enforce column types | [STRICT](https://www.sqlite.org/stricttables.html) |
| Foreign keys are off by default in SQLite; `node:sqlite` turns them on | [Foreign keys](https://www.sqlite.org/foreignkeys.html), local check |
| Copying a live SQLite file can corrupt the copy; `VACUUM INTO` makes a safe one | [Corruption](https://www.sqlite.org/howtocorrupt.html), [VACUUM](https://www.sqlite.org/lang_vacuum.html) |

**Checks run in throwaway code outside the repo.** Inside Electron's own Node: STRICT columns rejected text and fractions but accepted `2.0`, a foreign key violation failed, and a `VACUUM INTO` copy passed `integrity_check`. In a sandboxed window: no Node access, and `9007199254740993` arrived intact as `bigint`. Five launches of a nearly empty app took 183 to 224 ms, measured from the process start to the page being ready.

**Rejected stacks**

| Fact | Source |
|---|---|
| Spring Boot 4.2.0 needs Java 17 to 27; open-source support until 2027-12-31 | [Requirements](https://docs.spring.io/spring-boot/system-requirements.html), [generations API](https://api.spring.io/projects/spring-boot/generations) |
| A page on `localhost` can be installed as an app; only a manifest is required; Firefox desktop can't | [MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) |
| jqwik 1.10+ has an Anti-AI Usage Clause | [Release notes](https://jqwik.net/release-notes.html); clause not read in full |

## 4. How other finance apps are delivered

Read from public repositories on 2026-11-30. Nothing was run or copied.

| Product | Licence | Delivery |
|---|---|---|
| [Actual](https://github.com/actualbudget/actual) | MIT | TypeScript; Electron app and browser; SQLite; Pluggy called from its local server |
| [Wealthfolio](https://github.com/wealthfolio/wealthfolio) | AGPL-3.0 | Rust core; Tauri app; optional web server in Docker; SQLite |
| [Portfolio Performance](https://github.com/portfolio-performance/portfolio) | EPL-1.0 | Java desktop app on Eclipse RCP, without Spring |
| [Securo](https://github.com/securo-finance/securo) | AGPL-3.0 | Server: Python, PostgreSQL, Redis, Docker; installable web page that never caches financial data |
| [Sure](https://github.com/we-promise/sure) | AGPL-3.0 | Server: Ruby, PostgreSQL, Redis; the Mac app needs a server already running |
| [Ghostfolio](https://github.com/ghostfolio/ghostfolio) | AGPL-3.0 | Server: TypeScript, PostgreSQL, Redis, Docker |
| [Firefly III](https://github.com/firefly-iii/firefly-iii) | AGPL-3.0 | Server: PHP; MySQL by default |

## 5. Found along the way

A product called *Tesouro Reserva* appears on Tesouro Direto's site. It is not in section 3 and was not researched; in v1 it would be a Manual Asset.
