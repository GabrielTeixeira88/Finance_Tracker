# Direct questions

Agent B, 2026-11-30. Codes point to the register in [products.md](products.md). **Fact** = a source says it. **Opinion** = our reasoning.

## What makes people stop trusting a headline number?

No study measured loss of trust in a personal finance headline directly. Reported causes, from individual users and product help (frequency unknown):
1. **It disagrees with another place in the same app** [FF-1], or between app and web (snippet) [MB-3].
2. **It disagrees with the bank and nothing says why** [PG-1; SI-2 snippet].
3. **It is plausible but wrong, with no warning** [GF-2].
4. **It is a confident zero or a first-day glitch** [FF-3].
5. **Its definition is not visible** [LM-1].
6. **It moves with no event the user did** [YN-3].

Opinion: cause 3 is worst, because people only find it by accident.

## What is the most common confusion about "available" money?

**No ranking exists that we could find.** The most repeated theme across our sources is that the figure and the bank balance answer different questions: official help answers it [PG-1], users report it [SI-2 snippet], and the CFPB report describes the related timing problem (36 people, not representative) [CF-1]. Next: pending money [SURE-1], then transfers to savings or cards (snippets) [SI-2, SI-3].

Opinion: our "free" is closer to the truth than a bank's "available", but further from what the bank shows. The bridge must be explicit.

## Does a full audit view help ordinary users or only experts?

**No good evidence either way.** In favour: a user asked for a definition [LM-1]; YNAB's troubleshooting rests on a breakdown of causes [YN-1]; Simplifi is said to expand every section except the result [SI-1]. Against: too much explanation early can distract, in studies of another domain [PD-1], and one study reportedly found no load benefit from progressive disclosure (snippet) [PD-2].

Opinion: ordinary people need the few-line sum when a number surprises them; the item-level trace serves experts and interviews. Both can be one feature, if the top layer is complete. To test: can a non-expert say in 60 seconds why Free Money differs from the bank? That could be a cheap acceptance test.

## What would most likely confuse people about Free Money = Carried Over + This Month - Set Aside?

All of this is opinion, argued from our definitions. No product uses our formula. Amounts are invented.

1. **It does not mention the bank.** With R$ 1.000 in checking on day 1, R$ 2.400 of bills and Installments this month, and salary on day 5, Free Money is -R$ 1.400. PocketGuard needs a help answer for the same shape [PG-1]. Reduce: offer the bank view (Spending Accounts minus Owed minus unused Reservation) beside this one.
2. **The month starts with a drop.** All of the month's bills and Installments are counted on day 1, and an unused Reservation expires, so Free Money can fall or rise overnight without a transaction. YNAB has to warn about the first of the month [YN-3]. Reduce: a "what changed since yesterday" line at the month change, which names both causes.
3. **Salary counts later than bills.** Early-month Free Money is pessimistic by design. Reduce: Forecast sits beside it with the income and date it waits for. This is the likeliest source of "the app is always red".
4. **"Carried Over" sounds like last month's surplus**, and it is money minus what was still Owed. Reduce: say both parts.
5. **Set Aside can be negative.** Subtracting a negative is hard to read. Redeeming R$ 1.000 raises Free Money by R$ 1.000, and people may call that income. Reduce: in words, "R$ 1.000 of principal came back", and state that only the yield is a gain.
6. **"Set Aside" mixes planned and done.** Reservation 500 with 300 moved gives 500 (200 planned, 300 moved). Reduce: show the two.
7. **A card purchase counts on purchase day**, so neither the bank balance nor the card bill matches. Closing day already confuses card users elsewhere [SE-6]. Reduce: explain "counted by purchase date, not due date".
8. **Payday adds less than the salary** because the Reservation starts then. Reduce: say so on the salary's explanation.
9. **Committed is beside Free Money but not in it.** People may double-subtract it or ignore it.

## Which of our 17 decisions carry UX risk, and what would reduce it?

| Decision | Risk | What would reduce it |
|---|---|---|
| Q2 one question | Low | Plain definition near the number |
| Q3 free = cash minus owed | **High**: differs from bank and from card bill | Bank-to-free bridge; compare after import |
| Q4 Reservation and Set Aside | **High**: negative, expiring, planned vs done | Show moved and planned apart; explain expiry on the day |
| Q5 Installments | Medium: Committed read as already subtracted, or as due now. Serasa describes later bills as showing the part already committed [SR-1] | "Not subtracted yet", total and last month |
| Q6 bills from day 1, income when received | **High**: negative early every month, sudden drop | Forecast always shown with it; month-change explanation; test with a late-payday person |
| Q7 account roles | Medium: same bank, two roles; overdraft | Role visible in the calculation; limits never counted (evidence agrees [SURE-1]) |
| Q8 estimates | Low if labelled; high if not | Reported / calculated / estimated / unavailable (supported [GF-1, GF-2]) |
| Q10 review before totals | **High**: Free Money too high while purchases wait | Count, net amount and last import date beside the number; quick batch with undo |
| Q11 refunds | Medium: negative categories, odd shares | Sentence for a category in credit; no share of a negative |
| Q12 one category | Low | Mixed purchases accepted |
| Q13 backups, plain data | Low; a restore must say what will be replaced | Not researched |
| Q14 two languages, Brazilian formats | Medium: number misread in English; label length | Always centavos; test both languages |
| Q15 number opens | Low: this is our best support | Layers; test above |
| Q16 CDI comparison | Medium: CDI knowledge is partial [BP-1]; gross read as net | Sentence first, "before tax" |
| Q1, Q9, Q17 | Low for UX; Q9 privacy wording not researched | - |

## Contradictions with our decisions

None of the evidence proves a decision wrong. The closest:
- **Q10** differs from YNAB, whose imported items count before approval [YN-5]. Ours protects the record but overstates Free Money. It must be a visible state.
- **Q6** needs a stronger Forecast than "beside it", because a negative on day 1 is expected behaviour.
- **Q4's** negative Set Aside is the weakest term for ordinary readers. The formula can stay; the wording should split in and out.
- **Q14's** English option with Brazilian formats carries a real misreading risk without centavos.
