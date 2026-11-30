# Secondary products

Each entry answers one stated question. Accessed 2026-11-30. Nothing was tested.

### Monetr: does anyone compute free money from real balances?
Yes. Free-To-Use is the Available Balance minus money allocated to goals and expenses, and it goes negative when allocations exceed the balance. It depends on current bank data. The page read does not mention credit cards or expected income. (https://monetr.app/documentation/use/free_to_use, official docs)

### Quicken Simplifi (added): what does a month-based "available" get wrong?
Its Spending Plan uses the current month's recurring income, bills and spending, not account balances. Card payments and transfers are excluded by default (https://support.simplifi.quicken.com/en/articles/4212702-understanding-your-spending-plan, official docs). Forum titles and snippets show people confused about card charges counted twice, and one wanting the figure tied to account balances. The threads need a login, so this is **snippet only** (e.g. https://community.simplifimoney.com/discussion/comment/19739/, community feedback). Lesson: a figure built from income alone can disagree with the cash people see.

### PocketGuard (added): same question
"Income − Expenses – Goals". The help page separates it from the bank balance, with $2,000 in checking and a Leftover of $500 as its example. Card charges are not explained. (https://pocketguard.com/help/leftover/, official docs)

### Simple, a closed US bank (added): was a safe-to-spend number valued?
It "subtracted upcoming bills and money to be set aside for savings goals". The feature was popular and users lamented its loss; the name was trademarked. (https://www.americanbanker.com/news/the-fintechs-stepping-into-the-void-left-by-simple, 2021-06-28, press; treated as community feedback). Lesson: the idea has demand; avoid that name.

### YNAB: how does an envelope app treat refunds on a card?
A refund goes "back to the original spending category", not to income. If the card was already paid, the card's payment category can go negative and the user must move money back. (https://support.ynab.com/en_us/credit-card-refunds-and-returns-H1J7qDWkj.md, official docs). Lesson: our Refund rule matches, without the extra repair step, because we have no per-card envelope. (opinion)

### OpenMonetis, formerly Opensheets (added): what does a manual-first Brazilian app learn?
Self-hosted, with installments, bills and per-category budgets. Its author named missing automation as the main bottleneck and said paid Open Finance tools cost about R$ 2,500 a month (his claim). A commenter: "registrar cada compra não rola". Another reported a time-zone bug that moved a 22:10 transaction to the next day. (https://www.tabnews.com.br/felipegcoutinho/opensheets-gerenciador-de-financas-pessoais-open-source-nao-e-saas, community feedback). Lesson: test Brazilian dates near midnight; fast entry alone may not retain users.

### Visconde (added): is there another Brazilian local-first desktop app?
Yes, an alpha for Windows with a local encrypted SQLite database and no telemetry, described as a simulator of financial life. No user feedback was visible. (https://www.tabnews.com.br/brunolombardi/criei-um-assistente-de-financas-local-first-com-rust-e-tauri-conhecam-o-visconde, community feedback written by the author). Lesson: "local-first Brazilian finance app" is not unique by itself. It encrypts by default; we chose not to (Q13).

### Smartfolio, meusdividendos (added): how do Brazilian trackers take private fixed income?
By hand. It "não possui uma lista pré-cadastrada de ativos privados"; the user enters an indexed percentage, a fixed rate, or both (IPCA + 3%), then the amount and date. The article doesn't explain net value or lots. (https://www.meusdividendos.com/central-de-ajuda/como-cadastrar-renda-fixa-no-smartfolio-pro, official docs). Lesson: manual lot entry is normal for this market.

### Ghostfolio: does it handle Brazilian fixed income?
No good evidence. An issue search for fixed income, bond, Tesouro and CDB gave nine results, none about Brazilian products by title. Absence of issues is not proof. (https://github.com/ghostfolio/ghostfolio/issues?q=is%3Aissue+%22fixed+income%22+OR+bond+OR+Tesouro+OR+CDB, titles only, community feedback)

### Not covered
Lunch Money, GnuCash, ezBookkeeping, Paisa and Wealthfolio: no question they answer better than the sources above, within the budget.
