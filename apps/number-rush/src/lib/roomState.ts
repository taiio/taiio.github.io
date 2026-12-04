import { isShape, isSpin, mk, soleWinner } from './game.ts';
import type { Pick, RawPick, RawRoom, Room, Status } from './types.ts';

// Raw database value -> the room object the UI renders. Pure, so it is unit-tested.
// Scores are never stored: they are counted from the picks the rules accepted.
export function toRoom(code: string, v: RawRoom, uid: string | null): Room {
  const cfg = mk(v.cfg.max, v.cfg.font, v.cfg.players, isShape(v.cfg.shape) ? v.cfg.shape : 'square', isSpin(v.cfg.spin) ? v.cfg.spin : 'tilt');   // rooms made before these settings existed: square, slight tilt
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
  // Waiting until the room is full (then anyone seated writes readyAt); afterwards the clock decides when play begins.
  const readyAt = typeof v.readyAt === 'number' ? v.readyAt : null;
  const status: Status = readyAt === null ? 'waiting' : target > cfg.max ? 'finished' : 'playing';
  // Series score: rounds already recorded at rematch time, plus the finished round on screen.
  const recorded = (v.series ?? {}) as Record<string, number | null>;
  const wins = Array.from({ length: cfg.players }, (_, s) => recorded[String(s)] ?? 0);
  const won = status === 'finished' ? soleWinner(scores) : null;
  if (won !== null) wins[won]++;
  const chat = Object.entries(v.chat ?? {}).sort((a, b) => (a[0] < b[0] ? -1 : 1)).slice(-100)
    .map(([id, m]) => ({ id, mid: m.uid, nick: m.nick, text: m.text, seat: seatOf[m.uid] ?? null }));
  return {
    code, cfg, seed: v.seed, status, target, picks, scores, wins, round: (v.rounds ?? 0) + 1, readyAt, players, chat,
    spectators: Object.keys(members).length - players.length,
    joined: !!(uid && members[uid]),
    nicks: Object.fromEntries(Object.entries(members).map(([u, m]) => [u, m.nick])),
  };
}
