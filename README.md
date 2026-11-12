# Me
A personal CFO for Android that captures your money SMS, so you can explain every change in your balance

Most budget apps fail in one of two ways: they depend on manual entry you stop doing, or the useful features sit behind a paywall. Me is built for one person's real money across MTN, Airtel, and Ecobank. It reads financial SMS on the device, fills the gaps by hand, and turns the result into simple, structured budgets that build better spending habits.

**Planning only.** No app code, mockup, or tests exist yet. Everything below describes approved intent, not working software. Status and phases live in [docs/CHECKLIST.md](docs/CHECKLIST.md).

## What it will do
**"I can explain and correct every change in my balance."**

The first usable release covers:
- Three wallet types tracked from day one: MTN, Airtel, and Ecobank account(s), in ZMW
- Automatic capture of financial SMS, with manual entry for anything SMS never sees
- A review inbox for messages the parser can't read confidently
- Correct handling of transfers, fees, refunds, reversals, and duplicates
- Calculated balance shown next to the SMS-reported balance, with discrepancies surfaced
- Basic category budgets showing what's left

Later: loans with workable repayment schedules, savings goals, investment portfolio tracking, receipt capture for email subscriptions and Google Play payments, then habit tracking and a daily Bible verse with study guidance.

## How capture works
```
Financial SMS
  -> local sender and template filtering
  -> deterministic parsing
  -> review and deduplication
  -> ledger
  -> reconciliation
  -> category budgets
```

- Each wallet has an opening balance and an import cutoff, so history is never double-counted.
- Parsers arrive one provider at a time: MTN, then Airtel, then Ecobank. Each must pass its own fixture tests before the next begins. Wallets awaiting a parser use manual entry.
- A transfer between your own wallets is two SMS messages. The app links them into one transfer that counts as neither income nor spending. An unmatched leg shows as a "pending transfer" in review.
- Fees are separate lines.
- Repeated imports must not create duplicates (identified by SMS id and timestamp).
- Loan repayments are suggested from matching SMS and confirmed by you, never marked paid automatically.

## Privacy
- Everything stays on the phone. Nothing is sent anywhere today.
- Groq is a conditional, late-phase option for tidying merchant names and suggesting categories, and only if local rules prove insufficient. If it is ever added, it will never see raw texts, emails, receipts, OTPs, or account identifiers, and exact payload and consent will be agreed first.
- Calculations are deterministic. Recorded amounts are authoritative, and AI cannot change them.
- No provider or bank API access is assumed.

## Stack
- Platform: Android only, Expo and React Native (approved)
- Distribution: sideloaded APK first; a later Play Store review under the SMS-based money management exception is an option to verify, not a given
- SMS access: needs a development build, not Expo Go; approach to be settled by an on-device spike
- Storage: expo-sqlite is **proposed, not approved**
- Currency: ZMW only for the first release

## Running locally
Not yet. There is no package manifest or build. Exact commands will be added after authorized setup.

## Decisions so far
- **Ledger correctness comes before budgeting.** Transfers, fees, reversals, and duplicates change what totals mean, so they are first-release requirements, not polish.
- **The SMS spike must prove more than reading the inbox.** It has to cover capture while the app is open and closed (or catch-up on reopen), permission denial and revocation, and importing twice without duplicates, on the real phone.
- **Fixtures keep their shape.** Test messages replace names, numbers, references, and balances with synthetic values but keep punctuation, spacing, and amount formats. Ecobank balances stay in fixtures because reconciliation uses them.
- **Missing alerts are handled, not ignored.** If a provider doesn't send SMS for every transaction, the gap is closed by manual entry or a reconciliation adjustment.
- **Recovery before real use.** How records survive phone loss, uninstall, or a failed migration must be agreed before the ledger is trusted.

## Known limitations and open questions
Listed, not yet resolved:

- How many Ecobank accounts exist (each is a separate wallet)
- Whether Ecobank sends SMS for every transaction or only above a threshold
- Opening balances and import cutoff dates for each wallet
- Storage approval, export format, and restore procedure
- Whether closed-app SMS capture is reliable on the target phone (unproven)
- "Safe to spend" has no agreed definition yet; the first release shows remaining category budget instead
- Loan terms, savings behavior, and investment valuation sources
- No capture coverage guarantee: email-only subscriptions and Play payments need manual entry until receipt capture exists
- Nothing has been tested at runtime or on a device

## Docs
- [Checklist and phase acceptance](docs/CHECKLIST.md) (the plan)
- [Decisions and open choices](docs/DECISIONS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design](docs/DESIGN.md)
- [Handover](docs/HANDOVER.md)
- [Project status](docs/PROJECT_AUDIT.md)
- [Contributor guide](AGENTS.md)
