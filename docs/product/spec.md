# Spec: Finance Tracker v1

Status: **approved by the owner on 2026-11-30.** Terms are defined in `CONTEXT.md`, technical choices in `docs/adr/`, and expected results in `edge-cases.md`. Decisions come from `experiment/LOG.md` (Q and R numbers). **[P1]** to **[P19]** mark values and rules settled in this phase; section 7 explains each one.

## 1. Problem

A person in Brazil with a salary, a card, installments and some fixed income can't answer *"how much of this month's money is still free?"* The bank balance ignores the card, the installments and the bills still to come. Apps that show a "free" number don't document how these are treated, and imported mistakes reach the totals before anyone checks them.

## 2. Solution

A local Windows app that shows one defined number, **Free Money**, and lets it be opened down to each transaction. Bank data is reviewed before it counts. Fixed income shows gross, taxes and net per Lot, for any date.

## 3. User stories

"I" is the owner unless stated. Each group lists what must be true to accept it.

### Overview and Free Money

1. I see Free Money as the main number, so that I know what I can still use this month.
2. I open Free Money as bank-to-free and as month-to-free, so that I understand why it differs from my bank.
3. I open any main number down to its transactions, rates and rules, so that I can trust it.
4. I see Committed, Forecast and After Review beside Free Money, so that nothing is hidden and nothing is mixed in.
5. I see what moved, what is still planned and what came back in Set Aside, so that investing never looks like spending.
6. I plan one monthly Reservation, so that money I intend to invest isn't shown as free.
7. On the first visit of a month I see what changed, so that the new number doesn't surprise me.
8. I see Net Worth with its own explanation, so that I know what I own after what I owe.
9. I see the Coming Months, so that yearly bills and installments don't surprise me.

**Accept when:** both explanations give the same total on every day of the demo; a negative number says whether expected income covers it; Free Money is unavailable until opening balances, open Card Bills and recurring bills are known or confirmed as none; in a first-use test, a person new to the app explains the difference from the bank within 60 seconds; a missing price or rate makes a number unavailable or incomplete, never zero.

### Accounts, transactions and transfers

10. I create accounts with a spending or reserve role and an opening balance, so that only usable money counts.
11. I add a spending by keyboard in under 10 seconds, so that catching up is quick.
12. I record income, transfers, Refunds and Paybacks as what they are, so that totals mean something.
13. I edit or delete a manual transaction and can undo it, so that mistakes are cheap.
14. I search and filter transactions, so that I can find any of them.
15. I see an account's balance on any past date, so that I can compare it with a statement.
16. I archive an account I no longer use, so that history stays correct.

**Accept when:** transfers, Card Bill payments and investing never appear as income or spending; a balance on a date is the opening balance plus everything up to that date; a role change never alters past months; used accounts can be archived but not deleted.

### Cards and installments

17. I record a card purchase on the day I made it, so that Free Money is right before the bill arrives.
18. I record an Installment Purchase, so that each part counts in its month and the rest shows as Committed.
19. I see Card Bills with closing and due dates, so that I know what to pay and when.
20. I compare a Card Bill with the bank's total, so that I notice something missing.
21. I pay a bill in full, in part or too much, so that what I still owe stays right.
22. I record early payment or cancellation of installments, so that future months are right.

**Accept when:** parts always add up to the purchase; moving a purchase between bills changes no total; a Bill Check difference is shown and never adjusted; interest is unavailable, never zero, when the cash price is unknown.

### Recurring items

23. I confirm monthly or yearly recurring bills and income, so that bills count from day 1 of their month. **[P13]**
24. I match a real transaction to its Expected Item, so that it is never counted twice.
25. I skip, delete or keep an Overdue item, so that forgotten bills stay visible.

**Accept when:** expected income never enters Free Money; a yearly bill marked as estimated is replaced by the real amount.

### Categories and budgets

