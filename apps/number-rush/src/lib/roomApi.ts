import { get, onDisconnect, onValue, push, ref, serverTimestamp, set, update } from 'firebase/database';
import type { Unsubscribe } from 'firebase/database';
import { soleWinner } from './game.ts';
import type { Shape, Spin } from './types.ts';
import { fb } from './firebase.ts';
import type { Result, Room } from './types.ts';

// Every command is a plain database write; database.rules.json decides whether it is allowed.
const rr = (code: string, path = '') => ref(fb().db, `rooms/${code}${path}`);
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rid = (n: number) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => ALPHA[b % 32]).join('');
const rint = (n: number) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const nickOf = (s: unknown) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 16) || 'Guest';
const ok = (): Result => ({ ok: true });
const no = (error: string) => (): Result => ({ error });

/** True when a room with this code exists (used to auto-join as soon as a valid code is typed). */
export async function roomExists(code: string): Promise<boolean> {
  return (await get(rr(code, '/host'))).exists();
}
export async function createRoom(uid: string, o: { max: number; players: number; font: number; nick: string; shape: Shape; spin: Spin }): Promise<{ code: string }> {
  for (let i = 0; i < 5; i++) { // a code collision shows up as PERMISSION_DENIED (room already exists)
    const code = rid(5);
    try {
      await set(rr(code), {
        cfg: { max: o.max, font: o.font, players: o.players, shape: o.shape, spin: o.spin }, seed: rid(4), host: uid, target: 1,
        createdAt: serverTimestamp(), members: { [uid]: { nick: nickOf(o.nick), seat: '0' } }, seats: { 0: uid },
      });
      return { code };
    } catch (e) {
      const err = e as { code?: string; message?: string };
      if (!/permission/i.test(String(err.code) + err.message)) throw e;
    }
  }
  throw new Error('could not create');
}
export async function joinRoom(code: string, uid: string, room: Room, nick: string, spectate: boolean): Promise<{ seat: number | null }> {
  const n = nickOf(nick);
  if (!spectate && room.status === 'waiting') {
    const taken = new Set(room.players.map((p) => p.seat));
    for (let s = 0; s < room.cfg.players; s++) {
      if (taken.has(s)) continue;
      try { await update(rr(code), { [`members/${uid}`]: { nick: n, seat: String(s) }, [`seats/${s}`]: uid }); return { seat: s }; } catch { /* seat taken: try next */ }
    }
  }
  await update(rr(code), { [`members/${uid}`]: { nick: n, seat: '-' } });
  return { seat: null };
}
export function trackPresence(code: string, uid: string): Unsubscribe {
  const { db } = fb(), p = ref(db, `rooms/${code}/presence/${uid}`);
  return onValue(ref(db, '.info/connected'), (s) => { if (s.val()) onDisconnect(p).remove().then(() => set(p, true)).catch(() => {}); });
}
// One atomic update: the pick, the "last" marker and the next target. The rules accept it only if n === current target.
export const pick = (code: string, uid: string, seat: number, n: number): Promise<Result> =>
  update(rr(code), {
    [`picks/${n}`]: { n, uid, seat: String(seat), style: rint(6), seed: rint(2 ** 31) },
    last: { n, uid, seat: String(seat) }, target: n + 1,
  }).then(ok, no('late'));
// The room is full: start the countdown. Every seated client tries; the rules accept only the first write.
export const ready = (code: string): Promise<Result> => update(rr(code), { readyAt: serverTimestamp() }).then(ok, no('state'));
// New round + new countdown in one atomic write. The finished round is added to the series score (rules: only with this reset).
export const rematch = (code: string, room: Room): Promise<Result> => {
  const w = soleWinner(room.scores);
  return update(rr(code), {
    seed: rid(4), picks: null, last: null, target: 1, readyAt: serverTimestamp(), rounds: room.round,
    ...(w === null ? {} : { [`series/${w}`]: room.wins[w] }),
  }).then(ok, no('state'));
};
export const sendChat = (code: string, uid: string, nick: string, text: string): Promise<Result> =>
  push(rr(code, '/chat'), { uid, nick: nickOf(nick), text: String(text).trim().slice(0, 140), t: serverTimestamp() }).then(ok, no('chat'));
