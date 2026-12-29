# Me architecture

Script storage, recording, scrolling, and gallery saving are implemented. Playback is not. Nothing has been verified on a phone.

## Flow
```
Paste script -> save on phone -> recording screen
  -> countdown -> record camera and microphone while script scrolls
  -> temporary file -> play back -> save to gallery or retake
```

## Recording
The script is a normal app view placed over the camera preview. `expo-camera` records the camera feed rather than the screen, so the script should not appear in the video. The Phase 1 spike must confirm this.

Expo documentation says recordings are written to the app's cache. Android can clear cached files, so an unsaved take is not safe there long term. How to protect it is an open decision.

Only one camera preview can be active at a time. Unmount the camera when leaving the recording screen.

## Scrolling
Scroll position is based on elapsed time and speed, not frame count, so a slow frame does not change the reading pace. The animation runs on the native thread. Pausing the scroll does not pause the recording. Keep this logic separate from the screen so it can be tested.

## Data
- Script: id, title, text, created and updated times
- Reading settings: speed and text size; text position is planned

There is no backend. Scripts and videos are not sent over the network, and script text is not logged.

## Risks to test on the phone
- Dropped frames when scrolling and recording together
- Audio drift in long takes
- Calls, screen lock, app switching, and low storage during recording
- Preview and saved video differing in crop or mirroring

## References
- [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- [Expo MediaLibrary](https://docs.expo.dev/versions/latest/sdk/media-library/)
