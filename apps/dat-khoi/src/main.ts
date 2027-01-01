import * as THREE from 'three';
import './style.css';
import { volcanic, S, H, SEA, R, $, COL, WATER, rnd, height, desert, edits, save, newWorld } from './terrain';
import { map, drawMap, toggleMap } from './map';
import { createMobs } from './mobs';
import { createFlora } from './flora';
import { wobble, enrich } from './terrainLook';
import { soft, decorate } from './models';
import { atlas, atlasUV, gradient, painted, waterMap, skyDome, cloud } from './paint';
import { dresser, animate, fireflies, SHAPED, TRUNK } from './nature';
import { smoother, natural } from './smooth';
import { plant, REACH } from './trees';
import { createBirds } from './birds';
import { createVolcanoFx, LAVA } from './volcano';
import { buildVillages, farm, inVillage } from './village';
import { play, ambient, startAudio, setVolume, type Sound } from './audio';
import { createDoors } from './doors';
import { createDecor } from './decor';

type Chunk = { d: Uint8Array; m: THREE.Mesh[]; done?: boolean };
const chunks = new Map<string, Chunk>();
function gen(cx: number, cz: number) {
  const d = new Uint8Array(S * S * H),
    set = (x: number, y: number, z: number, t: number) => {
      if (x >= 0 && x < S && z >= 0 && z < S && y < H) d[x + S * (z + S * y)] = t;
    };
  for (let x = 0; x < S; x++)
    for (let z = 0; z < S; z++) {
      const h = height(cx * S + x, cz * S + z);
      for (let y = 0; y <= Math.max(h, SEA); y++)
        set(
          x,
          y,
          z,
          y > h
            ? WATER
            : y < h - 3
              ? 3
              : h <= SEA + 1 || desert(cx * S + x, cz * S + z)
                ? 4
                : y < h
                  ? 2
                  : h > 27
                    ? 9
                    : h > 23
                      ? 3
                      : 1,
        );
    }
  // núi lửa: đá đen bao ngoài, nham thạch ở miệng và dòng chảy
  for (let x = 0; x < S; x++)
    for (let z = 0; z < S; z++) {
      const v = volcanic(cx * S + x, cz * S + z);
      if (v) for (let y = v.h - 3; y <= v.h; y++) set(x, y, z, v.lava && y >= v.h - 1 ? LAVA : 3);
    }
  for (let x = -REACH; x < S + REACH; x++)
    for (let z = -REACH; z < S + REACH; z++) {
      const wx = cx * S + x,
        wz = cz * S + z,
        h = height(wx, wz);
      if (volcanic(wx, wz) || inVillage(wx, wz)) continue;
      if (desert(wx, wz)) {
        // xương rồng
        if (rnd(wx * 9.1, wz * 3.7) < 0.007)
          for (let y = 1; y <= 2 + ((rnd(wz, wx) * 3) | 0); y++) set(x, h + y, z, 11);
        continue;
      }
      if (h <= SEA + 1 || h > 23 || rnd(wx * 3.3, wz * 7.7) > 0.018) continue;
      plant(set, x, z, h, wx, wz, TRUNK);
    }
  buildVillages(cx * S, cz * S, S, set);
  edits.forEach((t, k) => {
    const [x, y, z] = k.split(',').map(Number);
    set(x - cx * S, y, z - cz * S, t);
  });
  return d;
}
function get(x: number, y: number, z: number): number {
  if (y < 0) return 3;
  if (y >= H) return 0;
  const cx = Math.floor(x / S),
    cz = Math.floor(z / S),
    c = chunks.get(cx + ',' + cz);
  return c ? c.d[x - cx * S + S * (z - cz * S + S * y)] : 0;
}

const scene = new THREE.Scene(),
  cam = new THREE.PerspectiveCamera(72, 1, 0.1, 600),
  ren = new THREE.WebGLRenderer({ antialias: true });
ren.setPixelRatio(Math.min(devicePixelRatio, 1.5));
document.body.appendChild(ren.domElement);
onresize = () => {
  ren.setSize(innerWidth, innerHeight);
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
};
window.dispatchEvent(new Event('resize'));
scene.fog = new THREE.Fog(0, 20, R * S);
const background = new THREE.Color();
const fog = scene.fog as THREE.Fog;
scene.background = background;
// ánh trời từ trên, ánh hắt ấm từ đất: mặt khối có sắc độ khác nhau
const amb = new THREE.HemisphereLight(0xcfe0ff, 0x7d6a48, 0.6),
  sun = new THREE.DirectionalLight(0xffffff, 0.6);
scene.add(amb, sun, sun.target);
ren.shadowMap.enabled = true;
ren.shadowMap.type = THREE.PCFSoftShadowMap;
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, far: 160 });
sun.shadow.normalBias = 0.05;
sun.shadow.bias = -0.0005;
const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: atlas }),
  wmat = new THREE.MeshLambertMaterial({
    vertexColors: true,
    map: waterMap,
    transparent: true,
    opacity: 0.75,
  });
