# UX principles: making financial information clear

Agent B, 2026-11-30. Principles and problems only. Codes such as [YN-1] point to the source register at the end of [products.md](products.md), where each source has its URL and mark. Nothing was tested and no product was used.

How to read each entry:
- **Evidence** is what a source says. **snippet** means only a search summary was seen, so treat it as weak.
- **For us** is a requirement candidate. It is our opinion unless a source is cited. It needs the owner's approval.

## 1. Information hierarchy

**1.1 One headline number is useful only if people know what it includes.**
- Prevents: acting on a figure that means something else.
- Evidence: A Lunch Money user asked for a definition of "Safe to Spend" and the team added one [LM-1]. PocketGuard has to say its headline is "a budgeting calculation, not your current bank balance" [PG-1]. Monarch argues for one number because category budgets are "too complicated to keep up with", but this is marketing without data, and it admits the approach "can lack structure" [MM-1].
- For us: Free Money always carries a one-sentence definition that a person can read without opening anything.

**1.2 The headline must open, not only its parts.**
- Prevents: an unexplained total surrounded by explained parts.
- Evidence: Simplifi says each section "except Left This Month" can be expanded [SI-1], so the main result is the one that does not open. YNAB's troubleshooting guide sends people to a breakdown that names each cause [YN-1].
- For us: supports our approved feature. Every line of the calculation leads to the transactions, dates and rates behind it, and the lines add up to the total on screen to the centavo.

**1.3 Explain in layers, on request.**
- Prevents: early detail that destroys a simple, correct mental model.
- Evidence: Two studies (of an emotion-detection system, not finance) found that constant detailed feedback was distracting, and that simpler feedback first may help people build working models [PD-1]. A later study reportedly found that progressive disclosure did not reduce mental load (snippet) [PD-2]. So layering is reasonable, not proven.
- For us: layer 1 is the sentence, layer 2 the few-line sum, layer 3 the items. Layer 2 alone must be a complete and true answer.

**1.4 One concept, one calculation everywhere.**
- Prevents: two places disagreeing, which makes both suspect.
- Evidence: Firefly III showed two "left to spend" values because one included today and the other did not [FF-1]. Sure showed the same amount with the wrong currency in a group total [SURE-2].
- For us: a test that every place showing a glossary term gives the same value for the same date, with the date boundary stated.

## 2. Misread numbers

**2.1 People compare every number with their bank. Explain that gap first.**
- Prevents: "the app is wrong" when the app is measuring something else.
- Evidence: PocketGuard's help answers why the figure is negative with money in the account [PG-1]. A Simplifi user reported +6,626 "available" against a bank balance of -1,965 (snippet) [SI-2]. CFPB focus groups and interviews (36 people, not representative) describe balances that differ by channel or miss activity [CF-1].
- For us: the explanation offers two views that end in the same number: *from bank to free* (money in Spending Accounts, minus Owed, minus unused Reservation) and *from month to free* (Carried Over + This Month - Set Aside). We recommend the bank view first, because it answers the more common question. This is an inference, not a tested result.

**2.2 Money already used but not yet posted is the classic trap.**
- Evidence: Sure's issue: an account may show 3,000.00 with 2,650.00 usable, and some banks add overdraft to "available" [SURE-1]. CFPB: posting lags made people believe funds were available [CF-1]. One Securo user, with a Swedish bank and not Pluggy, saw pending purchases arrive as positive amounts next to the settled ones [SE-5].
- For us: state whether pending items are counted, never use the bank's "available" figure as money, and never count overdraft or credit limits (Q7 is supported).

**2.3 A fallback value must never look like a fact.**
- Evidence: in Ghostfolio, when a quote failed, an old trade price gave "a plausible-looking price, a wrong value, and a wrong performance figure", with no error, misstating about a quarter of one portfolio [GF-2]. Filling gaps with a later price created "a large fake gain" [GF-1].
- For us: four visible states in words: *reported*, *calculated*, *estimated*, *unavailable*. Any total containing an estimate or a stale rate inherits that state and shows the oldest date used. This supports Q8 and Q16.

**2.4 Zero, empty and unavailable are different.**
- Evidence: Firefly III's home page reported 0 on the first day of a period while the budget page was right [FF-3].
- For us: each of the three has its own text. A total with a missing part says what is missing.

**2.5 Negative must be explained, not just marked.**
- For us: a negative figure says what it means in plain words ("R$ 300 more is owed than you have"). Set Aside needs special care: see [questions.md](questions.md).

**Telling the four figures apart** (our proposal; definitions from CONTEXT.md):

| Figure | Question it answers | Likely misreading | Text that must be near it |
|---|---|---|---|
| Free Money | What can I use now, with this month's bills counted? | "My bank balance" | Bills and card purchases already subtracted; salary counts only once received |
| Forecast | What would it be if expected income arrives? | "Money I have" | Conditional wording; names the income and date it depends on; never shown without Free Money |
| Committed | What will future Installments take? | "Already subtracted" or "due now" | Not subtracted yet; future months; total and until when |
| Set Aside | What did I direct to reserve or investing this month? | "All my savings" or "spent" | "This month"; still yours; moved vs. only planned shown apart |

