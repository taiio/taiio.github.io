import { h, rng, shuffle } from './rng.ts';
import type { GameConfig, Item } from './types.ts';

export const MAX_NUMBER = 400;
export const MAX_PLAYERS = 8;
// Grid size is derived from the highest number, so the creator only types one value.
export function mk(max: number, font = 0, players = 2): GameConfig {
  const cols = Math.ceil(Math.sqrt(max));
  return { max, cols, rows: Math.ceil(max / cols), font, players };
}
export const validConfig = (max: number, players: number): boolean =>
  Number.isInteger(max) && max >= 2 && max <= MAX_NUMBER && Number.isInteger(players) && players >= 2 && players <= MAX_PLAYERS;
export const needsCue = (n: number | string): boolean => /[69]/.test(String(n)); // 6/9 get an underline cue

// Positions are percentages of the board, so every device draws the same board.
export function layout(seed: string, cfg: GameConfig): Item[] {
  const r = rng(h('L' + seed + cfg.max));
  const order = shuffle(cfg.max, rng(h('B' + seed + cfg.max)));
  const { cols, rows } = cfg, u = 100 / cols;
  return order.map((n, i) => {
    const x = ((i % cols) + 0.5 + (r() - 0.5) * 0.3) / cols * 100;
    const y = (Math.floor(i / cols) + 0.5 + (r() - 0.5) * 0.3) / rows * 100;
    const rot = (r() * 2 - 1) * 65;
    const sz = Math.max(3, u * (0.32 + Math.pow(r(), 1.5) * 0.42));
    return { n, x, y, rot, sz, w: Math.min(u * 0.68, Math.max(u * 0.5, sz * 1.5)) };
  });
}
