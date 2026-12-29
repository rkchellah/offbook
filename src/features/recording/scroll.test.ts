import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changeFontSize, changeSpeed, endOffset, formatTime, MAX_SPEED, MIN_SPEED, remainingMs } from './scroll.ts';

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

test('speed stays within its limits', () => {
  assert.equal(changeSpeed(40, 1), 45);
  assert.equal(changeSpeed(MIN_SPEED, -1), MIN_SPEED);
  assert.equal(changeSpeed(MAX_SPEED, 1), MAX_SPEED);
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
