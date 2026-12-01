# Edge cases and expected results

Status: **approved.** Each row becomes at least one test. Amounts are invented and in R$. Fixed-income rows use the Banco Central's published CDI, which is 0.050788% a day from 01/10 to 27/11/2026.

## 1. Free Money, one month

Opening on 01/11: checking 1,200 and cash 50 (spending), savings 2,000 (reserve), unpaid card purchases 300. Reservation plan 500. Expected bills: rent 900, internet 100.

| Event | Money | Owed | Unused Reservation | **Free** | = Carried + Month - Set Aside |
|---|---|---|---|---|---|
| 01/11 opening | 1,250 | 1,300 | 0 | **-50** | 950 - 1,000 - 0 |
| 05/11 salary 3,000 | 4,250 | 1,300 | 500 | **2,450** | 950 + 2,000 - 500 |
| 06/11 card groceries 240 | 4,250 | 1,540 | 500 | **2,210** | 950 + 1,760 - 500 |
| 07/11 card purchase 300 in 3 | 4,250 | 1,640 | 500 | **2,110** | 950 + 1,660 - 500; Committed 200 |
| 08/11 move 200 to savings | 4,050 | 1,640 | 300 | **2,110** | 950 + 1,660 - 500 |
| 10/11 rent paid 900 | 3,150 | 740 | 300 | **2,110** | 950 + 1,660 - 500 |
| 12/11 pay card bill 300 | 2,850 | 440 | 300 | **2,110** | 950 + 1,660 - 500 |
| 15/11 refund on the card 40 | 2,850 | 400 | 300 | **2,150** | 950 + 1,700 - 500 |
| 01/12, internet still unpaid, no December items | 2,850 | 500 | 0 | **2,350** | 2,450 - 100 - 0 |

December: the 300 Reservation expired into Carried Over, internet is Overdue and still Owed, and installment 2 counts.

## 2. Transfers, refunds, cards

| Case | Expected |
|---|---|
| 200 between two spending accounts | Free Money unchanged; no income, no spending |
| Out on 31/10, in on 01/11 | One transfer on 31/10; Free Money the same on both days **[P6]** |
| Balance compared on 01/11 before the second side arrives | Difference of 200 labelled "transfer in transit" |
| 200 out, 195 in | Not suggested; can be paired with 5 recorded as a fee |
| Only the outgoing side imported, marked as a transfer | Counts once; the incoming side is later recognised |
| Refund in December of a November purchase | November unchanged; December spending falls, even below zero |
| Refunds linked above the purchase price | Refused |
| Payback expected but not received | Forecast only |
| Card bill 300, paid 100 | Money and Owed fall by 100; 200 stays Owed |
| Card bill 300, paid 350 | Owed for that card becomes -50, a credit |
| Interest charged on the card | Spending on the day charged |
| Bank's bill total 310, app's 300 | Difference of 10 shown; nothing adjusted |
| Bill paid from a reserve account, 300 | Set Aside falls by 300 (came back), Owed falls by 300, Free Money rises by 300 |
| Spending 80 directly from a reserve account | Came back 80 and spending 80; Free Money unchanged |
| Salary 1,000 into a reserve account | Income 1,000 and moved 1,000; uses the Reservation |
| Savings yield 5 in a reserve account | Net Worth +5; Free Money and Reservation unchanged |

## 3. Installments

| Case | Expected |
|---|---|
| 100 in 3 | 33.34, 33.33, 33.33 |
| Bank reports 33.33, 33.33, 33.34 | Bank's amounts used; the total still matches |
| Bought 31/01 in 3 | Counts in January, February and March |
| Bank hasn't sent part 2 in its month | Still counts |
| Part 2 dated by the bank in the following month | Our month is kept; no review |
| Parts 2 and 3 paid early in month 2 for 60 | 60 counts in month 2; month 3 has none |
| Cancelled after part 1 | Parts 2 and 3 removed after the owner confirms; parts still sent go to review |
| Joined midway, first seen at part 4 of 10 | Parts 4 to 10 exist; earlier parts, total and interest unavailable |
| Open Finance without the total | Total unavailable until all parts are known or the owner enters it |

## 4. Recurring items

