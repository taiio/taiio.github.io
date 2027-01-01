import * as THREE from 'three';
import { SEA, height, rnd } from './terrain';
import { gradient } from './paint';
import { smoother } from './smooth';
import { sway } from './nature';

const R = 28,
  MAX = 800;

/** cỏ và hoa: mọc trên ô cỏ, bị thú ăn rồi mọc lại */
export function createFlora(
  scene: THREE.Scene,
  get: (x: number, y: number, z: number) => number,
) {
  const blades: number[] = [];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      r = 0.05 + (i % 3) * 0.08,
      x = Math.cos(a) * r,
      z = Math.sin(a) * r,
      h = 0.35 + (i % 4) * 0.1;
    blades.push(x - 0.05, 0, z, x + 0.05, 0, z, x * 1.8, h, z * 1.8);
  }
  const tuft = new THREE.BufferGeometry();
  tuft.setAttribute('position', new THREE.Float32BufferAttribute(blades, 3));
  tuft.computeVertexNormals();
  // gốc cỏ sẫm, ngọn sáng
  const shades: number[] = [];
  for (let i = 0; i < 9; i++) shades.push(0.45, 0.5, 0.5, 0.45, 0.5, 0.5, 1.15, 1.15, 0.9);
  tuft.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3));
  const make = (g: THREE.BufferGeometry, color: number) => {
    const m = new THREE.InstancedMesh(
      g,
      new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        vertexColors: g === tuft,
      }),
      MAX,
    );
    m.frustumCulled = false;
    scene.add(m);
    return m;
  };
  const grass = make(tuft, 0x9ed45a),
    flowers = make(new THREE.IcosahedronGeometry(0.11, 0), 0xffffff),
    colors = [0xe8453c, 0xf6d32d, 0xffffff, 0xb46ae0].map((c) => new THREE.Color(c)),
    eaten = new Map<string, number>(),
    at = new THREE.Object3D();
  // đá cuội và bụi cây khô rải trên mặt đất
  const rocks = make(gradient(new THREE.DodecahedronGeometry(0.22, 0)), 0x9d978c),
    bushes = make(tuft.clone(), 0xb08a4e);
  (rocks.material as THREE.MeshBasicMaterial).vertexColors = true;
  (bushes.material as THREE.MeshBasicMaterial).vertexColors = true;
  const rockBase = new THREE.Color(0x9d978c),
    bushBase = new THREE.Color(0xb08a4e);
  function scatter(cx: number, cz: number) {
    let r = 0,
      s = 0;
    for (let x = cx - R; x <= cx + R; x++)
      for (let z = cz - R; z <= cz + R; z++) {
        const k = rnd(x * 7.7, z * 1.9);
        if (k > 0.035) continue;
        const h = height(x, z),
          ground = get(x, h, z);
        if (h <= SEA || ![1, 2, 3, 4].includes(ground) || get(x, h + 1, z) !== 0) continue;
        const bush = ground === 4 && k < 0.012,
          size = 0.5 + rnd(z, x) * 0.9;
        if (bush ? s >= MAX : r >= MAX) continue;
        at.position.set(x + 0.2 + rnd(x, z) * 0.6, h + 1.02 + smoother(get).lift(x + 0.5, h + 1, z + 0.5), z + 0.2 + rnd(z * 3, x) * 0.6);
        at.rotation.set(0, k * 900, 0);
        if (bush) at.scale.set(size * 1.4, size, size * 1.4);
        else at.scale.set(size, size * 0.6, size * 0.8);
        at.updateMatrix();
        if (bush) bushes.setMatrixAt(s++, at.matrix);
        else rocks.setMatrixAt(r++, at.matrix);
      }
    rocks.count = r;
    bushes.count = s;
    rocks.instanceMatrix.needsUpdate = bushes.instanceMatrix.needsUpdate = true;
    at.rotation.set(0, 0, 0);
    at.scale.setScalar(1);
  }
  sway(grass.material as THREE.Material, 0.22);
  sway(flowers.material as THREE.Material, 0.22, 0.6);
  sway(bushes.material as THREE.Material, 0.1);
  let timer = 0,
    clock = 0;

  function plantY(x: number, z: number): number | undefined {
    if (rnd(x * 5.1, z * 9.2) > 0.12 || (eaten.get(x + ',' + z) ?? 0) > clock) return;
    const h = height(x, z);
    if (h <= SEA || get(x, h, z) !== 1 || get(x, h + 1, z) !== 0) return;
    return h + 1;
  }

  return {
    update(dt: number, center: THREE.Vector3, light: number) {
      clock += dt;
      for (const m of [grass, flowers])
        (m.material as THREE.MeshBasicMaterial).color.setScalar(0.25 + 0.75 * light);
      (grass.material as THREE.MeshBasicMaterial).color.multiply(new THREE.Color(0x9ed45a));
      if ((timer -= dt) > 0) return;
      timer = 0.5;
      (rocks.material as THREE.MeshBasicMaterial).color.copy(rockBase).multiplyScalar(0.25 + 0.65 * light);
      (bushes.material as THREE.MeshBasicMaterial).color.copy(bushBase).multiplyScalar(0.25 + 0.65 * light);
      scatter(Math.floor(center.x), Math.floor(center.z));
      let g = 0,
        f = 0;
      const cx = Math.floor(center.x),
        cz = Math.floor(center.z);
      for (let x = cx - R; x <= cx + R; x++)
        for (let z = cz - R; z <= cz + R; z++) {
          const y = plantY(x, z);
          if (y === undefined || g >= MAX) continue;
          at.position.set(x + 0.5, y + smoother(get).lift(x + 0.5, y, z + 0.5), z + 0.5);
          at.updateMatrix();
          grass.setMatrixAt(g++, at.matrix);
          const kind = rnd(x * 2.3, z * 4.1);
          if (kind < 0.25) {
            at.position.y += 0.6;
            at.updateMatrix();
            flowers.setColorAt(f, colors[Math.floor(kind * 16)]);
            flowers.setMatrixAt(f++, at.matrix);
          }
        }
      grass.count = g;
      flowers.count = f;
      grass.instanceMatrix.needsUpdate = flowers.instanceMatrix.needsUpdate = true;
      if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
    },
    nearest(px: number, pz: number, r = 6) {
      let best: { x: number; z: number; d: number } | undefined;
      for (let x = Math.floor(px) - r; x <= px + r; x++)
        for (let z = Math.floor(pz) - r; z <= pz + r; z++) {
          const d = Math.hypot(x + 0.5 - px, z + 0.5 - pz);
          if (d < (best?.d ?? r) && plantY(x, z) !== undefined) best = { x: x + 0.5, z: z + 0.5, d };
        }
      return best;
    },
    eat(x: number, z: number) {
      eaten.set(Math.floor(x) + ',' + Math.floor(z), clock + 90);
      timer = 0;
    },
  };
}
