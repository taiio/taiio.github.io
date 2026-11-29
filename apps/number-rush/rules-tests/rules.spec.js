// Needs the Firebase emulator + Java:  npm run test:rules
import test, { after, before, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';

let env;
before(async () => { env = await initializeTestEnvironment({ projectId: 'demo-nr', database: { rules: readFileSync('database.rules.json', 'utf8'), host: '127.0.0.1', port: 9000 } }); });
after(() => env.cleanup());
beforeEach(() => env.clearDatabase());
const db = (u) => env.authenticatedContext(u).database();
const room = (extra = {}) => ({ cfg: { max: 5, font: 0, players: 3 }, seed: 'abcd', host: 'A', started: false, target: 1,
  members: { A: { nick: 'Lan', seat: '0' } }, seats: { 0: 'A' }, ...extra });
const seed = (v) => env.withSecurityRulesDisabled((c) => c.database().ref('rooms/R1').set(v));
const live = () => seed(room({ started: true, members: { A: { nick: 'Lan', seat: '0' }, B: { nick: 'Bao', seat: '1' }, S: { nick: 'Spy', seat: '-' } }, seats: { 0: 'A', 1: 'B' } }));
const move = (n, uid, seat) => ({ [`picks/${n}`]: { n, uid, seat, style: 1, seed: 7 }, last: { n, uid, seat }, target: n + 1 });
const R = (u) => db(u).ref('rooms/R1');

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
test('config cannot change after creation', async () => { await seed(room()); await assertFails(R('A').update({ 'cfg/max': 999 })); });
test('seats: one per person, first come first served, only while waiting', async () => {
  await seed(room());
  await assertSucceeds(R('B').update({ 'members/B': { nick: 'Bao', seat: '1' }, 'seats/1': 'B' }));
  await assertFails(R('C').update({ 'members/C': { nick: 'Cy', seat: '1' }, 'seats/1': 'C' }));
  await assertFails(R('B').update({ 'members/B': { nick: 'Bao', seat: '2' }, 'seats/2': 'B' }));
  await assertFails(R('C').update({ 'members/C': { nick: 'Cy', seat: '5' }, 'seats/5': 'C' }));   // beyond players
});
test('only the host starts, and only with 2+ seats', async () => {
  await seed(room({ members: { A: { nick: 'Lan', seat: '0' }, B: { nick: 'Bao', seat: '1' } }, seats: { 0: 'A', 1: 'B' } }));
  await assertFails(R('B').update({ started: true }));
  await assertSucceeds(R('A').update({ started: true }));
  await seed(room());
  await assertFails(R('A').update({ started: true }));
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
test('cannot rewrite history or score', async () => {
  await live(); await R('A').update(move(1, 'A', '0'));
  await assertFails(R('B').update({ 'picks/1/uid': 'B', 'picks/1/seat': '1' }));
  await assertFails(R('B').update({ 'picks/9': { n: 1, uid: 'B', seat: '1', style: 1, seed: 1 } }));
});
test('rematch only when finished and only for seated players', async () => {
  await live(); await assertFails(R('A').update({ seed: 'zzzz', picks: null, last: null, target: 1 }));
  await seed(room({ started: true, target: 6, members: { A: { nick: 'Lan', seat: '0' }, S: { nick: 'Spy', seat: '-' } }, seats: { 0: 'A' },
    picks: { 1: { n: 1, uid: 'A', seat: '0', style: 1, seed: 1 } }, last: { n: 5, uid: 'A', seat: '0' } }));
  await assertFails(R('S').update({ seed: 'zzzz', picks: null, last: null, target: 1 }));
  await assertSucceeds(R('A').update({ seed: 'zzzz', picks: null, last: null, target: 1 }));
});
test('chat: own uid, bounded length, members only', async () => {
  await live(); const m = (uid, text) => ({ uid, nick: 'x', text, t: Date.now() });
  await assertSucceeds(db('A').ref('rooms/R1/chat').push(m('A', 'hi')));
  await assertFails(db('A').ref('rooms/R1/chat').push(m('B', 'spoof')));
  await assertFails(db('A').ref('rooms/R1/chat').push(m('A', 'x'.repeat(141))));
  await assertFails(db('Z').ref('rooms/R1/chat').push(m('Z', 'outsider')));
});
test('rooms cannot be listed', async () => { await seed(room()); await assertFails(db('A').ref('rooms').get()); });