enrich(mat);
type Vec = [number, number, number];
const FACES: [Vec, Vec[], number][] = [
  [
    [1, 0, 0],
    [
      [1, 0, 1],
      [1, 0, 0],
      [1, 1, 0],
      [1, 1, 1],
    ],
    0.82,
  ],
  [
    [-1, 0, 0],
    [
      [0, 0, 0],
      [0, 0, 1],
      [0, 1, 1],
      [0, 1, 0],
    ],
    0.82,
  ],
  [
    [0, 1, 0],
    [
      [0, 1, 1],
      [1, 1, 1],
      [1, 1, 0],
      [0, 1, 0],
    ],
    1,
  ],
  [
    [0, -1, 0],
    [
      [0, 0, 0],
      [1, 0, 0],
      [1, 0, 1],
      [0, 0, 1],
    ],
    0.55,
  ],
  [
    [0, 0, 1],
    [
      [0, 0, 1],
      [1, 0, 1],
      [1, 1, 1],
      [0, 1, 1],
    ],
    0.7,
  ],
  [
    [0, 0, -1],
    [
      [1, 0, 0],
      [0, 0, 0],
      [0, 1, 0],
      [1, 1, 0],
    ],
    0.7,
  ],
];
function mesh(cx: number, cz: number, c: Chunk) {
  c.m.forEach((m) => {
    scene.remove(m);
    m.geometry.dispose();
      if (m instanceof THREE.InstancedMesh) m.dispose();
  });
  c.m = [];
  const b = [0, 1].map(() => ({
    p: [] as number[],
    c: [] as number[],
    u: [] as number[],
    i: [] as number[],
  }));
  const deco = dresser(get),
    soft3d = smoother(get),
    tops: [number, number, number, number][] = [];
  for (let y = 0; y < H; y++)
    for (let z = 0; z < S; z++)
      for (let x = 0; x < S; x++) {
        const t = c.d[x + S * (z + S * y)];
        const wx = cx * S + x,
          wz = cz * S + z;
        if (!t) {
          deco.air(wx, y, wz);
          continue;
        }
        const
          o = b[t == WATER ? 1 : 0],
          shade = natural(get, wx, y, wz) ? 1 : 0.92 + rnd(wx + y * 13, wz) * 0.12;
        if (SHAPED.has(t)) {
          deco.block(t, wx, y, wz);
          continue;
        }
        for (const [n, v, l] of FACES) {
          const q = get(wx + n[0], y + n[1], wz + n[2]);
          if (q && !SHAPED.has(q) && (q != WATER || t == WATER)) continue;
          const k = o.p.length / 3,
            side = t == 1 ? (n[1] > 0 ? 1 : n[1] < 0 ? 2 : 12) : t;
          let ground = natural(get, wx, y, wz) && n[1] >= 0;
          if (ground && !n[1] && t != WATER) {
            const hs = v.map((a) => soft3d.corner(wx + a[0], y + a[1], wz + a[2]));
            ground = y + 1 > SEA + 1 && Math.max(...hs) - Math.min(...hs) < 0.99;
          }
          const ao = v.map((a) => {
            if (ground) return 3;
            // 2 khối cạnh và 1 khối góc quanh đỉnh, phía trước mặt đang vẽ
            const [u, w] = [0, 1, 2].filter((i) => !n[i]);
            const solidAt = (du: number, dw: number) => {
              const p = [wx + n[0], y + n[1], wz + n[2]];
              p[u] += du;
              p[w] += dw;
              const b = get(p[0], p[1], p[2]);
              return b && b != WATER ? 1 : 0;
            };
            const du = a[u] ? 1 : -1,
              dw = a[w] ? 1 : -1,
              s1 = solidAt(du, 0),
              s2 = solidAt(0, dw);
            return s1 && s2 ? 0 : 3 - s1 - s2 - solidAt(du, dw);
          });
          v.forEach((a, i) => {
            const f = (ground ? 1 : l) * shade * (t === 3 && volcanic(wx, wz) ? 0.5 : 1) * (t == WATER ? 1 : 0.55 + ao[i] * 0.15);
            const q = wobble(wx + a[0], y + a[1], wz + a[2]);
            if (t != WATER) q[1] += soft3d.corner(wx + a[0], y + a[1], wz + a[2]) - (y + a[1]);
            if (ground) tops.push([o.p.length / 3, wx + a[0], y + a[1], wz + a[2]]);
            o.p.push(...q);
            o.c.push(f, f, f);
            const u = n[0] ? a[2] : a[0],
              v = n[1] ? a[2] : a[1];
            // nước trải liền qua nhiều khối, đất đá dùng ô trong atlas
            if (t == WATER) o.u.push((wx + a[0]) / 5, (wz + a[2]) / 5);
            else if (ground) o.u.push(...atlasUV(n[1] ? side : t, ((wx & 1) + u) / 2, ((wz & 1) + v) / 2));
            else o.u.push(...atlasUV(side, u, v));
          });
          if (ao[0] + ao[2] >= ao[1] + ao[3]) o.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
          else o.i.push(k + 1, k + 2, k + 3, k + 1, k + 3, k);
        }
      }
  b.forEach((o, j) => {
    if (!o.i.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(o.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(o.u, 2));
    g.setIndex(o.i);
    g.computeVertexNormals();
    if (!j)
      for (const [i, x, y, z] of tops)
        (g.attributes.normal as THREE.BufferAttribute).setXYZ(i, ...soft3d.normal(x, y, z));
    const m = new THREE.Mesh(g, j ? wmat : mat);
    m.castShadow = m.receiveShadow = !j;
    scene.add(m);
    c.m.push(m);
  });
  for (const d of deco.build(cx, cz)) {
    scene.add(d);
    c.m.push(d);
  }
}
function stream() {
  const px = Math.floor(pos.x / S),
    pz = Math.floor(pos.z / S);
  chunks.forEach((c, k) => {
    const [x, z] = k.split(',').map(Number);
    if (Math.abs(x - px) > R + 2 || Math.abs(z - pz) > R + 2) {
      c.m.forEach((m) => {
        scene.remove(m);
        m.geometry.dispose();
      if (m instanceof THREE.InstancedMesh) m.dispose();
      });
      chunks.delete(k);
    }
  });
  let best: [number, number] | undefined,
    bd = 1e9;
  for (let x = px - R; x <= px + R; x++)
    for (let z = pz - R; z <= pz + R; z++) {
      const d = (x - px) ** 2 + (z - pz) ** 2,
        c = chunks.get(x + ',' + z);
      if ((!c || !c.done) && d < bd) {
        bd = d;
        best = [x, z];
      }
    }
  if (!best) return;
  const [x, z] = best;
  for (const [a, b] of [
    [0, 0],
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1],
  ]) {
    const k = x + a + ',' + (z + b);
    if (!chunks.has(k)) chunks.set(k, { d: gen(x + a, z + b), m: [] });
  }
  const c = chunks.get(x + ',' + z)!;
  mesh(x, z, c);
  c.done = true;
}

