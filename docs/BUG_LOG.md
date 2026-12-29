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

