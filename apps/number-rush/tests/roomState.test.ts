import test from 'node:test';
import assert from 'node:assert/strict';
import { toRoom } from '../src/lib/roomState.ts';
import type { RawRoom } from '../src/lib/types.ts';

const base = (): RawRoom => ({
  cfg: { max: 4, font: 2, players: 3 }, seed: 'ab12', host: 'A', target: 1,
  members: { A: { nick: 'Lan', seat: '0' }, B: { nick: 'Bao', seat: '1' }, S: { nick: 'Spy', seat: '-' } },
  seats: { 0: 'A', 1: 'B' },
});
test('waiting room: seats, spectators, joined flag', () => {
  const r = toRoom('K7M2Q', base(), 'S');
  assert.equal(r.status, 'waiting'); assert.equal(r.readyAt, null); assert.deepEqual(r.players.map((p) => p.nick), ['Lan', 'Bao']);
  assert.equal(r.spectators, 1); assert.equal(r.joined, true); assert.equal(toRoom('K7M2Q', base(), 'Z').joined, false);
  assert.equal(r.cfg.cols, 2); assert.equal(r.cfg.rows, 2);
});
test('scores are counted from picks; finished when target passes the max', () => {
  const v: RawRoom = { ...base(), readyAt: 1000, target: 3, picks: [null, { n: 1, uid: 'A', seat: '0', style: 1, seed: 5 }, { n: 2, uid: 'B', seat: '1', style: 2, seed: 6 }] };
  let r = toRoom('K7M2Q', v, 'A');
  assert.equal(r.status, 'playing'); assert.deepEqual(r.scores, [1, 1, 0]); assert.equal(r.picks.length, 2); // array hole tolerated
  r = toRoom('K7M2Q', { ...v, target: 5, picks: { 1: { n: 1, uid: 'A', seat: '0', style: 1, seed: 5 }, 2: { n: 2, uid: 'B', seat: '1', style: 2, seed: 6 }, 3: { n: 3, uid: 'A', seat: '0', style: 0, seed: 1 }, 4: { n: 4, uid: 'A', seat: '0', style: 3, seed: 2 } } }, 'A');
  assert.equal(r.status, 'finished'); assert.deepEqual(r.scores, [3, 1, 0]);
});
test('a seat only counts when the member record agrees; presence marks online', () => {
  const v: RawRoom = { ...base(), seats: { 0: 'A', 1: 'B', 2: 'S' }, presence: { A: true } };   // S claims seat 2 but is a spectator
  const r = toRoom('K7M2Q', v, 'A');
  assert.deepEqual(r.players.map((p) => p.mid), ['A', 'B']); assert.equal(r.players[0].online, true); assert.equal(r.players[1].online, false);
});
test('chat is ordered by key and tagged with the sender seat (null for spectators)', () => {
  const r = toRoom('K7M2Q', { ...base(), chat: { '-b': { uid: 'S', nick: 'Spy', text: 'hi' }, '-a': { uid: 'A', nick: 'Lan', text: 'yo' } } }, 'A');
  assert.deepEqual(r.chat.map((m) => [m.text, m.seat]), [['yo', 0], ['hi', null]]);
});
test('shape comes from the room; rooms made before shapes existed (or with a bad value) are square', () => {
  assert.equal(toRoom('K7M2Q', base(), 'A').cfg.shape, 'square');
  assert.equal(toRoom('K7M2Q', { ...base(), cfg: { ...base().cfg, shape: 'tall' } }, 'A').cfg.shape, 'tall');
  const wide = toRoom('K7M2Q', { ...base(), cfg: { ...base().cfg, max: 100, shape: 'wide' } }, 'A').cfg;
  assert.ok(wide.cols > wide.rows && wide.cols * wide.rows >= 100);
  assert.equal(toRoom('K7M2Q', { ...base(), cfg: { ...base().cfg, shape: 'round' } }, 'A').cfg.shape, 'square');
});
test('spin comes from the room; old rooms and bad values keep the slight tilt', () => {
  assert.equal(toRoom('K7M2Q', base(), 'A').cfg.spin, 'tilt');
  assert.equal(toRoom('K7M2Q', { ...base(), cfg: { ...base().cfg, spin: 'free' } }, 'A').cfg.spin, 'free');
  assert.equal(toRoom('K7M2Q', { ...base(), cfg: { ...base().cfg, spin: 'dizzy' } }, 'A').cfg.spin, 'tilt');
});
test('no readyAt = waiting; readyAt starts the round clock', () => {
  assert.equal(toRoom('K7M2Q', base(), 'A').status, 'waiting');
  const r = toRoom('K7M2Q', { ...base(), readyAt: 1234 }, 'A');
  assert.equal(r.status, 'playing'); assert.equal(r.readyAt, 1234); assert.equal(r.round, 1);
});
test('series: recorded rounds + the finished round on screen; a tie adds nothing', () => {
  const picks = { 1: { n: 1, uid: 'A', seat: '0', style: 1, seed: 1 }, 2: { n: 2, uid: 'A', seat: '0', style: 1, seed: 2 }, 3: { n: 3, uid: 'B', seat: '1', style: 1, seed: 3 }, 4: { n: 4, uid: 'A', seat: '0', style: 1, seed: 4 } };
  const v: RawRoom = { ...base(), readyAt: 1000, rounds: 2, series: { 0: 1, 1: 1 }, picks };
  let r = toRoom('K7M2Q', { ...v, target: 4 }, 'A');                      // still playing: only what was recorded
  assert.deepEqual(r.wins, [1, 1, 0]); assert.equal(r.round, 3);
  r = toRoom('K7M2Q', { ...v, target: 5 }, 'A');                          // finished 3-1: seat 0 gets the round
  assert.equal(r.status, 'finished'); assert.deepEqual(r.wins, [2, 1, 0]);
  r = toRoom('K7M2Q', { ...v, target: 5, picks: { 1: picks[1], 2: picks[3], 3: picks[2], 4: picks[3] } as RawRoom['picks'] }, 'A');   // 2-2: tie
  assert.deepEqual(r.wins, [1, 1, 0]);
});
