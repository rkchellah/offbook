# Me project status

## Scope
Documentation review and replacement of the milestone plan with the owner's revised phases. This is not an application, security, financial-calculation, or Android release audit.

## Findings
- Completed milestones M01, M02, M18, and M25 are preserved; M28 records the phase-plan update and M37 the wallet/parser/fixture clarification.
- First usable release is explainable/correctable balances: MTN, Airtel, and Ecobank account(s) from the start, ZMW, manual entry, review, correct transaction handling, per-wallet reconciliation, and basic budgets.
- Sideload-first and ZMW are approved. Parser order MTN -> Airtel -> Ecobank is approved, with one parser per provider and its own fixture tests passing before the next begins. Ecobank is approved; expo-sqlite is proposed, not approved; recovery details remain open.
- M38 records Ecobank approval and the related documentation clarification. Phase 0 still needs the number of Ecobank accounts (each is a separate wallet) and whether Ecobank sends SMS for every transaction or only above a threshold. Missing alerts must be handled through manual entry or a reconciliation adjustment.
- Editable mockup precedes production UI; real-phone SMS feasibility requires the Phase 2 acceptance gate and comparison of capture approaches.
- Phase 3 verifies all three wallet types with opening balances/import cutoff, MTN parsing, manual entry and basic export; budgets are Phase 4. Phase 5 delivers remaining parsers (Airtel then Ecobank) for already tracked wallets; loans, savings/investments, and hardening follow.
- Phase 3 transfer acceptance matches and links outgoing/incoming legs by amount, date window, and wallet pair as one transfer excluded from spending/income; unmatched legs appear as "pending transfer" in review. Fees on either side are separate lines. Calculated versus SMS-reported balance is shown per wallet, with discrepancies surfaced.
- Phase 0 has per-provider fixture checklists; names, numbers, references, and balances are replaced with synthetic equivalents preserving punctuation, spacing, and amount formats. Ecobank balances in fixtures keep their format with synthetic values because they are used for reconciliation.
- Groq is conditional Phase 9, superseding the earlier required-integration wording. Nothing leaves the phone until justified and exact payload/consent are agreed.
- M39 records removal of the former portfolio-site documentation and stale archive references. Me investment-planning documentation remains in scope.

## Verification limits
Documentation consistency checks only. No app code, dependencies, package manifest, build, mockup, automated/runtime tests, emulator run, or physical-device validation exists. Native SMS behavior, battery effects, recovery, and any future Play exception approval are unverified. See CHECKLIST.md for acceptance work.