Rule: an adjective or a colour is not enough. Each figure keeps its own name and verb tense everywhere (is / would be / will take / was set aside).

## 3. Transaction list

**3.1 What is selected, filtered and counted must be obvious.** Prevents acting on hidden rows or reading a filtered sum as a total. Evidence: none found (assumption). For us: filters are stated in words with the number of rows and their sum, and a bulk action repeats how many rows it will change.

**3.2 Fast entry must work without leaving the keyboard, and undo makes speed safe.** Evidence: Actual documents keyboard saving and shortcuts, and calls desktop undo something "you can always rely on", while browser undo history is lost on refresh [AB-4]. For us: the 10-second test includes correcting one mistake, undo covers single and bulk edits, and we state how long undo lasts.

**3.3 Single-letter shortcuts can fire by accident.** WCAG 2.1.4 requires a way to turn them off, remap them, or limit them to focus [W1]. For us: this applies to list shortcuts, because typing is the main activity.

**3.4 Same amount and near date is not the same purchase.** Evidence: Actual merged two transactions with different bank ids [AB-2]; YNAB matches on equal amount within 10 days, and offers unmatch [YN-5]; banks edit past records and so create duplicates [YN-4]. For us: supports Q10. Show *why* items might match and which fields differ. Every accepted match can be undone.

**3.5 Catching up several days is a distinct task.** Evidence: none found (assumption from Q14). For us: entry keeps the last date, shows the running bank comparison, and can be stopped halfway with nothing lost.

## 4. Import review

**4.1 Attention is limited, so spend it on exceptions.** Evidence: Monarch lets people limit review to what rules did not handle [MM-2]. NN/g: do not confirm routine actions, because "people will stop paying attention to the question" [NN-1]. For us: supports Q10's groups. The ready group must earn its place: only items with no match doubt, no sign doubt and a known category.

**4.2 Batch acceptance needs a visible way back.** Evidence: NN/g urges undo in addition to confirmation [NN-1]; WCAG 3.3.4 accepts reversible, checked or confirmed changes of financial data [W1]; Lunch Money lets bulk review be reversed [LM-2]. For us: undo the whole batch as one unit; the summary before accepting gives count, total in, total out and dates.

**4.3 Waiting items make totals incomplete, and people must know.** Evidence: the YNAB guide says an unapproved imported item "still impacts your plan", except pending ones [YN-5]; Lunch Money's page does not say [LM-2]. We chose the opposite of YNAB, and that choice has a cost: Free Money is **too high** while purchases wait. For us: while items wait, Free Money says how many, their net amount and the last import date. Nothing is added in silence.

**4.4 Say what is uncertain and why.** Evidence: wrong merges and wrong signs reached users' ledgers with no prompt reported [AB-2, SE-5]. For us: reasons in words ("same amount, 2 days apart, different description"), not a score. Two sources disagreeing on a sign is always an exception.

**4.5 Deleted or rejected must stay so.** Evidence: Actual's file import re-imports deleted transactions by default when merging [AB-3]. For us: supports the rejected-stays-rejected rule; keep it searchable and reversible.

## 5. Budget feedback

**5.1 State facts and the next option; do not judge.** Evidence: in a large panel of bank-app logins, people look less when in debt and more when a balance turns positive [OS-1]. It measured logins, not budgeting apps or wording. Firefly III users objected to exactly zero being shown as overspending, with text like "you spent too much" [FF-2]. For us: exactly on budget is not over; give the amount over and days left; no streaks, scores or blame. We found no study proving that wording reduces abandonment.

**5.2 What rolls over must be said when it happens.** Evidence: YNAB warns that on day 1 "things may seem a bit different from what you're expecting" [YN-3]. An Actual user found that covering overspending affects the next month, "which is pretty annoying", and asked for clear docs of the two modes [AB-1]. For us (round 2 input): tracking budgets have fewer rules to misread; envelope adds a second "available" number that competes with Free Money. Evidence here favours one budgeting mode, with no silent carry.

**5.3 Feedback can license spending.** Research by Ghosh and Huang reportedly links budget feedback to more spending in some conditions (snippet only; the paper was blocked) [GH-1]. For us: "left to spend" reads as permission. Prefer "spent R$ X of R$ Y" in categories, and keep "free" for Free Money only.

**5.4 Negative categories are normal with refunds.** Evidence: refunds produce confusing placements in YNAB [YN-2]. For us: say "refunds were larger than spending this month", link to the refund, and never show a share of a negative part.

## 6. Charts

