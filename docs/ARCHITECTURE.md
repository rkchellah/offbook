# Me architecture

## Confirmed scope
Planning only: Android with Expo and React Native. First usable release means "I can explain and correct every change in my balance": MTN, Airtel, and bank account(s) tracked from the start, ZMW, manual entry, review inbox, correct transfers/fees/deduplication, reconciled wallets, and basic category budgets. Which bank(s) remains OPEN. Sideload first; future Play review remains an option to verify.

## Capture and ledger
Financial SMS -> local sender/template filtering and deterministic parsing -> validated candidates -> review/deduplication -> ledger -> reconciliation -> category budgets.
Manual entries use the same validation rules. All wallets have opening balances and an import cutoff. Approved parser order is MTN first (Phase 3), Airtel second, bank(s) third (Phase 5), one parser per provider, each tested against its own fixtures before the next begins. First-release ledger verification covers all three wallet types; manual entry/review supports wallets awaiting parsers. No Airtel, MTN, bank, email, or Google Play API access is assumed.

Phase 3 requires opening balances and an import cutoff preventing historical double-counting, fixture-tested parsing, low-confidence/unparsed review, transfers excluded from income/spending, separate fee lines, refunds, reversals, and basic export. Match outgoing/incoming legs between owned wallets by amount, date window, and wallet pair, linking them as one transfer excluded from income/spending. An unmatched leg appears as "pending transfer" in the review inbox. Fees on either side are separate lines. Show calculated versus SMS-reported balance per wallet, with discrepancies surfaced.

Import identity uses SMS id and timestamp for repeat-import idempotency. Cross-source duplicate matching uses amount, date window, and merchant; ambiguous repeated payments require review. A receipt and bank debit may represent one expense.

Use synthetic replacements for fixture names, numbers, references, and balances while preserving punctuation, spacing, and amount formats. Use the approved Phase 0 per-provider fixture checklist in CHECKLIST.md, separately for MTN, Airtel, and each confirmed bank, including balance-only and unrecognized formats.

## Phase 2 feasibility gate
Use a development build on the owner's real phone, not Expo Go. Pass only when historical reads work, new messages are captured while open/closed or caught on reopen, permission denial/revocation are handled, and repeated imports create no duplicates.

Evaluate both (a) import on app open plus periodic task reading everything since the last cutoff and (b) native broadcast receiver/headless task. Report reliability, battery-optimization behavior, limitations, device, and build. These are proposed evaluation candidates, not selected architectures; periodic scheduling or closed-app delivery is not yet proven.

References for later implementation verification: [Expo native code](https://docs.expo.dev/workflow/customizing/) and [Google Play SMS policy](https://support.google.com/googleplay/android-developer/answer/10208820). Later Play exception eligibility/review must be verified; these references do not prove device feasibility or approval.

## Privacy and conditional Groq
Nothing leaves the phone until Groq is justified by insufficient local merchant aliases/rules. Phase 9 requires exact minimized payload and consent agreement before integration, plus credential and retention decisions. Never send raw texts, emails, receipts, OTPs, or account identifiers. Prevent source leakage through logs, analytics, crash reports, and fallback prompts; raw-source retention/deletion remains open.

If justified, Groq suggests merchant normalization/categories, cached per merchant. Validate output, reject transaction mutations, and support offline/API-failure fallback. The ledger and deterministic calculations remain authoritative. Shared secrets must not be embedded in a distributed app; credential architecture remains open.

## Storage and recovery
expo-sqlite is PROPOSED, not approved. Agree how records survive phone loss, uninstall, and failed migration before real use. Basic export is Phase 3, with export format and restoration procedure open; encrypted backup is Phase 8. No storage, migration, encryption, authentication, cloud sync, or backup implementation has been selected.

## Financial boundaries
Represent money without floating-point rounding errors and record currency explicitly. Owned-wallet transfers preserve combined balances except recorded fees. Separate principal, interest, fees, investment contributions, and gains. Keep calculations independent from screens and storage.

Phase 4 shows remaining category budgets, local aliases/rules, weekly review, and optional Need/Want/Regret tags. Safe-to-spend/daily estimates require an agreed definition covering bills, debt, reserved savings, and uncertain income.

Phase 6 SMS matching suggests repayment for owner confirmation; never auto-mark paid. Support partial payments, fees, and reversals. Schedules and snowball/avalanche/extra-payment comparisons need agreed loan terms and affordability assumptions.

Phase 7 adds savings buckets, manual holdings, and net worth history with dated valuations. Phase 8 adds selective share-sheet receipts, subscription detection, biometric lock, and encrypted backup. Technical choices remain proposed until approved.

## Proposed organization and verification
Proposed source locations: src/features/, src/components/, src/theme/, and assets/. Language, routing, test placement/tools, native module, and additional dependencies require approval before setup. Phase 1 is an editable clickable mockup; scaffolding is not a prerequisite.
No app code, build, runtime tests, or device verification exists. Exact commands will be documented after authorized setup.


