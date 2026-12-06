import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_CHAT, cleanNick, cleanText, toLines } from '../src/online/chatLines.ts';

test('messages come out in key (= time) order, whatever order the database listed them in', () => {
  const lines = toLines({ '-Nb': { uid: 'B', nick: 'Bo', text: 'two' }, '-Na': { uid: 'A', nick: 'An', text: 'one' }, '-Nc': { uid: 'A', nick: 'An', text: 'three' } });
  assert.deepEqual(lines.map((l) => l.text), ['one', 'two', 'three']);
  assert.deepEqual(lines[0], { id: '-Na', uid: 'A', nick: 'An', text: 'one' });
});
test('only the latest messages are kept', () => {
  const many = Object.fromEntries(Array.from({ length: 150 }, (_, i) => [`k${String(i).padStart(3, '0')}`, { uid: 'A', nick: 'An', text: `m${i}` }]));
  const lines = toLines(many);
  assert.equal(lines.length, 100);
  assert.equal(lines.at(-1)!.text, 'm149');
  assert.equal(lines[0].text, 'm50');
});
test('empty or broken data gives an empty chat, broken entries are skipped', () => {
  assert.deepEqual(toLines(null), []);
  assert.deepEqual(toLines(undefined), []);
  assert.deepEqual(toLines({ a: {}, b: { uid: 'A', text: '' }, c: { text: 'no uid' }, d: { uid: 'A', nick: 'An', text: 'ok' } }).map((l) => l.text), ['ok']);
});
test('what is sent is trimmed and cut to the limits the rules enforce (140 chars, nick 16)', () => {
  assert.equal(cleanText('  hi  '), 'hi');
  assert.equal(cleanText('x'.repeat(500)).length, MAX_CHAT);
  assert.equal(MAX_CHAT, 140);
  assert.equal(cleanNick('a'.repeat(40)).length, 16);
});
