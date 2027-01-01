import * as THREE from 'three';
import { BufferGeometryUtils } from 'three/examples/jsm/utils/BufferGeometryUtils';
import { doors } from './village';

type P = { x: number; z: number };
type Door = { g: THREE.Group; shut: boolean; manual: boolean | null; night: boolean; held: boolean };
const box = (w: number, h: number, d: number, x: number, y: number, z = 0) =>
  new THREE.BoxGeometry(w, h, d).translate(x, y, z);

/** ban ngày mở, tối đóng; người chơi bấm E để tự đóng mở; nông dân đi qua thì cửa tự hé */
export function createDoors(scene: THREE.Scene) {
  const wood = BufferGeometryUtils.mergeBufferGeometries(
      [0, 1, 2, 3].map((i) => box(0.235, 1.96 - (i % 3 ? 0 : 0.08), 0.1, 0.13 + i * 0.247, 0.98)),
    )!,
    iron = BufferGeometryUtils.mergeBufferGeometries([
      box(0.96, 0.09, 0.15, 0.5, 0.4),
      box(0.96, 0.09, 0.15, 0.5, 1.55),
      box(0.08, 0.14, 0.22, 0.82, 1),
    ])!,
    wm = new THREE.MeshLambertMaterial({ color: 0x8a5630 }),
    im = new THREE.MeshLambertMaterial({ color: 0x3a3430 }),
    made = new Map<string, Door>();
  const centre = (k: string) => {
    const d = doors.get(k)!;
    return { x: d.x + 0.5, z: d.z + 0.5, y: d.y };
  };
  return {
    blocks(x: number, y: number, z: number) {
      const k = x + ',' + z,
        d = doors.get(k);
      return !!d && (y === d.y || y === d.y + 1) && !!made.get(k)?.shut;
    },
    /** đóng hoặc mở cửa gần nhất; trả về true nếu có cửa trong tầm */
    toggle(p: THREE.Vector3) {
      let best: Door | undefined,
        dist = 2.8;
      made.forEach((o, k) => {
        const c = centre(k),
          r = Math.hypot(p.x - c.x, p.z - c.z);
        // không đóng cửa khi đang đứng ngay ngưỡng cửa
        if (r < dist && Math.abs(p.y - c.y) < 2 && (o.shut || r > 0.85)) [best, dist] = [o, r];
      });
      if (!best) return false;
      best.manual = !best.shut;
      best.shut = best.manual;
      return true;
    },
    update(dt: number, night: boolean, villagers: P[]) {
      doors.forEach((d, k) => {
        let o = made.get(k);
        if (!o) {
          const g = new THREE.Group();
          g.add(new THREE.Mesh(wood, wm), new THREE.Mesh(iron, im));
          g.position.set(d.x, d.y, d.z + 0.8);
          g.rotation.y = night ? 0 : Math.PI / 2;
          scene.add(g);
          made.set(k, (o = { g, shut: night, manual: null, night, held: false }));
        }
        // sang ngày hoặc sang đêm thì trở về chế độ tự động
        if (o.night !== night) [o.night, o.manual] = [night, null];
        const c = centre(k);
        o.held = villagers.some((p) => Math.hypot(p.x - c.x, p.z - c.z) < 1.8);
        o.shut = !o.held && (o.manual ?? night);
        o.g.rotation.y += ((o.shut ? 0 : Math.PI / 2) - o.g.rotation.y) * Math.min(1, dt * 6);
      });
    },
  };
}
