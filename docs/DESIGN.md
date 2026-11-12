# Me design

## Guiding outcome
"I can explain and correct every change in my balance." First release covers one provider, ZMW, manual entry, review inbox, correct transfers/fees/deduplication, reconciled wallets, and basic category budgets.

## Phase 1 editable mockup
The agent creates a tool-agnostic editable clickable prototype with synthetic data and simulated integrations. An Expo scaffold is not a prerequisite. The owner owns and may replace final UI/UX. Navigation, colors, typography, and layout are provisional, not production approval.

Deliver a screen inventory, navigation flow, reusable component/token notes, required inputs, unresolved questions, and empty, populated, validation, and review-needed states. Clearly label simulated behavior; no real SMS, receipts, Groq, credentials, or integrations are required.

Make these first-release flows reviewable:
- Overview: reconciled wallet totals, recent activity, and remaining category budgets.
- Wallet setup/details: ZMW, opening balance, import cutoff, calculated balance versus SMS-reported balance, and discrepancies.
- Capture setup: chosen provider, historical import, permission denial/revocation, catch-up on reopen, and manual fallback.
- Transactions/review inbox: source labels, unparsed/low-confidence items, corrections, duplicate candidates, transfers, separate fees, refunds, and reversals.
- Manual entry: wallet, amount, currency, date, category, and expense/income/transfer type; examples for cash, email subscriptions, and Google Play payments.
- Budgets: category allocations, remaining amounts, overspending, local merchant aliases/rules, weekly review, and optional Need/Want/Regret tags.
- Basic export: format and recovery instructions remain open.

Supporting loan, savings, and portfolio mockups may reveal later inputs but must be labelled later scope; they do not expand first-release acceptance. Habit and Bible study screens remain deferred. No mockup exists yet.

## Later flows and decision gates
"Safe to spend" or daily estimates require agreement on bills, debt payments, reserved savings, and uncertain income before inclusion.
Phase 6 loans show schedules and repayment suggestions requiring owner confirmation, never automatic paid status; account for partial payments, fees, and reversals.
Phase 7 adds goal buckets, manual holdings, and net worth over time. Distinguish contributions, gains, estimates, and recorded valuation dates.
Phase 8 adds share-sheet receipt capture, subscription detection, biometric lock, and encrypted backup.

Nothing leaves the phone until local rules prove insufficient. Conditional Phase 9 Groq requires exact payload and consent screen agreement before integration, plus offline/API-failure fallback. Never send raw texts, emails, receipts, OTPs, or account identifiers.

## Interaction and accessibility
Make amounts, currencies, dates, wallet names, and calculation explanations explicit. Show unavailable capture sources and unresolved items; never imply complete coverage. Support correction and duplicate review, useful empty/error/loading states, and confirmation for destructive actions. Explain unaffordable repayment plans.

Centralize theme tokens; provide readable contrast, text labels alongside color, accessible Android touch targets, screen-reader labels, larger-text support, and keyboard-aware layouts. No palette, font, navigation pattern, or dark-mode requirement has been approved.

