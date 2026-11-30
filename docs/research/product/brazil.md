# Brazilian market

Accessed 2026-11-30. Nothing was tested. **Gaps:** Organizze's help center and Reclame Aqui returned HTTP 403. Reddit was not searched successfully. Evidence on complaints is therefore thinner than I would like.

## 1. Products

| Product | What the evidence shows |
|---|---|
| Mobills | Manual and automatic accounts and cards; help center covers installments, early payment of installments, refunds and OFX [1]. |
| Organizze | Open Finance or manual; its App Store page lists bills, forecasts, maturities and "estimated after-tax value" of investments. Plans R$ 39 to R$ 79 a month or R$ 359.90 a year; 4.6 stars from about 46 thousand ratings [2]. The page shows mainly old reviews. |
| iDinheiro | Computes money available today from balance and informed future payments; with Open Finance the open card bill counts as a future payment [3]. Content updated 2026-06-11. |
| Securo | See securo.md. |
| Kinvo | Investment tracker, B3 and some bank connections, CDI, IPCA and poupança comparison, FGC coverage; 4.5 stars from about 19 thousand ratings. The page doesn't mention IR or IOF [4]. |
| Smartfolio | Manual private fixed income; see secondary.md. |

## 2. Pix

- The only solid evidence is about misclassification. A Securo rule pack "filed every Pix as a transfer", later fixed [5]. An Actual user's received Pix was absorbed into another transaction [6].
- **Implication (opinion):** Pix is a payment method, not a type. A Pix can be spending, income, Payback or an own-account transfer. Only a matched pair of own accounts should be suggested as a transfer. Nothing in Q10 contradicts this, but the spec should test it.

## 3. Cards, bills and dates

- **Two ways to date a card purchase.** Mobills shows card spending on the bill's due date (cash basis) and says purchase-date display is not available on the transactions screen [7]. Securo supports both [5]. A Brazilian user asked for the bill-payment month, with the purchase date visible [8]. Our purchase-day rule is defensible but is not what every Brazilian expects.
- **The closing day moves.** It varied by month at one bank; a fixed day gave wrong bills [9].
- **The bill is the check.** Pluggy's docs suggest comparing the transactions of a due bill with the bill's total [10].
- **Forecast bill fields are unstable.** At Itaú, 47 pending purchases moved to a closed bill and 38 moved back a day later, worth R$ 2,316.55. Another developer found `billId` more reliable, but using it to exclude transactions double counted [11].

## 4. Parcelamento

Pluggy's own docs [10] are the key source:

- Banks differ. Some send all parts at once, and most major ones send one per month.
- Part 1 carries the purchase date; later parts use the bill posting date, at some banks.
- Open Finance does not return the purchase total, and has no ID that groups the parts; heuristics are needed.
- In rare cases, a bank may drop a transaction for 1 to 3 days and send it again with a **new ID**.
- Historical fetches: 4 per CPF, per institution, per month, shared across platforms.

User evidence: one Nubank user compared Pluggy with card CSVs. Twelve parts of cancelled purchases kept arriving, two parts of a 12x purchase never did, and six NuPay refunds were missing. No answer was visible [12].

Manual apps: Mobills takes the total, creates every part in future bills, numbers them 1/10, and documents paying parts early [1][13]. Rounding isn't documented. **Paying parts early (antecipação), often with a discount, is missing from our decisions.**

## 5. OFX and CSV

- **Availability:** sources describe OFX at Banco do Brasil, Bradesco, Caixa, Itaú and Santander (2020 article, 60-day limit) [14]. Articles say Nubank exports account statements as PDF, CSV and OFX (snippet) [15]. A user had card CSVs from Nubank [12]. I found no complete current list.
- **Mess, per Mobills help [16]:** some files lack the minus sign on expenses; converted files may fail; a file can't mix account and card items; items over six months old block the import. The last two are Mobills' own limits.
- **Encoding:** accents broken in Nubank OFX (forum snippet) [17]; Securo fixed non-UTF-8 CSVs and accented headers in v0.21.0, and an OFX date that shifted by a day because of a time zone in v0.22.0 [5].
- **IDs:** FITID may be unstable at some banks, but the evidence found is foreign or general. No good Brazilian evidence. Securo keeps rows with the same FITID and day by also comparing amount and type [18].

## 6. Open Finance and privacy

