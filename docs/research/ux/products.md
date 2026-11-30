# Product entries and source register

Agent B, 2026-11-30. What each product makes clear, what confuses its users, and the lesson. Not a feature list. Issue reports are individual experiences: they show that a confusion happens, not how often.

## Monarch Money
- **Makes clear:** one flexible-spending number, defined as income minus fixed costs, non-monthly costs and goals [MM-1]. Review can be limited to items that rules did not handle [MM-2].
- **Confuses:** its help centre lists questions on why "Left to Budget" changes with the budgeting mode and why a total is not the sum of its parts (seen as a search snippet; the page refused access) [MM-3]. Monarch's own blog says flex budgeting "can lack structure" [MM-1].
- **Lesson:** two modes for one number produce a question nobody can answer from the screen. Keep one definition.

## Actual Budget
- **Makes clear:** the tracking mode separates projected from actual savings and renames the figure when the month ends [AB-5]. Undo is documented as always reliable on desktop [AB-4].
- **Confuses:** a user and maintainers struggled over overspending carried into the next month, and over the two budget types [AB-1]. Similar transactions were merged although their bank ids differed [AB-2]. Deleted items can return on file import [AB-3].
- **Lesson:** name figures by tense (would be / was). Uncertain merges belong to the owner. A rule that changes next month needs a visible cause.

## Sure
- **Makes clear:** an open proposal separates the booked and bank-reported available balances, and keeps overdraft out of assets [SURE-1].
- **Confuses:** only the booked balance is shown, so committed money looks spendable [SURE-1]; converted totals can be wrong with a plausible symbol, and stay wrong until a cache expires [SURE-2]. Several issue titles concern excluded or closed accounts still inside net worth [SURE-3] (titles only).
- **Lesson:** one amount cannot serve "what the ledger says" and "what I can use". A total that cannot be converted is unavailable, not unconverted.

## Firefly III
- **Makes clear:** unknown to us: its documentation refused access.
- **Confuses:** "left to spend" generated a long list of issues [FF-4]: different values in two places because of one day's boundary [FF-1]; zero shown as overspending [FF-2]; 0 on the first day of a period while another page was right [FF-3]. Most were closed as fixed, which shows the number is hard to define, not that the product is careless.
- **Lesson:** define date boundaries, zero, empty and first-day behaviour before building, and test them as known answers.

## Securo
- **What it is:** open-source, self-hosted personal finance manager with Brazilian Pluggy sync, OFX/QIF/CAMT/CSV import, demo site and AGPL-3.0 licence. Confirmed on its own site, its GitHub page and its author's Brazilian announcement [SE-1, SE-2, SE-3]. **Certainty: high** that this is the one meant, because it is Brazilian and uses Pluggy; a BetaList entry with the same name appeared in search and was not checked, and we did not ask the owner. It calls itself "Self-hosted, privacy-first" [SE-1].
- **Makes clear:** it says where data lives, and rows read from documents go through a review, with statements checked against opening and closing balances [SE-1]. How duplicates are handled is not described there.
- **Confuses:** a card's pending purchase arriving as a positive amount and staying next to the settled one (one user, Swedish bank, not Pluggy) [SE-5]; two different due dates for one card on the closing day [SE-6]. A commenter asked how to relate a card bill to its payment [SE-3].
- **Lesson:** the closing day is the hardest day for Brazilian cards. One due date per bill everywhere, and sign doubts go to review. Closest product to ours: our differences must be provable.

## YNAB
- **Makes clear:** its troubleshooting guide starts from the symptom and names causes [YN-1]. It tells people to expect surprises at the start of the month [YN-3].
- **Confuses:** returns and overpayments land in different places, and a wrong card balance "adds money to your plan that you don't actually have" [YN-2]. A yellow or red state depends on how the money was overspent [YN-3].
- **Lesson:** a sentence per cause beats a code. Distinguish over-spent by kind only if the owner can act on it.

## Lunch Money
- **Makes clear:** reviewed and unreviewed as a plain safety check, reversible singly and in bulk [LM-2]. It added a definition after a user asked [LM-1].
- **Confuses:** its headline needed a definition at all [LM-1]; the page read does not say whether unreviewed items count in totals [LM-2].
- **Lesson:** review status and "counts in totals" are two facts. State both.

## Ghostfolio
- **Makes clear:** its issue discussions separate known price, delayed price and fallback, and expected behaviours are stated [GF-2].
- **Confuses:** plausible but wrong values when prices are missing [GF-1, GF-2]; cash counted twice in totals [GF-3]; a long list of "wrong performance" issue titles [GF-4] (titles only).
- **Lesson:** performance is where a wrong number looks most convincing. "Unavailable" is the safe default.

