# Questions answered

Sources are in the product files; names in brackets point to them. Confidence is mine. Accessed 2026-11-30.

## 1. Envelope or tracking budgets?

**Facts.** Envelope assigns money you already hold, down to zero [actual-budget 1]. Tracking plans expected amounts and carries nothing over by default [actual-budget 2]. Monarch and Sure use limits with optional rollover [monarch, sure 3]. Firefly refuses to let refunds back into budgets, and users complained [firefly-iii 7]. Securo and YNAB put refunds back in the category [securo 5, secondary].

**What users like and abandon.** *No good evidence.* I found no survey. Search snippets repeat that envelope apps turn into "a second job" (a Product Hunt post by the maker of a competing app, snippet only, weak). Monarch offers flex for people who struggled with other budgets, by its own account [monarch 2]. Nobody's evidence shows tracking budgets being abandoned less.

**Fit with Free Money (opinion, medium confidence).** Tracking.
- Envelope already answers "what is unassigned?" with its own number, which aims at zero. Free Money isn't meant to be zero. Two headline numbers would compete.
- Envelopes also duplicate our Reservation.
- Both agree on cards: a purchase counts when made [actual-budget 3].

**Recommended interaction.** A budget is a monthly limit for a spending Category, with no rollover in v1. It **never changes Free Money**; actual spending already does. Show beside it what is left across budgets, and say when that exceeds Free Money ("your budgets promise more than you have"). Refunds reduce the category's spending, and remaining can exceed the limit. Expected Items in a budgeted category need one rule: count them as reserved inside that budget, so they aren't added twice in the comparison. Installments count by month, as in Free Money.

## 2. OFX and CSV

- **How widely?** Sources describe OFX at the large banks and Nubank, but no complete, current, official list was found. Card exports are less certain; one user had Nubank card CSVs [brazil 12, 14, 15]. Confidence: medium for account statements, low for cards.
- **How messy?** Missing signs, mixed content, encoding, dates shifted by time zone [brazil 5, 16, 17]. Reimport IDs at Brazilian banks: *no good evidence*.
- **Would it matter?** Yes, for this app in particular (opinion, medium). "Complete without Pluggy" currently means typing everything, and data entry is the most repeated burden [firefly-iii 1, secondary: OpenMonetis]. A file is also the only import that keeps data on the machine. It could pass through the same review as Pluggy, so the review work is shared; each bank's format is the extra cost. Suggest deciding in round 2 between **one OFX account-statement importer** and none. Avoid per-bank CSV profiles in v1.
- **Against:** real connection is optional, the sandbox satisfies section 3, and scope must stay small.

## 3. Does anyone compute Free Money?

Yes, several, with different bases:

| Product | Basis | Card bills | Installments | Expected income |
|---|---|---|---|---|
| Monetr | Balance minus allocations | Not mentioned | Not mentioned | Not mentioned |
| Sure "Really free" (preview) | Cash minus goals, floor zero | **Not subtracted** (code) | Not subtracted (code) | Not in the figure (code) |
| Securo "Available" | Checking, savings and wallet balances | **Not subtracted** (code) | Not subtracted (code) | Not in the figure; separate projections |
| iDinheiro | Balance and informed future payments | Open bill counts when connected | Unknown | Future gains are entered; exact effect unknown |
| Simplifi | This month's income minus plan | Payments excluded; purchases count as spending | Not mentioned | Counts recurring income |
| PocketGuard | Income minus expenses minus goals | Not explained | Not mentioned | Recurring income |
| Simple (closed) | Minus bills and goals | Unknown | Unknown | Unknown |
| Monarch flex | A plan, not cash | Not applicable | Not mentioned | Not applicable |

