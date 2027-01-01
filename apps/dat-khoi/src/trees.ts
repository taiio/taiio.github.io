import { rnd } from './terrain';

/** Loài cây: khối lá, thân [thấp nhất, dao động], bán kính tán, độ cao tán, độ dày lá */
const SPECIES = [
  { leaf: 6, trunk: [4, 3], r: 2, ry: 1.6, fill: 0.8, share: 0.35 }, // sồi
  { leaf: 18, trunk: [6, 5], r: 2.8, ry: 0, fill: 0.75, share: 0.25 }, // thông, lá dài
  { leaf: 19, trunk: [7, 3], r: 2.6, ry: 2, fill: 0.65, share: 0.12 }, // cổ thụ, lá rộng
  { leaf: 20, trunk: [2, 2], r: 1.6, ry: 1.3, fill: 0.85, share: 0.13 }, // hoa nhỏ
  { leaf: 6, trunk: [4, 2], r: 2.2, ry: 1.8, fill: 0.45, share: 0.15 }, // lá thưa
];
export const REACH = 3;

export function plant(
  set: (x: number, y: number, z: number, t: number) => void,
  x: number,
  z: number,
  h: number,
  wx: number,
  wz: number,
  trunk: number,
) {
  let pick = rnd(wz * 1.7, wx * 2.3);
  const s = SPECIES.find((k) => (pick -= k.share) < 0) ?? SPECIES[0];
  const top = h + s.trunk[0] + ((rnd(wz, wx) * s.trunk[1]) | 0);
  const pine = s.ry === 0;
  const from = pine ? h + 3 : Math.floor(top - s.ry),
    to = pine ? top + 2 : Math.ceil(top + s.ry);
  for (let y = from; y <= to; y++)
    for (let dx = -REACH; dx <= REACH; dx++)
      for (let dz = -REACH; dz <= REACH; dz++) {
        // thông: hình nón xếp tầng; còn lại: khối bầu dục
        const inside = pine
          ? Math.hypot(dx, dz) <= s.r * (1 - (y - from) / (to - from + 1)) + ((y - from) % 2 ? 0 : 0.6)
          : (dx * dx + dz * dz) / (s.r * s.r) + ((y - top) / s.ry) ** 2 <= 1.15;
        if (inside && rnd(wx + dx * 5.3 + y, wz + dz * 7.1) < s.fill) set(x + dx, y, z + dz, s.leaf);
      }
  for (let y = h + 1; y < top; y++) set(x, y, z, trunk);
}
