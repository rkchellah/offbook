# Offbook handover

## Current context
On 2026-12-29 the owner changed Me from a personal finance app to a personal teleprompter app. The name, Android, Expo, and React Native remain. The finance plan is superseded and is available in Git history. The app was renamed Offbook the same day; its Android ID and Expo project keep the old name (ME-025).

The repository contains an Expo SDK 58 TypeScript app with four screens: script list, script editor, recording, and take result. They follow the final design in `ai_studio_code.html` and adapt to phones and tablets (DESIGN.md, ME-027). Scripts and reading settings are stored on the phone. Takes play inside the app before saving, and the recording screen keeps the phone awake. Pace is in words per minute, the script can be dragged, and a 10-second test clip shows how the reading looks.

## Guiding milestone
**"I can read a script while looking at the camera and get a usable video in my gallery."**

The first release covers pasted scripts, front-camera recording with a scrolling script, basic reading controls, playback, retake, and saving to the gallery. No AI and no ads.

## Next step
1. Install the APK (`npx eas-cli@latest build -p android --profile preview`) on the owner's phone and record results for M45, M46, and M54.
2. Owner decides on the Inter font and safe-area package (DECISIONS.md, open decisions).
3. Finish Phase 2.

## Limits
The owner has run the first APK on a phone. Changes since then have not been tested on a device. Three finance mockups in UX Pilot (page "File 1") are obsolete and have not been removed. Git writes remain human-only.
