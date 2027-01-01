import { SEA, WATER, height, rnd, desert } from './terrain';

type Set = (x: number, y: number, z: number, t: number) => void;
const CELL = 96,
  // x, z, rộng, sâu, số tầng: nhà rộng, nhà cao tầng, nhà nhỏ
  HOUSES = [
    [-12, -10, 11, 9, 1],
    [3, -10, 7, 7, 3],
    [-11, 6, 7, 7, 1],
  ];
const level = (x: number, z: number) => Math.max(height(x, z), SEA + 1);

// làng chỉ được đặt nơi khô ráo (gốc làng ox, oz; chiếm từ -10 đến 13)
const dry = (ox: number, oz: number) => {
  for (let x = -13; x <= 13; x += 2)
    for (let z = -11; z <= 14; z += 2) {
      const h = height(ox + x, oz + z);
      if (h <= SEA || h > 26 || desert(ox + x, oz + z)) return false;
    }
  return true;
};
// làng đầu tiên: chỗ khô gần điểm xuất phát (8, 8) nhất
const spots: [number, number][] = [];
for (let x = -192; x <= 192; x += 8) for (let z = -192; z <= 192; z += 8) spots.push([x, z]);
const near = ([x, z]: [number, number]) => Math.hypot(x - 8, z - 8);
const home = spots.sort((a, b) => near(a) - near(b)).find(([x, z]) => near([x, z]) > 20 && dry(x, z)) ?? [30, 30];

// ruộng của làng đầu tiên, nơi nông dân làm việc
export const farm = { x: home[0] + 8, z: home[1] + 8, y: level(home[0] + 8, home[1] + 8) };

/** cửa của các nhà đã sinh; cửa chiếm 2 khối từ y */
export const doors = new Map<string, { x: number; y: number; z: number }>();
export const houses = new Map<string, { x: number; y: number; z: number; w: number; d: number; floors: number }>();
const isOrigin = (x: number, z: number, i: number, j: number) =>
  rnd(i * 13.7, j * 5.3) < 0.35 && Math.hypot(x - home[0], z - home[1]) > 48 && dry(x, z);
/** trong khuôn viên làng: không mọc cây rừng che nhà */
export function inVillage(x: number, z: number) {
  const near = (ox: number, oz: number) => x > ox - 17 && x < ox + 17 && z > oz - 15 && z < oz + 19;
  if (near(home[0], home[1])) return true;
  const i = Math.round((x - 30) / CELL),
    j = Math.round((z - 30) / CELL);
  return near(i * CELL + 30, j * CELL + 30) && isOrigin(i * CELL + 30, j * CELL + 30, i, j);
}
/** điểm trước cửa và trong nhà của làng đầu, để nông dân về ngủ */
export const homes = HOUSES.map(([hx, hz, w, d]) => {
  const x = home[0] + hx + (w >> 1) + 0.5,
    z = home[1] + hz + d;
  return { out: [x, z + 0.5], in: [x, z - 2.5] };
});

