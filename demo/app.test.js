import test from 'node:test';
import sum from './app.js';
import assert from 'node:assert';

test('sum of a and b', (t) => {
  assert.strictEqual(sum, 10);
});