import test from 'node:test';
import assert from 'node:assert/strict';
import { matchStep } from '../src/online/queue.ts';

test('an empty queue: you wait in it with your room, nobody to play yet', () => {
  const r = matchStep(null, 'me', 'ABCD', 100);
  assert.equal(r.opponent, null);
  assert.deepEqual(r.queue, { me: { code: 'ABCD', at: 100 } });
});
test('someone is waiting: you take the longest-waiting one, and the queue loses that entry', () => {
  const q = { a: { code: 'AAAA', at: 5 }, b: { code: 'BBBB', at: 9 } };
  const r = matchStep(q, 'me', 'ZZZZ', 100);
  assert.deepEqual(r.opponent, { code: 'AAAA', at: 5 });
  assert.deepEqual(r.queue, { b: { code: 'BBBB', at: 9 } });
});
test('never matched with yourself, and an old entry of yours is dropped', () => {
  const r = matchStep({ me: { code: 'OLD1', at: 1 } }, 'me', 'NEW2', 100);
  assert.equal(r.opponent, null);
  assert.deepEqual(r.queue, { me: { code: 'NEW2', at: 100 } });
});
test('the last waiting player leaves the queue empty (null), so the node disappears', () => {
  assert.equal(matchStep({ a: { code: 'AAAA', at: 5 } }, 'me', 'ZZZZ', 100).queue, null);
});
test('same waiting time: the smaller uid goes first, so every client picks the same one', () => {
  const r = matchStep({ b: { code: 'BBBB', at: 5 }, a: { code: 'AAAA', at: 5 } }, 'me', 'ZZZZ', 100);
  assert.equal(r.opponent?.code, 'AAAA');
});
