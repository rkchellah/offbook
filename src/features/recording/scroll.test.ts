import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  changePace,
  clampTop,
  endOffset,
  formatTime,
  MAX_PACE,
  MIN_PACE,
  offsetAfter,
  popoverTop,
  readingHeight,
  readingSeconds,
  remainingMs,
  scriptPosition,
  scriptTop,
  scrollSpeed,
  valueAt,
  visibleLines,
} from './scroll.ts';

test('pausing part way does not change the total reading time', () => {
  const full = remainingMs(0, 1000, 40);
  assert.equal(full, 25_000);
  assert.equal(remainingMs(400, 1000, 40), full - 10_000);
});

test('nothing is left to scroll at or past the end', () => {
  assert.equal(remainingMs(1000, 1000, 40), 0);
  assert.equal(remainingMs(1200, 1000, 40), 0);
});

test('a speed of zero is rejected', () => {
  assert.throws(() => remainingMs(0, 100, 0), RangeError);
});

test('pace stays within its limits', () => {
  assert.equal(changePace(120, 1), 130);
  assert.equal(changePace(MIN_PACE, -1), MIN_PACE);
  assert.equal(changePace(MAX_PACE, 1), MAX_PACE);
});

test('a script takes its words divided by the pace, at any text size', () => {
  assert.equal(readingSeconds(240, 120), 120);
  for (const textHeight of [1000, 2500]) {
    const speed = scrollSpeed(textHeight, 240, 120);
    assert.equal(Math.round(remainingMs(0, textHeight, speed)), 120_000);
  }
});

test('a script with no words still has a usable speed', () => {
  assert.ok(scrollSpeed(40, 0, 120) > 0);
});

test('the script stays between the camera and the controls', () => {
  assert.equal(scriptTop(0, 400), 0);
  assert.equal(scriptTop(1, 400), 400);
  assert.equal(scriptTop(1, 0), 0);
  assert.equal(clampTop(-20, 400), 0);
  assert.equal(clampTop(500, 400), 400);
  assert.equal(scriptPosition(100, 400), 0.25);
  assert.equal(scriptPosition(900, 400), 1);
  assert.equal(scriptPosition(50, 0), 0);
});

test('scripts of up to two lines do not scroll', () => {
  assert.equal(endOffset(0, 40), 0);
  assert.equal(endOffset(40, 40), 0);
  assert.equal(endOffset(80, 40), 0);
  assert.equal(endOffset(400, 40), 320);
});

test('time is shown as minutes and seconds', () => {
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(65.9), '1:05');
  assert.equal(formatTime(600), '10:00');
});

test('text size stays within its limits', () => {
  const sizes = { min: 20, max: 44, step: 4 };
  assert.equal(valueAt(0.35, sizes), 28);
  assert.equal(valueAt(-1, sizes), 20);
  assert.equal(valueAt(2, sizes), 44);
});

test('changing pace part way keeps the rest of the script at the new pace', () => {
  const end = 1000;
  const reached = offsetAfter(0, end, 40, 10_000);
  assert.equal(reached, 400);
  assert.equal(remainingMs(reached, end, 60), 10_000);
  assert.equal(offsetAfter(reached, end, 60, 60_000), end);
});

test('at least three whole lines show on any screen and at any text size', () => {
  for (const frame of [200, 420, 660, 750, 1150]) {
    for (const size of [20, 28, 44]) {
      const line = Math.round(size * 1.34);
      const height = readingHeight(frame, line);
      const lines = visibleLines(height, line);
      assert.ok(lines >= 3 && lines <= 6);
      assert.ok(lines * line <= height);
    }
  }
});

test('settings stay clear of the record button wherever the script is', () => {
  const panel = 214;
  const height = 168;
  // Space above the record button, from a small phone to a tablet.
  for (const bottom of [354, 420, 572, 640, 1040]) {
    for (let top = 12; top <= bottom - panel; top += 1) {
      const settings = popoverTop(bottom, top, panel, height);
      assert.ok(settings >= 8 && settings + height <= bottom, `${bottom}: ${top}`);
    }
  }
});

test('settings go below the script first, then above it', () => {
  assert.equal(popoverTop(572, 12, 214, 168), 234);
  assert.equal(popoverTop(572, 218, 214, 168), 42);
});

test('settings too tall for the space start at the top', () => {
  assert.equal(popoverTop(100, 12, 214, 168), 8);
});
