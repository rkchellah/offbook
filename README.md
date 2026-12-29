# Offbook
A teleprompter for Android: paste a script, read it on screen, and record yourself at the same time.

This is a personal app. The teleprompter apps the owner tried were full of ads, awkward to use, or built around poor AI features. Offbook does the basic job only: no ads and no AI.

**Early test stage.** The main screens are built: scripts, editor, recording, and take result. The first APK has been tried on the owner's phone; detailed checks are still open. The first-release list below describes intended behavior. Status lives in [docs/CHECKLIST.md](docs/CHECKLIST.md).

## First release
**"I can read a script while looking at the camera and get a usable video in my gallery."**

- Paste, edit, save, and delete scripts on the phone
- Record with the front camera and microphone while the script scrolls
- Keep the script out of the recorded video
- Adjust scroll speed, text size, and text position; tap to pause or resume the scroll
- Countdown before recording starts
- Play back the take, then save it to the gallery or retake it

Portrait first. Later features will be chosen after the basic version works.

## Not in the first release
Video editing, captions, voice-following scroll, cloud sync, accounts, landscape, and iOS.
AI features and ads are excluded from the app, not postponed.

## Privacy
There is no backend. Scripts and videos are saved on the phone. The app needs camera and microphone access, plus permission to save to the gallery where Android requires it.

## Stack
- Android, Expo, and React Native (approved)
- TypeScript, `expo-camera`, and `expo-media-library` (approved, installed)
- `expo-sqlite` for scripts and reading settings (approved, installed)
- `expo-video`, `expo-keep-awake`, `expo-font`, DM Sans, and `@expo/vector-icons` (approved, installed)
- Sideloaded APK

## Running locally
Needs Node.js and the Expo Go app on an Android phone. The phone and computer must be on the same network.

```
npm install        # first time only
npm start          # then scan the QR code with Expo Go on the phone
npm test           # scroll logic tests (Node's built-in runner)
npm run typecheck
npx expo-doctor    # project health check
```
