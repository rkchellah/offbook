# Repository Guidelines

## Purpose & Scope
Offbook is a personal teleprompter app for Android, built with Expo and React Native. The owner pastes a script, reads it on screen, and records a front-camera video at the same time. Build the basic function first. Do not add AI features, ads, accounts, analytics, cloud services, or a backend.

## Project Structure
The repository contains an Expo SDK 58 app with script screens in `src/features/scripts/` and recording screens in `src/features/recording/`. Read `docs/HANDOVER.md`, then `docs/CHECKLIST.md`. Product scope is in `README.md`; architecture, design, and decisions live in `docs/`.

Feature code goes in `src/features/`, with tests beside the file they cover. Shared UI goes in `src/components/`. Colors, sizes, and type live in `src/theme.ts`. `App.tsx` switches between screens; no routing library is chosen.

## Workflow & Ownership
Work from the checklist, keep changes focused, and update it with every change. The owner owns the final UI/UX and decides technology. Agent-made mockups are provisional. Expo, React Native, and Android are approved; propose additional dependencies and architectural choices before installing or implementing them.

Git writes are human-only: do not commit, push, merge, rebase, reset, or create branches. Read-only Git inspection is allowed. Report changed files, verification results, limitations, checklist updates, and a proposed Conventional Commit message.

## Commands & Verification
Run `npm test`, `npm run typecheck`, and `npx expo-doctor` after changes. Start with `npm start` and open the app in Expo Go. Add packages with `npx expo install`. No linter is configured. Verify APIs against the Expo SDK 58 documentation.

Verify recording on a physical Android phone and report the device used. Check video, audio sync, scroll smoothness while recording, interruptions, and the saved gallery file. Test scroll timing and script storage with meaningful edge cases. Tests use Node's built-in runner.

## Coding & Design
Use consistent indentation and descriptive names; adopt formatter and linter configuration during setup. Keep scroll logic separate from screens. Centralize theme tokens, label inputs, provide accessible touch targets, and show useful empty and error states.

UI quality is a main reason this app exists. Keep the script close to the front camera and keep controls out of the reading area.

## Privacy & Data
Scripts and recordings stay on the device. Never send them over the network or write script text to logs. Never discard a finished take without the owner's confirmation. Never commit personal scripts, recordings, or credentials.

Record confirmed defects in `docs/BUG_LOG.md` with cause, fix, and prevention.
