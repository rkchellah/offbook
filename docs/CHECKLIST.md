# Me checklist

Single source of task status. Tick only verified work; decisions are recorded in DECISIONS.md. Proposed technology is not approved by inclusion here.

Milestones M01-M40 belonged to the superseded finance plan and are available in Git history. Numbering continues from M41.

## Guiding milestone
**"I can read a script while looking at the camera and get a usable video in my gallery."**

## Completed
- [x] M41 Replace the finance plan with the teleprompter plan (documentation only).

## Phase 0: Decisions and design
- [x] M42 Owner approves or changes the proposed dependencies, script storage, and language (DECISIONS.md).
- [ ] M43 (style chosen: Plant Care template; built screens await owner review) Owner agrees the design direction for the script list, script editor, and recording screens.

## Phase 1: Recording spike on the owner's phone
- [x] M44 Scaffold the Expo app after M42 and document exact commands.
- [ ] M45 (built, not yet run on a phone) Record front-camera video with sound while text scrolls over the preview. Pass only if:
  - [ ] the script does not appear in the video
  - [ ] scrolling stays smooth while recording
  - [ ] audio and video stay in sync in a take of at least 5 minutes
  - [ ] the video saves to the gallery and plays there
  - [ ] resolution and orientation are correct
- [ ] M46 Record what happens to a take on an incoming call, screen lock, app switch, and low storage.

## Phase 2: First release
- [ ] M47 (built, not yet verified on a phone) Scripts: paste, edit, save, and delete with confirmation. Scripts survive an app restart.
- [ ] M48 (speed, text size, pause, and remembered settings built; text position not built) Reading controls: scroll speed, text size, text position, and tap to pause or resume. Settings are remembered.
- [ ] M49 (built, not yet verified on a phone) Recording flow: countdown, record, stop, and elapsed time.
- [ ] M50 (built, not yet verified on a phone) Review: play back, save to gallery, or retake. Never discard a take without confirmation.
- [ ] M51 Handle denied permissions, failed saves, low storage, and interrupted recordings, using the M46 results.
- [ ] M52 (APK built 2026-12-29; not yet installed) Build a sideloaded APK and complete a real recording from pasted script to gallery.

## Later
- [ ] M53 Owner chooses the next features after using the first release.

## Verification
On 2026-12-29: 10 logic tests, the type check, the Android JavaScript bundle, and Expo Doctor (20 checks) passed. The screens were also checked in a temporary browser preview with a fake camera, fake storage, and a generated test video, so real recording, playback of a real take, keep-awake, gallery saving, and SQLite are untested. Nothing has been run on a phone or emulator. An APK was built with EAS Build but has not been installed yet.
