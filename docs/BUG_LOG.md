# Offbook bug log

Record confirmed Offbook app defects here.

## Entry format
### ME-BUG-NNN: short title
- **Date:**
- **Symptom and reproduction:**
- **Cause and evidence:**
- **Fix:**
- **Prevention and verification:**

## Entries
### ME-BUG-001: script scrolls faster than it can be read
- **Date:** 2026-12-29
- **Symptom and reproduction:** On the owner's phone, the first APK scrolled too fast to keep up with at the default speed.
- **Cause and evidence:** Speed was set in screen units per second. The default of 40 moved about one line a second, roughly 250 to 300 words a minute; speech is about 130 to 150. The same number also meant a different reading pace at each text size.
- **Fix:** Pace is now in words per minute, 120 by default, and scroll speed is worked out from the text's height and word count. Pace can also be changed while recording.
- **Prevention and verification:** A test checks that a script takes its word count divided by the pace at different text heights. Not yet confirmed on the phone.

### ME-BUG-002: changing pace while recording gives the wrong speed
- **Date:** 2026-12-31
- **Symptom and reproduction:** Found by reading the code, not seen on a phone. Tap Slower or Faster part way through a recording. The script could move much more slowly than the pace shown.
- **Cause and evidence:** The next scroll started before the native animation had reported its current position, because React Native returns that value asynchronously. The time left was worked out from an old position.
- **Fix:** The position is worked out from elapsed time and speed.
- **Prevention and verification:** A test covers a change of pace part way. In a browser preview, going from 120 to 130 words a minute raised the measured speed by about 9%. Not yet confirmed on the phone.

### ME-BUG-003: Record in the script editor can sit under the navigation bar
- **Date:** 2026-12-31
- **Symptom and reproduction:** Found in code review, not seen on a phone. Open a script with the keyboard closed.
- **Cause and evidence:** `KeyboardAvoidingView` with `behavior="padding"` replaces its own bottom padding, with 0 when the keyboard is closed. The 48 set there was lost.
- **Fix:** The space is set on the view inside it, and is smaller while the keyboard is open.
- **Prevention and verification:** A comment marks the reason. The browser preview does not reproduce this, so it must be checked on the phone.

### ME-BUG-004: reading settings can cover the record button
- **Date:** 2026-12-31
- **Symptom and reproduction:** Found in code review. Drag the script to about the middle, then open the settings.
- **Cause and evidence:** The settings were kept inside the picture, without leaving out the record button.
- **Fix:** They stop above the button. When neither side of the script has room, they cover part of the script.
- **Prevention and verification:** A test tries every script position at five picture heights. It replaces a test that accepted settings outside the picture.

### ME-BUG-005: Back after a test clip leaves the recording screen
- **Date:** 2026-12-31
- **Symptom and reproduction:** Found in code review, not seen on a phone. Tap Test, then press Back while the clip plays. The script list or editor opens instead of the camera.
- **Cause and evidence:** The recording screen's Back listener is registered after the one for the clip, so Android calls it first.
- **Fix:** The recording screen closes the clip when one is open.
- **Prevention and verification:** Not covered by a test. Check on the phone.
