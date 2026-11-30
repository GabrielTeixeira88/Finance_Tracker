# Sure

Nothing was tested. Quotes were extracted by a page-reading tool; check them before reusing.

## 1. What it is and who it's for

A "fully-featured personal finance and wealth management app", self-hostable, a community fork of Maybe Finance under AGPLv3 [1]. It covers families, many bank providers and an AI assistant. (AI and family features are out of our scope.)

## 2. Financial philosophy

- Net worth first: accounts are assets or debts, and the headline is total value over time [2].
- Budgets are monthly limits per category; rollover is off by default and never carries overspending [3].
- Investing can count as spending: a contribution from a cash account is an expense by default, with overrides [4]. This is the opposite of our Q4 rule.

## 3. Distinctive features and workflows

- **Recurring:** detection needs at least three occurrences in three months, the last within 45 days. Detections stay Suggested and create no projection until confirmed. A detected payment is suggested, not linked by force [5]. Very close to our Expected Item.
- **Transfers:** opposite signs in different accounts within a date window become a pending suggestion. Until confirmed, nothing changes; a rejection keeps both transactions [4].
- **Imports:** staged (upload, configure, clean, map, confirm), with revert [6]. File imports do not check against bank-synced data: "Do not assume that file imports automatically deduplicate" [6].
- **Statements:** uploaded files give opening and closing balances to check against [2].
- **"Really free" (preview):** cash accounts minus the part earmarked for goals, never below zero [3]. The docs do not mention card debt, upcoming bills or income in this figure. Unpaid bills appear as reserved on a category but do "not reduce the available amount" [3]. Whether card debt is subtracted is **unknown**.

## 4. Strengths

- Suggest, then confirm, for transfers and recurring items, with remembered rejections [4][5].
- Transfers never change net worth, apart from fees as separate expenses [4].
- Says when a foreign bill has no exchange rate instead of dropping it [3].

## 5. Weaknesses and user complaints

- **Wrong net worth destroys trust.** One user had to "manually create a fake transaction for each account" [7]. Another, with net worth at $0.00: "can't trust it at the moment" [8]. Both issues were still open.
- **Account types with hidden rules.** Transactions in "Other" accounts do not change the balance. A user's answer: if intended, the interface should not allow adding them [8].
- **Translation.** "Suggestion: rework the inconsistent i18n system" is open with 23 comments (title only, not read) [9].
- **Lots.** Per-lot cost basis is still an open request (title only) [9].
- **Duplicated scope.** The guide alone lists sharing, AI, goals, insights, mobile and many providers; parts are marked preview [2][3].

## 6. Ideas worth considering for us (opinion)

- **Adopt:** remembered rejections for matches and transfer pairs.
- **Adapt:** recurring detection as suggestion only, if we detect at all. Our rule needs only confirmed recurring items, so manual creation is enough for v1.
- **Avoid:** "free" that ignores card debt. Also avoid flooring at zero, which hides a real shortfall. Our Free Money can be negative.
- **Avoid:** accounts where adding a transaction silently changes nothing. Check our Manual Asset and Reserve Account for the same trap.
- **Never** let net worth fall to zero on missing data; our "incomplete" rule answers this complaint.

## 7. Sources (all accessed 2026-11-30)

1. https://docs.sure.am (official docs)
2. https://docs.sure.am/guide.md (official docs)
3. https://docs.sure.am/guides/app-features/budgets.md (official docs)
4. https://docs.sure.am/guides/key-concepts/transfers.md (official docs)
5. https://docs.sure.am/features/recurring-transactions.md (official docs)
6. https://docs.sure.am/guides/app-features/csv-imports.md (official docs)
7. https://github.com/we-promise/sure/issues/10 (community feedback)
8. https://github.com/we-promise/sure/issues/88 (community feedback)
9. https://github.com/we-promise/sure/issues?q=is%3Aissue+sort%3Acomments-desc, list of titles (community feedback)

A directory listing of Sure's repository was opened once; file names only, no code read, and no claim here relies on it.