## Mobills
- **Makes clear:** offers a forecast that includes card bills (its blog, snippet) [MB-4].
- **Confuses:** its help centre has an article titled "The balance forecast or prediction per day seems to be wrong" [MB-2]; a complaint says the app and web balances differed (snippets; both pages refused access) [MB-3]. Four store reviews we could see did not concern balances [MB-1].
- **Lesson:** forecasts get their own support question. Explain which items are in and out where the figure appears.

## Organizze
- **Makes clear:** says it compares planned entries with real transactions, and only reads what you authorize (developer claims) [OR-1].
- **Confuses:** no good evidence. Its help was not found, its complaint list refused access, and the visible store reviews are few and old [OR-1].
- **Lesson:** replacing a planned item with the real one is a shared expectation in Brazil, and supports Q6.

## Other products worth learning from
- **Quicken Simplifi:** "Left this month" excludes account balances [SI-1], which explains complaints that it disagrees with the bank (snippet) [SI-2]. Users also report a mismatch between views when savings are treated differently (snippet) [SI-3]. Lesson: our set-aside rules must be visible.
- **PocketGuard:** its help states plainly that the figure is not a bank balance, and why it can be negative [PG-1]. Lesson: write that sentence before building.
- **Copilot Money:** "Free to Spend" is budget-based and leaves out recurring bills not yet posted [CO-1]. Lesson: the same words mean the reverse of ours; do not borrow them.
- **Toshl:** lets the user decide if planned items count [TO-1]. Lesson: a switch that changes the headline's meaning makes it harder to remember which is on. We prefer two named figures.

---

# Source register (all three files)

Accessed 2026-11-30. Marks: **D** official docs, **C** community feedback, **O** public demo observation, **A** assumption, **R** UX or accessibility research. No demo was read, so no source is marked O. Reading went through a page-summarising tool, so quotes are as that tool returned them. "Snippet" means the page was not opened.

