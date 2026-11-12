# Me checklist

Single source of task status. Tick only verified work; decisions are recorded in DECISIONS.md. The owner approved the revised phase sequence; unchecked items remain unimplemented. Proposed technology is not approved by inclusion here.

## Guiding milestone
First usable release: **"I can explain and correct every change in my balance."**
MTN, Airtel, and Ecobank account(s) tracked in the ledger from the start, ZMW, manual entry, review inbox, correct transfers/fees/deduplication, reconciled wallets, and basic category budgets. All wallets have opening balances and an import cutoff. Approved parser order: MTN first, Airtel second, Ecobank third, one parser per provider, each tested against its own fixtures before the next begins. Ecobank is approved; manual entry covers wallets awaiting parsers.

## Completed milestones (preserved)
- [x] M01 Remap active documentation to the owner's Me app concept (the historical archive was subsequently removed under M39).
- [x] M02 Record Expo, React Native, Android-only scope and defer habits and Bible study.
- [x] M18 Record automatic spending capture as the primary purpose and Groq's structured-data-only boundary.
- [x] M25 Record owner ownership of final UI/UX and agent responsibility for the first editable prototype.
- [x] M28 Replace the milestone plan with the owner's revised phases and record approval/open/proposed boundaries (documentation only).

- [x] M37 Record approved all-wallet ledger scope, sequential parser order, transfer acceptance, and per-provider fixture coverage (documentation only).

- [x] M38 Record approved Ecobank selection, third-parser order, open account/SMS-coverage questions, missing-alert handling, and synthetic balance fixture requirements (documentation only).

- [x] M39 Remove the former portfolio-site documentation and stale archive references at the owner's request; preserve Me investment-planning documentation.

- [x] M40 Replace README.md with the owner-provided project overview, capture flow, privacy boundaries, stack status, and open questions (documentation only).

Existing milestone identifiers are retained below; no implementation milestone is complete.

## Phase 0: Decisions
- [ ] M03 Record acceptance details for the approved first-release milestone and sideload-first distribution; verify any later Play route separately.
- [ ] M04 Confirm the number of Ecobank accounts (each is a separate wallet), account inventory, opening balances, supported senders/formats, and import cutoff for MTN, Airtel, and Ecobank account(s). Confirm whether Ecobank sends SMS for every transaction or only above a threshold. Missing alerts must be handled through manual entry or a reconciliation adjustment. All are in scope from the start; ZMW and parser order MTN -> Airtel -> Ecobank are approved.
- [ ] M05 Agree recovery for phone loss, uninstall, and failed migration before real use. Basic export is Phase 3; encrypted backup is Phase 8. expo-sqlite is proposed, not approved.
- [ ] M20 Collect and verify each provider's fixture checklist below. Replace names, numbers, references, and balances with synthetic equivalents preserving punctuation, spacing, and amount formats. Ecobank balances in fixtures keep their format with synthetic values because they are used for reconciliation.
- [ ] M22 Record the approved local-only privacy boundary: nothing leaves the phone until Groq is justified. Exact payload, consent, key handling, and retention remain open for Phase 9.
- [ ] M09 Agree language, routing, native module, additional dependencies, test placement/tools, and exact development commands before any later scaffolding. No scaffolding is authorized by this documentation update.

### Per-provider fixture checklist (Phase 0)
Redaction rule: replace names, numbers, references, and balances with synthetic equivalents, preserving punctuation, spacing, and amount formats. Collect separate fixture sets for MTN, Airtel, and Ecobank.

MTN and Airtel (complete separately for each):
- [ ] Merchant payment
- [ ] Airtime/bundle
- [ ] Received from person
- [ ] Send to same-network number
- [ ] Send to other-network number
- [ ] Agent cash-in
- [ ] Agent cash-out
- [ ] Bank transfer in/out
- [ ] Fee/levy
- [ ] Reversal/refund
- [ ] Failed transaction
- [ ] Balance-only message
- [ ] Unrecognized format

Ecobank (retain the existing bank fixture list):
- [ ] Card purchase
- [ ] ATM withdrawal
- [ ] Salary/credit
- [ ] Standing or debit order
- [ ] Bank charges
- [ ] Mobile-money top-up
- [ ] Transfer in/out
- [ ] Reversal
- [ ] Failed transaction
- [ ] Balance-only message
- [ ] Unrecognized format

## Phase 1: Editable mockup
- [ ] M26 Agent creates an editable clickable prototype with synthetic data and simulated integrations. Tool-agnostic; an Expo scaffold is not a prerequisite.
- [ ] M27 Deliver screen inventory, navigation flow, component/token notes, required inputs, and empty, populated, validation, and review-needed states; record unresolved questions.
- [ ] M08 Owner reviews flows and may revise or replace final UI/UX before production UI implementation.

