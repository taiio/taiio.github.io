import * as THREE from 'three';
import { BufferGeometryUtils } from 'three/examples/jsm/utils/BufferGeometryUtils';
import { houses } from './village';

const lit = (color: number) => new THREE.MeshLambertMaterial({ color });
const MATS = {
  beam: lit(0x5c3a24),
  stone: lit(0x8f8a86),
  shutter: lit(0x3f7a6a),
  leaf: lit(0x4f9a3c),
  flower: lit(0xe8667a),
  glow: new THREE.MeshBasicMaterial({ color: 0x8a8468 }),
};
type Name = keyof typeof MATS;

/** chi tiết kiến trúc quanh mỗi nhà: khung gỗ, ống khói, mái hiên, cửa chớp, bồn hoa, hàng rào, đèn */
export function createDecor(scene: THREE.Scene) {
  const made = new Map<string, { g: THREE.Group; smoke: THREE.Mesh[]; x: number; z: number }>(),
    puff = new THREE.IcosahedronGeometry(0.3, 1),
    smokeMat = new THREE.MeshLambertMaterial({ color: 0xe8e4dc, transparent: true, opacity: 0.45, depthWrite: false });
  let time = 0;

  function build({ x, y, z, w, d, floors }: typeof houses extends Map<string, infer H> ? H : never) {
    const parts = {} as Record<Name, THREE.BufferGeometry[]>,
      add = (m: Name, sx: number, sy: number, sz: number, px: number, py: number, pz: number, rz = 0, ry = 0) =>
        (parts[m] ??= []).push(new THREE.BoxGeometry(sx, sy, sz).rotateZ(rz).rotateY(ry).translate(px, py, pz)),
      top = floors * 4 + 1,
      mid = w >> 1;
    // dầm ngang mỗi tầng và thanh chống chéo ở góc
    for (let f = 1; f <= floors; f++) {
      const h = f * 4 + 0.5;
      for (const pz of [-0.06, d + 0.06]) {
        add('beam', w + 0.2, 0.26, 0.16, w / 2, h, pz);
        add('beam', 0.14, 3, 0.12, 1.5, h - 1.5, pz, 0.6);
        add('beam', 0.14, 3, 0.12, w - 1.5, h - 1.5, pz, -0.6);
      }
      for (const px of [-0.06, w + 0.06]) add('beam', 0.16, 0.26, d + 0.2, px, h, d / 2);
      // cửa chớp và bồn hoa hai mặt trước sau
      for (let dx = 2; dx < w - 1; dx += 3)
        for (const pz of [-0.1, d + 0.1]) {
          const wy = (f - 1) * 4 + 2.5,
            porch = f === 1 && pz > 0;
          if (porch && dx === mid) continue;
          for (const s of [-1, 1]) if (!porch || Math.abs(dx + s * 0.74 - mid) > 0.8) add('shutter', 0.34, 1.04, 0.1, dx + 0.5 + s * 0.74, wy, pz);
          add('beam', 1.1, 0.24, 0.32, dx + 0.5, wy - 0.72, pz);
          for (let i = 0; i < 4; i++)
            add(i % 2 ? 'flower' : 'leaf', 0.2, 0.2, 0.2, dx + 0.17 + i * 0.22, wy - 0.52, pz, 0.7, 0.7);
        }
    }
    // khung cửa và mái hiên
    for (const s of [-1, 1]) {
      add('beam', 0.16, 2.2, 0.24, mid + 0.5 + s * 0.58, 2.1, d);
      add('beam', 0.12, 1, 0.12, mid + 0.5 + s * 0.8, 2.85, d + 0.35);
    }
    add('beam', 2.1, 0.14, 1, mid + 0.5, 3.4, d + 0.4);
    add('stone', 1.6, 0.16, 0.8, mid + 0.5, 1.08, d + 0.4);
    // ống khói
    const cx = w - 1.8,
      cz = d / 2 - 1.2,
      cy = top + d / 2 + 0.6;
    add('stone', 0.8, 3, 0.8, cx, cy - 0.6, cz);
    add('stone', 1.05, 0.22, 1.05, cx, cy + 0.9, cz);
    // hàng rào ba phía, chừa mặt trước để đi lại
    const rail = (ax: number, az: number, len: number, alongX: boolean) => {
      for (let i = 0; i <= len; i++) add('beam', 0.14, 0.8, 0.14, ax + (alongX ? i : 0), 1.4, az + (alongX ? 0 : i));
      for (const h of [1.35, 1.65])
        add('beam', alongX ? len : 0.07, 0.09, alongX ? 0.07 : len, ax + (alongX ? len / 2 : 0), h, az + (alongX ? 0 : len / 2));
    };
    rail(-0.9, -0.9, w + 1, true);
    rail(-0.9, -0.9, d, false);
    rail(w + 0.9, -0.9, d, false);
    // đèn đường cạnh lối vào
    add('beam', 0.14, 2.6, 0.14, mid + 2.2, 2.3, d + 0.8);
    add('glow', 0.32, 0.38, 0.32, mid + 2.2, 3.8, d + 0.8);
    add('beam', 0.46, 0.1, 0.46, mid + 2.2, 4.04, d + 0.8);

    const g = new THREE.Group();
    g.position.set(x, y, z);
    for (const name of Object.keys(parts) as Name[]) {
      const m = new THREE.Mesh(BufferGeometryUtils.mergeBufferGeometries(parts[name])!, MATS[name]);
      m.castShadow = m.receiveShadow = name !== 'glow';
      g.add(m);
    }
    const smoke = [0, 1, 2, 3].map(() => {
      const s = new THREE.Mesh(puff, smokeMat);
      s.userData.base = new THREE.Vector3(cx, cy + 1.2, cz);
      g.add(s);
      return s;
    });
    scene.add(g);
    return { g, smoke, x: x + w / 2, z: z + d / 2 };
  }

  return (dt: number, p: THREE.Vector3, light: number) => {
    time += dt;
    MATS.glow.color.setHex(light < 0.4 ? 0xffd070 : 0x8a8468);
    houses.forEach((h, k) => {
      let o = made.get(k);
      if (!o) made.set(k, (o = build(h)));
      // ở xa thì ẩn chi tiết cho nhẹ máy
      o.g.visible = Math.hypot(o.x - p.x, o.z - p.z) < 64;
      o.smoke.forEach((s, i) => {
        const t = (time * 0.22 + i / 4) % 1,
          b = s.userData.base as THREE.Vector3;
        s.position.set(b.x + t * t * 1.4, b.y + t * 3, b.z);
        s.scale.setScalar(0.5 + t);
      });
    });
  };
}
