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

/**
 * Distance of the script from its highest position.
 * `position` runs from 0 (next to the camera) to 1 (just above the record button).
 * `room` is the space free right now, which is smaller while a panel is open.
 */
export function scriptTop(position: number, travel: number, room: number): number {
  return Math.max(0, Math.min(position * travel, room));
}

/** The reverse of scriptTop, for saving where a drag ended. */
export function scriptPosition(top: number, travel: number): number {
  return travel <= 0 ? 0 : Math.min(1, Math.max(0, top / travel));
}

export function changeFontSize(size: number, steps: number): number {
  return Math.min(44, Math.max(20, size + steps * 4));
}

/** Furthest offset: the last line stops at the top of the reading area. */
export function endOffset(textHeight: number, lineHeight: number): number {
  return Math.max(0, textHeight - lineHeight);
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
