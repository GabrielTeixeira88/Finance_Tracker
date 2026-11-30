# Firefly III

**Evidence limit:** firefly-iii.org and docs.firefly-iii.org returned HTTP 403 and were not read. Facts marked "snippet" come only from search results. This report is weaker than the others.

## 1. What it is and who it's for

A self-hosted personal finance manager. Commenters describe years of use and a full API [1], so it fits technical users who accept maintenance. (assumption)

## 2. Financial philosophy

- Every transaction has a source and a destination account. Expense and revenue accounts are created automatically (snippet) [2].
- Its own FAQ asks why it claims to support double-entry "when technically you don't" (snippet; the answer was not read) [3]. A user agrees: "Unfortunately Firefly is not really a double-entry bookkeeping system." [1]
- Budgets hold spending only. The maintainer: "Budgets are to manage expenses." [4]

## 3. Distinctive features and workflows

- Separate concepts for budgets, categories, tags, subscriptions (formerly bills) and piggy banks [4][5][6].
- Transfers are their own type, so they don't count as spending (snippet) [2].
- A rule engine and data importer; multi-currency exists, but its current quality was **not verified**.

## 4. Strengths

- Explicit source and destination make transfers unambiguous. (opinion)
- "Firefly has a comprehensive API" [1]; "a solid self hosted finance tool for years" [1].

## 5. Weaknesses and user complaints

- **Refunds.** A refund does not return money to its budget: a $100 budget with a $10 purchase stays at $90 after the refund. Closed as not planned; the requester called the workarounds "a bit clunky" [7]. The maintainer had said in 2020 that refunds were discussed "quite a few times" without a good solution [4].
- **Overlapping concepts.** The line between bills, budgets, categories and tags was unclear to one user in 2020 [4]. In 2026 another was "finding a lot of overlap between budget and subscription items" [5].
- **Work.** "The real problem, as for 90% of similar programs, is the volume of necessary data-entry." [1] "It consumes a good chunk of time" [1].
- **Timing.** A user disliked the delay between purchase and bank transaction [1].
- **2026 redesign.** Low density, weak contrast, a hidden add button, a slower autocomplete, and mixed German and English text [6]. Others called it more polished [6].

### Does its accounting model help or hurt an individual? (opinion)

It helps in one place: a transfer or bill payment cannot be mistaken for spending. It hurts in the interface, where a shop becomes an "account". Refunds show the cost: a strict direction-based model has no natural place for negative spending. **Recommendation:** use double-entry ideas inside the domain (two linked sides for a transfer, totals that must balance) and never show them as accounts. I found no survey of people abandoning it because of double-entry, so confidence is medium.

## 6. Ideas worth considering for us (opinion)

- **Adopt:** transfers as a first-class type with two linked sides.
- **Avoid:** separate budget, bill, subscription and tag concepts. One Category and one Expected Item is a real advantage.
- **Keep:** Refund as negative spending.
- **Warning for Q14:** partly translated screens are visible to users; the CI check is justified.

## 7. Sources (all accessed 2026-11-30)

1. https://brianlovin.com/hn/31561575, mirror of a Hacker News thread (community feedback)
2. https://docs.firefly-iii.org/references/firefly-iii/account-types/ (official docs, search snippet only, page refused)
3. https://docs.firefly-iii.org/references/faq/firefly-iii/general/ (official docs, search snippet only, page refused)
4. https://github.com/firefly-iii/firefly-iii/issues/4040 (community feedback)
5. https://github.com/orgs/firefly-iii/discussions/13254 (community feedback)
6. https://github.com/orgs/firefly-iii/discussions/12746, truncated at the end (community feedback)
7. https://github.com/firefly-iii/firefly-iii/issues/7697 (community feedback)