| Case | Expected |
|---|---|
| Bill on day 31, in February | Last day of February |
| Expected 100 exact, real 100 four days late | Suggested; once matched it counts once |
| Expected 100 exact, real 103 | Not suggested; the owner may still match by hand |
| Yearly estimate 900, real 1,010 | Suggested (within 20%); 1,010 replaces 900 |
| Expected income not arrived by its date | Overdue, never in Free Money |
| Overdue bill skipped | Free Money rises by its amount |

## 5. Import and review

| Case | Expected |
|---|---|
| Same import twice | Second changes nothing |
| Two identical coffees, same day, one import | Two items |
| Same purchase typed by hand two days earlier | Possible Match, never merged alone |
| Same `providerId`, new Pluggy `id` | Recognised; nothing asked |
| New `id`, no `providerId`, same fingerprint | Possible Match with the earlier decision preselected |
| Card purchase goes from `PENDING` to `POSTED` with a bill | Bill updated; not returned to review **[P9]** |
| Accepted amount 50 becomes 55 at the bank | Returns to review; 50 counts until decided |
| Item missing for 3 days and back | Nothing asked **[P7]** |
| Item missing for 7 days | Owner asked; still counted until decided |
| Read is empty and the authorization has expired | Nothing removed; asks to renew **[P7]** |
| Card amount positive but typed `CREDIT` | Review, unclear direction |
| Scheduled payment dated next week | Waits; can't be accepted yet **[P10]** |
| `2026-11-10T02:00:00Z` | 09/11/2026 in Brazil **[P11]** |
| Waiting: outgoing 100, and outgoing 40 as a Possible Match; Free Money 500 | After Review 360 to 400 |
| Waiting: incoming 70 as a Possible Match; Free Money 500 | After Review 500 to 570 |
| Item of unclear type | Out of the range and named |
| BRL amount with three decimals | Refused as unreadable, never rounded |
| File changes encoding midway, or has a broken row | Whole file refused, with the row named |
| OFX closing balance differs by 12 | Difference shown; nothing adjusted |

## 6. Other currencies and rounding

| Case | Expected |
|---|---|
| Card purchase of US$ 20 with the bank's 112.40 | 112.40 counts; US$ 20 kept in the Source Record |
| The same without a BRL amount | Waits in review, named outside the After Review range **[P3]** |
| Bank changes 112.40 to 113.10 | Returns to review |
| IOF of 3.93 on a separate line | Separate spending |
| Dollar balance kept as a Manual Asset | Net Worth only, at the typed BRL value and date |
| Adding BRL and USD | Error |
| 0.10 + 0.20 | 0.30 exactly |
| 9,007,199,254,740,993 centavos saved and read | The same value |

## 7. Balances and reconciliation

| Case | Expected |
|---|---|
| Opening 1,200 on 01/11, spending 100 on 02/11 | 1,200 on 01/11; 1,100 on 02/11; unavailable on 31/10 |
| Transaction added later with a past date | Balances from that date on change, and the explanation shows it |
| Account changes from spending to reserve on 15/11 with 400 | Set Aside +400 on 15/11; earlier months unchanged |
| Bank 1,090, app 1,100 after import | Difference -10 shown; nothing created |

## 8. CDI accrual (CDB at 100% unless stated, bought 01/10/2026)

| Case | Expected |
|---|---|
| 1,000 on 30/11/2026 | 39 rates, factor 1.01999966, gross **1,019.99** |
| 1,000 at 110% on 30/11/2026 | factor 1.02202093, gross **1,022.02** |
| 10,000 on 19/11, 20/11 (holiday), 21/11 and 23/11, 24/11 | 10,168.96; 10,174.13; 10,174.13; 10,174.13; 10,179.30 |
| 10,000 on 11/10, 12/10 (holiday), 13/10 | 10,035.60 on all three |
| Last rate is 27/11 (Friday); today is Wednesday 02/12 | Value dated 30/11 **[P14]** |
| A weekday without a rate, and later rates exist | Not a business day |
| No rate after the purchase date yet | Gross equals cost |
| More than 5 weekdays in a row without a rate, then rates again | Unavailable; the download is asked for again **[P18]** |

