/** Scroll speeds are in density-independent pixels per second. */
export const MIN_SPEED = 10;
export const MAX_SPEED = 200;
export const SPEED_STEP = 5;

export function changeSpeed(speed: number, steps: number): number {
  return Math.min(MAX_SPEED, Math.max(MIN_SPEED, speed + steps * SPEED_STEP));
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
