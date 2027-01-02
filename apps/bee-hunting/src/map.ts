import type * as THREE from 'three';
import { volcanic, COL, SEA, WATER, height, rnd, desert, $ } from './terrain';

export const map = $<HTMLCanvasElement>('map'),
  mctx = map.getContext('2d')!,
  terrain = mctx.createImageData(240, 240);
let mx0 = NaN,
  mz0 = NaN;
// ô 2x2 có gốc cây hay không, cùng điều kiện với gen()
const hasTree = (x: number, z: number) =>
  [0, 1].some((a) =>
    [0, 1].some((b) => {
      if (rnd((x + a) * 3.3, (z + b) * 7.7) > 0.018) return false;
      const h = height(x + a, z + b);
      return h > SEA + 1 && h <= 23 && !desert(x + a, z + b);
    }),
  );
function drawTerrain() {
  for (let i = 0; i < 240; i++)
    for (let j = 0; j < 240; j++) {
      const x = mx0 + (i - 120) * 2,
        z = mz0 + (j - 120) * 2,
        h = height(x, z);
      const t = volcanic(x, z)?.lava ? 21 : volcanic(x, z) ? 3 : h < SEA ? WATER : hasTree(x, z) ? 6 : h <= SEA + 1 || desert(x, z) ? 4 : h > 27 ? 9 : h > 23 ? 3 : 1,
        c = COL[t].getHex(),
        k = (j * 240 + i) * 4;
      terrain.data[k] = c >> 16;
      terrain.data[k + 1] = (c >> 8) & 255;
      terrain.data[k + 2] = c & 255;
      terrain.data[k + 3] = 255;
    }
}
export function drawMap(pos: THREE.Vector3, yaw: number) {
  if (map.hidden) return;
  // chỉ vẽ lại địa hình khi đã đi xa tâm cũ, còn mũi tên cập nhật mỗi khung hình
  if (!(Math.abs(pos.x - mx0) < 16 && Math.abs(pos.z - mz0) < 16)) {
    mx0 = Math.floor(pos.x / 2) * 2;
    mz0 = Math.floor(pos.z / 2) * 2;
    drawTerrain();
  }
  const g = mctx;
  g.putImageData(terrain, 0, 0);
  g.save();
  g.translate(120 + (pos.x - mx0) / 2, 120 + (pos.z - mz0) / 2);
  g.rotate(-yaw);
  g.fillStyle = '#e0261c';
  g.strokeStyle = '#fff';
  g.beginPath();
  g.moveTo(0, -7);
  g.lineTo(5, 5);
  g.lineTo(-5, 5);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
}
export function toggleMap(pos: THREE.Vector3, yaw: number) {
  map.hidden = !map.hidden;
  drawMap(pos, yaw);
}
