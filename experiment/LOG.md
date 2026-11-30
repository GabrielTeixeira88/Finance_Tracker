# Experiment log

Decisions, what the agent suggested vs. what was chosen, human interventions, problems, rework.
This repo is public: no amounts, institution names or personal details.

## 2026-11-30: Phase 2, discovery round 1

- **Process:** the `grilling` skill asks in batches; the brief says one question at a time. The brief wins.
- **Process:** one glossary only, `CONTEXT.md` at the root (the skills read it), instead of `docs/product/`.

### Q1. Who is v1 for?

- **Suggested:** the owner's real use, plus a required demo dataset for recruiters. The alternatives were recruiter-only and an imagined user.
- **Chosen:** both the owner and the recruiter. The app must work for a simple financial life and grow with it.
- **Reading of that (agent, open to correction):** real use decides what is built; the demo decides how it is presented.
- **Consequence:** own use may not exercise every feature. Known-answer tests, the Pluggy sandbox and the demo dataset have to, and we don't claim real-use validation we don't have.

### Q2. What is the one question the app answers?

- **Suggested:** "How much of this month's money is still free, and what is the rest doing for me?" The alternatives were spending-first and net-worth-first.
- **Chosen:** as suggested.
- **Consequence:** "free" needs a strict definition, because a wrong number is worse than none. The overview follows the money from income to commitments, to what is free, to what is invested and its after-tax value.

### Q3. What is free money calculated from?

- **Suggested:** cash on hand minus what is owed as the main number, split into carried over + this month. The alternatives were cash-only and month-only.
- **Chosen:** as suggested. The owner then asked how investment money fits in, which became Q4.
- **Consequence:** the parts must add up exactly (a testable invariant). Card purchases count on purchase day; paying the bill is never spending.

### Q4. When does money meant for investing stop being free?

- **Raised by the owner:** is it moved manually from what is left, or already accounted for like an expense? Fixed rule: investing is never an expense.
- **Suggested:** an optional monthly reservation plus manual investing. The alternatives were manual-only and plan-only.
- **Chosen:** as suggested, with three rules: `free = carried over + this month - set aside`; redeemed principal is not income, only yield is a gain, and estimated taxes don't touch free money before redemption; an unused reservation expires at month end.
- **Scope limit:** one monthly amount, no separate goals in v1.

### Q5. How does an installment purchase affect free money?

- **Suggested:** each installment counts in its own month, future installments are always visible as committed, and net worth subtracts the full remaining debt. The alternatives were counting the whole purchase at once and hiding the future part.
- **Chosen:** as suggested, with three rules: installment 1 counts in the purchase month and later ones follow monthly; parts add up exactly, and bank-reported amounts win; interest is a separate cost, unavailable (never zero) when the cash price is unknown.

### Q6. How do salary and bills count before they happen?

- **Suggested:** calendar months; upcoming bills count from day 1, income only when received, with a forecast beside it. The alternatives were no forecast, counting expected income, and payday-to-payday months.
- **Chosen:** as suggested, with three rules: expected items come only from confirmed recurring items; a real transaction replaces its expected item, and unmatched ones become overdue; `reserved = min(plan, income received this month)`, less what is already invested.
- **Correction (agent):** Q4 left the start of the reservation vague; the third rule settles it.
- **Deferred:** envelope vs. tracking budgets waits for the research (phase 3) and is decided in round 2.

### Q7. Which money counts as "on hand"?

- **Suggested:** each account has a spending or reserve role, and only spending accounts count. The alternatives were everything liquid and fixed by account type.
- **Chosen:** as suggested, with three rules: credit limits are never money; moving money to a reserve account counts as set aside and uses the reservation; yield belongs to the account that receives it.
- **Also accepted:** a role change acts like a transfer on that date, so past months don't change.

### Q8. Which investments does v1 understand, and how deeply?

- **Suggested:** deep fixed income (Tesouro Selic, CDB/RDB, CDI-indexed) plus manual assets for everything else. The alternatives were fixed income only and calculating every kind of asset.
- **Chosen:** as suggested, with three rules: each purchase is its own lot; gross value, estimated taxes and net value are shown together with the last rate date, and real redemption amounts replace estimates; manual prices show their date, and a missing price makes net worth incomplete, never zero.
- **Also accepted:** downloading public CDI/Selic rates. Nothing about the owner is sent, and the app works offline with older rates.
- **To verify in phase 5:** which lot each product redeems first, and the official rate source.

### Q9. Does v1 connect to the owner's real bank accounts?

- **Problem raised (agent):** "data stays on my machine" and importing through a cloud service pull against each other.
- **Suggested:** sandbox required, real connection optional and off by default. The alternatives were sandbox only and real connection required.
- **Chosen:** as suggested, with four rules: the app is complete without Pluggy; the privacy claim says exactly what Pluggy processes; sandbox, demo and real datasets never mix; ending the connection and deleting imported data are separate choices.
- **To verify in phase 5:** cost, access rules for an individual, what Pluggy stores and how deletion works.
- **Deferred to round 2:** OFX/CSV import (not in section 3).

### Q10. How does the import review work?

- **Suggested:** items grouped by what needs judgment, with the ready group accepted together. The alternatives were one by one and automatic acceptance with undo (breaks section 3).
- **Chosen:** as suggested, with five rules: unaccepted items affect no total; source records are never edited; importing twice changes nothing; the app only suggests matches, transfer pairs and categories; changes at the source return to review.
- **Also accepted:** comparing the bank's balance with the app's after each import, with no automatic adjustment.
- **Required test:** two identical real purchases on the same day are not treated as duplicates.

### Q11. How do refunds and paybacks count?

