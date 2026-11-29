import { useCallback, useEffect, useRef, useState } from 'react';
import { onValue, ref } from 'firebase/database';
import { configured, fb, whenUser } from './firebase.ts';
import { toRoom } from './roomState.ts';
import * as api from './roomApi.ts';
import type { RawRoom, Result, Room } from './types.ts';

export type RoomError = '' | 'config' | 'auth' | 'missing';
export type Action = 'pick' | 'rematch' | 'chat';

// Live room state straight from Firebase (no server of ours). Rules, not the UI, decide what is valid.
export function useRoom(code: string) {
  const [uid, setUid] = useState<string | null>(null), [room, setRoom] = useState<Room | null>(null);
  const [error, setError] = useState<RoomError>(''), [online, setOnline] = useState(false), [animFrom, setAnim] = useState(0), [offset, setOffset] = useState(0);
  const first = useRef(true), prev = useRef(0), roomRef = useRef<Room | null>(null), readySent = useRef(false);
  roomRef.current = room;
  useEffect(() => {
    if (!configured) { setError('config'); return; }
    whenUser().then((u) => setUid(u.uid), () => setError('auth'));
  }, []);
  useEffect(() => {
    if (!uid) return;
    if (!/^[A-Z0-9]{5}$/.test(code)) { setError('missing'); return; }
    const { db } = fb();
    const offRoom = onValue(ref(db, `rooms/${code}`), (s) => {
      if (!s.exists()) { setError('missing'); setRoom(null); return; }
      setError('');
      const r = toRoom(code, s.val() as RawRoom, uid);
      // Marks present when we arrive/reconnect are drawn finished; only newly added ones animate.
      if (first.current) { first.current = false; setAnim(r.picks.length); }
      else if (r.picks.length < prev.current) setAnim(0);
      prev.current = r.picks.length;
      setRoom(r);
    }, () => setError('missing'));
    const offConn = onValue(ref(db, '.info/connected'), (s) => setOnline(!!s.val()));
    const offClock = onValue(ref(db, '.info/serverTimeOffset'), (s) => setOffset(Number(s.val()) || 0));
    return () => { offRoom(); offConn(); offClock(); };
  }, [uid, code]);
  // No start button: once every seat is taken, any seated client starts the countdown (the rules accept the first write only).
  useEffect(() => {
    if (!room || !uid || room.readyAt !== null || readySent.current) return;
    if (room.players.length < room.cfg.players || !room.players.some((p) => p.mid === uid)) return;
    readySent.current = true;
    void api.ready(code).then((r) => { if ('error' in r) readySent.current = false; });
  }, [room, uid, code]);
  const joined = !!room?.joined;
  useEffect(() => (joined && uid ? api.trackPresence(code, uid) : undefined), [joined, code, uid]);

  const me: { mid: string } | null | undefined = !uid || !room ? undefined : room.joined ? { mid: uid } : null; // undefined = loading
  const join = useCallback(
    (nick: string, spectate: boolean) => (uid && roomRef.current ? api.joinRoom(code, uid, roomRef.current, nick, spectate) : Promise.resolve({ seat: null })),
    [code, uid]);
  const act = useCallback(async (a: Action, b: { n?: number; text?: string } = {}): Promise<Result> => {
    const r = roomRef.current;
    if (!r || !uid) return { error: 'state' };
    if (a === 'pick') { const seat = r.players.find((p) => p.mid === uid)?.seat; return seat == null || b.n == null ? { error: 'seat' } : api.pick(code, uid, seat, b.n); }
    if (a === 'rematch') return api.rematch(code, r);
    return api.sendChat(code, uid, r.nicks[uid] ?? '', b.text ?? '');
  }, [code, uid]);
  return { room, error, me, online, animFrom, offset, join, act };
}
