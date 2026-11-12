# Me

Me is a personal CFO app planned for Android using Expo and React Native. It captures financial SMS locally and fills gaps with manual entries and, later, selected receipts.

## First usable release
**"I can explain and correct every change in my balance."**
MTN, Airtel, and Ecobank account(s) tracked in the ledger from the start, ZMW, manual entry, review inbox, correct transfers/fees/deduplication, reconciled wallets, and basic category budgets. All wallets have opening balances and an import cutoff. Approved parser order: MTN first, Airtel second, Ecobank third, one parser per provider, each tested against its own fixtures before the next begins. Ecobank is approved; manual entry covers wallets awaiting parsers. Sideloading an APK first is approved; later Play review remains an option to verify. expo-sqlite is proposed, not approved.

## Phased plan
0. Decisions: number of Ecobank accounts (each is a separate wallet), whether Ecobank sends SMS for every transaction or only above a threshold, storage approval, recovery, wallet/import setup, and representative sanitized fixtures. Missing alerts must be handled through manual entry or a reconciliation adjustment.
1. Agent-built editable clickable mockup, tool-agnostic, with synthetic data. Owner owns and may replace final UI/UX; no scaffold is required.
2. Real-phone SMS spike in a development build: historical reads, open/closed capture or catch-up on reopen, permission denial/revocation, and repeat-import idempotency. Compare app-open/periodic import with native receiver/headless task, including battery behavior.
3. Trustworthy ledger: verify MTN, Airtel, and Ecobank account(s), each with opening balances/import cutoff. Deliver MTN parsing first with its own fixture tests; use manual entry/review for wallets awaiting parsers. Match and link transfer legs by amount, date window, and wallet pair as one transfer excluded from income/spending; unmatched legs show as "pending transfer" in review. Fees on either side are separate lines. Show calculated versus SMS-reported balance per wallet, with discrepancies surfaced; include basic export.
4. Remaining category budgets, local merchant aliases/rules, weekly review, and optional Need/Want/Regret tags. Safe-to-spend estimates need an agreed definition.
5. Remaining parsers for already tracked wallets: Airtel second, Ecobank third. Each provider's parser must pass its own fixture tests before the next begins.
6. Loans, schedules, strategy comparisons, and extra-payment what-if. SMS suggests repayment for confirmation; never auto-marks paid.
7. Savings buckets, manual holdings, and net worth over time.
8. Share-sheet receipts for email subscriptions/Google Play payments, subscription detection, biometric lock, and encrypted backup.
9. Groq only if local rules prove insufficient, after exact payload/consent agreement; cached suggestions and offline fallback.

Later: habits and daily Bible verses with study guidance.

Phase 0 fixtures are collected separately per provider using the [fixture checklist](docs/CHECKLIST.md). Replace names, numbers, references, and balances with synthetic equivalents, preserving punctuation, spacing, and amount formats. Ecobank balances in fixtures keep their format with synthetic values because they are used for reconciliation. The first release verifies all three wallet types; parser rollout does not defer wallet tracking.

## Privacy and integrity
Nothing leaves the phone until Groq is justified. Never send raw texts, emails, receipts, OTPs, or account identifiers. Keep calculations deterministic and recorded amounts authoritative. Transfers do not inflate income or spending; distinguish investment contributions from gains and estimates from recorded values. Do not assume provider APIs or complete capture coverage.

Agree recovery for phone loss, uninstall, and failed migration before real use. Basic export is Phase 3; encrypted backup follows in Phase 8.

## Current state and documentation
Planning only: no app, dependencies, mockup, storage, or test tooling exists. No runtime tests or device validation have been performed. Exact commands follow authorized setup. Additional dependencies and architecture require owner approval; Git writes are human-only.

- [Contributor guide](AGENTS.md)
- [Checklist and phase acceptance](docs/CHECKLIST.md)
- [Decisions and open choices](docs/DECISIONS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design](docs/DESIGN.md)
- [Handover](docs/HANDOVER.md)
- [Project status](docs/PROJECT_AUDIT.md)

Prior portfolio documents are historical only in docs/archive/portfolio/.


