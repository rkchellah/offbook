import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  changeFontSize,
  changePace,
  endOffset,
  formatTime,
  MAX_PACE,
  MIN_PACE,
  readingSeconds,
  remainingMs,
  scriptPosition,
  scriptTop,
  scrollSpeed,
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
  assert.equal(scriptTop(0, 400, 400), 0);
  assert.equal(scriptTop(1, 400, 400), 400);
  assert.equal(scriptTop(1, 400, 250), 250);
  assert.equal(scriptTop(1, 400, -20), 0);
  assert.equal(scriptPosition(100, 400), 0.25);
  assert.equal(scriptPosition(900, 400), 1);
  assert.equal(scriptPosition(50, 0), 0);
});

test('empty and one-line scripts do not scroll', () => {
  assert.equal(endOffset(0, 40), 0);
  assert.equal(endOffset(40, 40), 0);
  assert.equal(endOffset(400, 40), 360);
});

test('time is shown as minutes and seconds', () => {
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(65.9), '1:05');
  assert.equal(formatTime(600), '10:00');
});

test('text size stays within its limits', () => {
  assert.equal(changeFontSize(28, 1), 32);
  assert.equal(changeFontSize(20, -1), 20);
  assert.equal(changeFontSize(44, 1), 44);
});
