import { volcano } from './volcano';
import * as THREE from 'three';

export const S = 16,
  H = 48,
  SEA = 12,
  R = matchMedia('(pointer:coarse)').matches ? 3 : 5,
  $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
export const COL = [
  0, 0x5da84a, 0x8a6040, 0x8d9296, 0xdcca85, 0x7a5232, 0x3c8a3a, 0xc0574a, 0x3f86d0, 0xf0f6fa, 0xd8b83a, 0x4f8a3a, 0x8a6040, 0x7a5232, 0xc0574a, 0xe9d9b8, 0x9a6a3c, 0xffc45c, 0x2f6b4a, 0x6fa83a, 0xf0a0c0, 0xff6a1a,
].map((c) => new THREE.Color(c));
export const WATER = 8;
const SAVE = 'bee-hunting';
let saved: { seed: number; edits: [string, number][] } | null = null;
try {
  saved = JSON.parse(localStorage.getItem(SAVE) ?? 'null');
} catch {}
const seed = saved?.seed ?? Math.random() * 1000;
export const edits = new Map<string, number>(saved?.edits);
export const save = () => {
  try {
    localStorage.setItem(SAVE, JSON.stringify({ seed, edits: [...edits] }));
  } catch {}
};
export const newWorld = () => {
  localStorage.removeItem(SAVE);
  location.reload();
};
export const rnd = (x: number, z: number) => {
  const s = Math.sin(x * 127.1 + z * 311.7 + seed) * 43758.5453;
  return s - Math.floor(s);
};
function noise(x: number, z: number) {
  const i = Math.floor(x),
    j = Math.floor(z);
  let u = x - i,
    v = z - j;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const a = rnd(i, j),
    b = rnd(i + 1, j),
    c = rnd(i, j + 1),
    d = rnd(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// 0..1: mức độ hoang mạc, chuyển dần ở rìa để không tạo vách
const arid = (x: number, z: number) =>
  Math.min(1, Math.max(0, (noise(x / 170 + 50, z / 170 + 50) - 0.44) / 0.12));
export const desert = (x: number, z: number) => arid(x, z) > 0.5;
const plains = (x: number, z: number) => {
  const hills =
      10 + noise(x / 48, z / 48) ** 2 * 13 + noise(x / 16, z / 16) * 3.5 + noise(x / 6, z / 6),
    dunes = SEA + 3 + noise(x / 22, z / 14) * 5,
    a = arid(x, z);
  return Math.floor(hills + (dunes - hills) * a);
};
/** cột thuộc núi lửa; chân núi thấp hơn đất xung quanh thì giữ nguyên đất, tránh tạo rãnh */
export const volcanic = (x: number, z: number) => {
  const v = volcano(x, z);
  return v && (v.h >= plains(x, z) || (v.lava && v.h > plains(x, z) - 2)) ? v : null;
};
export const height = (x: number, z: number) => volcanic(x, z)?.h ?? plains(x, z);