const pos = new THREE.Vector3(8.5, 0, 8.5);
pos.y = Math.max(height(8, 8), SEA) + 8;
let yaw = 0,
  pitch = -0.2,
  vy = 0,
  time = 0.3,
  weather = 0,
  storm = 0, // 0..1: mây kéo đến, tan dần
  next = -1, // thời tiết đang báo trước
  rainy = 0,
  snowy = 0,
  wt = 50;
const keys: Record<string, number> = {},
  solid = (x: number, y: number, z: number) => {
    const t = get(Math.floor(x), Math.floor(y), Math.floor(z));
    return (t !== 0 && t !== WATER) || doorSet.blocks(Math.floor(x), Math.floor(y), Math.floor(z));
  };
const hit = (x: number, y: number, z: number) =>
  [-0.3, 0.3].some((a) =>
    [-0.3, 0.3].some((b) => [0, 0.9, 1.7].some((h) => solid(x + a, y + h, z + b))),
  );

const hand = 5; // nút Đặt dùng khối gỗ
type Block = [x: number, y: number, z: number, t: number];
// đổi nhiều khối, mỗi chunk bị ảnh hưởng chỉ dựng lại một lần
function setBlocks(list: Block[]) {
  const dirty = new Set<string>();
  for (const [x, y, z, t] of list) {
    const cx = Math.floor(x / S),
      cz = Math.floor(z / S),
      c = chunks.get(cx + ',' + cz);
    if (!c) continue;
    c.d[x - cx * S + S * (z - cz * S + S * y)] = t;
    edits.set(x + ',' + y + ',' + z, t);
    for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]])
      dirty.add(cx + a + ',' + (cz + b));
  }
  save();
  for (const k of dirty) {
    const n = chunks.get(k),
      [cx, cz] = k.split(',').map(Number);
    if (n?.done) mesh(cx, cz, n);
  }
}
const setBlock = (...b: Block) => setBlocks([b]);
function act(place: boolean) {
  const d = new THREE.Vector3();
  cam.getWorldDirection(d);
  if (!place && mobs.attack(cam.position, d)) return play('dig', 1);
  let prev: THREE.Vector3 | undefined;
  for (let s = 0; s < 6; s += 0.03) {
    const p = cam.position.clone().addScaledVector(d, s).floor(),
      t = get(p.x, p.y, p.z);
    if (t && t != WATER) {
      const q = place ? prev : p;
      if (!q || q.y < 1 || q.y >= H) return;
      const old = get(q.x, q.y, q.z);
      setBlock(q.x, q.y, q.z, place ? hand : 0);
      if (place && hit(pos.x, pos.y, pos.z)) setBlock(q.x, q.y, q.z, old);
      else play(place ? surface(hand) : old === 3 || old === 7 ? 'mine' : old === 5 || old === 13 ? 'wood' : 'dig', 0.9);
      return;
    }
    prev = p;
  }
}
onkeydown = (e) => {
  keys[e.code] = 1;
  if (e.code == 'Space') e.preventDefault();
};
onkeyup = (e) => (keys[e.code] = 0);
onblur = () => {
  for (const k in keys) keys[k] = 0;
};
const cv = ren.domElement;
let drag: { id: number; x: number; y: number; m: number } | null = null;
cv.onpointerdown = (e) => {
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, m: 0 };
  cv.setPointerCapture(e.pointerId);
};
cv.onpointermove = (e) => {
  if (!drag || e.pointerId != drag.id) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  drag.m += Math.abs(dx) + Math.abs(dy);
  drag.x = e.clientX;
  drag.y = e.clientY;
  yaw -= dx * 0.005;
  pitch = Math.max(-1.5, Math.min(1.5, pitch - dy * 0.005));
};
cv.onpointerup = (e) => {
  if (drag && drag.m < 6 && e.pointerType == 'mouse') act(e.button == 2);
  drag = null;
};
cv.onpointercancel = () => (drag = null);
oncontextmenu = (e) => e.preventDefault();
document.querySelectorAll<HTMLElement>('[data-k]').forEach((b) => {
  b.onpointerdown = () => (keys[b.dataset.k!] = 1);
  b.onpointerup = b.onpointerleave = b.onpointercancel = () => (keys[b.dataset.k!] = 0);
});
$('br').onclick = () => act(false);
$('pl').onclick = () => act(true);
$('bw').onclick = () => {
  next = ((next < 0 ? weather : next) + 1) % 3;
  wt = 15;
};
$('bt').onclick = () => (time = (time + 0.25) % 1);
setTimeout(() => ($('help').hidden = true), 12000);

