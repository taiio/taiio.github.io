import { mk } from './game.ts';
import type { Pick, RawPick, RawRoom, Room, Status } from './types.ts';

// Raw database value -> the room object the UI renders. Pure, so it is unit-tested.
// Scores are never stored: they are counted from the picks the rules accepted.
export function toRoom(code: string, v: RawRoom, uid: string | null): Room {
  const cfg = mk(v.cfg.max, v.cfg.font, v.cfg.players);
  const members = v.members ?? {}, presence = v.presence ?? {};
  const seatOf: Record<string, number> = {};
  for (const [s, u] of Object.entries((v.seats ?? {}) as Record<string, string | null>)) {
    if (u && +s < cfg.players && members[u]?.seat === s) seatOf[u] = +s;
  }
  const players = Object.entries(seatOf)
    .map(([u, s]) => ({ mid: u, seat: s, nick: members[u].nick, online: !!presence[u] }))
    .sort((a, b) => a.seat - b.seat);
  // Firebase may hand back an array (with a null hole) when keys are 1..n.
  const picks: Pick[] = (Object.values(v.picks ?? {}) as (RawPick | null)[])
    .filter((p): p is RawPick => !!p)
    .map((p) => ({ n: p.n, seat: +p.seat, style: p.style, seed: p.seed }))
    .sort((a, b) => a.n - b.n);
  const scores: number[] = Array(cfg.players).fill(0);
  picks.forEach((p) => { if (p.seat >= 0 && p.seat < scores.length) scores[p.seat]++; });
  const target = v.target ?? 1;
  const status: Status = !v.started ? 'waiting' : target > cfg.max ? 'finished' : 'playing';
  const chat = Object.entries(v.chat ?? {}).sort((a, b) => (a[0] < b[0] ? -1 : 1)).slice(-100)
    .map(([id, m]) => ({ id, mid: m.uid, nick: m.nick, text: m.text, seat: seatOf[m.uid] ?? null }));
  return {
    code, cfg, seed: v.seed, status, target, picks, scores, players, chat,
    spectators: Object.keys(members).length - players.length,
    joined: !!(uid && members[uid]),
    nicks: Object.fromEntries(Object.entries(members).map(([u, m]) => [u, m.nick])),
  };
}
