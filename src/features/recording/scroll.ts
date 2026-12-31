/** Reading pace is in words per minute, so it means the same at every text size. */
export const MIN_PACE = 60;
export const MAX_PACE = 220;
export const PACE_STEP = 10;

export function changePace(pace: number, steps: number): number {
  return Math.min(MAX_PACE, Math.max(MIN_PACE, pace + steps * PACE_STEP));
}

/** Seconds needed to read this many words aloud. */
export function readingSeconds(words: number, pace: number): number {
  return (words / pace) * 60;
}

/** Scroll speed, in screen units per second, that passes the whole text at the given pace. */
export function scrollSpeed(textHeight: number, words: number, pace: number): number {
  return textHeight / readingSeconds(Math.max(1, words), pace);
}

/** Keeps the script between the camera and the record button, `travel` apart. */
export function clampTop(top: number, travel: number): number {
  return Math.max(0, Math.min(top, travel));
}

/** Distance from the highest position, for a position from 0 (by the camera) to 1. */
export function scriptTop(position: number, travel: number): number {
  return clampTop(position * travel, travel);
}

/** The reverse of scriptTop, for saving where a drag ended. */
export function scriptPosition(top: number, travel: number): number {
  return travel <= 0 ? 0 : Math.min(1, Math.max(0, top / travel));
}

export const MIN_FONT_SIZE = 20;
export const MAX_FONT_SIZE = 44;
export const FONT_SIZE_STEP = 4;

export type Range = { min: number; max: number; step: number };

/** The allowed value nearest to a point along a slider, from 0 to 1. */
export function valueAt(fraction: number, { min, max, step }: Range): number {
  const steps = Math.round((fraction * (max - min)) / step);
  return Math.min(max, Math.max(min, min + steps * step));
}

/** Height of the reading area. It follows the picture, so short screens keep room for the face. */
export function readingHeight(frameHeight: number, lineHeight: number): number {
  return Math.max(Math.round(frameHeight * 0.22), lineHeight * 3);
}

/** Whole lines that fit, up to six. */
export function visibleLines(height: number, lineHeight: number): number {
  return Math.min(6, Math.floor(height / lineHeight));
}

/**
 * Puts the settings under the script, or above it when there is no room below.
 * `bottom` is the lowest point they may reach, just above the record button. When neither side
 * has room they cover part of the script instead of the button.
 */
export function popoverTop(
  bottom: number,
  panelTop: number,
  panelHeight: number,
  height: number,
): number {
  const gap = 8;
  const below = panelTop + panelHeight + gap;
  if (below + height <= bottom) return below;
  const above = panelTop - gap - height;
  return above >= gap ? above : Math.max(gap, bottom - height);
}

/** Furthest offset: the last two lines stop at the top of the reading area. */
export function endOffset(textHeight: number, lineHeight: number): number {
  return Math.max(0, textHeight - lineHeight * 2);
}

/** Where the script has reached after scrolling for some time. */
export function offsetAfter(offset: number, end: number, speed: number, ms: number): number {
  return Math.min(end, offset + (speed * ms) / 1000);
}

/** Milliseconds needed to scroll from the current offset to the end. */
export function remainingMs(offset: number, end: number, speed: number): number {
  if (speed <= 0) throw new RangeError('speed must be greater than zero');
  return (Math.max(0, end - offset) / speed) * 1000;
}

export function formatTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
