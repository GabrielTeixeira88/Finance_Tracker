# Actual Budget

Claims carry a source number, e.g. [1]. Nothing was tested. Quotes were extracted by a page-reading tool; check them before reusing.

## 1. What it is and who it's for

An open-source, local-first budget app with optional self-hosted sync. It suits people who want to plan spending closely and keep their own data. (assumption, from the docs read)

## 2. Financial philosophy

- Envelope is the default. The goal is that "all income is assigned to a specific category" [1], using only money already held.
- Tracking is the alternative: you plan expected income and spending, and nothing carries over by default [2]. The team says it believes envelope is "a more capable style of budgeting" [2].
- A credit card is an ordinary account with a negative balance. A purchase reduces on-budget money when it is categorized; paying the bill moves money between accounts [3]. A credit limit is not spending money [3]. Both match our decisions.

## 3. Distinctive features and workflows

- **Envelope:** "To Budget" is income with no category, meant to reach zero. Income can be held for next month [1].
- **Tracking:** shows Projected Savings during the month and Saved or Overspent afterwards. Overspending rolls over only by a manual choice [2].
- **Rules:** three stages, ranked by specificity inside each. The app writes rules from user behaviour, and that can be turned off [4].
- **Reconciliation:** enter the statement balance, mark matching items cleared, then lock them. Editing a locked item warns first [5].
- **Import matching:** by ID first, then similar date, same amount and similar payee. A match updates the manual entry automatically [6].
- **Brazil:** Pluggy.ai is a listed provider [7]. The setup page still calls it experimental and needs the user's own credentials [8].

## 4. Strengths

- Clear data ownership. The docs state plainly that end-to-end encryption does not cover bank credentials [7].
- Reconciliation against a bank figure, with locking [5].
- Purchase-day accounting for cards, without treating the payment as spending [3].

## 5. Weaknesses and user complaints

- **Silent merging.** A R$ 600 Pix was matched to part of an unrelated split within 7 days, so it never appeared on its real date. A maintainer said matching splits is deliberate and that this was the first such report; the reporter agreed it was a specific case [9].
- **Unstable provider IDs.** A European integration overwrote unrelated transactions because the bank's reference was "not a stable identity" [10]. It was closed as not planned and moved to a feedback thread. This is not a Pluggy case.
- **Sync that never settles.** Pluggy sync rewrote about 340 unchanged transactions on every run, and the database grew about 16 MB a day. Fixed [11].
- **Brazilian cards.** One user said Actual doesn't track statement closing dates or bill payments: "a bit more troublesome to handle credit cards than I expected" [12].
- **Privacy worry.** "I don't feel so comfortable exposing all my financial information to pluggy" [12].
- **Tracking mode.** Some experimental features may not support it [2].

## 6. Ideas worth considering for us (opinion)

- **Adapt:** reconciliation as a dated statement check that locks what it confirmed. We compare balances after an import (Q10) but have no equivalent for manual use.
- **Adapt:** tracking-style monthly limits, no automatic rollover.
- **Avoid:** automatic merging of an import into an existing entry. This supports our Possible Match rule.
- **Avoid:** treating any provider field change as a change. Compare only fields that matter.
- **Adopt:** the honesty of saying exactly what encryption and local storage don't cover.

## 7. Sources (all accessed 2026-11-30)

1. https://actualbudget.org/docs/getting-started/envelope-budgeting (official docs)
2. https://actualbudget.org/docs/getting-started/tracking-budget (official docs)
3. https://actualbudget.org/docs/budgeting/credit-cards/ (official docs)
4. https://actualbudget.org/docs/budgeting/rules/ (official docs)
5. https://actualbudget.org/docs/accounts/reconciliation (official docs)
6. https://actualbudget.org/docs/transactions/importing/ (official docs)
7. https://actualbudget.org/docs/advanced/bank-sync/ (official docs)
8. https://actualbudget.org/docs/advanced/bank-sync/pluggyai/ (official docs)
9. https://github.com/actualbudget/actual/issues/7855 (community feedback)
10. https://github.com/actualbudget/actual/issues/8701 (community feedback)
11. https://github.com/actualbudget/actual/issues/8390 (community feedback)
12. https://github.com/actualbudget/actual/issues/3995 (community feedback)
