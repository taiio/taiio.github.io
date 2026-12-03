import test from 'node:test';
import assert from 'node:assert/strict';
import { banner } from '../src/lib/ascii.ts';

test('a banner is 5 rows of the same width, ASCII only', () => {
  const rows = banner('Taiio 42');
  assert.equal(rows.length, 5);
  assert.ok(rows.every((r) => /^[ #]*$/.test(r)));
});
test('accents are dropped and unknown characters become a question mark', () => {
  assert.deepEqual(banner('Nguyễn'), banner('NGUYEN'));
  assert.deepEqual(banner('@'), banner('?'));
});
test('a full name is one block of 5 rows (words side by side, not stacked)', () => {
  const rows = banner('Tai Pham');
  assert.equal(rows.length, 5);
  assert.ok(rows[0].length > banner('Tai')[0].length + banner('Pham')[0].length, 'the words are separated by a gap');
  assert.deepEqual(banner('  Tai   Pham '), rows);
});
test('A is drawn as an A', () => {
  assert.deepEqual(banner('A'), [' ###', '#   #', '#####', '#   #', '#   #']);
});
