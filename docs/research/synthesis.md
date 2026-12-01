# Competitive research synthesis

2026-11-30. Combines two independent reports: `product/` (Agent A) and `ux/` (Agent B). Nothing here is a requirement until the owner approves it in round 2.

**Evidence limits.** No product was used or tested. Both agents read pages through a summarising tool; the main agent then checked the most important claims and quotes against the raw pages and issues, and corrected six passages. Other quotes are unchecked. Firefly III's documentation and Monarch's and Organizze's help centres refused access, and Mobills rests partly on snippets. GitHub issues show that a problem happens, not how often. No product source code was read for the phase 3 reports; in phase 5, one Securo file and one Sure file settled how their free numbers treat card debt (see `product/questions.md`).

## 1. What matters most

1. **The closest product is Securo:** open source, Brazilian, syncs with Pluggy, AGPL-3.0, about 4,700 GitHub stars since March 2026. It is far broader than ours can be. Our difference has to be depth: a defined Free Money, review before totals, and explained net-of-tax lots.
2. **Nobody we read documents a "free" number with rules for cards, installments and expected bills together.** Undocumented is not the same as absent.
3. **Showing a net value is not unique.** Pluggy reports IR, IOF and net, and Organizze advertises an estimate. Calculating and explaining it per lot may be.
4. **Real Brazilian bank data is messy** in ways the sandbox probably won't show, so tests need hand-made messy fixtures.
5. **Both agents, working separately, reached the same points:** Free Money will often be negative before salary; tracking budgets fit better than envelope; matches should only be suggested; refunds are negative spending; an envelope's "available" would compete with Free Money.

## 2. Financial philosophies

| Philosophy | Seen in | Core question | With our Free Money |
|---|---|---|---|
| General tracking | Mobills, Organizze, Securo | What happened? | Coexists: the base of everything |
| Tracking budgets | Actual (second mode), Sure, Securo | Am I within my limits? | Coexists if a budget never changes Free Money |
| Envelope / zero-based | YNAB, Actual (default) | What job does each real have? | **Conflicts:** a second "available" number, and it duplicates the Reservation |
| Double-entry | Firefly III (partly) | Do both sides balance? | Coexists inside the domain, hidden from the owner |
| Portfolio tracking | Ghostfolio, Kinvo | How are my assets doing? | Coexists: feeds net worth, not Free Money |
| Safe-to-spend | Monetr, PocketGuard, Simplifi | What can I use? | Ours, with stricter rules |

## 3. Features relevant to us

| Feature | Problem solved | Strengths seen | Weaknesses seen | Complexity | Relevance | Evidence |
|---|---|---|---|---|---|---|
| Free number | What can I use? | Demand is real (Simple, Monetr) | Differs from the bank; ignores cards (Sure) | High | Core | Docs, issues |
| Open a number | Trust | Monarch and YNAB do parts of it | Simplifi's main result doesn't open | Medium | Core | Docs |
| Import review | Wrong data in totals | Suggest, then confirm (Sure) | Silent merge (Actual); totals change first (YNAB, Securo) | High | Core | Docs, issues |
| Installments | Future debt | Parts created ahead (Mobills, Securo) | No series ID from Open Finance; cancelled parts persist | High | Core | Pluggy docs, 1 report |
| Card bill check | Is the card complete? | Securo moved to bank-reported bills | Closing dates vary; balance may be only the open bill | Medium | High | Issues, docs |
| Refunds | Income inflated | Category reduction (YNAB, Securo) | Firefly refuses it | Low | High | Docs, issues |
| Fixed income, net | Real value after tax | Institution figures exist (Pluggy) | Redeemed CDBs still active; auto-invested cash counted twice | High | Core | Docs, issues |
| Account roles | Savings look spendable | - | Securo users ask for it | Low | High | 1 issue |
| File import (OFX) | Typing everything | Keeps data local | Bad signs, encodings, dates | Medium | Round 2 | Help pages |
| Budgets | Limits | Simple monthly limits | Envelope adds rules; zero shown as overspent (Firefly) | Medium | Round 2 | Docs, issues |

## 4. Adopt / Adapt / Avoid

**Adopt**
- Remembered "not a match" decisions: a rejected pair is not asked again.
- The bank's bill total as the check for a card: it is what Brazilians already compare.
- Four states in words for any figure (reported, calculated, estimated, unavailable): a plausible wrong number is the worst failure.
- Undo for a whole accepted batch: makes fast review safe.
- WCAG 2.2 AA as the accessibility target: colour is never the only signal.

**Adapt**
- Tracking-style monthly limits: simple, without rollover, and never changing Free Money.
- Dated balance check (reconciliation) for manual accounts: ours only runs after imports.
- Explaining a number in layers: the short sum must be complete on its own.
- A purchase's bill shown next to its purchase date: informs without changing when it counts.

**Avoid**
- Automatic merging of imported and typed items: in one reported case, a real transaction disappeared in Actual.
- Heuristics that silently correct balances: one in Securo zeroed a checking account because an unrelated LCA had a similar value.
- Trusting provider IDs as permanent: Pluggy says they can change.
- A free number floored at zero or blind to card debt: it hides a real shortfall.
- Two budget modes: doubles the explanation.
- Copying Securo's breadth: we would do everything worse.

## 5. Gaps for Brazilian users, as opportunities

1. A free number with stated rules for faturas, parcelas and salary.
2. Net-of-tax lots with the calculation open, for any date.
3. Review before anything counts, checked against the fatura.
4. Installments that survive missing, cancelled or repeated bank data.
5. Useful with no bank connection, if entry or file import is fast.

"Local-first and Brazilian" alone is not an opportunity: Securo and Visconde exist.

## 6. Decisions the research challenges (round 2 agenda)

| # | Decision | Problem found | Confidence |
|---|---|---|---|
| R1 | Q7, Q8 | Cash the bank auto-invests, and pots reported as CDBs, look like investing, so salary could leave Free Money while still spendable | Problem high; effect is reasoning |
| R2 | Q10 | While imported purchases wait for review, Free Money is too high | High (logic) |
| R3 | Glossary | No term for the fatura, and no card check | High |
| R4 | Q5 | Bank dates can put one installment in two months; no rule for cancelled or early-paid installments | High |
| R5 | Q10 | IDs change, so "importing twice changes nothing" needs another way to recognise items; harmless changes would flood the review | High |
| R6 | Budgets | Tracking limits or none; how Expected Items count inside a budget | Medium |
| R7 | Q3, Q6 | Free Money is often negative early in the month and differs from the bank; needs a bank-to-free explanation | Formula high; confusion medium |
| R8 | OFX | One account-statement importer or none | Medium |
| R9 | Q4 | Set Aside is hard to read: it can be negative and mixes planned with moved | Medium |
| R10 | Q6, Q8 | Irregular annual bills; which net value shows when the institution reports one too | Medium |

**For phase 5:** current tax rules from official sources with validity dates, MeuPluggy access (connecting needs an active trial; four historical fetches per CPF, institution and month), and how provider fields behave.
