# Offbook checklist

Single source of task status. Tick only verified work; decisions are recorded in DECISIONS.md. Proposed technology is not approved by inclusion here.

Milestones M01-M40 belonged to the superseded finance plan and are available in Git history. Numbering continues from M41.

## Guiding milestone
**"I can read a script while looking at the camera and get a usable video in my gallery."**

## Completed
- [x] M41 Replace the finance plan with the teleprompter plan (documentation only).

## Phase 0: Decisions and design
- [x] M42 Owner approves or changes the proposed dependencies, script storage, and language (DECISIONS.md).
- [x] M43 (final design chosen 2026-12-31, ME-027) Owner agrees the design direction for the script list, script editor, and recording screens.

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
- [ ] M48 (built; owner found the first version too fast, new version not yet verified on a phone) Reading controls: words per minute, text size, text position, 10-second position test, and tap to pause or resume. Settings are remembered.
- [ ] M49 (built, not yet verified on a phone) Recording flow: countdown, record, stop, and elapsed time.
- [ ] M50 (built, not yet verified on a phone) Review: play back, save to gallery, or retake. Never discard a take without confirmation.
- [ ] M51 Handle denied permissions, failed saves, low storage, and interrupted recordings, using the M46 results.
- [ ] M52 (first APK installed by the owner 2026-12-29; full recording to gallery not yet reported) Build a sideloaded APK and complete a real recording from pasted script to gallery.

- [ ] M54 (built and checked in a browser preview, not yet verified on a phone) Final design on all screens, fitting small phones, large phones, and tablets.

## Later
- [ ] M53 Owner chooses the next features after using the first release.

## Verification
On 2026-12-29: 13 logic tests, the type check, the Android JavaScript bundle, and Expo Doctor (20 checks) passed. The screens were also checked in a temporary browser preview with a fake camera, fake storage, and a generated test video, so real recording, playback of a real take, keep-awake, gallery saving, and SQLite are untested. The owner installed the first APK and found the UI clean but the script too fast (BUG_LOG.md). The pace, drag, and test-clip changes made after that have only been checked in the browser preview.

On 2026-12-31, after the teal icon and first restyle: 14 logic tests, the type check, the Android JavaScript bundle, and Expo Doctor passed. All screens were viewed in a temporary browser preview with a fake camera, storage, and video. Nothing has been checked on a phone, including the icon.

On 2026-12-31, after the final design (ME-027) and code review fixes (ME-BUG-003 to 005): 19 logic tests, the type check, the Android JavaScript bundle, and Expo Doctor (20 checks) passed. The main screens were viewed in a temporary browser preview with a fake camera, storage, and video, at sizes from 320x568 to 1280x800. Sliders, dragging, pause, resume, and changing pace while recording were also tried there. Not checked on a phone: the editor's Record button above the navigation bar, Back during a test clip, rounded corners over the live camera, touch, the native scroll animation, and spacing around the navigation bar.
