import * as THREE from 'three';
import { gradient, painted } from './paint';

const materials = new Map<number, THREE.MeshLambertMaterial>();
const material = (c: number) => {
  let m = materials.get(c);
  if (!m) materials.set(c, (m = painted(c)));
  return m;
};

/** khối bo tròn: kéo các đỉnh ngoài lõi về một mặt cong */
export function soft(w: number, h: number, d: number, color: number) {
  const g = new THREE.BoxGeometry(w, h, d, 5, 5, 5),
    p = g.attributes.position as THREE.BufferAttribute,
    n = g.attributes.normal as THREE.BufferAttribute,
    r = Math.min(w, h, d) * 0.4,
    core = new THREE.Vector3(w / 2 - r, h / 2 - r, d / 2 - r),
    min = core.clone().negate(),
    v = new THREE.Vector3(),
    c = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.copy(v).clamp(min, core);
    v.sub(c).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
    c.addScaledVector(v, r);
    p.setXYZ(i, c.x, c.y, c.z);
  }
  const m = new THREE.Mesh(gradient(g), material(color));
  m.castShadow = true;
  return m;
}

/** chi tiết riêng cho heo, bò, cừu, gà (kind 0..3); head = cạnh đầu */
export function decorate(
  g: THREE.Group,
  kind: number,
  w: number,
  h: number,
  l: number,
  leg: number,
  color: number,
) {
  const add = (x: number, y: number, z: number, px: number, py: number, pz: number, c: number) => {
    const m = soft(x, y, z, c);
    m.position.set(px, py, pz);
    g.add(m);
  };
  const s = w * 0.7,
    hy = leg + h,
    hz = l / 2 + s * 0.3,
    face = hz + s / 2;
  add(s * 0.18, s * 0.18, l * 0.3, 0, leg + h * 0.8, -l / 2 - 0.04, color); // đuôi
  for (const e of [-1, 1]) {
    if (kind < 3) add(s * 0.22, s * 0.35, s * 0.12, e * s * 0.42, hy + s * 0.55, hz, color);
    if (kind === 1) {
      add(s * 0.1, s * 0.35, s * 0.1, e * s * 0.22, hy + s * 0.65, hz, 0xf1e9d2); // sừng
      add(0.08, h * 0.5, l * 0.3, (e * w) / 2, leg + h * 0.65, e * l * 0.15, 0x2b2420); // đốm
    }
  }
  if (kind < 2) add(s * 0.6, s * 0.4, s * 0.3, 0, hy - s * 0.18, face, 0xe8a0a0); // mõm
  if (kind === 2)
    for (let i = 0; i < 9; i++)
      add(w * 0.55, w * 0.5, w * 0.55, ((i % 3) - 1) * w * 0.32, hy - 0.04, (Math.floor(i / 3) - 1) * l * 0.3, 0xf4f1ea);
  if (kind === 3) {
    add(s * 0.4, s * 0.25, s * 0.45, 0, hy - s * 0.1, face + s * 0.1, 0xf0a020); // mỏ
    add(s * 0.15, s * 0.35, s * 0.5, 0, hy + s * 0.6, hz, 0xd8362c); // mào
    for (const e of [-1, 1]) add(0.08, h * 0.55, l * 0.65, (e * w) / 2, leg + h * 0.55, 0, color); // cánh
  }
}
