# Securo

## Which Securo, and how sure

Covered: **Securo, the open-source self-hosted personal finance manager** at usesecuro.com. Confidence: **high**. It is the only match I found in finance, its author presents it to Brazilians [1], and it uses Pluggy [1][2]. It was created because "Faltava uma opção open-source pensada para o brasileiro" [1]. It is the most relevant product in this study, so this report runs longer than a page.

## 1. What it is and who it's for

- FastAPI and React, run with Docker, AGPL-3.0 [1][3]. For individuals, and increasingly freelancers and small firms (PF and PJ kept in separate workspaces) [1][3].
- Syncs with Pluggy (Brazil), Enable Banking (Europe) and SimpleFIN (US) [2].
- Very active: v0.23.0 on 27 November 2026, and roughly 770 issues [2][4].
- An optional AI assistant is prominent (out of our scope) [3].

## 2. Financial philosophy

- Track everything in one place, on your own server. The company says it runs no servers of its own, and that the trust boundary is the user's firewall [3] (paraphrased).
- Budgets are tracking-style monthly limits. "Refunds count back" into the category [5].
- Cards can be shown by purchase (accrual) or by bill (cash); the maintainer describes a cash/accrual setting [6].

## 3. Distinctive features and workflows

- **"Available balance"** leads the dashboard as the answer to "what can I spend" [7]. The docs don't say whether card bills are subtracted; unknown. A separate figure shows what cards owe [7].
- **Installments:** 2 to 360 parts numbered like 3/12; edits apply to this one, this and future, or all [8]. Linking imported parts into one series was still requested [6].
- **Recurring:** an exact-amount match on the same account replaces the placeholder; rules can be set to suggest only [9]. Dismissed pairs are not asked again [10].
- **Review:** synced rows are added with a "New" badge [8]. This is weaker than our import review, because totals may already have changed. (opinion)
- **Import:** OFX, QIF, CSV and CAMT with a preview; duplicates "skipped automatically" [11].
- **Investments:** a buy/sell ledger, CDI and IPCA comparison since v0.23.0 [2], Tesouro prices from the official Treasury file [12]. Returns are measured on gross value, "before income tax" [13].

## 4. Strengths

- Real Brazilian use, with problems discussed in public.
- Moved from guessing the statement cutoff to the bills reported by Pluggy: "way better than us trying to replicate each bank's cutoff logic" [14].
- Net worth states when it is incomplete for lack of an exchange rate [2]. Keeps history on disconnect by default [2].

## 5. Weaknesses and user complaints

- **Closing dates vary.** A fixed closing day put purchases in the wrong bill; the bank's day changed by month [14].
- **Installment debt in net worth** was far below reality: about R$ 570 shown against R$ 3,250 owed, because future installments were subtracted twice (closed as completed). A commenter adds that Pluggy's card `balance` may mean only the open bill, depending on the connector [15].
- **Auto-invested cash is counted twice** (Banco do Brasil): "The issue is still present" after a fix; open [16]. The fix then zeroed another user's checking account, because an unrelated LCA had a similar value; later fixed [17].
- **Ghost CDBs.** Some fully redeemed Itaú CDBs still arrive as active; net worth is overstated. Open, no answer [18].
- **Pluggy charges counted twice**, Pix filed as transfer by a rule pack, unpaired bill payments treated as investment withdrawals: all fixed in November 2026 [2].
- **Available balance** includes savings, and excludes cash accounts; a user asks for a per-account toggle. Another: "I'm very much in favor" [19]. Open.
- **Forecast:** a user asked for a projected balance apart from the current one, so future expenses don't reduce it now [6].
- **Purchase or bill month?** A Brazilian user wants purchases shown in the bill-payment month, with the purchase date kept [6].
- **Several reserves:** a user calls tracking which reserve pays each purchase "crucial to me"; maintainers rank it low priority [20].
- **Fixed-income tax:** the assets page doesn't mention IR or IOF calculation, beyond saying values are before tax [13]. Release notes v0.16.4 to v0.23.0 list no IR/IOF feature [2].

## 6. Ideas worth considering for us (opinion)

- **Adopt:** check a card by comparing items with the bank's bill total. We need a name for the bill (fatura) in CONTEXT.md.
- **Adopt:** remembered "not a match"; keep history when disconnecting (already Q9).
- **Adapt:** show a purchase's bill beside its purchase date, without changing when it counts.
- **Avoid:** heuristics that silently correct balances. #1459 shows one correcting the wrong account.
- **Differentiate:** strict review before totals, a defined Free Money, net-of-tax lots that can be explained. Securo has breadth; we cannot and should not match it.
- **Interview risk:** a recruiter may know Securo. Be ready to explain the difference.

## 7. Sources (all accessed 2026-11-30)

1. https://www.tabnews.com.br/tassionoronha/pitch-criei-um-gerenciador-financeiro-open-soruce-e-batemos-2k-stars-no-github-em-menos-de-6-meses (community feedback, written by the maintainer)
2. https://github.com/securo-finance/securo/releases, v0.16.4 to v0.23.0 (official docs)
3. https://usesecuro.com/ (official docs)
4. https://github.com/securo-finance/securo/issues?q=is%3Aissue+sort%3Acomments-desc (community feedback)
5. https://docs.usesecuro.com/docs/features/budgets (official docs)
6. https://github.com/securo-finance/securo/issues/169 (community feedback)
7. https://docs.usesecuro.com/docs/features/dashboard (official docs)
8. https://docs.usesecuro.com/docs/features/transactions (official docs)
9. https://docs.usesecuro.com/docs/features/recurring (official docs)
10. https://docs.usesecuro.com/docs/features/reconciliation (official docs)
11. https://docs.usesecuro.com/docs/features/import (official docs)
12. https://github.com/securo-finance/securo/issues/194 (community feedback)
13. https://docs.usesecuro.com/docs/features/assets (official docs)
14. https://github.com/securo-finance/securo/issues/92 (community feedback)
15. https://github.com/securo-finance/securo/issues/473 (community feedback)
16. https://github.com/securo-finance/securo/issues/843 (community feedback)
17. https://github.com/securo-finance/securo/issues/1459 (community feedback)
18. https://github.com/securo-finance/securo/issues/1738 (community feedback)
19. https://github.com/securo-finance/securo/issues/871 (community feedback)
20. https://github.com/securo-finance/securo/issues/182 (community feedback)

The public demo exists but was not opened. No source code was read. Two third-party review pages appeared in search and were not used.
