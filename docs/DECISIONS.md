# Offbook decisions

Decisions ME-001 to ME-012 covered the finance app. They are superseded by ME-013 and available in Git history.

## ME-013: Change of purpose
**Status: Approved, 2026-12-29.**
Me is now a personal teleprompter app that records video of the owner while a script shows on screen. The name stays. Finance, SMS capture, habit tracking, and Bible study are no longer in scope.

Reason: the teleprompter apps the owner tried were full of ads, had weak UI, or had poor AI features.

## ME-014: Basic function first, no AI or ads
**Status: Approved.**
The first release covers pasted scripts, recording with a scrolling script, reading controls, playback, and saving. Later features are chosen after that works. The app has no AI features and no ads.

## ME-015: Platform and distribution
**Status: Approved, carried over.**
Android only, Expo and React Native, sideloaded APK.

## ME-016: Design ownership
**Status: Approved, carried over.**
The owner owns the final UI/UX. Agent mockups are provisional.

## ME-017: Local only, no backend
**Status: Approved.**
Videos are saved to the phone's storage and there is no backend. Scripts also stay on the phone. No accounts, analytics, or cloud storage.

## ME-018: Portrait first
**Status: Approved.**
Portrait recording comes first. Landscape can follow.

## ME-019: Recording dependencies
**Status: Approved.**
- `expo-camera`: camera preview and video recording. Recordings go to the app's cache, so a take must be saved or moved before it can be relied on.
- `expo-media-library`: saves takes to the gallery.

Expo documentation lists both as included in Expo Go, so the spike may not need a development build. If `expo-camera` fails the Phase 1 checks, propose an alternative then.

Saving to the gallery on Android 11 and newer needs no storage permission, because the app only adds its own video. The app therefore does not ask to read the owner's photos or videos.

## ME-020: Language and script storage
**Status: Approved.**
TypeScript. Scripts and reading settings are stored with `expo-sqlite` in `me.db` on the phone.

## ME-021: Visual style
**Status: Approved.**
Follow the Plant Care App community template in Figma, chosen by the owner. Values and differences are in DESIGN.md.

## ME-022: Playback, keep-awake, font, and icons
**Status: Approved.**
- `expo-video`: play a take inside the app before saving
- `expo-keep-awake`: keeps the screen on while the recording screen is open
- `expo-font` and `@expo-google-fonts/dm-sans`: the template's font, bundled with the app
- `@expo/vector-icons`: Feather icons, close to the template's

## ME-023: APK builds
**Status: Approved.**
The APK is built with EAS Build on the owner's free Expo plan, using the `preview` profile in `eas.json`. The Android ID is `com.rkchellah.me`; changing it would make Android treat the app as a different one. Expo stores the signing key, which every later version needs in order to install over this one.

Android's automatic backup is off (`allowBackup: false`) so scripts are not copied to a Google account. Uninstalling the app therefore deletes saved scripts.

## ME-024: Reading pace, script position, and test clip
**Status: Requested by the owner; details provisional.**
- Pace is set in words per minute and can be changed before and during a recording.
- The script can be dragged from the top of the screen to just above the record button. It is locked while recording, and the position is remembered.
- Test records 10 seconds with the script running, then plays it back so the owner can see whether the reading shows. Test clips are not saved to the gallery. They stay in the app's cache until Android clears it.

## ME-025: App name
**Status: Approved.**
The app is called Offbook, replacing Me. The Android ID `com.rkchellah.me`, the Expo project `me`, the database `me.db`, and the ME- numbers stay the same, so updates install over the current app and keep saved scripts. Whether the name is already in use elsewhere has not been checked.

## Open decisions
- Deleting test clips and discarded takes at once, which needs `expo-file-system`
- Routing
- Test tools beyond Node's built-in runner
- Video resolution and maximum take length
- What happens to an unsaved take if the app closes
