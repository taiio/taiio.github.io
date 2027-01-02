import * as THREE from 'three';
import { soft } from './models';
import { gradient, painted } from './paint';
import { farm, homes } from './village';

type World = {
  scene: THREE.Scene;
  solid: (x: number, y: number, z: number) => boolean;
  get: (x: number, y: number, z: number) => number;
  set: (x: number, y: number, z: number, t: number) => void;
  setMany: (list: [number, number, number, number][]) => void;
  loaded: (x: number, z: number) => boolean;
  ground: (x: number, z: number) => number;
};
type Mob = { g: THREE.Group; dir: number; t: number; hp: number; home: THREE.Vector3 };
const GRASS = 1,
  DIRT = 2,
  WHEAT = 10;

function person(skin: number, shirt: number, hat?: number) {
  const g = new THREE.Group();
  const box = (w: number, h: number, d: number, x: number, y: number, c: number) => {
    const m = soft(w, h, d, c);
    m.position.set(x, y, 0);
    g.add(m);
  };
  // chân và tay xoay quanh khớp hông, khớp vai
  const limb = (w: number, h: number, d: number, x: number, y: number, c: number) => {
    const joint = new THREE.Group(),
      m = soft(w, h, d, c);
    joint.position.set(x, y, 0);
    m.position.y = -h / 2;
    joint.add(m);
    g.add(joint);
    return joint;
  };
  g.userData.limbs = [
    limb(0.2, 0.7, 0.22, -0.13, 0.7, 0x34405a),
    limb(0.2, 0.7, 0.22, 0.13, 0.7, 0x34405a),
    limb(0.15, 0.65, 0.18, -0.37, 1.37, skin),
    limb(0.15, 0.65, 0.18, 0.37, 1.37, skin),
  ];
  if (hat) {
    // cuốc cầm ở tay phải
    const handle = soft(0.06, 0.06, 0.8, 0x7a5230),
      blade = soft(0.22, 0.24, 0.06, 0x9aa0a6);
    handle.position.set(0, -0.6, 0.3);
    blade.position.set(0, -0.7, 0.68);
    g.userData.limbs[3].add(handle, blade);
  }
  const add = (geo: THREE.BufferGeometry, c: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => {
    const m = new THREE.Mesh(gradient(geo), painted(c));
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.castShadow = true;
    g.add(m);
    return m;
  };
  const ball = (r: number) => new THREE.SphereGeometry(r, 18, 14),
    hair = [0x4a2c1a, 0x2a1c14, 0xb9762f][shirt % 3];
  // áo loe, cổ áo, thắt lưng
  const lathe = [[0.001, 0], [0.34, 0.02], [0.25, 0.25], [0.3, 0.55], [0.2, 0.72], [0.001, 0.76]];
  add(new THREE.LatheGeometry(lathe.map(([x, y]) => new THREE.Vector2(x, y)), 16), shirt, 0, 0.66, 0, 1, 1, 0.75);
  add(new THREE.TorusGeometry(0.265, 0.045, 8, 20).rotateX(Math.PI / 2), 0x5a3820, 0, 0.9, 0, 1, 1, 0.75);
  add(new THREE.TorusGeometry(0.13, 0.04, 8, 16).rotateX(Math.PI / 2), 0xf3ead8, 0, 1.38, 0);
  add(ball(0.3), skin, 0, 1.66, 0, 1, 0.96, 0.94);
  add(new THREE.SphereGeometry(0.32, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55).rotateX(-0.45), hair, 0, 1.69, -0.02);
  add(ball(0.045), skin, 0, 1.62, 0.29);
  add(new THREE.TorusGeometry(0.06, 0.013, 6, 10, Math.PI).rotateZ(Math.PI), 0x8a3b32, 0, 1.54, 0.265);
  for (const s of [-1, 1]) {
    add(ball(0.055), 0xffffff, s * 0.11, 1.69, 0.25, 1, 1.15, 0.6);
    add(ball(0.03), 0x2a1c14, s * 0.11, 1.685, 0.285);
    add(new THREE.BoxGeometry(0.11, 0.025, 0.03), hair, s * 0.11, 1.775, 0.27).rotation.z = -s * 0.12;
    add(ball(0.065), skin, s * 0.29, 1.65, 0);
    add(ball(0.045), 0xe88f7a, s * 0.18, 1.59, 0.23, 1, 0.7, 0.4);
  }
  // bàn tay và giày gắn vào khớp để vẫn cử động
  (g.userData.limbs as THREE.Group[]).forEach((joint, i) => {
    const m = add(ball(i < 2 ? 0.14 : 0.095), i < 2 ? 0x4a2f1e : skin, 0, i < 2 ? -0.66 : -0.68, i < 2 ? 0.05 : 0, 1, i < 2 ? 0.7 : 1, i < 2 ? 1.35 : 1);
    joint.add(m);
  });
  if (hat) {
    // nón lá rộng vành, có quai
    add(new THREE.ConeGeometry(0.52, 0.3, 28), hat, 0, 2.02, 0);
    add(new THREE.TorusGeometry(0.5, 0.018, 6, 28).rotateX(Math.PI / 2), 0x9a7a38, 0, 1.875, 0);
  }
  return g;
}

export function createMobs(w: World) {
  const make = (g: THREE.Group, x: number, z: number, hp: number): Mob => {
    g.position.set(x, w.ground(x, z) + 1, z);
    w.scene.add(g);
    return { g, dir: 0, t: 0, hp, home: g.position.clone() };
  };
  const farmers = [
    [-2, -2],
    [-2, 2],
    [2, 0],
  ].map(([dx, dz]) => [farm.x + dx, farm.z + dz]).map(([x, z]): Farmer => ({
    ...make(person(0xe4b184, [0x3f7a46, 0x8e3f63, 0x3a6690][Math.abs(Math.round(x + z)) % 3], 0xe0c060), x, z, 1),
    target: new THREE.Vector2(x, z),
    work: 0,
    tree: false,
    house: -1,
    step: 0,
  }));
  let zombies: Mob[] = [],
    spawn = 0,
    bite = 0;

  // góc chân và tay khi đi; armR là tay cầm cuốc
  function pose(m: Mob, leg: number, armR: number) {
    const [l1, l2, a1, a2] = m.g.userData.limbs as THREE.Group[];
    l1.rotation.x = leg;
    l2.rotation.x = -leg;
    a1.rotation.x = -leg;
    a2.rotation.x = armR;
  }
  type Farmer = Mob & { target: THREE.Vector2; work: number; tree: boolean; house: number; step: number };
  const saplings: { x: number; y: number; z: number; born: number }[] = [];
  let clock = 0,
    planted = 0;
  function retarget(f: Farmer) {
    const pick = (n: number) => Math.floor(Math.random() * n),
      side = () => (pick(2) ? 1 : -1);
    f.tree = planted < 6 && Math.random() < 0.15;
    // ruộng: hai bên mương nước; cây: trồng ngoài rìa ruộng
    const dx = f.tree ? side() * (5 + pick(4)) : side() * (1 + pick(2)),
      dz = f.tree ? pick(11) - 5 : pick(5) - 2;
    f.target.set(farm.x + dx + 0.5, farm.z + dz + 0.5);
    f.t = 10;
  }
  function finish(f: Farmer) {
    const p = f.g.position,
      [x, y, z] = [p.x, p.y - 0.5, p.z].map(Math.floor),
      here = w.get(x, y, z);
    if (f.tree) {
      // đặt cây non cạnh chỗ đứng
      if (here === GRASS && !w.get(x + 1, y + 1, z) && w.get(x + 1, y, z)) {
        w.set(x + 1, y + 1, z, 6);
        saplings.push({ x: x + 1, y: y + 1, z, born: clock });
        planted++;
      }
    } else if (here === WHEAT || here === GRASS) w.set(x, y, z, DIRT); // gặt hoặc cuốc đất
    else if (here === DIRT) w.set(x, y, z, WHEAT); // gieo
  }
  function grow(x: number, y: number, z: number) {
    const list: [number, number, number, number][] = [];
    for (let dx = -2; dx <= 2; dx++)
      for (let dz = -2; dz <= 2; dz++)
        for (let dy = -1; dy <= 1; dy++)
          if (Math.abs(dx) + Math.abs(dz) + Math.abs(dy) < 3)
            list.push([x + dx, y + 3 + dy, z + dz, 6]);
    for (let i = 0; i < 3; i++) list.push([x, y + i, z, 5]);
    w.setMany(list);
  }

  function walk(m: Mob, speed: number, dt: number) {
    const p = m.g.position,
      x = p.x + Math.sin(m.dir) * speed * dt,
      z = p.z + Math.cos(m.dir) * speed * dt;
    if (!w.solid(x, p.y + 1.2, z)) {
      p.x = x;
      p.z = z;
      if (w.solid(x, p.y + 0.1, z)) p.y = Math.floor(p.y + 0.1) + 1;
    } else m.dir += 2;
    if (!w.solid(p.x, p.y - 0.05, p.z)) p.y -= 6 * dt;
    m.g.rotation.y = m.dir;
  }

  // tối: đến trước cửa rồi vào nhà; sáng: ra cửa rồi mới ra ruộng
  function commute(f: Farmer, i: number, night: boolean, dt: number) {
    const h = homes[i % homes.length];
    if (night && f.house < 0) [f.house, f.step, f.t] = [i, 0, 30];
    if (!night && f.house >= 0 && f.step !== 2) [f.step, f.t] = [2, 15];
    if (f.house < 0) return false;
    const [x, z] = f.step === 1 ? h.in : h.out,
      p = f.g.position,
      there = Math.hypot(x - p.x, z - p.z) < 0.3;
    if (there || f.t < 0) {
      if (!there) p.set(x, w.ground(x, z) + 1, z); // kẹt đường thì đưa thẳng tới
      if (f.step === 2) {
        f.house = -1;
        retarget(f);
        return false;
      }
      [f.step, f.t] = [1, 15];
      pose(f, 0, 0);
    } else {
      f.dir = Math.atan2(x - p.x, z - p.z);
      walk(f, 1.5, dt);
      pose(f, Math.sin(clock * 7) * 0.6, -Math.sin(clock * 7) * 0.6);
    }
    f.g.rotation.x = 0;
    f.work = 0;
    return true;
  }

  return {
    people: () => farmers.map((f) => f.g.position),
    /** vị trí zombie gần nhất, để phát tiếng gầm */
    nearest(p: THREE.Vector3) {
      const d = (m: Mob) => m.g.position.distanceTo(p);
      return zombies.slice().sort((a, b) => d(a) - d(b))[0]?.g.position;
    },
    /** trả về sát thương người chơi phải nhận trong khung hình này */
    update(dt: number, player: THREE.Vector3, night: boolean): number {
      clock += dt;
      for (const [i, f] of farmers.entries()) {
        const p = f.g.position;
        f.g.visible = w.loaded(p.x, p.z);
        if (!f.g.visible) continue;
        f.t -= dt;
        if (commute(f, i, night, dt)) continue;
        if (f.work > 0) {
          f.work -= dt;
          pose(f, 0, -1.1 + Math.sin(clock * 8) * 0.8);
          f.g.rotation.x = 0.2;
          if (f.work <= 0) {
            finish(f);
            retarget(f);
          }
          continue;
        }
        f.g.rotation.x = 0;
        const dx = f.target.x - p.x,
          dz = f.target.y - p.z;
        if (Math.hypot(dx, dz) < 0.3) f.work = 2.5;
        else if (f.t < 0) retarget(f); // bị kẹt
        else {
          f.dir = Math.atan2(dx, dz);
          walk(f, 1, dt);
          pose(f, Math.sin(clock * 7) * 0.6, -Math.sin(clock * 7) * 0.6);
        }
      }
      for (const t of saplings.filter((t) => clock - t.born > 30)) {
        saplings.splice(saplings.indexOf(t), 1);
        grow(t.x, t.y, t.z);
      }

      spawn -= dt;
      if (night && spawn < 0 && zombies.length < 5) {
        spawn = 4;
        const a = Math.random() * 7,
          x = player.x + Math.cos(a) * 20,
          z = player.z + Math.sin(a) * 20;
        if (w.loaded(x, z)) zombies.push(make(person(0x5f9a58, 0x2f6f7a), x, z, 3));
      }
      bite -= dt;
      let damage = 0;
      zombies = zombies.filter((m) => {
        const p = m.g.position,
          d = Math.hypot(player.x - p.x, player.z - p.z);
        if (!night || d > 50 || !w.loaded(p.x, p.z)) {
          w.scene.remove(m.g);
          return false;
        }
        m.dir = Math.atan2(player.x - p.x, player.z - p.z);
        if (d > 0.9) walk(m, 2.2, dt);
        const step = Math.sin(clock * 6) * 0.5,
          [l1, l2, a1, a2] = m.g.userData.limbs as THREE.Group[];
        l1.rotation.x = step;
        l2.rotation.x = -step;
        a1.rotation.x = a2.rotation.x = -1.4; // zombie giơ tay
        if (d < 1.3 && Math.abs(player.y - p.y) < 1.5 && bite < 0) {
          bite = 1;
          damage = 1;
        }
        return true;
      });
      return damage;
    },
    /** đánh zombie đang nằm trên tia nhìn, trả về true nếu trúng */
    attack(from: THREE.Vector3, dir: THREE.Vector3): boolean {
      const ray = new THREE.Ray(from, dir);
      const m = zombies.find((z) => {
        const c = z.g.position.clone().setY(z.g.position.y + 1);
        return c.distanceTo(from) < 5 && ray.distanceToPoint(c) < 0.7;
      });
      if (!m) return false;
      if (--m.hp <= 0) {
        w.scene.remove(m.g);
        zombies = zombies.filter((z) => z !== m);
      } else m.g.position.addScaledVector(dir.clone().setY(0), 1);
      return true;
    },
  };
}