"(code)" was added on 2026-11-30 from source code (read, not run), both AGPL-3.0: [Securo dashboard_service.py](https://github.com/securo-finance/securo/blob/main/backend/app/services/dashboard_service.py), where cash means checking, savings and wallet, and [Sure budget.rb](https://github.com/we-promise/sure/blob/main/app/models/budget.rb). We infer that Securo's screen shows its cash figure as "Available".

**What goes wrong:** counting savings as spendable [securo 19]; card charges and payments looking like double counting (Simplifi, snippets); a number that disagrees with the bank balance (PocketGuard and Simplifi documents say it isn't the balance); future items reducing the figure too soon [securo 6].

**Conclusion.** No source I read documents a definition that states rules for cards, installments and expected bills together. That is our strongest opening (medium confidence; undocumented is not the same as absent).

## 4. Parcelamento, refunds, matching

- **Parcelamento:** Mobills and Securo create every part ahead [brazil 13, securo 8]. Neither documents rounding in the pages read. Pluggy gives no series ID or total [brazil 10].
- **Refunds:** category reduction (YNAB, Securo), bill credit (Mobills; the article doesn't say how totals treat it), refused in budgets (Firefly).
- **Matching:** Actual merges automatically, and one user lost a transaction that way, described in the thread as a specific case [actual-budget 9]. Securo links an exact match automatically or suggests, by rule [securo 9, 10]. Sure suggests transfers and bills, and doesn't check files against synced data [sure 4, 5, 6]. Our suggest-only rule is stricter than all three, and the evidence supports it (high confidence).

## 5. Brazilian fixed income net of IR and IOF?

- **Reported by the institution:** Pluggy passes gross, IR, IOF and net on Open Finance connectors [brazil 24]. Organizze advertises an estimated after-tax value [brazil 2]; its quality is **unknown**.
- **Calculated by the tracker:** *no good evidence* of any. Securo measures gross [securo 13]. Kinvo, Investidor10 and Smartfolio: undocumented in what I could read. Public calculators exist but don't track holdings.
- No page I read documents a per-lot explanation, so quality can't be judged.

## 6. Which decisions look wrong, risky or overbuilt?

**Contradicted or incomplete**

1. **Installment dates (Q5).** Our later parts come a month apart from the purchase. Pluggy's docs say that at some banks later parts carry the **bill posting date** [brazil 10]. "Bank-reported amounts win" says nothing about dates, so the same part could fall in two different months. *Suggest:* our schedule decides the month; the source date stays in the Source Record.
2. **Installment data can be wrong (Q5, Q10).** Cancelled purchases keep sending parts, and parts go missing [brazil 12]. The spec needs a series the owner can cancel or pay early, with any discount. Early payment has no rule today.
3. **"Importing twice changes nothing" (Q10)** can't rely on the provider's ID: a dropped item returns with a new one [brazil 10]. A rejected item could come back as new. The rule holds only with a second fingerprint plus a Possible Match against rejected and accepted items. The two-identical-purchases test pulls the other way, so ambiguity must go to the owner.
4. **"Changes at the source return to review" (Q10)** will be noisy. Forecast fields flipped for dozens of purchases in two days [brazil 11], and harmless differences repeated on every sync at Actual [actual-budget 11]. *Suggest:* only amount, date, direction, status or deletion returns an item to review.
5. **Auto-invested cash and pots (Q7, Q8).** Accounts may sweep cash into a fund or CDB, and some pots arrive as CDBs [brazil 24, securo 16]. By our definition a sweep is Set Aside, so salary could leave Free Money the moment it lands though it can be spent. The same money may also appear twice. Neither the glossary nor the log covers this. **Most serious gap found.**
6. **No word for the card bill (fatura).** It is the natural unit Brazilians check, the best completeness check [brazil 10], and missing from CONTEXT.md. Checking the bank's balance alone (Q10) is weak for cards, because that balance may mean only the open bill [securo 15].

**Risky**

7. **Negative at the start of the month (Q6).** Bills count from day 1 but salary only on arrival. Example: R$ 500 in the account, R$ 2,000 owed on the card, R$ 1,500 of expected bills, R$ 4,000 salary on the 5th gives R$ -3,000 until the 5th and R$ 1,000 after. Correct, but it may look broken each month. Forecast must sit right beside it. (Reasoning, not user evidence.)
8. **Purchase day against bill month (Q3).** Keep it, but Mobills users see due dates and a Securo user asked for the bill month [brazil 7, 8]. Show the bill as information.
9. **Irregular annual bills.** IPVA or insurance hits Free Money only in its month. Savings goals are a non-goal, and Committed covers only installments. Monarch separates these costs for this reason [monarch 2]. At least name the limit.
10. **Real Pluggy (Q9).** MeuPluggy depends on a trial to connect, and historical fetches are limited to 4 a month [brazil 10, 19]. The sandbox will not show these faults, so the spec needs hand-made messy fixtures.
11. **Differentiation (Q8).** Net value alone isn't unique. Institution net and our calculated net can both exist; the log doesn't say which one shows. The glossary lets only the real redemption replace an estimate. *Suggest:* show ours, with the reported one as a check.
12. **Tax tables** should carry validity dates (MP 1303) [brazil 25].

**Possibly overbuilt** (opinion)

13. **English interface (Q14).** Firefly and Sure show mixed or inconsistent translation [firefly-iii 6, sure 9]. It is third in the cut order; a CI check helps. Real cost, modest evidence.
14. **Reservation expiry and use-up rules (Q4, Q6).** No product read has an equivalent, so there is no evidence either way. Some users want several reserves instead [securo 20]. It is the hardest part of the equation to explain in an interview.
15. **CDI Comparison.** Securo added CDI comparison this month [securo 2], so it is expected by some users, but already correctly on the cut list.

**Confirmed by evidence:** refunds as negative spending (Q11); suggest-only matches (Q10); roles per account (Q7, the exact request in [securo 19]); no double counting of card payments (Q3); missing data as incomplete, never zero (Q8) [sure 7, 8]; opening a number (Q15) [monarch 5]; confirmed recurring items only (Q6) [sure 5]; app complete without Pluggy (Q9) [brazil 20].
