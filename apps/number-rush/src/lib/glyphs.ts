import { FONTS, fontStack } from './fonts.ts';

/** Size of one digit's ink, as a fraction of the font size. Handwriting fonts differ a lot: Rock Salt is far wider than Patrick Hand. */
export interface Glyph { w: number; h: number }
export const DEFAULT_GLYPH: Glyph = { w: 0.58, h: 0.75 };

// Estimates used until the real font has been measured (or when it cannot be): the hard fonts are bigger and wilder.
const GUESS: Record<number, Glyph> = { 4: { w: 0.7, h: 1 }, 5: { w: 0.9, h: 1.1 } };
export const guessGlyph = (font: number): Glyph => GUESS[FONTS[font]?.level ?? 1] ?? DEFAULT_GLYPH;

const SAFETY = 1.1;   // ink can lean past the advance width; keep a little air
const measured = new Map<number, Glyph>();
export const glyphOf = (font: number): Glyph => measured.get(font) ?? guessGlyph(font);

/** Measures the widest and tallest digit of the real font (after it has loaded) on a canvas. Falls back to the guess. */
export async function measureGlyph(font: number): Promise<Glyph> {
  const known = measured.get(font);
  if (known) return known;
  const family = fontStack(font);
  try { await document.fonts.load(`100px ${family}`, '0123456789'); } catch { /* measure whatever is available */ }
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return guessGlyph(font);
  ctx.font = `100px ${family}`;
  let w = 0, up = 0, down = 0;
  for (const d of '0123456789') {
    const m = ctx.measureText(d);
    w = Math.max(w, m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight);
    up = Math.max(up, m.actualBoundingBoxAscent); down = Math.max(down, m.actualBoundingBoxDescent);
  }
  const g = { w: (w / 100) * SAFETY, h: ((up + down) / 100) * SAFETY };
  if (!(g.w > 0.2 && g.h > 0.3)) return guessGlyph(font);   // the browser reported nothing useful
  measured.set(font, g);
  return g;
}
