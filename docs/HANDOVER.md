# Me handover

## Current context
Me is a planning-only Android personal CFO app using approved Expo and React Native. The owner replaced the previous milestone plan with the phased plan in CHECKLIST.md.

## Guiding milestone
First usable release: **"I can explain and correct every change in my balance."**
MTN, Airtel, and Ecobank account(s) tracked in the ledger from the start, ZMW, manual entry, review inbox, correct transfers/fees/deduplication, reconciled wallets, and basic category budgets. All wallets have opening balances and an import cutoff. Approved parser order: MTN first, Airtel second, Ecobank third, one parser per provider, each tested against its own fixtures before the next begins. Ecobank is approved; manual entry covers wallets awaiting parsers.

## Completed
Original documentation remapping and milestones M01, M02, M18, and M25 are preserved. M28 records the phase-plan update; M37 records this documentation-only wallet/parser/fixture clarification. M38 records approved Ecobank selection and the related Phase 0 questions and fixture requirements. No implementation milestone is complete. M39 records removal of the former portfolio-site documentation at the owner's request.

## Approved direction and open choices
Sideload an APK first; later Play review remains an option to verify. ZMW-only first release is approved. MTN-first, Airtel-second, Ecobank-third parser delivery is approved; each provider's parser must pass its own fixture tests before the next begins. Ecobank is approved. expo-sqlite is proposed, not approved. Recovery after phone loss, uninstall, or migration failure must be agreed before real use; Phase 3 includes basic export, Phase 8 encrypted backup.

Follow the per-provider Phase 0 fixture checklist in CHECKLIST.md. Replace names, numbers, references, and balances with synthetic equivalents preserving punctuation, spacing, and amount formats. Ecobank balances in fixtures keep their format with synthetic values because they are used for reconciliation. Nothing leaves the phone until local rules prove insufficient and Groq's exact payload and consent are agreed.

Phase 0 questions remain open: how many Ecobank accounts exist (each is a separate wallet), and whether Ecobank sends SMS for every transaction or only above a threshold. Missing alerts must be handled through manual entry or a reconciliation adjustment.

## Sequence and next step
Work through Phase 0 open decisions and Phase 1's tool-agnostic editable clickable mockup. Deliver screen inventory, navigation, component/token notes, inputs, and empty/populated/validation/review-needed states. Owner owns and may replace final UI/UX; an Expo scaffold is not a prerequisite.

Phase 2 must validate historical reads, open/closed capture or catch-up on reopen, denial/revocation, and repeated-import idempotency on the owner's real phone in a development build. Compare app-open import plus periodic task against native broadcast receiver/headless task and report battery-optimization behavior. Neither approach is selected.

Phase 3 verifies all three wallet types with opening balances/import cutoff, manual entry, MTN parsing, reconciliation and export. Match outgoing/incoming legs by amount, date window, and wallet pair, linking one transfer excluded from spending/income. Unmatched legs appear as "pending transfer" in review; fees on either side are separate lines. Show calculated versus SMS-reported balance per wallet with discrepancies surfaced. Phase 4 budgets completes the first release; wallets awaiting parsers use manual entry/review. Phase 5 adds Airtel parsing second and Ecobank third to existing wallets, each tested against its own fixtures before the next begins. Then Phase 6 loans (SMS suggests repayment, never auto-marks paid), 7 savings/investments/net worth, 8 receipt gaps and hardening, and 9 conditional Groq. Habits and Bible study remain later.

## Limits and ownership
This update authorizes documentation only. No app has been scaffolded; no dependencies, mockup, capture, financial storage, export, or test tooling exist. No runtime tests or phone/emulator checks were performed. Additional dependencies and architecture require owner approval. Git writes remain human-only.