26. I group Categories and give each transaction one, so that I see where money went.
27. I see Uncategorized items, so that I can finish the job.
28. I rename, archive or merge Categories, so that history survives changes.
29. I set monthly Budgets and see what is Still Allowed, so that I notice overspending.

**Accept when:** Uncategorized counts in every total; Budgets start fresh each month, never change Free Money and never use the word "free"; exactly on the limit isn't over; a Category can be negative.

### Import and review

30. I import from Pluggy's sandbox, or my own accounts if I choose, so that I type less.
31. I import OFX, CSV and card files read only on my computer, so that I can work without Pluggy.
32. I map a CSV layout once after a preview with totals, so that the next file is automatic.
33. I review items grouped by what needs judgment and accept the ready ones together, so that review is fast.
34. I see Possible Matches, transfer pairs and suggested Categories, so that I decide and the app doesn't.
35. I undo an accepted batch, so that fast review is safe.
36. I see where every transaction came from, so that I can check its Source Record.
37. I see the bank's balance beside the app's after an import, so that I notice a gap.
38. I disconnect Pluggy and, separately, delete imported data, so that I control both.

**Accept when:** waiting items change no total; importing the same data twice changes nothing; two identical purchases on one day stay separate; a rejected pair isn't asked again; Source Records are never edited; an unsafe or unreadable file is refused whole; no failed, empty or expired read ever removes data **[P7]**.

### Fixed income and other investments

39. I record Tesouro Selic and CDI-indexed CDB/RDB purchases as Lots, so that each keeps its own date and taxes.
40. I see Gross Value, IOF, IR and Net Value for any date with a known rate, so that I know what a redemption would pay.
41. I open a value day by day, so that I can check the calculation.
42. I record a redemption with the bank's real amounts, so that estimates give way to facts.
43. I see the Reported Value beside ours, so that I notice a difference.
44. I record buys and sells of Manual Assets and their dated prices, so that everything I own is counted.
45. I see Realized and Unrealized Gain and the CDI Comparison, so that I know how investments are doing.
46. I see Net Worth and each investment in the History, so that I can follow years of progress. **[P19]**

**Accept when:** every fixed-income case in `edge-cases.md` gives the exact centavo; tax rules carry validity dates; performance is unavailable when data is missing; periods under a year are never annualized; in the History, value and amount invested are separate lines, and a Manual Asset shows only its dated prices with no line between them; nothing is ever deleted because of its age.

### Data, privacy and the demo

47. I switch between real, demo and sandbox Datasets, so that they never mix.
48. The app makes checked Backups daily when used and before upgrades, optionally with a passphrase, so that I can recover. **[P16]**
49. I restore a Backup and Export everything, so that my data is mine.
50. I use the app offline with the last known rates, so that it doesn't depend on a connection.
51. I use it in pt-BR or English, so that I and a reviewer can both read it.
52. As a recruiter, I install the app and take a five-stop tour on fictional data, so that I understand it in five minutes.
53. As a recruiter, I open the online demo with ready-made data, so that I can look without installing.

**Accept when:** no network port is open; the only outside addresses are Pluggy, the Banco Central and the Tesouro; a Backup is restored in an automated test; Backups and Exports contain no credentials; a missing translation fails the build; the tour works on a clean machine after the installer, with no setup.

## 4. Quality rules

- WCAG 2.2 AA, and colour is never the only signal.
- "Today" and every date are Brazil's (America/Sao_Paulo). Formats are Brazilian in both languages.
- Errors say what happened and what to do. Logs never contain amounts, descriptions, names or credentials.

## 5. Testing

Good tests check behaviour from outside, never internal details. **Two places to test from [P17]:**

1. **The App API**, with a real temporary SQLite file, a fixed "today", and fake Pluggy and rate sources. Most tests live here, because it is what the screens use.
2. **The engine's calculations**, directly, for known answers and property tests.