const points = (n: number, w: number, h: number, color: number, size: number) => {
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++)
    a.set([(Math.random() - 0.5) * w, Math.random() * h, (Math.random() - 0.5) * w], i * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const p = new THREE.Points(
    g,
    new THREE.PointsMaterial({ color, size, fog: false, transparent: true }),
  );
  p.frustumCulled = false;
  scene.add(p);
  return p;
};
const rain = points(2500, 40, 30, 0xa8c8ff, 0.12),
  snow = points(1800, 40, 30, 0xffffff, 0.18),
  stars = points(500, 500, 250, 0xffffff, 1.5);
const ball = (c: number, s: number) => {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(s / 2, 16, 12),
      new THREE.MeshBasicMaterial({ color: c, fog: false }),
  );
  scene.add(m);
  return m;
};
const sunBox = ball(0xffe27a, 18),
  moon = ball(0xdfe8ff, 12);
const clouds = new THREE.Group(),
  cmat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.75,
    fog: false,
  });
scene.add(clouds);
const makeCloud = cloud(),
  sky3d = skyDome();
cmat.vertexColors = true;
cmat.opacity = 0.9;
scene.add(sky3d);
for (let i = 0; i < 18; i++) {
  const m = makeCloud(cmat);
  m.position.set(Math.random() * 300 - 150, H + 10 + Math.random() * 4, Math.random() * 300 - 150);
  clouds.add(m);
}
const night = new THREE.Color(0x0b1230),
  day = new THREE.Color(0x8cc6ee),
  dusk = new THREE.Color(0xf09a66),
  grey = new THREE.Color(0x6d7884);

// thân rộng, cao, dài, chân, màu thân, màu đầu
const KINDS = [
  [0.7, 0.6, 1.1, 0.3, 0xf2a0a8, 0xe88892],
  [0.8, 0.8, 1.3, 0.55, 0x6b4a35, 0xe8ddd0],
  [0.9, 0.8, 1.1, 0.4, 0xf4f1e8, 0x4a4440],
  [0.4, 0.4, 0.5, 0.25, 0xffffff, 0xf0b030],
];
type Animal = {
  k: number;
  g: THREE.Group;
  legs: THREE.Mesh[];
  dir: number;
  t: number;
  walk: boolean;
  step: number;
};
const animals: Animal[] = [];
for (let i = 0; i < 10; i++) {
  const [w, h, l, leg, c1, c2] = KINDS[i % 4],
    g = new THREE.Group();
  const box = (x: number, y: number, z: number, px: number, py: number, pz: number, c: number) => {
    const m = soft(x, y, z, c);
    m.position.set(px, py, pz);
    g.add(m);
    return m;
  };
  box(w, h, l, 0, leg + h / 2, 0, c1);
  const s = w * 0.7;
  box(s, s, s, 0, leg + h, l / 2 + s * 0.3, c2);
  for (const e of [-1, 1])
    box(0.07, 0.07, 0.04, e * s * 0.25, leg + h + s * 0.15, l / 2 + s * 0.8, 0x151515);
  const legs = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].map(([a, b]) =>
    box(w * 0.22, leg, w * 0.22, a * w * 0.3, leg / 2, b * l * 0.33, i % 4 == 3 ? 0xf0b030 : c2),
  );
  decorate(g, i % 4, w, h, l, leg, c1);
  g.visible = false;
  scene.add(g);
  animals.push({ k: i % 4, g, legs, dir: 0, t: 0, walk: true, step: 0 });
}
function live(a: Animal, dt: number) {
  const p = a.g.position,
    has = (x: number, z: number) => chunks.has(Math.floor(x / S) + ',' + Math.floor(z / S));
  if (!a.g.visible || Math.hypot(p.x - pos.x, p.z - pos.z) > R * S || !has(p.x, p.z)) {
    const an = Math.random() * 7,
      d = 6 + Math.random() * (R * S - 12),
      x = pos.x + Math.cos(an) * d,
      z = pos.z + Math.sin(an) * d,
      y = height(Math.floor(x), Math.floor(z));
    a.g.visible = has(x, z) && y > SEA && !desert(x, z);
    if (a.g.visible) p.set(x, y + 1, z);
    return;
  }
  a.t -= dt;
  if (a.t < 0) {
    a.t = 2 + Math.random() * 4;
    a.dir = Math.random() * 7;
    a.walk = Math.random() < 0.65;
  }
  const food = flora.nearest(p.x, p.z);
  if (food && food.d < 0.9) {
    flora.eat(food.x, food.z);
    a.walk = false;
    a.t = 2;
  } else if (food && a.walk) a.dir = Math.atan2(food.x - p.x, food.z - p.z);
  if (a.walk) {
    const x = p.x + Math.sin(a.dir) * dt * 1.2,
      z = p.z + Math.cos(a.dir) * dt * 1.2,
      fx = x + Math.sin(a.dir) * 0.6,
      fz = z + Math.cos(a.dir) * 0.6;
    const water = get(Math.floor(fx), Math.floor(p.y - 0.5), Math.floor(fz)) == WATER;
    if (has(x, z) && !water && !solid(fx, p.y + 1.1, fz)) {
      p.x = x;
      p.z = z;
      if (solid(fx, p.y + 0.1, fz)) p.y = Math.floor(p.y + 0.1) + 1;
      a.step += dt * 8;
    } else a.dir += Math.PI;
  }
  if (!solid(p.x, p.y - 0.05, p.z)) p.y -= 6 * dt;
  else if (solid(p.x, p.y + 0.05, p.z)) p.y = Math.floor(p.y + 0.05) + 1;
  a.g.rotation.y = a.dir;
  a.legs.forEach(
    (m, j) =>
      (m.rotation.x = a.walk ? Math.sin(a.step + (j == 1 || j == 2 ? Math.PI : 0)) * 0.5 : 0),
  );
}

