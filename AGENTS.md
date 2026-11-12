# Repository Guidelines

## Purpose & Scope
Me is a personal CFO app for Android, built with Expo and React Native. The primary workflow is on-device financial SMS capture plus manual entries and selected receipts, feeding structured budgets and better spending habits. Prioritize budgeting, Airtel/MTN/bank wallets, loans and workable repayment schedules, investments, and savings. Habit tracking and daily Bible verses with study guidance are later features.

## Project Structure
The repository currently contains planning documents, not an application. Read `docs/HANDOVER.md`, then `docs/CHECKLIST.md`. Product scope is in `README.md`; architecture, design, and decisions live in `docs/`.

Proposed source locations are `src/features/`, `src/components/`, `src/theme/`, and `assets/`. Confirm routing and test placement during setup; these directories are not implemented.

## Workflow & Ownership
Work from the checklist, keep changes focused, and update it with every change. The owner owns the final UI/UX and decides technology. The agent creates the first UI/UX prototype as an editable mockup to reveal required screens, inputs, and flows; its visual choices are provisional. Expo, React Native, and Android are approved; propose additional dependencies and architectural choices before installing or implementing them.

Git writes are human-only: do not commit, push, merge, rebase, reset, or create branches. Read-only Git inspection is allowed. Report changed files, verification results, limitations, checklist updates, and a proposed Conventional Commit message.

## Commands & Verification
No package manifest, build, lint, or test commands exist yet. Establish and document exact commands after scaffolding; verify version-specific APIs against official documentation. Validate Android behavior on an emulator or device and report which was used.

Test money calculations, wallet transfers, repayment schedules, savings totals, and portfolio valuation with meaningful edge cases. No framework or coverage threshold has been selected.

## Coding & Design
Use consistent indentation and descriptive names; adopt formatter and linter configuration during setup. Keep financial calculations separate from screens. Centralize theme tokens, label inputs, provide accessible touch targets, and show useful empty and error states.

## Capture & AI Privacy
Parse financial SMS locally. Never send raw texts, emails, receipts, OTPs, or account identifiers to Groq. Groq may organize minimized extracted fields only; validate its output and keep calculations deterministic. Email-only subscriptions and Google Play payments need capture or manual entry; do not claim complete coverage or assume provider access.

## Financial Data & Security
Represent money without floating-point rounding errors and record currency explicitly. Transfers must not inflate income or expenses. Distinguish investment contributions from gains and estimates from recorded values. Never commit personal financial records or credentials. Do not assume access to Airtel, MTN, or bank APIs.

Record confirmed defects in `docs/BUG_LOG.md` with cause, fix, and prevention.