**6.1 Choose by question.** Trend over time: chart. Exact comparison or parts of one sum: table. One fact: sentence. (Opinion, consistent with WAI's advice to simplify and to state the main point in nearby text [W3].)

**6.2 Incomplete data must break, not bend.** Evidence: Ghostfolio's filled gaps [GF-1]. For us: net worth with a missing price has a visible gap or an "incomplete" period with a sentence; never interpolate, never draw to zero. Incomplete periods get no percentage change.

**6.3 A shape carries bias.** Evidence: people judge values inside a bar as likelier than values outside, and adding intervals did not fix it in one lab test with students on averages [BAR-1]. For us: do not show an estimate (net value, Forecast) as a solid mark identical to a fact; and do not rely on error bars.

**6.4 Parts-of-a-whole charts cannot hold negatives** (arithmetic). For us: a category in credit needs a table, a sentence or a signed scale.

**6.5 Gain against the CDI is a sentence first.** "You gained R$ X; the same amounts at 100% of the CDI would have gained R$ Y, before tax, up to <date>." For us: it names the period, the gross basis and the date; no annualizing under a year (Q16). Evidence for how ordinary people read benchmarks: none found.

## 7. Accessibility (primary sources: WCAG 2.2 and WAI)

| Principle | Criterion | For us |
|---|---|---|
| Colour is never the only signal | 1.4.1 (A): also for charts, failure F13 [W2] | Sign, word or pattern with every red/green; test in greyscale |
| Text contrast 4.5:1; large text 3:1 | 1.4.3 (AA) [W1] | Checked in both themes in CI |
| Marks and controls 3:1 | 1.4.11 (AA) [W1] | Chart lines, focus marks, states |
| Zoom to 200%; reflow | 1.4.4, 1.4.10 (AA); reflow exempts content that needs two dimensions [W1] | Data tables may scroll; explanations must reflow |
| Everything by keyboard, focus visible and not hidden | 2.1.1 (A), 2.4.7 (AA), 2.4.11 (AA) [W1] | Includes opening calculations, charts and review |
| Structure readable by software | 1.3.1 (A); 1.1.1 (A) [W1] | Real header cells and captions [W4]; every chart has a short description plus a visible table or text with scales, values, trends [W3] |
| Changed totals are announced | 4.1.3 (AA) [W1] | Accepting a batch or saving announces the result without moving focus, once |
| Errors identified in text | 3.3.1 (A) [W1] | Say which field and the expected format |
| Language of page and parts | 3.1.1 (A), 3.1.2 (AA) [W1] | English interface marks the owner's Portuguese text |

**Negative numbers.** Deque: colour alone is not enough; the true minus sign was the most consistent in screen readers, but Narrator did not announce it; a hyphen followed by a space can be lost; most readers skip parentheses [DQ-1]. The tests used dollars; behaviour with `-R$ 1.234,56` in pt-BR is **unknown**. For us: no accounting parentheses; spoken text says "menos" / "minus"; test with NVDA and Narrator, since this is a Windows desktop app.

**Numbers.** For us (opinion): always two decimals, aligned, currency named, and no abbreviations such as "mil" or "k" for money.

## 8. Onboarding and empty states

**8.1 An empty place explains itself.** NN/g: totally empty states "cause confusion about how and whether the system is working"; explain and link the next step [NN-2]. For us: say what will appear, why it is empty, and one action.

**8.2 First numbers need a complete minimum.** Evidence: Firefly's wrong zero at a period start [FF-3]; AJC's reviewer of PocketGuard saw a negative figure at first (snippet) [PG-2]; YNAB warns that a missing starting balance "adds money to your plan that you don't actually have" [YN-2]. For us: Free Money is *unavailable* (with a list of what is missing) until Spending Accounts have opening balances and the owner has said whether open card bills and recurring bills exist. Comparisons with past months wait for a full month of data.

**8.3 Trust comes from checking, not claiming.** Evidence: YNAB's answer to mismatches is reconciliation [YN-1]. For us: the first session ends with one comparison to the bank's balance, and a difference is shown and explainable.

**8.4 The five-minute demo tells one story.** (Opinion.) One person, frozen date, and a first stop that opens Free Money and shows the sum. The demo must include one awkward case (negative category, unavailable price, pending review), because honest handling of it is our difference.

## 9. Language

**9.1 Use a full phrase where one word is ambiguous.** Evidence: Copilot's "Free to Spend" is budget-based and leaves out recurring items [CO-1]; PocketGuard's "Leftover" subtracts goals [PG-1]; Toshl lets the user decide whether planned items count [TO-1]. Similar words mean different sums, so nobody brings a reliable meaning. For us: avoid "saldo", "disponível", "sobra" and "previsto" as bare labels. Candidates to test, not decided: "Dinheiro livre"; "Se o salário chegar" style for Forecast; "Comprometido nos próximos meses"; "Separado neste mês"; "Veio do mês anterior".

**9.2 Do not assume people know the CDI.** Evidence: in a survey ordered by 99Pay (400 Northeast respondents of 1,800 bank customers), 24% said they know it well, 33% a little, 22% only heard of it, and 22% do not know it. The article's bases are not clear and it reports self-assessment [BP-1]. For us: keep CDI, IR and IOF by name, each with a one-line meaning where first used, in both languages. "Net" says "if you redeemed today".

**9.3 Short labels grow when translated.** W3C: short strings of up to 10 characters can grow to 200-300% [W5]. Portuguese is also the source here, so check both directions. For us: test each label in the longer language.

**9.4 Brazilian formats in an English interface can mislead.** `R$ 1.234` could be read as one point two by an English reader. (Assumption.) For us: always show centavos, write dates with the month as a word in English text, and say once that formats are Brazilian.
