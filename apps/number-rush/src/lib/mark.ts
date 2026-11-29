import { h, rng } from './rng.ts';
import type { Rng } from './rng.ts';
import type { MarkShape } from './types.ts';

type Pt = [number, number];
interface MarkStyle { m: number; w: number; bias?: boolean; b: (r: Rng) => Pt[][]; extra?: (r: Rng) => string }

const cl = (v: number) => Math.min(95, Math.max(5, v));
function loop(r: Rng, turns: number, rx: number, ry: number, jit: number, grow: number): Pt[] {
  const n = Math.round(turns * 9) + 1, s0 = r() * 6.283, p: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), a = s0 + t * 6.283 * turns, k = 1 + grow * t + (r() - 0.5) * jit;
    p.push([cl(50 + rx * k * Math.cos(a)), cl(50 + ry * k * Math.sin(a))]);
  }
  return p;
}
function d(p: Pt[]): string { // Catmull-Rom -> cubic Bezier
  const f = (x: number) => x.toFixed(1);
  let s = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    s += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return s;
}
export const STYLES: MarkStyle[] = [
  { m: 10, w: 3, b: (r) => [loop(r, 1.12, 40, 30, 0.08, 0.06)] },          // quick oval
  { m: 8, w: 2.6, b: (r) => [loop(r, 2.1, 41, 31, 0.07, -0.12)] },         // double loop
  { m: 12, w: 2.4, b: (r) => [loop(r, 1.4, 38, 34, 0.3, 0.1)] },           // scribbled circle
  { m: 18, w: 3, bias: true, b: (r) => [loop(r, 1.1, 43, 25, 0.06, 0.05)] }, // tilted oval
  { m: 10, w: 3.2, b: (r) => [loop(r, 0.86, 39, 33, 0.1, 0)] },            // open loop
  { m: 9, w: 3, b: (r) => [loop(r, 1.05, 38, 29, 0.08, 0.04)],             // emphasis mark
    extra: (r) => `M${24 + r() * 4} ${88 + r() * 2} Q50 ${84 + r() * 5} ${74 + r() * 4} ${88 + r() * 3}` },
];
// Pure + deterministic: the database stores (seed, style); every client redraws the same shape.
export function markShape(seed: number, style: number): MarkShape {
  const S = STYLES[style % STYLES.length], r = rng(h('M' + seed + ':' + style));
  let rot = (r() * 2 - 1) * S.m;
  if (S.bias) rot = (r() < 0.5 ? -1 : 1) * (12 + r() * 6);
  rot = Math.max(-18, Math.min(18, rot)); // only the circle tilts, never the digit
  return { rot: +rot.toFixed(1), w: S.w, paths: S.b(r).map(d), extra: S.extra ? S.extra(r) : null };
}
