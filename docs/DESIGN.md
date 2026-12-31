# Offbook design

The owner owns the final UI/UX and chose the visual style below.

## Style
The final design is `ai_studio_code.html` in this folder, chosen by the owner on 2026-12-31 (ME-027). Open it in a browser to see all 12 screens. It is drawn at 276 px wide, so the app uses sizes about 1.4 times larger.

- Dark green `#122520` and mint `#C2ECE0` on a near-white page. Red is used only for recording and deleting.
- `PageStack` draws two page tabs behind the latest script and the first-script prompt.
- Screens for writing are light. Screens with video are near-black, with the picture in a rounded frame.
- One filled button per screen: mint on dark surfaces, dark green on light ones.
- Muted text on light screens is slightly darker than in the design file, so that small text stays readable.
- The design file uses Inter. The app still uses DM Sans, because Inter needs a new package.

All values live in `src/theme.ts`.

## Screen sizes
- Phones: content fills the width. The picture takes the height left over by the controls.
- Tablets, unfolded phones, and landscape windows: light screens stay in a centred 600-wide column, and the picture is never wider than three quarters of its height.
- The script panel is at most 440 wide, because longer lines make eye movement visible.
- The script shows three to six lines, depending on the height of the picture and the text size.
- Takes and test clips always show the whole 9:16 picture.
- The script ignores Android's font size setting because it has its own. Other text follows it, with a limit on buttons and the recording bar.

## Logo
Teal, chosen by the owner. Three stacked script pages; the front one shows a camera lens beside two script lines. The layout is based on a reference image the owner supplied, so check it is distinct enough before publishing the app. Files: `assets/icon.png` and the two `assets/android-icon-*` images used by Android's adaptive and themed icons.

## Principles
- The script is the most important thing on the recording screen.
- Text sits in a narrow block close to the front camera so the reader's eyes stay near the lens.
- Few controls, each large enough to use at arm's length.
- No ads, upgrade prompts, or AI features.

## Screens
### Scripts
The latest script is in front with its opening lines and a Record button; tap its text to edit. Older scripts are listed below with one line each. New adds a script. Empty state: prompt to paste the first script.

### Script editor
Title and text written straight on the page, with paste as the main path. Shows estimated reading time at the default pace. Deleting asks for confirmation.

### Record
The front-camera picture in a rounded frame, with the script in a panel at the top and the record button at the bottom. Other controls sit below the picture.
- Before recording: drag the script to move it, close, reading settings, Test, and the time the script takes. Settings open in a small card with sliders for words per minute and text size.
- Countdown: the script, the count, and Cancel
- Test: a 10-second clip that plays straight back and is not saved
- Recording: elapsed time, stop, slower, and faster. Tap the script to pause or resume the scroll.
- End of the script: the last two lines stay, "End of script" shows once there has been time to read them, and recording continues until it is stopped.

### Review
The whole take in a rounded frame, with its title, length, size, and saved state below. Save or record again. Retake warns before discarding an unsaved take. Show clear success and failure messages when saving. Android's own video controls are used so that a take can be skipped through.

## States to design
No scripts, permission denied, not enough storage, recording interrupted, save failed, and very long script.

## Accessibility
Readable script contrast over any camera background, adjustable text size, labelled controls, and large touch targets. Keep the screen awake while recording.
