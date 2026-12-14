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
  assert.deepEqual(toLines({ a: {}, b: { uid: 'A', text: '' }, c: { text: 'no uid' }, d: { uid: 'A', nick: 'An', text: 'ok' }, e: { uid: 'A', text: '   ' } }).map((l) => l.text), ['ok']);
});
test('what is sent is cleaned (control characters, spaces) and cut to the limits the rules enforce (200 chars, nick 20)', () => {
  assert.equal(cleanText('  hi \n  there\u0007 '), 'hi there');
  assert.equal(cleanText('x'.repeat(500)).length, MAX_CHAT);
  assert.equal(MAX_CHAT, 200);
  assert.equal(cleanNick('a'.repeat(40)).length, 20);
});
test('the limits in the code and in database.rules.json agree', async () => {
  const { readFileSync } = await import('node:fs');
  const rules = readFileSync(new URL('../database.rules.json', import.meta.url), 'utf8');
  assert.ok(rules.includes(`length <= ${MAX_CHAT}`), 'text limit');
  assert.ok(rules.includes('newData.child(\'nick\').val().length <= 20'), 'nick limit');
});