- **Suggested:** negative spending in the category and month they arrive, linked to the purchase. The alternatives were income and correcting the original purchase.
- **Chosen:** as suggested, with four rules: past months change only through a deliberate correction; linking is optional and capped at the purchase price; expected paybacks are forecast only; a refunded installment purchase follows what the bank does.
- **Consequence:** a category can be negative in a month, so charts and budgets must handle it.

### Q12. How are transactions categorized?

- **Suggested:** categories inside groups, one per transaction, with no splits or tags in v1. The alternatives were one flat list and adding splits and tags.
- **Chosen:** as suggested, with four rules: exactly one category or visibly uncategorized; transfers, bill payments and investing have none; income and spending categories are separate; used categories can be renamed, archived or merged, never deleted.
- **Accepted cost:** mixed purchases are approximate.
- **Scope limit:** no splits and no tags in v1.

### Q13. How is the data protected on the machine?

- **Suggested:** plain live data relying on Windows, with optional passphrase-protected backups. The alternatives were everything plain and everything encrypted behind a password.
- **Chosen:** as suggested, with five rules: automatic backups before upgrades and daily when used; backups are checked and restoring is an automated test; full export in an open format; no Pluggy credentials in either; reachable only from the owner's computer.
- **Accepted risk:** someone using the unlocked Windows session can read the data.
- **Consequence:** the app warns when a backup folder syncs to a cloud service.

### Q14. What language is the app in, and what must daily use feel like?

- **Suggested:** pt-BR interface only, with text kept in one place so English could come later. The alternatives were English only and both with a switch.
- **Chosen (differs from the suggestion):** pt-BR by default plus an English option in v1. Code and docs are in English.
- **Four rules accepted:** one official label per glossary term (now one per language); Brazilian formats and Brazil's time everywhere; adding a spending takes under 10 seconds by keyboard, timed as an acceptance test; desktop only, with quick catch-up entry.
- **Accepted cost:** every screen is written and checked in two languages.
- **Reading of that (agent, open to correction):** the switch changes interface text only. Formats stay Brazilian, the owner's own text and demo data are not translated, Brazilian terms (CDI, IR, IOF) keep their names with a short English explanation, and a missing translation fails CI.

### Q15. How does a recruiter see the app in five minutes?

- **Suggested:** README media, a one-command local demo (required for v1) and a public online demo as the target. The alternatives were README only and no online demo.
- **Chosen:** as suggested, with four rules: one fictional person over about 14 months covering every hard case; the demo's "today" is frozen and the dataset doubles as a known-answer test; a five-stop tour; any main number can be opened to see how it was calculated.
- **Approved beyond section 3:** opening a number to see its calculation.
- **To decide in phase 5:** whether the online demo is cheap and safe enough for v1. Fictional data only, visitors can't save, and no import, files or credentials.

### Q16. How is investment performance measured?

- **Suggested:** gain in reais and percent, compared with 100% of the CDI on the same amounts and dates. The alternatives were gain only and professional return measures.
- **Chosen:** as suggested, with four rules: realized and unrealized gains are separate; gross is compared with gross; periods under a year are never annualized; missing data makes performance unavailable.
- **Accepted cost:** for stocks and FIIs the CDI is only a rough reference, and the app says so.

### Q17. When is v1 done, and what gets cut first?

- **Suggested and chosen:** done when section 3 is complete and proven. The alternatives were everything agreed and a fixed date.
- **Proven means:** known-answer tests for every calculation and section 7 edge case; the free money equation holds on every day of the demo; the tour works from one command on a clean machine and entry takes under 10 seconds; the owner can explain any part without notes; one full month of real use, checked against the bank.
- **Cut order, first to go:** online demo, backup passphrases, English option, CDI comparison, manual assets.
- **Never cut:** opening a number to see its calculation, backups, import review.
- **Non-goals added to section 4:** splits, tags, savings goals, taxes on manual assets, automatic price quotes, editing Pluggy's records.
- **Deadline:** none.

### Consistency check at the end of round 1 (agent)

- **Glossary error fixed:** Free Money didn't subtract the unused reservation, so it contradicted the Q4 table. "Owed" is now its own term, and Carried Over and This Month were made precise.
- **Gap found:** spending or income directly in a reserve account is not covered by Q7. Open for the spec.

### Checkpoint: round 1 confirmed by the owner

The decision summary matches, including the agent's readings in Q1 and Q14 and one backup per dataset (Q13).

## 2026-11-30: Phase 3, competitive research

- **Scope (owner):** Securo becomes a primary report, and the agents may add other good examples they find.
- **Problem:** the research began while PR #2 was still open, so its branch was stacked on the discovery branch until the merge.
- **Rule conflict:** the `research` skill recommends reading source code; section 2 forbade it. The agents started under the brief's rule.
- **Rule change (owner, after the agents started):** reading products' public source code is allowed. Copying code, interfaces or assets is still not, and previous implementations of this project stay off limits.
- **Brief updated:** the owner approved the new wording of the source code rule in section 2 and the shorter heading "Independence".
- **Reading source code:** allowed by the owner, but one agent's attempt to open a Securo repository folder was denied by the permission settings. It did not retry. No product code was read, so the research rests on docs and public discussions.
- **Agents' overreach:** both exceeded their page budgets (about 85-90 and 72 requests, against 60 and 50), and some reports are longer than asked. Agent A covered six extra products instead of 2-4.
- **Review of the agents' work:** the most important claims and quotes were checked against the raw pages. They held, except for six passages that were corrected: overstated cases, a missing "in rare cases", and a Swedish bank issue presented without saying so.
- **Result:** `docs/research/synthesis.md`, with ten points for round 2. The main ones: auto-invested cash, purchases waiting for review, and the missing fatura term.

### Checkpoint: synthesis confirmed by the owner

The owner approved the synthesis and, for this PR, asked the agent to merge it once everything checks out.
