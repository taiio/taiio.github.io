import test from 'node:test';
import assert from 'node:assert/strict';
import { COLORS, burstSpecs } from '../src/lib/fireworksSpecs.ts';

test('bursts: the right number, inside the screen, in the upper part, one after another', () => {
  const specs = burstSpecs(7);
  assert.equal(specs.length, 7);
  for (const b of specs) {
    assert.ok(b.x >= 12 && b.x <= 88 && b.y >= 12 && b.y <= 62, 'inside the screen, upper part');
    assert.ok(b.size >= 180 && b.size <= 400);
    assert.ok(COLORS.includes(b.color));
  }
  assert.ok(specs.every((b, i) => i === 0 || b.delay > specs[i - 1].delay - 0.25), 'they go off roughly in order');
  assert.ok(specs[6].delay > specs[0].delay + 1.5, 'spread over a few seconds');
});
test('the random source is injected, so the specs are reproducible', () => {
  assert.deepEqual(burstSpecs(3, () => 0.5), burstSpecs(3, () => 0.5));
});
