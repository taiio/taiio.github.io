import test from 'node:test';
import assert from 'node:assert/strict';
import { countdown, COUNTDOWN_MS, PICK_GRACE_MS } from '../src/lib/countdown.ts';

const T0 = 1_000_000;
test('no readyAt: nothing is counting and nobody may pick', () => {
  assert.deepEqual(countdown(null, T0), { counting: false, sec: 0, canPick: false });
});
test('counts 5, 4, 3, 2, 1 and then lets play begin', () => {
  const secs = [0, 999, 1000, 2500, 3999, 4000, 4999].map((ms) => countdown(T0, T0 + ms).sec);
  assert.deepEqual(secs, [5, 5, 4, 3, 2, 1, 1]);
  assert.equal(countdown(T0, T0 + COUNTDOWN_MS - 1).counting, true);
  assert.equal(countdown(T0, T0 + COUNTDOWN_MS).counting, false);
});
test('never shows more than 5, even if the local clock is a little behind', () => {
  assert.equal(countdown(T0, T0 - 800).sec, 5);
});
test('picking opens a short grace after zero (clock estimate vs the server rule)', () => {
  assert.equal(countdown(T0, T0 + COUNTDOWN_MS).canPick, false);
  assert.equal(countdown(T0, T0 + COUNTDOWN_MS + PICK_GRACE_MS).canPick, true);
});
