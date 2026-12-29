# Offbook design

The owner owns the final UI/UX and chose the visual style below.

## Style source
[Plant Care App (Community)](https://www.figma.com/design/nj4svbDp7AfqYJVsR8Me2O/Plant-Care-App--Community-) in Figma. Its three screens map to this app:

| Template | Offbook |
| --- | --- |
| My Plants list | My Scripts |
| Camera scan | Recording |
| Plant result sheet | Take result |

Read from the file: green `#61AF2B`, light green `#EEF7E8`, text `#333333`, 24 bold screen title, 30 bold result heading, 56 high main button with 10 radius, 48 high secondary button with 8 radius. Other tints are estimated by eye. All values live in `src/theme.ts`.

Differences from the template:
- Feather icons, with text beside them except on the camera controls
- A darker green for small text, because the template's green is hard to read at that size
- No bottom tab bar, because the app has one main area
- No plant artwork; the result screen plays the take where the template has a photo

## Logo
Provisional, awaiting owner review. A camera lens above three script lines, white on dark green `#3E7A14`; it also reads as a person speaking. Files: `assets/icon.png` and the two `assets/android-icon-*` images used by Android's adaptive and themed icons.

## Principles
- The script is the most important thing on the recording screen.
- Text sits in a narrow block close to the front camera so the reader's eyes stay near the lens.
- Few controls, each large enough to use at arm's length.
- No ads, upgrade prompts, or AI features.

## Screens
### Scripts
List of saved scripts and one clear action to add a script. Empty state: prompt to paste the first script.

### Script editor
Title and text, with paste as the main path. Shows estimated reading time at the default pace. Deleting asks for confirmation.

### Record
Full-screen front-camera preview with the script near the top.
- Before recording: drag the script to move it, Adjust (words per minute and text size), Test, and record. The time the script takes is shown under it.
- Test: a 10-second clip that plays straight back and is not saved
- Countdown: script visible, scroll not started
- Recording: elapsed time, stop, slower, faster, and tap the script to pause or resume the scroll; other controls hidden

### Review
Play the take, then save or retake. Retake warns before discarding an unsaved take. Show clear success and failure messages when saving.

## States to design
No scripts, permission denied, not enough storage, recording interrupted, save failed, and very long script.

## Accessibility
Readable script contrast over any camera background, adjustable text size, labelled controls, and large touch targets. Keep the screen awake while recording.

## Open questions
- Text background: solid, translucent, or outlined text
- What the script does when it reaches the end during recording