## Phase 2: SMS capture spike
- [ ] M19 Validate on the owner's real phone using a development build, not Expo Go. Pass only if historical inbox reads work; new messages are captured while open/closed or caught on reopen; denial/revocation are handled; importing twice creates no duplicates using SMS id and timestamp.
- [ ] M29 Evaluate (a) import on app open plus periodic task reading everything since the last cutoff, and (b) native broadcast receiver/headless task. Report reliable behavior, battery-optimization effects, limitations, and device/build details. Neither approach is selected yet.

## Phase 3: Trustworthy ledger
- [ ] M10 Implement and verify MTN, Airtel, and Ecobank account(s) from the start, each with opening balances and an import cutoff preventing historical double-counting. Show calculated versus SMS-reported balance per wallet and surface discrepancies.
- [ ] M23 Implement the MTN parser first with its own fixture unit tests passing before Airtel begins; all three wallet types are tracked now, with manual entries/review for those awaiting parsers. Provide review inbox for unparsed/low-confidence messages, manual entry, transfers excluded from income/spending, separate fee lines, refunds, reversals, and deduplication using amount/date window/merchant. Treat ambiguous matches as review candidates rather than silently deleting repeated payments.
- [ ] M30 Provide basic export; agree its format, restore/recovery procedure, and privacy handling before real use.
- [ ] M24 Verify no raw SMS, email, receipt, OTP, or account identifier leaks through network/logging paths; calculations remain deterministic and currency explicit. Groq remains disabled.
- [ ] M31 Verify money edge cases, import idempotency, reconciliation, correction flows, and recovery before relying on real records.

### Phase 3 transfer and reconciliation acceptance
- [ ] Outgoing and incoming legs between owned wallets are matched by amount, date window, and wallet pair and linked as one transfer, excluded from spending and income.
- [ ] An unmatched leg appears as "pending transfer" in the review inbox.
- [ ] Fees on either side are separate lines.
- [ ] Calculated versus SMS-reported balance is shown per wallet, with discrepancies surfaced.

## Phase 4: Budgets
- [ ] M11 Implement category budgets showing remaining amounts, local merchant aliases/rules, weekly review, and optional Need/Want/Regret tags.
- [ ] M32 Agree a definition before adding "safe to spend" or a daily estimate; account for upcoming bills, debt payments, reserved savings, and uncertain income.
First usable release requires Phase 0-4 acceptance, including ledger verification across MTN, Airtel, and Ecobank account(s), even while only MTN parsing is delivered. Manual entry supports wallets awaiting parsers; full automatic coverage is not claimed.

## Phase 5: Remaining parsers for existing wallets
- [ ] M33 After MTN's own fixture tests pass, deliver Airtel second; only after Airtel's own fixture tests pass, begin Ecobank third. One parser per provider, tested against its own fixtures before the next begins. Reuse Phase 3 transfer/review/deduplication/reconciliation machinery. These wallets already exist and are verified in the first-release ledger; this phase expands automatic parsing, not wallet scope.

## Phase 6: Loans
- [ ] M06 Agree loan terms, interest, fees, affordability inputs, and repayment assumptions.
- [ ] M12 Implement loan entry, repayment schedules, snowball/avalanche comparison, and extra-payment what-if. Matching SMS suggests repayment for owner confirmation; never auto-mark paid. Handle partial payments, fees, and reversals.

## Phase 7: Savings, investments, net worth
- [ ] M07 Agree savings behavior, investment types, valuation sources, and any later currency expansion.
- [ ] M13 Implement savings goal buckets.
- [ ] M14 Implement manual portfolio holdings and net worth over time; distinguish contributions, gains, estimates, and recorded valuations.

## Phase 8: Gaps and hardening
- [ ] M21 Implement selective share-sheet receipt capture for email subscriptions and Google Play payments; retain manual entry and do not assume provider access.
- [ ] M34 Implement recurring subscription detection, biometric lock, and encrypted backup after approving technical choices.
- [ ] M15 Verify financial calculations, Android accessibility, persistence, migrations, backup/recovery, and release build; record actual device and exact commands. Earlier ledger verification must not wait for this phase.

## Phase 9: Groq, only if local rules prove insufficient
- [ ] M35 Demonstrate the need, then agree exact minimized payload, consent screen, credentials, and retention before integration. Nothing leaves the phone before this gate.
- [ ] M36 Implement merchant normalization/category suggestions cached per merchant, schema validation, and offline/API-failure fallback. Never transmit raw texts, emails, receipts, OTPs, or account identifiers; AI cannot change authoritative amounts or calculations.

## Later
- [ ] M16 Habit tracking.
- [ ] M17 Daily Bible verse and study guidance; agree content source and permissions.

## Verification
Documentation consistency checked only. No app, dependencies, mockup, runtime tests, emulator run, or physical-device validation exists.