- MeuPluggy is free for an individual, but connecting through it requires an active Pluggy trial. Existing connections continue afterwards; connector lists can't be edited [19]. Business pricing was called "outrageous" in 2024 [20].
- Reports in the MeuPluggy tracker (titles only): connections failing at Inter and Itaú, XP positions at R$ 0, pots not integrated, Tesouro missing at Clear [21].
- A user: "I don't feel so comfortable exposing all my financial information to pluggy" [20]. A TabNews commenter never felt comfortable with an indie author's finance SaaS [22]. Organizze says it never sells data and connections are read-only [23]. Small samples, not a survey.

## 7. Fixed income

- Pluggy reports gross `amount`, net `balance`, `taxes` (IR) and `taxes2` (IOF) on Open Finance connectors. For fixed income, `issueDate` is the position's opening date. Some Cofrinhos and Caixinhas appear as CDBs [24].
- So institution-reported net values exist, and Organizze advertises an after-tax estimate [2]. **Showing net is not unique.** Calculating and explaining it per Lot, for any date, offline, may be. I found no product documentation that does this, but the search was limited.
- Trackers' net method is undocumented in what I could read (Kinvo, Investidor10, Organizze).
- Reliability: ghost CDBs and double counting; see securo.md.
- **Tax law moves.** MP 1303 proposed a flat 17.5% and lapsed, according to press search snippets [25]. Tax tables should be data with validity dates. Phase 5 must confirm the current rule from official sources.

## 8. What users complain about

Wrong or drifting balances, duplicates and broken sync. Mobills has Reclame Aqui complaints titled about balance differences and Open Finance sync from mid-2026 (titles and snippets only, pages refused) [26]. Kinvo: a 2021 import duplicated orders and raised reported net worth about 30%; support couldn't undo it [4]. I found little current evidence on local categorization.

## 9. Opportunities (opinion)

1. Show every imported item before it counts, with the bank's bill total as proof.
2. A Free Money that treats parcelas, bills and expected income by stated rules.
3. Net-of-tax lots with the calculation open.
4. Installments that survive missing, cancelled or repeated bank data.
5. Useful without any connection, if entry or file import is fast enough.

## Sources (all accessed 2026-11-30)

1. https://ajuda.mobills.com.br/categoria/todas-as-funcionalidades.html (official docs, article list)
2. https://apps.apple.com/BR/app/id677699286 (official docs: store listing)
3. https://www.idinheiro.com.br/financaspessoais/app-idinheiro-controle-financeiro-pessoal/ (official docs: company article)
4. https://apps.apple.com/BR/app/id1327335329 (official docs: store listing; reviews are community feedback)
5. https://github.com/securo-finance/securo/releases (official docs)
6. https://github.com/actualbudget/actual/issues/7855 (community feedback)
7. https://ajuda.mobills.com.br/artigo/360051942134-despesas-do-cartao-de-credito-aparecem-no-dia-do-vencimento.html (official docs)
8. https://github.com/securo-finance/securo/issues/169 (community feedback)
9. https://github.com/securo-finance/securo/issues/92 (community feedback)
10. https://v2.docs.pluggy.ai/en/docs/products/credit-card-installments (official docs)
11. https://github.com/pluggyai/meu-pluggy/issues/25 (community feedback)
12. https://github.com/pluggyai/meu-pluggy/issues/33 (community feedback)
13. https://ajuda.mobills.com.br/artigo/44243003508123-como-criar-uma-transacao-parcelada-no-cartao-de-credito-manu.html (official docs)
14. https://www.facilite.co/como-exportar-arquivo-ofx-dos-principais-bancos (community feedback: vendor article dated 2020, incomplete)
15. https://plusdin.com.br/como-ver-extrato-nubank/ and similar (community feedback, search snippets only)
16. https://ajuda.mobills.com.br/artigo/360052620713-nao-consigo-importar-arquivos-ofx.html (official docs)
17. https://www.projetoacbr.com.br/forum/tags/nubank/ (community feedback, search snippet only)
18. https://docs.usesecuro.com/docs/features/import (official docs)
19. https://actualbudget.org/docs/advanced/bank-sync/pluggyai/ (official docs)
20. https://github.com/actualbudget/actual/issues/3995 (community feedback)
21. https://github.com/pluggyai/meu-pluggy/issues (community feedback, titles only)
22. https://www.tabnews.com.br/tassionoronha/pitch-criei-um-gerenciador-financeiro-open-soruce-e-batemos-2k-stars-no-github-em-menos-de-6-meses (community feedback)
23. https://www.organizze.com.br/ (official docs)
24. https://docs.pluggy.ai/docs/investments (official docs)
25. https://borainvestir.b3.com.br/?p=59887 and https://www.infomoney.com.br/?p=3056090 (community feedback: press, search snippets only)
26. https://www.reclameaqui.com.br/mobills-educacao-financeira/ complaint pages (community feedback, search snippets only, page refused)
