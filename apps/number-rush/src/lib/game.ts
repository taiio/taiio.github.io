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

// Empty margin around the grid, in cells. Numbers are tilted up to 65 degrees and circled by a mark ~18% bigger than
// the cell, so without this margin the outer rows/columns (the bottom row most visibly) were cut off by the board edge.
export const PAD = 0.4;
/** width / height of the whole board, margin included. */
export const boardAspect = (c: GameConfig): number => (c.cols + 2 * PAD) / (c.rows + 2 * PAD);

// Positions are percentages of the board, so every device draws the same board.
export function layout(seed: string, cfg: GameConfig): Item[] {
  const r = rng(h('L' + seed + cfg.max));
  const order = shuffle(cfg.max, rng(h('B' + seed + cfg.max)));
  const { cols } = cfg, W = cols + 2 * PAD, H = cfg.rows + 2 * PAD, u = 100 / W;
  return order.map((n, i) => {
    const x = (PAD + (i % cols) + 0.5 + (r() - 0.5) * 0.3) / W * 100;
    const y = (PAD + Math.floor(i / cols) + 0.5 + (r() - 0.5) * 0.3) / H * 100;
    const rot = (r() * 2 - 1) * 65;
    const sz = Math.max(3, u * (0.32 + Math.pow(r(), 1.5) * 0.42));
    return { n, x, y, rot, sz, w: Math.min(u * 0.68, Math.max(u * 0.5, sz * 1.5)) };
  });
}

/** The seat that has strictly the most points, or null for 0-0 and for a tie. Decides who gets the round win. */
export function soleWinner(scores: number[]): number | null {
  const top = Math.max(...scores);
  if (top <= 0) return null;
  const at = scores.flatMap((v, s) => (v === top ? [s] : []));
  return at.length === 1 ? at[0] : null;
}
