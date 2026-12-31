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
