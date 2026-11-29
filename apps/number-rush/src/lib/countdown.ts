// Everyone derives the same countdown from one server timestamp (readyAt); no client "starts" the game.
export const COUNTDOWN_MS = 5000;   // keep equal to the 5000 in database.rules.json: the rules reject picks before readyAt + 5000
export const PICK_GRACE_MS = 300;   // local clocks are only estimates; wait a little so the first pick is not rejected as too early
export interface Countdown { counting: boolean; sec: number; canPick: boolean }

export function countdown(readyAt: number | null, now: number): Countdown {
  if (readyAt === null) return { counting: false, sec: 0, canPick: false };
  const left = readyAt + COUNTDOWN_MS - now;
  return {
    counting: left > 0,
    sec: left > 0 ? Math.min(COUNTDOWN_MS / 1000, Math.ceil(left / 1000)) : 0,   // 5, 4, 3, 2, 1
    canPick: left <= -PICK_GRACE_MS,
  };
}
