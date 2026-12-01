# Domain model

Status: **approved.** What exists and which rules always hold. Terms are in `CONTEXT.md`. Tables are designed in phase 10.

```
Dataset
 ├─ Account (spending | reserve) ──< Transaction >── Category >── Category Group
 ├─ Card ──< Card Bill
 │    └──< Card Purchase | Installment Purchase ──< Installment
 ├─ Recurring Item ──< Expected Item ── matched by ── Transaction
 ├─ Reservation (month)     Budget (Category, month)
 ├─ Holding ──< Lot ──< Redemption
 │         └─ Manual Asset ──< Buy | Sell, Price (date)
 ├─ Connection ──< Import ──< Imported Item ──< Source Record (versions)
 └─ Rate (date), Tax Rule (valid from, to)
```

## Kinds of transaction

| Kind | Income or spending? | Category | Effect on Free Money |
|---|---|---|---|
| Income | income | one | up |
| Spending | spending | one | down |
| Refund, Payback | negative spending | the purchase's, or one | up |
| Transfer between spending accounts | no | none | none |
| Transfer to or from a reserve account | no | none | down or up, through Set Aside |
| Card Bill payment from a spending account | no | none | none: money and Owed fall together |
| Investing | no | none | down, through Set Aside |
| Redemption | only the Realized Gain | none | up: principal through Set Aside, gain as income |

## Always true

1. `money in Spending Accounts - Owed - unused Reservation = Carried Over + This Month - Set Aside`, on every day.
2. The next month's Carried Over is this month's last Free Money plus the unused Reservation that expires.
3. `unused Reservation = max(0, min(plan, income received this month) - moved out this month)`. Money coming back doesn't reopen it.
4. An Installment Purchase's parts add up to its total.
5. A transaction has at most one Expected Item, and an Expected Item at most one transaction.
6. An Imported Item becomes at most one transaction, and only by the owner's decision.
7. A Source Record never changes; a new version is added.
8. A Lot's redeemed parts never exceed it, and their costs add up to its cost once fully redeemed.
9. Money in different currencies is never added.
10. No calculation reads the clock, a file or the network.
11. Waiting items, Budgets, Forecast, After Review, Coming Months and the History change none of the numbers in rule 1.
12. Nothing is deleted because of its age, and disconnecting a source keeps what was accepted.

## States

- **Imported Item:** waiting, then accepted, matched or rejected. Rejected can be restored. Accepted returns to waiting only for a change in amount, date or direction, for a removal, or for a status change other than a card purchase being billed **[P9]**.
- **Expected Item:** expected, then matched, skipped or deleted; overdue once its date passes.
- **Lot:** open, partly redeemed, redeemed.
- **A main number:** complete, incomplete (says what is missing) or unavailable (says why).

## Fixed-income calculation

**CDB/RDB at p% of CDI** (B3, `docs/research/technical.md`): for each published rate from the purchase date up to, not including, the value date, the daily factor is `1 + rate x p`, truncated to 16 places; the product is truncated to 16 after each step and rounded to 8 at the end. `gross = amount + amount x (factor - 1)`, interest truncated to centavos.

**Tesouro Selic:** `gross = quantity x official sell price`, truncated to centavos.

**Taxes:** yield is gross minus cost; if it isn't positive there are no taxes. `IOF = min(yield x table share, gross x 1% x days)`. `IR = (yield - IOF) x bracket rate`. Days are calendar days from the application date shown on the institution's statement. Each tax is rounded **[P1]**. `net = gross - IOF - IR`.

**Partial redemption:** the cost of the redeemed part is `cost x redeemed gross / gross before`, rounded half up; the rest stays with the Lot.
