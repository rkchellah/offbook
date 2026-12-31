import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countWords, previewOf, readingTime, titleFor } from './scriptText.ts';

test('words are counted across spaces and new lines', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('  \n '), 0);
  assert.equal(countWords('one  two\n\nthree'), 3);
});

test('reading time covers empty, short and long scripts', () => {
  assert.equal(readingTime(''), 'Empty');
  assert.equal(readingTime('hello there'), 'Under 1 min');
  assert.equal(readingTime('word '.repeat(700)), 'About 6 min');
});

test('a missing title comes from the first line with text', () => {
  assert.equal(titleFor(' Intro ', 'Hello'), 'Intro');
  assert.equal(titleFor('', '\n\n Hello all \nMore'), 'Hello all');
  assert.equal(titleFor('', ''), 'Untitled script');
  assert.equal(titleFor('', 'a'.repeat(60)), `${'a'.repeat(40)}...`);
});

test('a preview does not repeat the title', () => {
  assert.equal(previewOf('Intro', 'Hello all.\n\nWelcome  back.'), 'Hello all. Welcome back.');
  assert.equal(previewOf('Hello all', 'Hello all.\nWelcome back.'), 'Welcome back.');
  assert.equal(previewOf('Hello', 'Hello'), '');
  assert.equal(previewOf('He', 'Hello all'), 'Hello all');
  assert.equal(previewOf('Hello a...', 'Hello all of you'), 'Hello all of you');
  assert.equal(previewOf('Untitled script', ''), '');
});
