import { SEA, WATER, edits } from './terrain';

/** Làm mịn địa hình tự nhiên (chỉ hình ảnh). Khối do người chơi đặt/phá vẫn giữ cạnh vuông. */
type Get = (x: number, y: number, z: number) => number;
const SOIL = new Set([1, 2, 3, 4, 9]);
const edited = (x: number, y: number, z: number) => edits.size > 0 && edits.has(x + ',' + y + ',' + z);
export const natural = (get: Get, x: number, y: number, z: number) => SOIL.has(get(x, y, z)) && !edited(x, y, z);

export function smoother(get: Get) {
  const cache = new Map<string, number>();
  const isTop = (x: number, L: number, z: number) => {
    const above = get(x, L, z);
    return natural(get, x, L - 1, z) && (above === 0 || above === WATER || above === 6 || (above >= 18 && above <= 20) || above === 13);
  };
  /** độ cao mịn của đỉnh lưới (vx, y, vz): trung bình mặt đất 4 cột quanh nó, chênh tối đa 1 khối */
  function corner(vx: number, y: number, vz: number): number {
    if (y <= SEA + 1) return y;
    const key = vx + ',' + y + ',' + vz;
    let v = cache.get(key);
    if (v !== undefined) return v;
    let sum = 0,
      n = 0,
      here = false,
      keep = false;
    for (const x of [vx - 1, vx])
      for (const z of [vz - 1, vz]) {
        if (edited(x, y - 1, z) || edited(x, y, z)) keep = true;
        const L = [y, y + 1, y - 1].find((l) => isTop(x, l, z));
        if (L === undefined) continue;
        sum += L;
        n++;
        if (L === y) here = true;
      }
    v = here && !keep ? Math.max(SEA + 1, sum / n) : y;
    cache.set(key, v);
    return v;
  }
  const near = (vx: number, y: number, vz: number) => {
    for (const l of [y, y + 1, y - 1]) {
      const h = corner(vx, l, vz);
      if (h !== l || [-1, 0].some((a) => [-1, 0].some((b) => isTop(vx + a, l, vz + b)))) return h;
    }
    return corner(vx, y, vz);
  };
  return {
    corner,
    /** pháp tuyến theo độ dốc, liền mạch giữa các khối và chunk */
    normal(vx: number, y: number, vz: number): [number, number, number] {
      const a = (near(vx - 1, y, vz) - near(vx + 1, y, vz)) / 2,
        b = (near(vx, y, vz - 1) - near(vx, y, vz + 1)) / 2,
        l = Math.hypot(a, 1, b);
      return [a / l, 1 / l, b / l];
    },
    /** độ lệch giữa mặt đất nhìn thấy và mặt đất va chạm tại (px, py, pz) */
    lift(px: number, py: number, pz: number) {
      const x = Math.floor(px),
        z = Math.floor(pz),
        L = Math.round(py);
      if (Math.abs(py - L) > 0.2 || !isTop(x, L, z)) return 0;
      const u = px - x,
        v = pz - z,
        a = corner(x, L, z) * (1 - u) + corner(x + 1, L, z) * u,
        b = corner(x, L, z + 1) * (1 - u) + corner(x + 1, L, z + 1) * u;
      return a * (1 - v) + b * v - L;
    },
  };
}