| Code | Mark | URL and note |
|---|---|---|
| MM-1 | D | https://www.monarch.com/blog/flex-budgeting-simplify-your-spending-with-just-one-number (marketing) |
| MM-2 | D | https://www.monarch.com/blog/transaction-review |
| MM-3 | D | https://help.monarch.com/hc/en-us/articles/360048883631-Creating-Your-Budget-in-Monarch (403; snippet) |
| AB-1 | C | https://github.com/actualbudget/docs/issues/107 |
| AB-2 | C | https://github.com/actualbudget/actual/issues/2562 |
| AB-3 | D | https://actualbudget.org/docs/transactions/importing |
| AB-4 | D | https://actualbudget.org/docs/getting-started/tips-tricks/ |
| AB-5 | D | https://actualbudget.org/docs/getting-started/tracking-budget |
| SURE-1 | C | https://github.com/we-promise/sure/issues/4128 |
| SURE-2 | C | https://github.com/we-promise/sure/issues/4287 |
| SURE-3 | C | https://github.com/we-promise/sure/issues?q=is%3Aissue+net+worth (titles) |
| FF-1 | C | https://github.com/firefly-iii/firefly-iii/issues/8471 |
| FF-2 | C | https://github.com/firefly-iii/firefly-iii/issues/8472 |
| FF-3 | C | https://github.com/firefly-iii/firefly-iii/issues/10079 |
| FF-4 | C | https://github.com/firefly-iii/firefly-iii/issues?q=is%3Aissue+"left+to+spend" (titles) |
| SE-1 | D | https://github.com/securo-finance/securo (README page, read after the owner lifted the code rule; AGPL-3.0; no code file opened) |
| SE-2 | D | https://usesecuro.com/ |
| SE-3 | C | https://www.tabnews.com.br/tassionoronha/pitch-criei-um-gerenciador-financeiro-open-soruce-e-batemos-2k-stars-no-github-em-menos-de-6-meses (author's post and comments) |
| SE-5 | C | https://github.com/securo-finance/securo/issues/1946 |
| SE-6 | C | https://github.com/securo-finance/securo/issues/2040 |
| YN-1 | D | https://support.ynab.com/en_us/troubleshooting-your-plan-r19HPofJo.md |
| YN-2 | D | https://support.ynab.com/en_us/credit-cards-with-a-positive-balance-an-overview-By_H6uzJo.md |
| YN-3 | D | https://support.ynab.com/en_us/when-the-month-rolls-over-a-guide-rkyyd6qC9.md |
| YN-4 | D | https://support.ynab.com/en_us/my-transactions-are-importing-more-than-once-ByyZUaPge.md |
| YN-5 | D | https://support.ynab.com/en_us/approving-and-matching-transactions-a-guide-ByYNZaQ1i.md |
| LM-1 | C | https://feedback.lunchmoney.app/overview/p/add-def-for-safe-to-spend |
| LM-2 | D | https://support.lunchmoney.app/finances/transactions/transaction-status |
| GF-1 | C | https://github.com/ghostfolio/ghostfolio/issues/7751 |
| GF-2 | C | https://github.com/ghostfolio/ghostfolio/issues/7775 |
| GF-3 | C | https://github.com/ghostfolio/ghostfolio/issues/6155 |
| GF-4 | C | https://github.com/ghostfolio/ghostfolio/issues?q=is%3Aissue+performance+wrong (titles) |
| MB-1 | C | https://apps.apple.com/br/app/id921838244 |
| MB-2 | D | https://mobills.zendesk.com/hc/en-us/articles/360051472513-The-balance-forecast-or-prediction-per-day-seems-to-be-wrong-what-can-I-do (403; title and snippet) |
| MB-3 | C | https://www.reclameaqui.com.br/mobills-educacao-financeira/divergencia-de-saldo-no-aplicativo-mobills-e-falhas-no-suporte_8ec0Z9Jb38txg9Me/ (403; snippet) |
| MB-4 | D | https://www.mobills.com.br/blog/mobills/como-utilizar-o-mobills/ (snippet; the search summary did not say which Mobills post it came from, so this URL is our best match) |
| OR-1 | C, D | https://apps.apple.com/br/app/id677699286 (reviews; description is developer claims) |
| SI-1 | D | https://support.simplifi.quicken.com/en/articles/4212702-understanding-your-spending-plan |
| SI-2 | C | https://community.simplifimoney.com/ spending plan threads (snippet only, sign-in wall; exact thread not confirmed) |
| SI-3 | C | https://community.simplifimoney.com/discussion/comment/14615/ and other threads (snippet only, sign-in wall) |
| PG-1 | D | https://pocketguard.com/help/leftover/ |
| PG-2 | C | https://www.ajc.com/news/pocketguard-review-5-things-to-know-about-the-budgeting-tool/CP275HF3W5DSZPVVSKKVONML2I (snippet) |
| CO-1 | D | https://help.copilot.money/en/articles/6045480-dashboard-tab |
| TO-1 | D | https://toshl.com/blog/left-to-spend-the-gist-of-your-finances-in-1-number-ios/ |
| SR-1 | C | https://www.serasa.com.br/credito/blog/o-que-sao-lancamentos-futuros-no-extrato-bancario/ (company blog) |
| BP-1 | C | https://bpmoney.com.br/educacao-financeira/24-dos-nordestinos-desconhecem-lucratividade-automatica-atrelada-ao-cdi-aponta-pesquisa/ (news of a sponsored survey) |
| CF-1 | R | https://www.consumerfinance.gov/data-research/research-reports/data-spotlight-consumer-experiences-with-overdraft-programs/full-report/ |
| OS-1 | R | https://www.nber.org/papers/w23945 (abstract page) |
| PD-1 | R | https://arxiv.org/abs/1811.02164v1 (abstract) |
| PD-2 | R | Anik and Bunt, IUI 2026, on progressive disclosure and cognitive load (search summary only; no URL confirmed) |
| GH-1 | R | https://behavioraleconomics.com/the-budgeting-app-trap-when-spending-information-backfires (opened, only the title was readable; the PDF at cepr.org returned 403; claim from a snippet) |
| BAR-1 | R | https://pmc.ncbi.nlm.nih.gov/articles/PMC7829521 |
| DQ-1 | R | https://www.deque.com/blog/ensuring-negative-numbers-are-available-for-everyone/ (vendor test) |
| NN-1 | R | https://www.nngroup.com/articles/confirmation-dialog/ (expert guidance) |
| NN-2 | R | https://www.nngroup.com/articles/empty-state-interface-design/ (expert guidance) |
| W1 | R | https://www.w3.org/TR/WCAG22/ (two of three parts of the page read) |
| W2 | R | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html |
| W3 | R | https://www.w3.org/WAI/tutorials/images/complex/ |
| W4 | R | https://www.w3.org/WAI/tutorials/tables/ |
| W5 | R | https://www.w3.org/International/articles/article-text-size |

Read but not used: Idec budget guide, a Portfolio Performance forum thread, Omie "previsto x realizado", Sure discussions list, and the abstract of Alenazi and Sas (2025) on 45 budgeting apps.

Could not open: Monarch help (2 pages), Mobills help, Reclame Aqui (2), Firefly III docs, CEPR (2), Lancaster and Brunel PDFs (connection refused), PocketSmith (404), Simplifi community (3, sign-in wall, not followed).