/** ghi nhà và ruộng của các làng vào chunk đang sinh (toạ độ thế giới) */
export function buildVillages(cx: number, cz: number, size: number, set: Set) {
  const plot = (
    x0: number,
    z0: number,
    n: number,
    m: number,
    column: (dx: number, dz: number, y: number) => void,
  ) => {
    if (x0 > cx + size || x0 + n < cx || z0 > cz + size || z0 + m < cz) return;
    const y = level(x0 + (n >> 1), z0 + (m >> 1));
    for (let dx = 0; dx < n; dx++)
      for (let dz = 0; dz < m; dz++) {
        const x = x0 + dx - cx,
          z = z0 + dz - cz;
        for (let i = height(x0 + dx, z0 + dz); i < y; i++) set(x, i, z, 2); // nền móng
        for (let i = y + 1; i < y + 20; i++) set(x, i, z, 0); // dọn cây, đồi
        column(dx, dz, y);
      }
  };
  const gx = Math.floor(cx / CELL),
    gz = Math.floor(cz / CELL);
  const origins = [home];
  for (let i = gx - 1; i <= gx; i++)
    for (let j = gz - 1; j <= gz; j++) {
      const x = i * CELL + 30,
        z = j * CELL + 30;
      // cách xa làng đầu để không chồng lên nhau
      if (rnd(i * 13.7, j * 5.3) < 0.35 && Math.hypot(x - home[0], z - home[1]) > 48 && dry(x, z))
        origins.push([x, z]);
    }
    for (const [ox, oz] of origins) {
      // lối đá cuội nối các cửa
      for (const [x0, z0, x1, z1] of [[-12, 0, 11, 1], [-7, -1, -6, 0], [6, -3, 7, 0], [-3, 1, -2, 14], [-9, 13, -3, 14]])
        for (let x = ox + x0; x <= ox + x1; x++)
          for (let z = oz + z0; z <= oz + z1; z++)
            if (rnd(x * 5.1, z * 3.3) < 0.88) set(x - cx, height(x, z), z - cz, 3);
      for (const [hx, hz, w, d, floors] of HOUSES) {
        const x0 = ox + hx,
          z0 = oz + hz,
          y = level(x0 + (w >> 1), z0 + (d >> 1)),
          put = (dx: number, h: number, dz: number, t: number) =>
            set(x0 + dx - cx, y + h, z0 + dz - cz, t);
        // chừa 1 ô hiên quanh nhà để đi lại
        plot(x0 - 1, z0 - 1, w + 2, d + 2, (dx, dz) => set(x0 - 1 + dx - cx, y, z0 - 1 + dz - cz, 1));
        for (let dx = 0; dx < w; dx++)
          for (let dz = 0; dz < d; dz++) {
            const ex = dx === 0 || dx === w - 1,
              ez = dz === 0 || dz === d - 1;
            put(dx, 0, dz, 5);
            for (let h = 1; h <= floors * 4; h++) {
              const k = h % 4,
                door = dz === d - 1 && dx === w >> 1 && h < 3,
                window = k === 2 && !(ex && ez) && (ex ? dz : dx) % 3 === 2;
              if (h === floors * 4) continue;
              else if (k === 0) put(dx, h, dz, 5);
              else if ((ex || ez) && !door && !window) put(dx, h, dz, ex && ez ? 5 : h === 1 ? 7 : 15);
            }
          }
        // mái dốc hai phía, chìa ra khỏi tường; hai đầu hồi trát vữa
        for (let i = 0; i - 1 <= d - i; i++)
          for (let dz = i - 1; dz <= d - i; dz++)
            for (let dx = -1; dx <= w; dx++) {
              const gable = (dx === 0 || dx === w - 1) && dz > i - 1 && dz < d - i;
              put(dx, floors * 4 + i, dz, gable ? 15 : 14);
            }
        // cầu thang đổi bên mỗi tầng, chừa lỗ sàn phía trên
        for (let f = 0; f < floors - 1; f++)
          for (let s = 1; s <= 4; s++) {
            const dx = f % 2 ? w - 2 : 1;
            for (let h = 1; h <= 4; h++)
              if (h <= s) put(dx, f * 4 + h, 5 - s, 5);
              else if (h === 4) put(dx, f * 4 + h, 5 - s, 0);
          }
        const x = x0 + (w >> 1),
          z = z0 + d - 1;
        houses.set(x + ',' + z, { x: x0, y, z: z0, w, d, floors });
        doors.set(x + ',' + z, { x, y: y + 1, z });
        for (const [dx, id] of [[0, 17], [w - 1, 16]]) put(dx, 1, d, id);
      }
      plot(ox + 5, oz + 5, 7, 7, (dx, dz, y) => {
        const edge = dx === 0 || dx === 6 || dz === 0 || dz === 6;
        set(ox + 5 + dx - cx, y, oz + 5 + dz - cz, edge ? 5 : dx === 3 ? WATER : 1);
      });
    }
}
