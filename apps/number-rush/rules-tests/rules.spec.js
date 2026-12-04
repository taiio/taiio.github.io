// Needs the Firebase emulator + Java:  npm run test:rules
import test, { after, before, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';

let env;
before(async () => { env = await initializeTestEnvironment({ projectId: 'demo-nr', database: { rules: readFileSync('database.rules.json', 'utf8'), host: '127.0.0.1', port: 9000 } }); });
after(() => env.cleanup());
beforeEach(() => env.clearDatabase());
const db = (u) => env.authenticatedContext(u).database();
const TS = { '.sv': 'timestamp' };                 // what serverTimestamp() sends
const room = (extra = {}) => ({ cfg: { max: 5, font: 0, players: 3 }, seed: 'abcd', host: 'A', target: 1,
  members: { A: { nick: 'Lan', seat: '0' } }, seats: { 0: 'A' }, ...extra });
const seed = (v) => env.withSecurityRulesDisabled((c) => c.database().ref('rooms/R1').set(v));
const members = { A: { nick: 'Lan', seat: '0' }, B: { nick: 'Bao', seat: '1' }, S: { nick: 'Spy', seat: '-' } };
const live = (extra = {}) => seed(room({ readyAt: Date.now() - 6000, members, seats: { 0: 'A', 1: 'B' }, ...extra }));   // countdown is over
const move = (n, uid, seat) => ({ [`picks/${n}`]: { n, uid, seat, style: 1, seed: 7 }, last: { n, uid, seat }, target: n + 1 });
const R = (u) => db(u).ref('rooms/R1');
const finishedRoom = (extra = {}) => live({ target: 6, picks: { 1: { n: 1, uid: 'A', seat: '0', style: 1, seed: 1 } }, last: { n: 5, uid: 'A', seat: '0' }, ...extra });
const rematch = (extra = {}) => ({ seed: 'zzzz', picks: null, last: null, target: 1, readyAt: TS, rounds: 1, ...extra });

test('anyone signed in can create a room, nobody can overwrite it', async () => {
  await assertSucceeds(R('A').set(room()));
  await assertFails(R('B').set(room({ host: 'B', members: { B: { nick: 'x', seat: '0' } }, seats: { 0: 'B' } })));
  await assertFails(db(null).ref('rooms/R2').set(room()));
});
test('anyone signed in can check that a room exists (used for auto-join)', async () => {
  await seed(room()); await assertSucceeds(db('Z').ref('rooms/R1/host').get());
});
test('invalid configs are rejected', async () => {
  await assertFails(R('A').set(room({ cfg: { max: 1, font: 0, players: 2 } })));
  await assertFails(R('A').set(room({ cfg: { max: 50, font: 0, players: 9 } })));
});
test('board shape: square, wide, tall or missing is fine; anything else is rejected', async () => {
  for (const shape of ['square', 'wide', 'tall']) await assertSucceeds(db('A').ref(`rooms/S${shape}`).set(room({ cfg: { max: 50, font: 0, players: 2, shape } })));
  await assertSucceeds(db('A').ref('rooms/Snone').set(room({ cfg: { max: 50, font: 0, players: 2 } })));
  await assertFails(db('A').ref('rooms/Sbad').set(room({ cfg: { max: 50, font: 0, players: 2, shape: 'round' } })));
  await assertFails(db('A').ref('rooms/Snum').set(room({ cfg: { max: 50, font: 0, players: 2, shape: 3 } })));
});
test('number direction: tilt, free or missing is fine; anything else is rejected', async () => {
  for (const spin of ['tilt', 'free']) await assertSucceeds(db('A').ref(`rooms/P${spin}`).set(room({ cfg: { max: 50, font: 0, players: 2, spin } })));
  await assertFails(db('A').ref('rooms/Pbad').set(room({ cfg: { max: 50, font: 0, players: 2, spin: 'dizzy' } })));
});
test('config cannot change after creation', async () => { await seed(room()); await assertFails(R('A').update({ 'cfg/max': 999 })); });
test('seats: one per person, first come first served, only while waiting', async () => {
  await seed(room());
  await assertSucceeds(R('B').update({ 'members/B': { nick: 'Bao', seat: '1' }, 'seats/1': 'B' }));
  await assertFails(R('C').update({ 'members/C': { nick: 'Cy', seat: '1' }, 'seats/1': 'C' }));
  await assertFails(R('B').update({ 'members/B': { nick: 'Bao', seat: '2' }, 'seats/2': 'B' }));
  await assertFails(R('C').update({ 'members/C': { nick: 'Cy', seat: '5' }, 'seats/5': 'C' }));   // beyond players
});
test('the countdown starts only when every seat is taken, by a seated player, once', async () => {
  await seed(room({ members: { A: members.A, B: members.B }, seats: { 0: 'A', 1: 'B' } }));            // 2 of 3 seats
  await assertFails(R('A').update({ readyAt: TS }));
  await seed(room({ members: { ...members, C: { nick: 'Cy', seat: '2' } }, seats: { 0: 'A', 1: 'B', 2: 'C' } }));   // full
  await assertFails(R('S').update({ readyAt: TS }));                                                      // spectator
  await assertFails(R('A').update({ readyAt: Date.now() }));                                              // must be the server time
  await assertSucceeds(R('B').update({ readyAt: TS }));
  await assertFails(R('A').update({ readyAt: TS }));                                                      // already started
});
test('nobody can take a seat once the countdown has started', async () => {
  await live(); await assertFails(R('C').update({ 'members/C': { nick: 'Cy', seat: '2' }, 'seats/2': 'C' }));
  await assertSucceeds(R('C').update({ 'members/C': { nick: 'Cy', seat: '-' } }));                       // watching is still fine
});
test('a pick must be the current target, atomic, and from a seated player', async () => {
  await live();
  await assertFails(R('A').update(move(2, 'A', '0')));                                  // wrong number
  await assertFails(R('S').update(move(1, 'S', '-')));                                  // spectator
  await assertFails(R('B').update(move(1, 'A', '0')));                                  // claiming someone else's pick
  await assertFails(R('A').update({ 'picks/1': move(1, 'A', '0')['picks/1'] }));         // pick without bumping target
  await assertFails(R('A').update({ target: 2 }));                                       // bump without a pick
  await assertSucceeds(R('A').update(move(1, 'A', '0')));
  await assertFails(R('B').update(move(1, 'B', '1')));                                  // too late: already taken
  await assertSucceeds(R('B').update(move(2, 'B', '1')));
});
test('no pick before the countdown is over', async () => {
  await live({ readyAt: Date.now() }); await assertFails(R('A').update(move(1, 'A', '0')));
  await live({ readyAt: Date.now() - 6000 }); await assertSucceeds(R('A').update(move(1, 'A', '0')));
});
test('cannot rewrite history or score', async () => {
  await live(); await R('A').update(move(1, 'A', '0'));
  await assertFails(R('B').update({ 'picks/1/uid': 'B', 'picks/1/seat': '1' }));
  await assertFails(R('B').update({ 'picks/9': { n: 1, uid: 'B', seat: '1', style: 1, seed: 1 } }));
});
test('rematch (new countdown) only when finished and only for seated players', async () => {
  await live(); await assertFails(R('A').update(rematch()));                                              // still playing
  await finishedRoom();
  await assertFails(R('S').update(rematch()));                                                            // spectator
  await assertFails(R('A').update(rematch({ readyAt: Date.now() })));                                     // must be server time
  await assertSucceeds(R('A').update(rematch()));
  await assertFails(R('B').update(rematch({ rounds: 2 })));                                               // already reset: the second press is too late
});
test('series score: +1 per finished round, only together with the rematch reset', async () => {
  await finishedRoom();
  await assertFails(R('A').update({ 'series/0': 1, rounds: 1 }));                                         // no reset: cannot bank a win
  await assertFails(R('A').update(rematch({ 'series/0': 5 })));                                           // cannot add more than one
  await assertFails(R('A').update(rematch({ rounds: 7 })));
  await assertSucceeds(R('A').update(rematch({ 'series/0': 1 })));
  await finishedRoom({ rounds: 1, series: { 0: 1 } });
  await assertSucceeds(R('B').update(rematch({ rounds: 2, 'series/1': 1 })));
  await finishedRoom({ rounds: 2, series: { 0: 1, 1: 1 } });
  await assertFails(R('B').update(rematch({ rounds: 3, 'series/9': 1 })));                                // no such seat
});
test('chat: own uid, bounded length, members only', async () => {
  await live(); const m = (uid, text) => ({ uid, nick: 'x', text, t: Date.now() });
  await assertSucceeds(db('A').ref('rooms/R1/chat').push(m('A', 'hi')));
  await assertFails(db('A').ref('rooms/R1/chat').push(m('B', 'spoof')));
  await assertFails(db('A').ref('rooms/R1/chat').push(m('A', 'x'.repeat(141))));
  await assertFails(db('Z').ref('rooms/R1/chat').push(m('Z', 'outsider')));
});
test('rooms cannot be listed', async () => { await seed(room()); await assertFails(db('A').ref('rooms').get()); });
