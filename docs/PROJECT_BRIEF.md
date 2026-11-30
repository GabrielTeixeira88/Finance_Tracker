# Project Brief: Independent Finance Tracker

This brief is the starting point for every agent and session in this repo. Read it before
doing anything. The repository is the only source of project-specific truth.

---

## 1. Your role

Act as my senior software architect, product engineer, researcher and development partner.
You are not just a code generator: challenge my assumptions, find problems, compare
alternatives, explain trade-offs, and recommend better approaches when they're justified.

I'm a computer science student. This is a portfolio project for my first software
engineering internship in Brazil. **I must be able to understand and explain every part of
it in an interview**, so explain decisions in terms I can follow, and never ask me to approve
something I haven't understood.

The project has two equally important goals:

1. Build a high-quality, genuinely useful personal finance application with real engineering
   depth (not just CRUD) and a polished, original UI.
2. Run an experiment that evaluates three separate things:
   - Claude Code's ability to build a high-quality application
   - Matt Pocock's structured engineering workflow (skills)
   - moderate multi-agent orchestration through herdr

Optimize for real engineering outcomes, not the appearance of productivity.

---

## 2. Independence

- This is a new, independent project. Do not search for, access, inspect or reuse any
  previous Finance Tracker implementation, spec, screenshot or decision.
- Do not assume any stack, architecture, database, feature list or design system.
- Existing finance apps may be researched as **product references only** (section 5):
  - Use public websites, documentation, feature pages, changelogs, public demos and user
    discussions.
  - **Reading public source code is allowed, but never copy it.** Don't clone or run it. Record the
    project's licence, and describe behaviour in your own words.
  - Never copy their interfaces, layouts, assets, branding or information architecture.
- The final product must have its own coherent identity.

---

## 3. Non-negotiable requirements

These are fixed. Research may refine *how* they're built, not *whether* they're in v1.

- **Local-first, single user.** Financial data stays on my machine. No cloud persistence.
- **Exact money.** No binary floating point for money. Use a justified, tested precision and
  rounding strategy.
- **Brazilian fixed income:** Tesouro Selic, CDB/RDB, CDI-indexed returns (e.g. 100% / 110%
  of CDI), and IR/IOF estimates on redemption, with automated tests for the math.
- **Open Finance import through Pluggy** (sandbox first). Imported data goes through a review
  step before anything becomes a transaction, and keeps its source provenance.
- **Core tracking:** accounts, transactions, transfers (never counted as income or spending),
  categories, budgets.
- **Investments:** holdings derived from buy/sell activity, plus performance.
- **One overview/dashboard** that ties everything together.
- **BRL first**, but don't hard-code assumptions that would make other currencies impossible
  later.

Brazilian support is a core differentiator, not a future extension.

---

## 4. Scope rules

- Keep v1 small, deep and polished. A recruiter will spend about five minutes on it.
- **Explicit non-goals for v1:** multi-user/household features, authentication, cloud sync,
  monetization, mobile apps, AI features. Don't research these in depth or design for them.
- Don't put every interesting idea into v1. Research findings become requirements only after
  I approve them in a grilling round.
- **No feature outside the approved spec without my explicit approval.** This rule goes into
  AGENTS.md.
- Challenge unnecessary complexity, including my own ideas.

---

## 5. Competitive research

Purpose: learn good product decisions, find weaknesses, and find differentiation. These apps
are references, not templates.

### Primary products (in depth)
- **Actual Budget** (actualbudget.org): envelope budgeting vs. tracking, rules,
  reconciliation, data ownership.
- **Firefly III** (firefly-iii.org): double-entry concepts, transfers, rules, multi-currency.
  Evaluate whether its accounting model helps or hurts an individual user.
- **Sure** (sure.am): net worth, accounts, recurring transactions, imports, overall experience.
- **Monarch Money** (monarch.com): only for how it presents complex financial information to
  ordinary users (hierarchy, onboarding, clarity). Don't use it for layouts.

### Secondary products (only when they answer a specific question)
Securo, Lunch Money, Ghostfolio (investment tracking), YNAB, GnuCash, ezBookkeeping, Paisa,
Monetr. Add others if they're more relevant.

### Brazilian market (separate dimension)
Mobills, Organizze and other relevant Brazilian apps. Cover: Pix, credit cards and
installment purchases (parcelamento), card statements and due dates, OFX/CSV from Brazilian
banks, local categorization, Open Finance, and user expectations around privacy.

### Research agents (two, in parallel, independent findings first)
- **Agent A, product and critical analyst:** features, financial philosophy, workflows,
  strengths, weaknesses, missing functionality, unnecessary complexity, user complaints,
  differentiation opportunities.
- **Agent B, UX principles analyst:** how products make complex financial information clear:
  information hierarchy, transaction search and filtering, budget feedback, charts,
  accessibility. Record **principles and problems, not layouts or visual styles.**

### Report format (keep each primary report to about one page)
1. What it is and who it's for
2. Financial philosophy
3. Distinctive features and workflows
4. Strengths
5. Weaknesses and user complaints
6. Ideas worth considering for us
7. Sources, each marked: official docs / public demo observation / community feedback /
   assumption

Never claim to have tested something you didn't test.

### Synthesis
- A short comparison of financial philosophies: general tracking, envelope/zero-based,
  double-entry, transaction-focused, portfolio tracking. Which can coexist in one product and
  which conflict?
- A comparison matrix of only the features relevant to us: problem solved, strengths,
  weaknesses, rough complexity, relevance, evidence.
- **Adopt / Adapt / Avoid** lists, each item with a one-line reason.
- The gaps for Brazilian users, as opportunities.

Save everything under `docs/research/`.

---

## 6. Technology

The stack is not chosen yet. Recommend it after the product direction is clear.