let muted = false,
  walked = 0,
  bolt = 6,
  flash = 0,
  air = false,
  chirp = 3,
  groan = 2;
const lastPos = new THREE.Vector3();
let moo = 2;
for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, startAudio, true);
const surface = (t: number): Sound =>
  t === 5 || t === 13 || t === 15 ? 'wood' : t === 3 || t === 7 || t === 14 ? 'stone' : t === 4 || t === 9 ? 'sand' : 'grass';
// âm lượng giảm theo khoảng cách, trái/phải theo hướng nhìn
function playAt(name: Sound, p: THREE.Vector3, range: number) {
  const dx = p.x - pos.x,
    dz = p.z - pos.z,
    d = Math.hypot(dx, dz);
  play(name, 1 - d / range, d ? (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / d : 0);
}
function sound(dt: number) {
  flash = Math.max(0, flash - dt * 4);
  const moved = Math.hypot(pos.x - lastPos.x, pos.z - lastPos.z),
    ground = hit(pos.x, pos.y - 0.08, pos.z),
    wet = get(Math.floor(pos.x), Math.floor(pos.y + 0.5), Math.floor(pos.z)) == WATER,
    under = surface(get(Math.floor(pos.x), Math.floor(pos.y - 0.08), Math.floor(pos.z))),
    night = Math.sin((time - 0.25) * Math.PI * 2) < -0.1;
  lastPos.copy(pos);
  if (storm > 0.35 && (weather == 1 || next == 1)) {
    bolt -= dt;
    if (bolt < 0) {
      bolt = 7 + Math.random() * 14;
      flash = 1;
      play('thunder', 1, 0, 0.3 + Math.random() * 2);
    }
  }
  ambient('wind', 0.12 + 0.6 * storm + (weather == 2 ? 0.25 : 0));
  // trong nhà nghe mưa nhỏ hơn
  ambient('rain', rainy * (pos.y + 1.6 < roof(Math.floor(pos.x), Math.floor(pos.z)) ? 0.25 : 0.6));
  ambient('crickets', night && weather == 0 ? 0.35 : 0);
  chirp -= dt;
  if (chirp < 0) {
    chirp = 4 + Math.random() * 8;
    if (!night && weather == 0) play('bird', 0.35, Math.random() * 2 - 1);
  }
  if ((ground || wet) && moved < 1) {
    walked += moved;
    if (walked > 1.8) {
      walked = 0;
      play(wet ? 'splash' : under, wet ? 0.4 : 0.5);
    }
  }
  if (air && (ground || wet)) play(wet ? 'splash' : under, 0.8);
  air = !ground && !wet;
  groan -= dt;
  if (groan < 0) {
    const z = mobs.nearest(pos);
    if (z) playAt('zombie', z, 30);
    groan = 2 + Math.random() * 3;
  }
  moo -= dt;
  if (moo < 0) {
    const near = animals.filter((a) => a.g.visible && a.g.position.distanceTo(pos) < 40);
    if (near.length) {
      const a = near[(Math.random() * near.length) | 0];
      playAt((['pig', 'cow', 'sheep', 'chicken'] as const)[a.k], a.g.position, 45);
      moo = 2 + Math.random() * 3;
    } else moo = 1;
  }
}
$('bs').onclick = () => {
  muted = !muted;
  $('bs').textContent = muted ? '🔇' : '🔊';
  setVolume(muted ? 0 : +$<HTMLInputElement>('vol').value / 100);
};
$<HTMLInputElement>('vol').oninput = () => {
  muted = false;
  $('bs').textContent = '🔊';
  setVolume(+$<HTMLInputElement>('vol').value / 100);
};

const part = (
  g: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  px: number,
  py: number,
  pz: number,
  c: number,
) => {
  const m = soft(x, y, z, c);
  m.position.set(px, py, pz);
  g.add(m);
  return m;
};
type Fish = { g: THREE.Group; tail: THREE.Mesh; dir: number; t: number };
const flock = createBirds(scene);
const volcanoFx = createVolcanoFx(scene);
const fish: Fish[] = [];
for (let i = 0; i < 40; i++) {
  const g = new THREE.Group(),
    c = [0xff8c1a, 0xffd83d, 0xe8486b, 0xc9d6e2][i % 4];
  part(g, 0.16, 0.3, 0.5, 0, 0, 0, c);
  const tail = part(g, 0.05, 0.3, 0.22, 0, 0, -0.35, c);
  for (const e of [-1, 1]) part(g, 0.03, 0.07, 0.07, e * 0.09, 0.04, 0.15, 0x111111);
  g.visible = false;
  scene.add(g);
  fish.push({ g, tail, dir: Math.random() * 7, t: 0 });
}
const inWater = (x: number, y: number, z: number) =>
  get(Math.floor(x), Math.floor(y), Math.floor(z)) == WATER;
function swim(dt: number, now: number) {
  let tries = 12;
  fish.forEach((f, i) => {
    const p = f.g.position;
    if (!f.g.visible || Math.hypot(p.x - pos.x, p.z - pos.z) > R * S || !inWater(p.x, p.y, p.z)) {
      f.g.visible = false;
      if (tries-- <= 0) return;
      const x = pos.x + (Math.random() - 0.5) * R * S * 1.6,
        z = pos.z + (Math.random() - 0.5) * R * S * 1.6,
        y = SEA + 0.6 - Math.random() * 2;
      if (inWater(x, y, z)) {
        p.set(x, y, z);
        f.g.visible = true;
      }
      return;
    }
    f.t -= dt;
    if (f.t < 0) {
      f.t = 1 + Math.random() * 3;
      f.dir += Math.random() * 3 - 1.5;
    }
    const x = p.x + Math.sin(f.dir) * dt * 1.5,
      z = p.z + Math.cos(f.dir) * dt * 1.5;
    if (inWater(x + Math.sin(f.dir) * 0.5, p.y, z + Math.cos(f.dir) * 0.5)) {
      p.x = x;
      p.z = z;
    } else f.dir += 2 + Math.random() * 2;
    f.g.rotation.y = f.dir;
    f.tail.rotation.y = Math.sin(now / 100 + i) * 0.5;
  });
}

const HOLD = 250;
let flying = false,
  fDown = 0,
  fWasFlying = false;
function toggleFly() {
  flying = !flying;
  vy = 0;
  $('bf').classList.toggle('on', flying);
  // đang đứng đất mà bật bay thì nhấc lên để thấy ngay hiệu lực
  if (flying && hit(pos.x, pos.y - 0.05, pos.z) && !hit(pos.x, pos.y + 1.5, pos.z)) pos.y += 1.5;
}
// pointerdown để bấm được cả khi ngón khác đang giữ nút di chuyển;
// click với detail = 0 là kích hoạt bằng bàn phím
for (const [id, fn] of [
  ['bf', toggleFly],
  ['bm', () => toggleMap(pos, yaw)],
] as const) {
  $(id).onpointerdown = (e) => {
    if (e.button === 0) fn();
  };
  $(id).onclick = (e) => {
    if (!e.detail) fn();
  };
}
map.onclick = () => toggleMap(pos, yaw);
// không để nút giữ focus, tránh Space/Enter bấm lại nút vừa chọn
addEventListener('mousedown', (e) => {
  if ((e.target as HTMLElement).closest('button')) e.preventDefault();
});
addEventListener('keydown', (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code == 'KeyF') {
    fDown = performance.now();
    fWasFlying = flying;
    if (!flying) toggleFly();
  }
  if (e.code == 'KeyM') toggleMap(pos, yaw);
});
// F: nhấn nhanh để bật/tắt bay, nhấn giữ để bay lên
addEventListener('keyup', (e) => {
  if (e.code != 'KeyF') return;
  if (fDown && fWasFlying && performance.now() - fDown < HOLD) toggleFly();
  fDown = 0;
});
addEventListener('blur', () => (fDown = 0));