A few Playwright tests cover the tour, keyboard entry, both languages and accessibility. There is no code yet, so there are no earlier tests to follow. Tools are in ADR 0011.

## 6. Scope

**Build order:** section 3 of the brief and opening numbers first, then the rest in reverse cut order.

**Cut order, first to go:** online demo, CSV and card files, OFX, Coming Months, History, backup passphrases, English option, CDI Comparison, Manual Assets.

**Never cut:** opening a number, Backups, import review.

**Out of scope:** several users, login, cloud sync, self-hosting, mobile, AI, splits, tags, savings goals, taxes on Manual Assets, automatic price quotes, editing Pluggy's records, fixed-rate and IPCA calculations (they are Manual Assets), accounts in other currencies, automatic updates.

**Done:** section 3 of the brief proven as in Q17 (with the new tour wording), plus one month of real use checked against the bank.

## 7. Decisions of this phase

| | Decision | Why |
|---|---|---|
| P1 | IOF and IR are each rounded half up to centavos, per Lot. Up to R$ 0.02 per Lot against the bank is labelled "rounding" | No official rule found. Half up has no bias, and two taxes can differ by a centavo each |
| P2 | When a Pot or CDB is partly redeemed, the oldest Lot is suggested and the owner confirms. Until then the redemption waits in review | No source says which deposit banks use |
| P3 | Accounts are BRL only. A card purchase in another currency uses the bank's BRL amount and keeps the original; with no BRL amount it waits in review, named outside After Review | Never invent an exchange rate |
| P4 | Possible Match: same account, direction and amount, up to 3 days apart | Covers weekends; wider gives false matches |
| P5 | Expected Item match: same direction, up to 7 days from its date, exact amount, or within 20% if estimated | Bills move and vary. These are judgment values |
| P6 | Transfer pair: same amount, opposite directions, two own accounts, up to 3 days apart. It counts once, on the outgoing date | Otherwise money in transit would vanish from Free Money |
| P7 | A missing item is raised after 7 days. A read that fails, is empty, or comes after the authorization expired never counts as missing | Pluggy says banks may hide items for 1 to 3 days, and that expired reads come back empty while still saying `UPDATED` |
| P8 | Each import reads all the history Pluggy offers (up to 12 months) | Reading only recent days misses installments and changes |
| P9 | **Changes R5:** a card purchase going from open to billed doesn't return to review | Pluggy marks every open-bill purchase `PENDING` and later `POSTED`, so R5 as written would send **every** card purchase back |
| P10 | A scheduled payment can't be accepted before its date. Future installments follow our schedule (R4) | It hasn't happened yet |
| P11 | Pluggy dates become Brazilian dates; exactly midnight UTC is read as a date without a time | Pluggy's examples show both forms. **To check in the sandbox** |
| P12 | Manual Assets use average cost, fees included | Usual for stocks in Brazil; simpler than Lots |
| P13 | Recurring items are monthly or yearly. A day that doesn't exist becomes the month's last day | Weekly was never requested |
| P14 | A Lot's value is dated to the first weekday after the last known rate, or today if that is earlier | Says exactly how fresh a value is |
| P15 | Above R$ 10,000 of Tesouro Selic, custody shows as a yearly estimate and Net Value says "before custody". A semester charge is spending; on a sale it lowers the amount received | It depends on every holding of the CPF, so an exact figure could be precise and wrong |
| P16 | Keeps the last 30 daily Backups and the last 5 made before upgrades | Enough to recover, limited disk use |
| P17 | The two places to test from, above | Fewest that cover everything |
| P18 | More than 5 weekdays in a row without a rate is treated as missing data, not holidays | Otherwise a failed download would look like a long holiday |
| P19 | The History view, approved after the spec. A price reported by the bank counts for a Manual Asset only if accepted in review, and is marked as the bank's. Net Worth on a past day uses the last price known on that day | Years of data were kept but nothing showed them |
