import { fontScale } from './fonts.ts';
import { DEFAULT_GLYPH } from './glyphs.ts';
import type { Glyph } from './glyphs.ts';
import { h, rng, shuffle } from './rng.ts';
import type { GameConfig, Item, Shape, Spin } from './types.ts';

export const MAX_NUMBER = 400;
export const MAX_PLAYERS = 8;
// Grid size is derived from the highest number, so the creator only types one value.
export const SHAPES: readonly Shape[] = ['square', 'wide', 'tall'];
export const isShape = (s: unknown): s is Shape => SHAPES.includes(s as Shape);
export const SPINS: readonly Spin[] = ['tilt', 'free'];
export const isSpin = (s: unknown): s is Spin => SPINS.includes(s as Spin);
const RATIO = 16 / 9;   // wide = 16:9 landscape, tall = 9:16 portrait (a phone held upright)

/** Grid for `max` numbers. Cells are always square; the shape only decides how many columns and rows. */
export function mk(max: number, font = 0, players = 2, shape: Shape = 'square', spin: Spin = 'tilt'): GameConfig {
  if (shape === 'wide') {
    const cols = Math.max(1, Math.ceil(Math.sqrt(max * RATIO)));
    return { max, cols, rows: Math.ceil(max / cols), font, players, shape, spin };
  }
  if (shape === 'tall') {
    const rows = Math.max(1, Math.ceil(Math.sqrt(max * RATIO)));
    return { max, cols: Math.ceil(max / rows), rows, font, players, shape, spin };
  }
  const cols = Math.ceil(Math.sqrt(max));
  return { max, cols, rows: Math.ceil(max / cols), font, players, shape, spin };
}
export const validConfig = (max: number, players: number): boolean =>
  Number.isInteger(max) && max >= 2 && max <= MAX_NUMBER && Number.isInteger(players) && players >= 2 && players <= MAX_PLAYERS;
export const needsCue = (n: number | string): boolean => /[69]/.test(String(n)); // 6/9 get an underline cue

// Empty margin around the grid, in cells. Numbers are tilted up to 65 degrees and circled by a mark ~18% bigger than
// the cell, so without this margin the outer rows/columns (the bottom row most visibly) were cut off by the board edge.
export const PAD = 0.4;
/** width / height of the whole board, margin included. */
export const boardAspect = (c: GameConfig): number => (c.cols + 2 * PAD) / (c.rows + 2 * PAD);

// How much of a cell's pitch a tilted number may fill (the size of a digit comes from the font: see glyphs.ts).
//  Jitter is +-0.1 cell, so neighbours are always >= 0.8 cell apart: 0.76 leaves a gap.
export const FILL = 0.76;
/** Width and height (as a fraction of the font size) of a number's bounding box after it is tilted by `rot` degrees. */
export function tiltedBox(digits: number, rot: number, glyph: Glyph = DEFAULT_GLYPH): { w: number; h: number } {
  const c = Math.abs(Math.cos((rot * Math.PI) / 180)), s = Math.abs(Math.sin((rot * Math.PI) / 180)), gw = digits * glyph.w;
  return { w: gw * c + glyph.h * s, h: gw * s + glyph.h * c };
}

// Positions are percentages of the board, so every device draws the same board.
// A number's size is capped so its tilted box fits inside its own cell: wide numbers (100, 256...) get smaller and tilt less.
/**
 * Height / width of one cell once the board is stretched to fill a frame (1 = square cells, the natural board).
 * In focus mode the board fills the whole frame, so on a wide screen the cells become wider than tall.
 */
export function cellRatio(w: number, h: number, cfg: GameConfig): number {
  const r = (h / (cfg.rows + 2 * PAD)) / (w / (cfg.cols + 2 * PAD));
  return Math.min(3, Math.max(0.35, Math.round(r * 50) / 50));   // quantised: no re-layout for every pixel of resizing
}

/** `rho` = cellRatio of the frame the board is drawn in. Positions never depend on it, only the size of the numbers does. */
export function layout(seed: string, cfg: GameConfig, glyph: Glyph = DEFAULT_GLYPH, rho = 1): Item[] {
  const r = rng(h('L' + seed + cfg.max));
  const order = shuffle(cfg.max, rng(h('B' + seed + cfg.max)));
  const { cols } = cfg, W = cols + 2 * PAD, H = cfg.rows + 2 * PAD, u = 100 / W;
  return order.map((n, i) => {
    const x = (PAD + (i % cols) + 0.5 + (r() - 0.5) * 0.2) / W * 100;
    const y = (PAD + Math.floor(i / cols) + 0.5 + (r() - 0.5) * 0.2) / H * 100;
    const digits = String(n).length;
    // 'free': any direction, upside down included (6 and 9 stay apart through their underline cue, which turns with the digit)
    const rot = (r() * 2 - 1) * (cfg.spin === 'free' ? 180 : digits >= 3 ? 35 : 55);
    const box = tiltedBox(digits, rot, glyph);
    const sz = Math.max(1, Math.min(u * (0.42 + Math.pow(r(), 1.5) * 0.4), Math.min((u * FILL) / box.w, (u * FILL * rho) / box.h))) * fontScale(cfg.font);   // must fit the cell's width AND its height
    const tap = Math.min(1, rho) * u;   // the tap area is square, so it can be no bigger than the shorter side of the cell
    return { n, x, y, rot, sz, w: Math.min(tap * 0.68, Math.max(tap * 0.5, sz * 1.5)) };
  });
}

/** The seat that has strictly the most points, or null for 0-0 and for a tie. Decides who gets the round win. */
export function soleWinner(scores: number[]): number | null {
  const top = Math.max(...scores);
  if (top <= 0) return null;
  const at = scores.flatMap((v, s) => (v === top ? [s] : []));
  return at.length === 1 ? at[0] : null;
}
