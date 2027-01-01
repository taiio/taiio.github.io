import { doors } from './village';
import * as THREE from 'three';
import { BufferGeometryUtils } from 'three/examples/jsm/utils/BufferGeometryUtils';
import { rnd, S } from './terrain';
import { lavaMaterial, LAVA } from './volcano';

/** Hình dáng hiển thị của cây, xương rồng, mái, cửa sổ. Va chạm và phá khối vẫn theo lưới. */
export const TRUNK = 13,
  ROOF = 14;
export const SHAPED = new Set([LAVA, 6, 18, 19, 20, 11, TRUNK, ROOF, 16, 17]);

const time = { value: 0 },
  gust = { value: 1 };

/** gió: phần càng cao so với gốc càng lắc mạnh */
export function sway(m: THREE.Material, amp: number, base = 0) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uTime: time, uGust: gust });
    s.vertexShader = 'uniform float uTime, uGust;\n' + s.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
float ph = uTime * 1.7 + instanceMatrix[3].x * 0.7 + instanceMatrix[3].z * 0.5;
float bend = max(0.0, position.y + ${base.toFixed(2)}) * ${amp.toFixed(3)} * uGust;
transformed.x += sin(ph) * bend;
transformed.z += cos(ph * 0.8) * bend * 0.6;`,
    );
  };
}

function paint(draw: (g: CanvasRenderingContext2D, i: number) => void, n: number) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  for (let i = 0; i < n; i++) draw(g, i);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const oval = (g: CanvasRenderingContext2D, x: number, y: number, a: number, b: number, r: number, c: string) => {
  g.fillStyle = c;
  g.beginPath();
  g.ellipse(x, y, a, b, r, 0, 7);
  g.fill();
};

// chùm lá vẽ tay: lớp dưới tối, lớp trên sáng, lá nhọn toả quanh tâm
const leafMap = (n: number, len: number, wid: number) =>
  paint((g, i) => {
    const a = i * 2.4,
      r = Math.sqrt((i * 7) % n / n) * (60 - len),
      x = 64 + Math.cos(a) * r,
      y = 64 + Math.sin(a) * r;
    for (const [k, l] of [[1, 38], [0.7, 58 + (i / n) * 30]])
      oval(g, x + (1 - k) * 4, y - (1 - k) * 6, len * k, wid * k, a, `hsl(75,16%,${l + (i % 4) * 4}%)`);
  }, n);
const houseAt = (x: number, z: number): [number, number] => {
  for (const d of doors.values()) if (Math.abs(d.x - x) <= 6 && d.z - z >= -1 && d.z - z <= 9) return [d.x, d.z];
  return [0, 0];
};
// lau sậy và đá cuội ven nước
const reedGeo = BufferGeometryUtils.mergeBufferGeometries(
  [0, 1, 2, 3, 4, 5].map((i) =>
    new THREE.ConeGeometry(0.035, 0.6 + (i % 3) * 0.25, 4)
      .translate(Math.cos(i * 2.4) * 0.22, -0.2 + (i % 3) * 0.12, Math.sin(i * 2.4) * 0.22),
  ),
)!;
const pebbleGeo = new THREE.DodecahedronGeometry(0.24).scale(1.3, 0.6, 1).translate(0, -0.42, 0);
const barkMap = paint((g, i) => {
  if (!i) {
    g.fillStyle = '#8b654a';
    g.fillRect(0, 0, 128, 128);
  }
  oval(g, (i * 47) % 128, (i * 29) % 128, 3, 20, 0.05, ['#5e4231', '#a57c58', '#735039'][i % 3]);
}, 90);
// ngói vảy cá, để xám sáng rồi nhuộm màu theo từng nhà
const roofMap = paint((g, i) => {
  if (!i) {
    g.fillStyle = '#777';
    g.fillRect(0, 0, 128, 128);
  }
  const row = (i / 6) | 0,
    x = (i % 6) * 26 + (row % 2) * 13 - 6,
    y = row * 32;
  oval(g, x, y + 14, 14, 22, 0, '#6a6a6a');
  oval(g, x, y + 10, 12, 20, 0, `hsl(0,0%,${74 + ((i * 7) % 5) * 5}%)`);
  oval(g, x - 3, y + 6, 4, 10, 0, '#fff4');
}, 30);
const lit = (o: THREE.MeshLambertMaterialParameters) => new THREE.MeshLambertMaterial(o);

// cụm lá: nhiều tấm nhỏ rải trên khối cầu méo, dưới tối trên sáng
const planes = Array.from({ length: 12 }, (_, i) => {
  const y = 1 - (i + 0.5) / 6,
    r = Math.sqrt(1 - y * y),
    a = i * 2.4,
    k = 0.5 + ((i * 5) % 4) * 0.07,
    g = new THREE.PlaneGeometry(1.05, 1.05);
  g.lookAt(new THREE.Vector3(Math.cos(a) * r, y + 0.35, Math.sin(a) * r));
  g.translate(Math.cos(a) * r * k, y * k * 0.7, Math.sin(a) * r * k);
  const n = g.attributes.normal as THREE.BufferAttribute;
  for (let j = 0; j < 4; j++) n.setXYZ(j, Math.cos(a) * r * 0.5, 0.8 + y * 0.4, Math.sin(a) * r * 0.5);
  return g;
});
const leafGeo = BufferGeometryUtils.mergeBufferGeometries(planes)!;

// thân sần, có gân xoắn và hơi vặn
const trunkGeo = new THREE.CylinderGeometry(0.25, 0.36, 1.08, 14, 4);
const rootGeo = new THREE.CylinderGeometry(0.34, 0.75, 0.7, 14, 4);
for (const g of [trunkGeo, rootGeo]) {
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      a = Math.atan2(z, x),
      flare = g === rootGeo ? Math.max(0, -y) : 0.12,
      k = 1 + 0.14 * Math.sin(a * 5 + y * 4) + flare * Math.max(0, Math.cos(a * 4));
    p.setXYZ(i, x * k + Math.sin(y * 5) * 0.03, y, z * k);
  }
  g.computeVertexNormals();
}
const branchGeo = BufferGeometryUtils.mergeBufferGeometries(
  [0, 1, 2].map((i) =>
    new THREE.CylinderGeometry(0.06, 0.14, 1.5, 6).translate(0, 0.75, 0).rotateZ(0.9).rotateY(i * 2.1),
  ),
)!;

// xương rồng: trụ có múi
function ribbed(g: THREE.BufferGeometry) {
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const k = 1 + 0.12 * Math.cos(Math.atan2(p.getZ(i), p.getX(i)) * 8);
    p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}
const stemGeo = ribbed(new THREE.CylinderGeometry(0.33, 0.33, 1.02, 32, 1));
const tipGeo = ribbed(new THREE.SphereGeometry(0.33, 32, 8, 0, Math.PI * 2, 0, Math.PI / 2));
const armGeo = BufferGeometryUtils.mergeBufferGeometries([
  ribbed(new THREE.CylinderGeometry(0.15, 0.15, 0.4, 16)).rotateZ(Math.PI / 2).translate(0.45, 0, 0),
  ribbed(new THREE.CylinderGeometry(0.16, 0.16, 0.6, 16)).translate(0.65, 0.25, 0),
  new THREE.SphereGeometry(0.16, 12, 8).translate(0.65, 0.55, 0),
])!;

// mái: khối vát (mép) và khối góc
function slope(corner: boolean) {
  const g = new THREE.BoxGeometry(1, 1, 1),
    p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++)
    if (p.getY(i) > 0 && (p.getZ(i) > 0 || (corner && p.getX(i) > 0))) p.setY(i, -0.48);
  g.computeVertexNormals();
  return g;
}
const ridgeGeo = new THREE.BoxGeometry(1, 1, 1, 1, 1, 2);
{
  const p = ridgeGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0 && p.getZ(i) !== 0) p.setY(i, -0.48);
  ridgeGeo.computeVertexNormals();
}
const frameGeo = BufferGeometryUtils.mergeBufferGeometries(
  [
    [1, 0.1, 0, 0.45],
    [1, 0.14, 0, -0.45],
    [0.1, 1, 0.45, 0],
    [0.1, 1, -0.45, 0],
    [0.05, 1, 0, 0],
    [1, 0.05, 0, 0],
    [1.24, 0.14, 0, -0.56], // bậu cửa
    [1.2, 0.12, 0, 0.56], // lanh tô
  ].map(([w, h, x, y]) => new THREE.BoxGeometry(w, h, y < -0.5 ? 1.24 : 1.1).translate(x, y, 0)).map((g, i) => (i < 6 ? g.scale(1, 1, 0.16) : g)),
)!;

function foliage(map: THREE.Texture) {
  const mat = lit({ map, alphaTest: 0.5 });
  sway(mat, 0.06, 1);
  const shadow = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 });
  return { mat, shadow };
}
// khối lá: [kiểu, sắc độ, độ đậm, độ sáng]
const LEAVES: Record<number, [Kind, number, number, number]> = {
  6: ['leaf', 0.26, 0.5, 0.38],
  18: ['needle', 0.4, 0.4, 0.28],
  19: ['broad', 0.2, 0.55, 0.42],
  20: ['blossom', 0.93, 0.65, 0.72],
};
const round = foliage(leafMap(110, 12, 6)),
  needle = foliage(leafMap(190, 17, 2)),
  broad = foliage(leafMap(55, 18, 12)),
  blossom = foliage(leafMap(150, 7, 6));
const FOLIAGE = { leaf: round, needle, broad, blossom };
const glass = new THREE.MeshBasicMaterial({ color: 0x9cc7d8, transparent: true, opacity: 0.6 });
const roofMat = lit({ map: roofMap });

const barrelGeo = new THREE.LatheGeometry(
  [[0, -0.5], [0.3, -0.5], [0.42, 0], [0.3, 0.4], [0, 0.4]].map(([a, b]) => new THREE.Vector2(a, b)),
  12,
);
const poleGeo = new THREE.CylinderGeometry(0.06, 0.09, 1.4, 6).translate(0, 0.2, 0);

const lavaMat = lavaMaterial();
const KINDS = {
  lava: [new THREE.BoxGeometry(1, 1, 1), lavaMat],
  barrel: [barrelGeo, lit({ map: barkMap })],
  pole: [poleGeo, lit({ color: 0x4a3526 })],
  lamp: [new THREE.OctahedronGeometry(0.24, 0).translate(0, 0.95, 0), glass],
  leaf: [leafGeo, round.mat],
  needle: [leafGeo, needle.mat],
  broad: [leafGeo, broad.mat],
  blossom: [leafGeo, blossom.mat],
  trunk: [trunkGeo, lit({ map: barkMap })],
  root: [rootGeo, lit({ map: barkMap })],
  ridge: [ridgeGeo, roofMat],
  reed: [reedGeo, lit({ color: 0x7fa848 })],
  pebble: [pebbleGeo, lit({ color: 0x9a948c })],
  branch: [branchGeo, lit({ map: barkMap })],
  stem: [stemGeo, lit({ color: 0x86bd62 })],
  tip: [tipGeo, lit({ color: 0x98cc72 })],
  arm: [armGeo, lit({ color: 0x86bd62 })],
  bloom: [new THREE.IcosahedronGeometry(0.14, 0), lit({ color: 0xe8668a })],
  roof: [new THREE.BoxGeometry(1, 1, 1), roofMat],
  edge: [slope(false), roofMat],
  corner: [slope(true), roofMat],
  frame: [frameGeo, lit({ color: 0x6b4630 })],
  glass: [new THREE.PlaneGeometry(0.9, 0.9), glass],
} as const;
type Kind = keyof typeof KINDS;
type Get = (x: number, y: number, z: number) => number;

/** gom các khối đặc biệt của một chunk rồi xuất thành InstancedMesh */
export function dresser(get: Get) {
  const lists = new Map<Kind, { m: THREE.Matrix4; c?: THREE.Color }[]>(),
    o = new THREE.Object3D();
  const put = (k: Kind, x: number, y: number, z: number, turn = 0, size = 1, c?: THREE.Color) => {
    o.position.set(x + 0.5, y + 0.5, z + 0.5);
    o.rotation.y = turn;
    o.scale.setScalar(size);
    o.updateMatrix();
    if (!lists.has(k)) lists.set(k, []);
    lists.get(k)!.push({ m: o.matrix.clone(), c });
  };
  const wall = (t: number) => t === 5 || t === 15 || t === 7;

  return {
    block(t: number, x: number, y: number, z: number) {
      const r = rnd(x * 3 + y, z * 7);
      if (t === LAVA) {
        const open = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]].some(
          ([a, b, c]) => !get(x + a, y + b, z + c),
        );
        if (open) put('lava', x, y, z);
      } else if (t in LEAVES) {
        const shown = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
          .some(([a, b, c]) => !get(x + a, y + b, z + c));
        if (!shown) return;
        const [kind, base, sat, lum] = LEAVES[t],
          patch = rnd(x >> 3, z >> 3),
          hue = t === 6 && patch < 0.18 ? 0.08 : base + (patch - 0.5) * 0.08; // vài cây lá thu
        put(kind, x + (r - 0.5) * 0.35, y, z + (rnd(z, y) - 0.5) * 0.35, r * 6, 0.75 + r * 0.5,
          new THREE.Color().setHSL(hue, sat, lum + r * 0.14));
      } else if (t === TRUNK) {
        put('trunk', x, y, z, r * 6);
        if (get(x, y - 1, z) !== TRUNK) put('root', x, y - 0.15, z, r * 6);
        if (get(x, y + 1, z) !== TRUNK || get(x, y + 2, z) !== TRUNK) put('branch', x, y - 0.3, z, r * 6);
      } else if (t === 11) {
        put('stem', x, y, z);
        if (get(x, y - 1, z) !== 11) put('stem', x, y - 0.6, z);
        if (get(x, y + 1, z) !== 11) {
          put('tip', x, y + 0.5, z);
          if (r < 0.4) put('bloom', x, y + 0.88, z);
        } else if (get(x, y - 1, z) === 11 && r < 0.6) put('arm', x, y, z, r * 10);
      } else if (t === 16) put('barrel', x, y, z);
      else if (t === 17) {
        put('pole', x, y, z);
        put('lamp', x, y, z);
      } else if (t === ROOF) {
        // mỗi nhà một màu ngói
        const c = new THREE.Color([0xc9663a, 0x6a78c4, 0xb5484a, 0x5f8a68][(rnd(...houseAt(x, z)) * 4) | 0]);
        if (get(x, y + 1, z) === ROOF) return put('roof', x, y, z, 0, 1, c);
        const open = (a: number, b: number) => ![ROOF, 15].includes(get(x + a, y, z + b));
        if (open(0, 1) && open(0, -1)) put('ridge', x, y, z, 0, 1, c);
        else if (open(0, 1)) put('edge', x, y, z, 0, 1, c);
        else if (open(0, -1)) put('edge', x, y, z, Math.PI, 1, c);
        else put('roof', x, y, z, 0, 1, c);
      }
    },
    /** ô trống lọt giữa tường là cửa sổ */
    air(x: number, y: number, z: number) {
      const under = get(x, y - 1, z);
      if (
        (under === 4 || under === 1) &&
        [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => get(x + a, y - 1, z + b) === 8)
      ) {
        const r = rnd(x * 4.7, z * 2.9);
        if (r < 0.5) put(r < 0.22 ? 'reed' : 'pebble', x, y, z, r * 20);
      }
      if (!wall(get(x, y - 1, z)) || !wall(get(x, y + 1, z))) return;
      const alongX = wall(get(x - 1, y, z)) && wall(get(x + 1, y, z));
      if (!alongX && !(wall(get(x, y, z - 1)) && wall(get(x, y, z + 1)))) return;
      const turn = alongX ? 0 : Math.PI / 2;
      put('frame', x, y, z, turn);
      put('glass', x, y, z, turn);
      put('glass', x, y, z, turn + Math.PI);
    },
    build(cx: number, cz: number): THREE.InstancedMesh[] {
      return [...lists].map(([kind, list]) => {
        const [shape, material] = KINDS[kind];
        const geo = (shape as THREE.BufferGeometry).clone();
        // khối cầu bao đúng chunk để three.js bỏ qua chunk ngoài tầm nhìn
        geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx * S + 8, 24, cz * S + 8), 30);
        const m = new THREE.InstancedMesh(geo, material as THREE.Material, list.length);
        list.forEach((it, i) => {
          m.setMatrixAt(i, it.m);
          if (it.c) m.setColorAt(i, it.c);
        });
        m.castShadow = kind !== 'lava' && kind !== 'glass' && kind !== 'lamp';
        m.receiveShadow = !(kind in FOLIAGE) && kind !== 'glass';
        if (kind in FOLIAGE) m.customDepthMaterial = FOLIAGE[kind as keyof typeof FOLIAGE].shadow;
        return m;
      });
    },
  };
}

const day = new THREE.Color(0x9cc7d8),
  night = new THREE.Color(0xffc45c);
export function animate(dt: number, light: number, storm: number) {
  time.value += dt;
  lavaMat.map!.offset.set(Math.sin(time.value * 0.2) * 0.2, time.value * 0.06);
  gust.value = 1 + storm * 2;
  glass.color.copy(night).lerp(day, light);
  fireflyMat.opacity = Math.max(0, 1 - light * 2 - storm) * (0.7 + 0.3 * Math.sin(time.value * 3));
  fireflies.rotation.y = time.value * 0.03;
}

const spots = new Float32Array(150 * 3).map((_, i) => (i % 3 === 1 ? Math.random() * 2.5 : (Math.random() - 0.5) * 40));
const fireflyMat = new THREE.PointsMaterial({ color: 0xe8ff7a, size: 0.12, transparent: true, depthWrite: false });
export const fireflies = new THREE.Points(
  new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(spots, 3)),
  fireflyMat,
);
fireflies.frustumCulled = false;