## 9. IOF and IR (same Lots, rounding **[P1]**)

| Case | Yield | IOF | IR | Net |
|---|---|---|---|---|
| 10,000, day 0 | 0 | 0 | 0 | 10,000.00 |
| 10,000, day 1 (96%) | 5.07 | 4.87 | 0.05 | 10,000.15 |
| 10,000, day 10 (66%) | 35.60 | 23.50 | 2.72 | 10,009.38 |
| 10,000, day 29 (3%) | 102.06 | 3.06 | 22.28 | 10,076.72 |
| 10,000, day 30 (0%) | 107.19 | 0 | 24.12 | 10,083.07 |
| 1,000, day 60 | 19.99 | 0 | 4.50 | 1,015.49 |

| Days held | 180 | 181 | 360 | 361 | 720 | 721 |
|---|---|---|---|---|---|---|
| IR rate | 22.5% | 20% | 20% | 17.5% | 17.5% | 15% |

10,000 at 110%, valued on 30/11/2026, crossing a bracket:

| Bought | Days | Yield | IR | Net |
|---|---|---|---|---|
| 03/06/2026 | 180 | 724.36 | 162.98 | 10,561.38 |
| 02/06/2026 | 181 | 730.66 | 146.13 | 10,584.53 |
| 05/12/2025 | 360 | 1,532.52 | 306.50 | 11,226.02 |
| 04/12/2025 | 361 | 1,539.51 | 269.41 | 11,270.10 |

| Case | Expected |
|---|---|
| Tesouro Selic worth less than its cost | No IOF, no IR |
| A date before a tax rule's validity | Unavailable |
| Bank's IR 4.49, ours 4.50 | Difference 0.01, labelled rounding |
| Tesouro Selic total 15,000 | Custody estimate 10.00 a year (0.20% of 5,000); Net Value says "before custody" **[P15]** |
| Tesouro Selic total 10,000 | No custody line or label |
| Sale receives 8.00 less because of custody | Realized Gain 8.00 lower; no separate spending |
| Semester charge of 12.00 | Spending 12.00 |

## 10. Buys, sells, redemptions

| Case | Expected |
|---|---|
| Lot cost 1,000, bank pays 1,015.49 into checking | Came back 1,000; Realized Gain 15.49; Free Money +1,015.49 |
| Bank paid 1,015.50 instead of our 1,015.49 | 1,015.50 used; difference kept |
| Half of a Lot redeemed: cost 1,000, gross 1,020, redeemed gross 510 | Cost of the part 500; 500 stays |
| Pot with Lots of 300 (older) and 200, redeems 100 | Older suggested; owner confirms **[P2]** |
| Holding still reported after full redemption | Review; counts once |
| Asset: buy 10 at 20, buy 10 at 30, sell 5 at 40, no fees | Average 25; Realized Gain 75; 15 left costing 375 **[P12]** |
| Receita's example: buy 100 at 10.00, 200 at 9.25, 500 at 7.50 | Average 8.25 |
| Buy 3 for 100.00 in total, sell 1, 1, 1 | Costs 33.33, 33.34, 33.33; nothing left |
| Buying fee 5, selling fee 2 | Cost +5; proceeds -2 |
| Fee not known | Not included, and the gain says so |
| Dividend 12 into checking; into a reserve account | Income 12; Net Worth +12 only |
| An older buy added after a sale | Later gains recalculated and the change is shown; Free Money's total is the same |
| Selling more than held | Refused |
| Manual Asset without a price | Value unavailable; Net Worth incomplete |

## 11. History [P19]

| Case | Expected |
|---|---|
| Lot bought 5 years ago, rates known | A value for every day since |
| ETF priced on 31/01 and 28/02 only | Two points, no line between |
| Deposit of 1,000 into a Pot worth 500 | Value 1,500 and invested +1,000 that day; gain unchanged |
| Net Worth on 15/02 with that ETF | Uses the 31/01 price and shows its date |
| Asset with no price yet on that day | Net Worth that day is incomplete |
| Bank reports an ETF price, not reviewed | Not used |
| The same, accepted | Used, marked as the bank's |
| Pluggy disconnected | Accepted history unchanged |
| A day before the opening balances | Unavailable |
