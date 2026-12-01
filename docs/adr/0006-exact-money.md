---
status: accepted
---
# Money is whole centavos in its own type

Amounts are whole centavos held as `bigint` inside a `Money` class, with a currency, and stored as INTEGER. Rates, unit prices, quantities and factors are a `Decimal` class: a `bigint` with a fixed number of places, stored as decimal text. `number` is never used for either.

| Option | For | Against |
|---|---|---|
| **`Money` and `Decimal` classes over `bigint`** | Exact sums, even in SQL; mixing types doesn't compile | Small classes to write and test ourselves |
| `bigint` with a type label | Less code | Checked: multiplying two amounts still compiles |
| decimal.js or similar | Ready-made decimals | A dependency for what `bigint` already does; not typed as money |
| `number` | Simple | `0.1 + 0.2` is `0.30000000000000004` |

**Checked with TypeScript 7.0.2.** These don't compile: a rate where money is expected, a plain number as money, `money * money`, and `bigint + number`. **What types can't stop:** `any`, and data coming from outside. So `any` is banned, outside data is validated (ADR 0004), and lint rules ban fractional literals, `parseFloat`, `Number()` and `Math` in the engine. Java has a smaller gap here: it has no `any`, and decimals come built in.

**Rounding is explicit and lives in one place per rule.** `bigint` division silently cuts towards zero, so it is only allowed inside `Decimal`, which requires a rounding rule. Fixed income follows its source: B3 for CDB/RDB (16 places truncated, 8 rounded, interest truncated to centavos), the Tesouro for Tesouro Selic. Installments give the leftover centavos to the first parts, so parts always add up. Adding two currencies is an error, which leaves room for others later. **Open:** how banks round IOF and IR; the spec picks a rule and R10b's bank comparison tests it.