let burn = 0;
let hp = 10,
  heal = 0;
function respawn() {
  pos.set(8.5, Math.max(height(8, 8), SEA) + 2, 8.5);
  while (hit(pos.x, pos.y, pos.z) && pos.y < H) pos.y++;
}
const doorSet = createDoors(scene),
  decor = createDecor(scene);
const useDoor = () => {
  if (doorSet.toggle(pos)) play('wood', 0.9);
};
$('dr').onclick = useDoor;
addEventListener('keydown', (e) => {
  if (e.code == 'KeyE' && !e.repeat) useDoor();
});
// độ cao mái che của từng cột quanh người chơi
const roofs = new Map<number, number>();
const roof = (x: number, z: number) => {
  const k = x * 100000 + z;
  let y = roofs.get(k);
  if (y === undefined) {
    for (y = H - 1; y > 0 && !get(x, y, z); y--);
    roofs.set(k, ++y);
  }
  return y;
};
let roofAge = 0;
const flora = createFlora(scene, get);
// lúc vào game quay mặt về phía làng
yaw = Math.atan2(pos.x - farm.x, pos.z - farm.z);
const mobs = createMobs({
  scene,
  solid,
  get,
  set: setBlock,
  setMany: setBlocks,
  loaded: (x, z) => !!chunks.get(Math.floor(x / S) + ',' + Math.floor(z / S))?.done,
  ground: (x, z) =>
    Math.abs(x - farm.x) < 4 && Math.abs(z - farm.z) < 4
      ? farm.y
      : height(Math.floor(x), Math.floor(z)),
});
$('nw').onclick = () => {
  if (confirm('Xoá thế giới đã lưu và tạo thế giới mới?')) newWorld();
};
let last = performance.now();
let eye = 0;
scene.add(fireflies);
function loop(now: number) {
  requestAnimationFrame(loop);
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  stream();
  if (chunks.has(Math.floor(pos.x / S) + ',' + Math.floor(pos.z / S))) {
    const f = (keys.KeyW || 0) - (keys.KeyS || 0),
      r = (keys.KeyD || 0) - (keys.KeyA || 0),
      len = Math.hypot(f, r) || 1;
    const wet = get(Math.floor(pos.x), Math.floor(pos.y + 0.5), Math.floor(pos.z)) == WATER,
      sp = ((flying ? 16 : wet ? 3 : 6) * dt) / len;
    const mx = (-Math.sin(yaw) * f + Math.cos(yaw) * r) * sp,
      mz = (-Math.cos(yaw) * f - Math.sin(yaw) * r) * sp,
      ground = hit(pos.x, pos.y - 0.05, pos.z);
    for (const [ax, v] of [
      ['x', mx],
      ['z', mz],
    ] as ['x' | 'z', number][]) {
      const n = pos.clone();
      n[ax] += v;
      if (!hit(n.x, n.y, n.z)) pos.copy(n);
      else if (ground && !hit(n.x, n.y + 1.05, n.z)) {
        n.y += 1.05;
        pos.copy(n);
      }
    }
    if (keys.Space && (ground || wet)) vy = wet ? 3.5 : 8;
    vy = Math.max(vy - (wet ? 7 : 24) * dt, wet ? -3 : -30);
    if (flying) {
      const up = keys.Space || (fDown && now - fDown >= HOLD) ? 1 : 0,
        down = keys.ShiftLeft || 0;
      vy = pos.y > 70 && up ? -down * 12 : (up - down) * 12;
    }
    if (!hit(pos.x, pos.y + vy * dt, pos.z)) pos.y += vy * dt;
    else vy = 0;
  }
  eye += (smoother(get).lift(pos.x, pos.y, pos.z) - eye) * Math.min(1, dt * 12);
  cam.position.set(pos.x, pos.y + 1.6 + eye, pos.z);
  cam.rotation.set(pitch, yaw, 0, 'YXZ');
  time = (time + dt / 240) % 1;
  wt -= dt;
  if (wt < 0) {
    if (next < 0) {
      next = (weather + 1 + ((Math.random() * 2) | 0)) % 3;
      wt = 25; // thời gian báo trước
    } else {
      weather = next;
      next = -1;
      wt = 60 + Math.random() * 60;
    }
  }
  const a = (time - 0.25) * Math.PI * 2,
    h = Math.sin(a),
    light = Math.max(0, Math.min(1, h * 2.5 + 0.4));
  const sky = night
    .clone()
    .lerp(day, light)
    .lerp(dusk, Math.max(0, 1 - Math.abs(h) * 4) * 0.6);
  const toward = (v: number, to: number, s: number) => v + Math.max(-dt / s, Math.min(dt / s, to - v));
  const clouded = [0, 1, 0.6][weather];
  storm = toward(storm, next < 0 ? clouded : Math.max(clouded * 0.5, [0, 0.6, 0.45][next]), 20);
  // báo trước bằng vài hạt lất phất; sắp tạnh thì thưa dần
  const amount = (kind: number) =>
    weather == kind ? (next < 0 ? 1 : 0.35) : next == kind ? 0.08 : 0;
  rainy = toward(rainy, amount(1), 14);
  snowy = toward(snowy, amount(2), 14);
  const cover = storm;
  sky.lerp(grey, 0.6 * light * cover).multiplyScalar(1 - 0.45 * storm);
  background.copy(sky);
  // vòm trời nhân thêm màu theo giờ; chân trời trùng màu sương mù
  sky3d.position.copy(pos);
  (sky3d.material as THREE.MeshBasicMaterial).color.copy(sky).lerp(COL[9], flash * 0.7);
  waterMap.offset.set(now * 0.00002, now * 0.000011);
  fog.color.copy(sky);
  amb.intensity = 0.25 + light * (0.34 - 0.14 * cover);
  sun.intensity = light * (0.78 - 0.62 * cover);
  sun.position.set(Math.cos(a), Math.max(h, 0.1), 0.35).normalize().multiplyScalar(70).add(pos);
  sun.target.position.copy(pos);
  // nắng thấp thì ngả cam, lên cao thì vàng nhạt
  sun.color.setHex(0xffb070).lerp(new THREE.Color(0xfff1d6), Math.min(1, Math.max(0, h * 2)));
  sunBox.position.set(pos.x + Math.cos(a) * 300, h * 300, pos.z);
  moon.position.set(pos.x - Math.cos(a) * 300, -h * 300, pos.z);
  sunBox.visible = moon.visible = storm < 0.4;
  stars.position.set(pos.x, 20, pos.z);
  stars.material.opacity = 1 - light;
  stars.visible = storm < 0.4 && light < 0.9;
  roofAge += dt;
  if (roofAge > 0.5) {
    roofs.clear();
    roofAge = 0;
  }
  for (const [p, amt, v] of [[rain, rainy, 24], [snow, snowy, 3]] as [THREE.Points, number, number][]) {
    p.visible = amt > 0.005;
    if (!p.visible) continue;
    p.position.set(pos.x, pos.y - 8, pos.z);
    const q = p.geometry.attributes.position,
      // độ cao rơi lưu riêng, hạt dưới mái thì giấu đi
      fall = (p.userData.fall ??= Float32Array.from({ length: q.count }, (_, i) => q.getY(i)));
    p.geometry.setDrawRange(0, (q.count * amt) | 0);
    for (let i = 0; i < q.count; i++) {
      let y = fall[i] - v * dt;
      if (y < 0) y += 30;
      fall[i] = y;
      const under = p.position.y + y < roof(Math.floor(pos.x + q.getX(i)), Math.floor(pos.z + q.getZ(i)));
      q.setY(i, under ? -1000 : y);
    }
    q.needsUpdate = true;
  }
  clouds.position.set(pos.x, 0, pos.z);
  clouds.children.forEach((m) => {
    m.position.x += dt * 2;
    if (m.position.x > 150) m.position.x -= 300;
  });
  cmat.color.setScalar((1 - 0.65 * cover) * (0.25 + 0.75 * light));
  animate(dt, light, storm);
  flora.update(dt, pos, light * (1 - 0.4 * cover));
  const mins = (time * 1440) | 0;
  $('clock').textContent =
    String((mins / 60) | 0).padStart(2, '0') +
    ':' +
    String(mins % 60).padStart(2, '0') +
    ' · ' +
    ['Trời quang', 'Mưa', 'Tuyết'][weather] +
    (next < 0 ? '' : [' · Sắp tạnh', ' · Sắp mưa', ' · Sắp có tuyết'][next]) +
    (flying ? ' · Đang bay' : '');
  animals.forEach((a) => live(a, dt));
  doorSet.update(dt, Math.sin((time - 0.25) * Math.PI * 2) < -0.1, mobs.people());
  decor(dt, pos, light);
  fog.far = R * S + Math.max(0, pos.y - 20);
  sound(dt);
  volcanoFx(dt, pos);
  flock.update(dt, pos, !weather && Math.sin((time - 0.25) * Math.PI * 2) > -0.1);
  swim(dt, now);
  if (flash) {
    amb.intensity += flash * 1.5;
    background.lerp(COL[9], flash * 0.7);
    fog.color.copy(background);
  }
  let dmg = mobs.update(dt, pos, Math.sin((time - 0.25) * Math.PI * 2) < -0.1);
  heal += dt;
  // đứng trên nham thạch thì bị bỏng mỗi nửa giây
  burn -= dt;
  if (burn < 0 && get(Math.floor(pos.x), Math.floor(pos.y - 0.1), Math.floor(pos.z)) === LAVA) {
    dmg += 1;
    burn = 0.5;
  }
  if (dmg) {
    hp -= dmg;
    heal = 0;
    play('zombie', 1);
    play('dig', 1);
  } else if (heal > 6 && hp < 10) {
    hp++;
    heal = 0;
  }
  if (hp <= 0) {
    hp = 10;
    respawn();
  }
  $('hp').textContent = '❤'.repeat(hp);
  drawMap(pos, yaw);
  const terrain = smoother(get),
    lifts = animals.map((a) => terrain.lift(a.g.position.x, a.g.position.y, a.g.position.z));
  animals.forEach((a, i) => (a.g.position.y += lifts[i]));
  fireflies.position.copy(pos);
  ren.render(scene, cam);
  animals.forEach((a, i) => (a.g.position.y -= lifts[i]));
}
requestAnimationFrame(loop);
