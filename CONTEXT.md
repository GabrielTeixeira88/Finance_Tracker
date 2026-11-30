# Finance Tracker

A local-first personal finance app for one person in Brazil. It answers: how much of this month's money is still free, and what is the rest doing for me?

## Language

**Free Money**:
The money in Spending Accounts minus what is Owed and the unused Reservation. Always equal to Carried Over plus This Month minus Set Aside.
_Avoid_: Balance, available, leftover, surplus

**Owed**:
Unpaid card purchases, Installments and Expected Item bills counted up to the end of the current month. Committed is not Owed yet.
_Avoid_: Debt, liabilities

**Carried Over**:
The part of Free Money that existed when the month began: the money in Spending Accounts then, minus what was still Owed from earlier months.
_Avoid_: Rollover, previous balance

**This Month**:
The part of Free Money produced by this month's income minus this month's costs, including Expected Item bills not paid yet. A card purchase counts on the day it was made, or by Installment.
_Avoid_: Cash flow, monthly balance

**Set Aside**:
The unused Reservation plus the net amount moved this month from Spending Accounts to Reserve Accounts and investments. Negative when more principal came back than that.
_Avoid_: Savings, investment expense

**Reservation**:
The single, optional monthly amount planned for investing or reserve. Real moves use it up first, it never exceeds the income received this month, and any unused part expires at month end.
_Avoid_: Goal, envelope, savings target

**Installment Purchase**:
One purchase paid in several monthly parts (parcelamento). Its parts add up exactly to its total, and any interest is kept apart from the price.
_Avoid_: Split, recurring purchase, loan

**Installment**:
One monthly part of an Installment Purchase. The first counts in the month of purchase, each later one a month after the previous, whatever the bill's closing date.
_Avoid_: Parcel, payment

**Committed**:
Money that Installments of future months will take. Not subtracted from Free Money yet, but always shown beside it and already debt in net worth.
_Avoid_: Pending, scheduled

**Expected Item**:
A future bill or income from a recurring item the owner confirmed. Replaced by the real transaction, never added to it.
_Avoid_: Scheduled transaction, prediction

**Overdue**:
An Expected Item whose date passed with no matching transaction. A bill keeps reducing Free Money until paid, skipped or deleted; income stays out of it.
_Avoid_: Late, missed

**Forecast**:
What Free Money would be once this month's expected income arrives. Shown beside Free Money, never mixed into it.
_Avoid_: Projected balance

**Spending Account**:
An account whose balance counts toward Free Money, negative balances included and credit limits never included. Checking and cash have this role by default.
_Avoid_: Main account, liquid account

**Reserve Account**:
An account whose balance is kept out of Free Money but counts in net worth. Savings accounts have this role by default.
_Avoid_: Goal, locked account

**Lot**:
One fixed-income purchase, with its own date, rate and taxes. Two purchases of the same product are two Lots.
_Avoid_: Position, application, deposit

**Manual Asset**:
A holding whose price the owner enters, with a date, because the app does not calculate it. Its taxes are unavailable, and without a price so is its value.
_Avoid_: Other investment, custom asset

**Gross Value**:
What a Lot is worth on a date before redemption taxes.
_Avoid_: Balance, current value

**Net Value**:
The Gross Value minus the IR and IOF estimated for redeeming on that date. Always an estimate until the institution reports the real redemption.
_Avoid_: Final value, liquid value

**Dataset**:
A complete, separate set of financial data: real, demo or sandbox. Nothing is ever shared or totalled across Datasets.
_Avoid_: Profile, workspace, environment

**Source Record**:
What the institution reported about one item, kept exactly as received and never edited.
_Avoid_: Raw transaction, original

**Imported Item**:
A Source Record waiting for the owner's decision. It affects no total until accepted, and a rejected one stays rejected unless restored.
_Avoid_: Pending transaction, draft

**Possible Match**:
A suggestion that an Imported Item is already in the app, as a transaction or an Expected Item. Never merged without the owner's decision.
_Avoid_: Duplicate

**Refund**:
Money a seller returns for a purchase. Negative spending in the category and month it arrives, never income.
_Avoid_: Reversal, chargeback, credit

**Payback**:
Money another person sends for their share of a purchase. Counts like a Refund, and only once it arrives.
_Avoid_: Reimbursement, income, loan

**Category**:
The single label saying what an income or spending transaction was for. Income and spending Categories are separate; transfers, bill payments and investing have none.
_Avoid_: Tag, type, label

**Category Group**:
A named set of Categories shown together on the overview.
_Avoid_: Parent category, section

**Uncategorized**:
The visible state of an income or spending transaction with no Category yet. It still counts in every total.
_Avoid_: Other, unknown

**Backup**:
A complete copy of one Dataset made for restoring it in this app, checked after it is written. Never contains Pluggy credentials.
_Avoid_: Snapshot, export

**Export**:
A complete copy of one Dataset in an open format that other tools can read. Never contains Pluggy credentials.
_Avoid_: Backup, dump

**Unrealized Gain**:
Today's Gross Value, or a Manual Asset's value at its last price, minus what it cost.
_Avoid_: Profit, return

**Realized Gain**:
What was actually received from a redemption or sale minus what that part cost. The only gain that can reach Free Money.
_Avoid_: Profit, income

**CDI Comparison**:
What the same amounts on the same dates would have gained at 100% of the CDI, set against the gross gain.
_Avoid_: Benchmark, target