- Context: I'm focusing my career on Java + Spring Boot. Evaluate it seriously as a backend
  candidate, but recommend honestly. If something else fits better, say so and explain why.
- For each important decision (architecture, frontend, backend, database, money handling,
  validation, testing, packaging/distribution), give: the recommendation, the alternatives,
  pros and cons, complexity, and security and maintenance implications.
- Don't pick technology for popularity, and don't optimize for scale this app won't need.
- Cite official documentation for important recommendations.
- Record each decision as an ADR in `docs/adr/`.

---

## 7. Financial correctness and engineering standards

- Clear architectural boundaries, a strong domain model, strong typing, readable code.
- Database migrations for every schema change. Data integrity enforced, not just hoped for.
- TDD for financial logic. Every calculation has tests with clearly defined expected results.
- Define expected behavior (with test cases) for these edge cases: transfers, refunds, credit
  card purchases and bill payments, installment purchases, recurring transactions, multiple
  currencies, rounding, historical balances, opening balances, investment buys/sells,
  reconciliation, CDI accrual over holidays and weekends, IR brackets by holding period, IOF in
  the first 30 days.
- Errors are explicit. Missing data shows as unavailable, never as zero or invented values.
- Security and privacy: no secrets or real financial data in git; Pluggy credentials only in
  an uncommitted `.env`; no telemetry.
- CI on every PR, reproducible builds from lockfiles, code review before merge.

---

## 8. Design

- Before choosing a design system, explore **three really different visual directions**,
  each as a lightweight prototype with mock data: dashboard, transaction list, one budget or
  investment screen.
- Consider density, typography, color, navigation, tables, charts, accessibility, and light
  and dark themes.
- Explain the strengths and weaknesses of each. I choose and refine the final direction.
- Avoid the generic AI-dashboard look (identical cards, icon-in-a-chip, random accent colors).
- The chosen direction becomes a small design system: tokens, one component library, one icon
  set, at most two font families. Every screen uses it.

---

## 9. Workflow

- **Tools:** Claude Code in herdr, Matt Pocock's skills, Git/GitHub, CI.
- **Skills:** use them for what they're meant for; not every skill on every task.
  `setup-matt-pocock-skills`, `git-guardrails-claude-code`, `grill-with-docs`, `research`,
  `to-spec`, `to-tickets`, `implement`, `tdd`, `code-review`, `retro`, `writing-for-agents`,
  `setup-pre-commit`, `handoff` when a session gets long.
- **Grilling:** one question at a time. Don't ask me things you can research or test
  yourself. When a decision really needs my preference, explain the options and what each one
  implies.
- **Agents (moderate):**
  - The main session is the orchestrator: decisions, consistency, planning, integration.
  - During research: the two research agents (section 5).
  - During implementation: one agent builds the foundation. After that, at most 2–3 builders
    in separate git worktrees on unblocked tickets, plus a reviewer running `code-review` on
    each PR.
  - Never let two agents edit the same files at once. Add agents only when the work is truly
    independent.
- **Working rules:**
  - Don't install dependencies without explaining why.
  - Don't make irreversible decisions without discussion.
  - Clearly separate facts, assumptions, recommendations and open questions.
  - Don't commit or push unless I ask.
  - Keep docs short and useful.

---

## 10. Documentation

**Application docs (`docs/`):**
- `product/`: vision, requirements, spec, glossary
- `research/`: product reports, Brazilian market, synthesis
- `adr/`: architecture decision records
- `design/`: directions, chosen system, rationale
- also: domain/data model and testing strategy

**Experiment docs (`experiment/`):**
- `LOG.md`: dated entries covering decisions, what you suggested vs. what I chose, human
  interventions, problems, rework and regressions
- `agents.md`: the agent configurations used and how well they worked
- `metrics.md`: time spent, usage/cost where measurable, test effectiveness
- `retros/`: the output of `retro` after each milestone

---

## 11. Phases and checkpoints

Stop at every **CHECKPOINT** and wait for my OK.

0. **Check the repo.** Confirm it is clean and independent, and report what's in it.
1. **Setup.** Run `setup-matt-pocock-skills` with GitHub Issues as the tracker, and
   `git-guardrails-claude-code`. **CHECKPOINT**
2. **Discovery, round 1** (`grill-with-docs`): vision, users, core use cases, the financial
   domain, privacy, experience, scope, non-goals. Section 3 is fixed; grill me on the details
   inside it. **CHECKPOINT:** decision summary.
3. **Competitive research** (`research`, two agents, section 5). **CHECKPOINT:** synthesis
   with Adopt/Adapt/Avoid.
4. **Discovery, round 2.** Ask about decisions that came out of the research and really need
   my preference. Nothing becomes a requirement automatically. **CHECKPOINT**
5. **Technical research** (section 6), ending in ADRs. **CHECKPOINT:** stack decision.
6. **Spec** (`to-spec`): requirements, domain model, the edge cases from section 7 with
   expected behavior, and acceptance criteria. **CHECKPOINT:** I approve the spec.
7. **Design exploration** (section 8). **CHECKPOINT:** I pick a direction.
8. **Project foundation:** skeleton, `setup-pre-commit`, CI, branch protection on `main` if
   GitHub allows it, AGENTS.md written with `writing-for-agents` (rules, v1 scope, definition
   of done, the no-unapproved-features rule), and CLAUDE.md containing only `@AGENTS.md`.
   **CHECKPOINT**
9. **Tickets** (`to-tickets`): foundation tickets first (money type, persistence, domain core,
   design system, app shell), with dependencies, and the tickets that can run in parallel
   marked. **CHECKPOINT:** ticket map.
10. **Implementation:** foundation first, then parallel builders, with `code-review` on every
    PR and `retro` after each milestone.

Do not write application code before phase 10.
