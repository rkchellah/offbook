# Me decisions

Statuses distinguish owner-approved scope from open decisions and proposed technology. Approved phases describe intended outcomes, not completed implementation.

## ME-001: Purpose and platform
**Status: Approved.**
Personal CFO app using Expo and React Native for Android. Budgeting, Airtel/MTN/bank wallets, loans, savings, and investments remain the overall scope.

## ME-002: Later scope
**Status: Approved.**
Habit tracking and daily Bible verses with study guidance follow core finance work.

## ME-003: Capture and first usable release
**Status: Approved.**
Guiding milestone: **"I can explain and correct every change in my balance."**
MTN, Airtel, and Ecobank account(s) tracked in the ledger from the start, ZMW, manual entry, review inbox, correct transfers/fees/deduplication, reconciled wallets, and basic category budgets. All wallets have opening balances and an import cutoff. Approved parser order: MTN first, Airtel second, Ecobank third, one parser per provider, each tested against its own fixtures before the next begins. Ecobank is approved; manual entry covers wallets awaiting parsers. Remaining parsers, loans, and investments follow the first release. Email subscriptions and Google Play payments have manual gap filling initially and selective receipt capture in Phase 8; complete coverage is not promised.

## ME-004: Privacy and conditional Groq
**Status: Approved boundary; integration conditional, details open.**
Nothing leaves the phone until Groq is justified by insufficient local rules. Use local merchant aliases/rules first. Phase 9 requires agreement on exact minimized payload, consent screen, credentials, and retention before integration. Never send raw texts, emails, receipts, OTPs, or account identifiers. AI may suggest merchant normalization/categories, cached per merchant, but cannot alter authoritative amounts or deterministic calculations. Require output validation and offline/API-failure fallback. This supersedes the earlier wording that Groq was required.

## ME-005: Design ownership and prototype
**Status: Approved.**
Agent creates an editable clickable mockup using synthetic data and simulated integrations. Tool-agnostic; Expo scaffolding is not a prerequisite. Deliver screen inventory, navigation, component/token notes, inputs, and empty/populated/validation/review-needed states. Owner owns and may replace final UI/UX. Visual choices do not approve production design or dependencies.

## ME-006: Distribution
**Status: Approved for sideload-first; later Play option open to verification.**
Start with a sideloaded APK. Later assess Play Store review under the SMS-based money management exception; eligibility and approval are not established.

## ME-007: Currency, wallets, and parser order
**Status: ZMW, all-wallet ledger scope, and parser order APPROVED; Ecobank APPROVED.**
MTN, Airtel, and Ecobank account(s) tracked in the ledger from the start, ZMW, manual entry, review inbox, correct transfers/fees/deduplication, reconciled wallets, and basic category budgets. All wallets have opening balances and an import cutoff. Approved parser order: MTN first, Airtel second, Ecobank third, one parser per provider, each tested against its own fixtures before the next begins. Ecobank is approved; manual entry covers wallets awaiting parsers.
The number of Ecobank accounts (each is a separate wallet), supported senders/formats, opening-balance values, and cutoff details remain open. Phase 0 must confirm whether Ecobank sends SMS for every transaction or only above a threshold. Missing alerts must be handled through manual entry or a reconciliation adjustment. Later multi-currency support is proposed, not approved.

## ME-008: Storage and recovery
**Status: Local-only boundary approved; expo-sqlite PROPOSED, not approved; recovery details OPEN.**
Agree survival of phone loss, uninstall, and failed migrations before real use. Basic export belongs in Phase 3; encrypted backup in Phase 8. Export format, restoration procedure, migrations, encryption approach, and any future sync require decisions. Export alone does not prove recovery.

## ME-009: Fixtures and capture acceptance
**Status: Approved requirements; native implementation OPEN.**
Use the approved per-provider Phase 0 fixture checklist in CHECKLIST.md (separate MTN, Airtel, and Ecobank sets, including balance-only and unrecognized formats). Replace names, numbers, references, and balances with synthetic equivalents preserving punctuation, spacing, and amount formats. Ecobank balances in fixtures keep their format with synthetic values because they are used for reconciliation.

Phase 2 uses a development build on the owner's real phone, not Expo Go. Require historical reads, open/closed capture or catch-up on reopen, denial/revocation handling, and repeat-import idempotency by SMS id and timestamp. Evaluate both app-open import plus periodic task since the last cutoff, and native broadcast receiver/headless task; report reliability and battery-optimization behavior. Neither approach or native module is approved.

## ME-010: Ledger correctness
**Status: Approved.**
Opening balances and import cutoffs prevent historical double-counting. MTN's parser is delivered first, Airtel second, Ecobank third, one per provider; each passes its own fixture tests before the next begins. All wallets are verified in the Phase 3 ledger, including manual entries for wallets awaiting parsers. Unparsed/low-confidence items go to review. Outgoing/incoming transfer legs between owned wallets are matched by amount, date window, and wallet pair, linked as one transfer, and excluded from spending/income. An unmatched leg appears as "pending transfer" in the review inbox. Fees on either side are separate lines; refunds and reversals are supported. Duplicate matching uses amount, date window, and merchant; ambiguous repeated payments need review. Calculated versus SMS-reported balance is shown per wallet, with discrepancies surfaced. Manual entry and basic export are Phase 3 requirements. Represent money without floating-point rounding errors and record currency explicitly.

## ME-011: Budgets and loans
**Status: Phase scope approved; calculation definitions OPEN.**
Phase 4 provides remaining category budgets, local aliases/rules, weekly review, and optional Need/Want/Regret tags. "Safe to spend" or daily estimates require an agreed definition accounting for upcoming bills, debt payments, reserved savings, and uncertain income.

Phase 6 adds loan entry, schedules, snowball/avalanche comparison, and extra-payment what-if. SMS only suggests repayment for owner confirmation; never auto-mark paid. Partial payments, fees, and reversals must be handled. Loan terms, interest models, and affordability assumptions remain open.

## ME-012: Phase sequence
**Status: Approved.**
0 decisions; 1 editable mockup; 2 real-phone SMS spike; 3 trustworthy ledger; 4 budgets; 5 remaining parsers for already tracked wallets (Airtel then Ecobank); 6 loans; 7 savings/investments/net worth; 8 receipt gaps and hardening (subscription detector, biometric lock, encrypted backup); 9 conditional Groq; later habits and Bible study. See CHECKLIST.md for acceptance tasks.

## Open decisions
Phase 0 blockers: number of Ecobank accounts (each is a separate wallet); whether Ecobank sends SMS for every transaction or only above a threshold; account inventory/opening-balance/import-cutoff details; storage approval (expo-sqlite is only proposed); recovery/export/restore/migration procedure before real use; fixture collection and format coverage.

Before implementation, also agree language, routing, native module, additional dependencies, test tools/placement, supported Android versions, raw-source retention/deletion, and exact commands. Technical options remain proposed until approved.

Later decisions: safe-to-spend definition; loan terms and affordability; savings reservations; investment valuation and possible currency expansion; receipt ingestion implementation; biometric/encrypted-backup choices; conditional Groq payload/consent/key handling/retention; future Play eligibility. These need not block the mockup.

Record rationale, consequences, and revisit conditions when resolving open choices. No implementation or dependency is approved merely by listing a phase.


