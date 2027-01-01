import * as THREE from 'three';
import { play as sfx, ambient, startAudio, setVolume } from './audio';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { BufferGeometryUtils } from 'three/examples/jsm/utils/BufferGeometryUtils';

const $ = (id: string) => document.getElementById(id)!;
const base = import.meta.env.BASE_URL + 'models/';
const R = 60;
const ren = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
ren.setPixelRatio(Math.min(devicePixelRatio, 1.25));
ren.outputEncoding = THREE.sRGBEncoding;
document.body.appendChild(ren.domElement);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, 0.1, 260);
scene.background = new THREE.Color(0x9fd0f0);
scene.fog = new THREE.Fog(0x9fd0f0, 55, 160);
const sun = new THREE.DirectionalLight(0xfff0d0, 0.9);
sun.position.set(30, 50, 20);
scene.add(new THREE.HemisphereLight(0xdfeaff, 0x6d5c3c, 0.9), sun);
onresize = () => { ren.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
window.dispatchEvent(new Event('resize'));

let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const height = (x: number, z: number) => 1.6 * Math.sin(x / 11) * Math.cos(z / 13) + 0.5 * Math.sin((x + z) / 5);

// ---- đất: một lưới, màu theo đỉnh ----
const ground = new THREE.PlaneGeometry(150, 150, 150, 150).rotateX(-Math.PI / 2);
const gp = ground.attributes.position, colors = new Float32Array(gp.count * 3), c = new THREE.Color();
for (let i = 0; i < gp.count; i++) {
  const x = gp.getX(i), z = gp.getZ(i), dirt = Math.sin(x / 7 + Math.sin(z / 5)) * Math.sin(z / 9) > 0.55;
  gp.setY(i, height(x, z));
  c.setHex(dirt ? 0x8a6a45 : 0x5f9138).offsetHSL((rnd() - 0.5) * 0.02, 0, (rnd() - 0.5) * 0.07).convertSRGBToLinear().toArray(colors, i * 3);
}
ground.setAttribute('color', new THREE.BufferAttribute(colors, 3));
ground.computeVertexNormals();
scene.add(new THREE.Mesh(ground, new THREE.MeshLambertMaterial({ vertexColors: true })));

// ---- cây cỏ: InstancedMesh ----
const loader = new GLTFLoader(), dummy = new THREE.Object3D(), mat = new THREE.Matrix4();
const trunks: [number, number, number][] = [];
async function scatter(name: string, spots: [number, number, number][]) {
  const src = (await loader.loadAsync(`${base}nature/${name}.gltf`)).scene;
  src.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(src), h = box.max.y - box.min.y;
  src.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const s = o.material as THREE.MeshStandardMaterial;
    const leaf = s.transparent || s.alphaTest > 0;
    // Lambert rẻ hơn Standard rất nhiều khi có hàng nghìn lá và cỏ
    const m = new THREE.InstancedMesh(o.geometry, new THREE.MeshLambertMaterial({ map: s.map, color: s.color, vertexColors: s.vertexColors, alphaTest: leaf ? 0.5 : 0, side: leaf ? THREE.DoubleSide : THREE.FrontSide }), spots.length);
    spots.forEach(([x, z, tall], i) => {
      dummy.position.set(x, height(x, z) - (box.min.y * tall) / h, z);
      dummy.rotation.y = i * 2.4;
      dummy.scale.setScalar(tall / h);
      dummy.updateMatrix();
      m.setMatrixAt(i, mat.multiplyMatrices(dummy.matrix, o.matrixWorld));
    });
    m.frustumCulled = false;
    scene.add(m);
  });
}
const spread = (n: number, tall: number, min = 3) =>
  Array.from({ length: n }, (): [number, number, number] => {
    const a = rnd() * 6.283, d = Math.sqrt(min * min + rnd() * (R * R - min * min));
    return [Math.cos(a) * d, Math.sin(a) * d, tall * (0.75 + rnd() * 0.5)];
  });
function canvasTex(size: number, draw: (g: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  draw(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  t.encoding = THREE.sRGBEncoding;
  return t;
}
const bark = canvasTex(256, (g) => {
  g.fillStyle = '#6a4a32'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 500; i++) { g.fillStyle = i % 3 ? '#4a3220' : '#8a6a4a'; g.fillRect(rnd() * 256, rnd() * 256, 2 + rnd() * 4, 12 + rnd() * 50); }
});
bark.wrapS = bark.wrapT = THREE.RepeatWrapping;
const leaves = canvasTex(256, (g) => {
  for (let i = 0; i < 420; i++) {
    const a = rnd() * 6.283, d = Math.sqrt(rnd()) * 116;
    g.fillStyle = `hsl(${82 + rnd() * 40},55%,${22 + rnd() * 30}%)`;
    g.beginPath(); g.ellipse(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 11, 5, rnd() * 3.14, 0, 7); g.fill();
  }
});
/** ống thuôn dần theo đường cong */
function limb(points: number[][], r0: number, r1: number) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const g = new THREE.TubeGeometry(curve, 14, 1, 9), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const t = Math.floor(i / 10) / 14, o = curve.getPointAt(t), r = (r0 + (r1 - r0) * t) * (1 + 0.12 * Math.sin((i % 10) * 3.8));
    v.fromBufferAttribute(p as THREE.BufferAttribute, i).sub(o).multiplyScalar(r).add(o);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
const parts = [limb([[0, -1, 0], [0.6, 8, 0.2], [-0.5, 17, -0.3], [0.3, 27, 0]], 2.8, 0.7)];
const crown: number[][] = [[0.3, 29, 0]], hang: number[][] = [];
for (let i = 0; i < 6; i++) { // rễ nổi
  const a = i * 1.047;
  parts.push(limb([[Math.cos(a), 2.4, Math.sin(a)], [Math.cos(a) * 3.2, 0.5, Math.sin(a) * 3.2], [Math.cos(a) * 6, -0.6, Math.sin(a) * 6]], 1.1, 0.15));
}
for (let i = 0; i < 9; i++) { // 3 cành thấp để treo tổ, 6 cành cao đỡ tán
  const low = i < 3, a = low ? i * 2.09 + 0.4 : i * 2.4, y = low ? 6 + i : 13 + (i - 3) * 2.6, len = low ? 10 : 12 - (i - 3), c = Math.cos(a), n = Math.sin(a);
  const end = [c * len, y + (low ? 1 : 5), n * len];
  parts.push(limb([[0, y - 2, 0], [c * len * 0.5, y + 1.2, n * len * 0.5], end], low ? 0.9 : 0.75, 0.18));
  if (low) hang.push([c * len * 0.72, y + 0.8, n * len * 0.72]);
  crown.push(end, [end[0] * 0.65, end[1] + 2, end[2] * 0.65]);
}
const giants = Array.from({ length: 8 }, (_, i) => {
  const a = i * 0.785 + 0.3, d = i % 2 ? 19 : 42, x = Math.cos(a) * d, z = Math.sin(a) * d;
  return { x, z, y: height(x, z), turn: rnd() * 6.283, s: 0.9 + rnd() * 0.35 };
});
const wood = new THREE.InstancedMesh(BufferGeometryUtils.mergeBufferGeometries(parts), new THREE.MeshLambertMaterial({ map: bark }), giants.length);
const card = BufferGeometryUtils.mergeBufferGeometries([0, 1, 2].map((i) => new THREE.PlaneGeometry(7, 5.5).rotateX(i === 2 ? -1.57 : 0).rotateY(i * 1.57)));
const canopy = new THREE.InstancedMesh(card, new THREE.MeshLambertMaterial({ map: leaves, alphaTest: 0.5, side: THREE.DoubleSide, emissive: 0x1c2e0c }), giants.length * crown.length * 3);
let leafAt = 0;
const branches: THREE.Vector3[] = [];
const climbTrees: { m: THREE.Matrix4; x: number; z: number; s: number; turn: number }[] = [];
giants.forEach((t, n) => {
  trunks.push([t.x, t.z, 3 * t.s]);
  dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, t.turn, 0); dummy.scale.setScalar(t.s); dummy.updateMatrix();
  wood.setMatrixAt(n, dummy.matrix);
  const base4 = dummy.matrix.clone();
  climbTrees.push({ m: base4, x: t.x, z: t.z, s: t.s, turn: t.turn });
  hang.forEach(([x, y, z]) => branches.push(new THREE.Vector3(x, y - 1, z).applyMatrix4(base4)));
  crown.forEach(([x, y, z]) => {
    for (let i = 0; i < 3; i++) {
      dummy.position.set(x + (rnd() - 0.5) * 6, y + (rnd() - 0.3) * 3, z + (rnd() - 0.5) * 6).applyMatrix4(base4);
      dummy.rotation.set(0, rnd() * 6.283, 0); dummy.scale.setScalar(t.s * (0.7 + rnd() * 0.6)); dummy.updateMatrix();
      canopy.setMatrixAt(leafAt++, dummy.matrix);
    }
  });
});
dummy.rotation.set(0, 0, 0);
wood.frustumCulled = canopy.frustumCulled = false;
scene.add(wood, canopy);
for (const name of ['CommonTree_3', 'CommonTree_5', 'Pine_3']) {
  const spots = spread(16, 8, 9).filter(([x, z]) => !giants.some((g) => Math.hypot(x - g.x, z - g.z) < 11));
  spots.forEach(([x, z]) => trunks.push([x, z, 0.5]));
  scatter(name, spots);
}
const PLANTS: [string, number, number][] = [['Bush_Common', 40, 1], ['Bush_Common_Flowers', 50, 1], ['Fern_1', 80, 0.7], ['Grass_Common_Short', 900, 0.45], ['Grass_Wispy_Tall', 250, 0.7], ['Flower_3_Group', 120, 0.6], ['Flower_4_Group', 120, 0.6], ['Mushroom_Common', 30, 0.35], ['Rock_Medium_1', 30, 0.9]];
for (const [name, n, tall] of PLANTS) scatter(name, spread(n, tall));

// ---- các loại ong: hình dựng bằng code, khoảng 130 tam giác ----
type Kind = { name: string; size: number; body: number; stripe: number; dmg: number; speed: number; points: number; ground: boolean; nests: number; per: number };
const KINDS: Kind[] = ([
  ['Ong mật', 0.045, 0xf2b21b, 0x3a2508, 2, 4, 1, false, 4, 280],
  ['Ong ruồi', 0.028, 0xd9902a, 0x222222, 1, 4.5, 1, false, 3, 220],
  ['Ong vò vẽ', 0.07, 0xffdd10, 0x101010, 6, 5, 4, true, 4, 90],
  ['Ong bầu', 0.085, 0x1c1712, 0xf0a81c, 4, 3, 3, true, 3, 60],
  ['Ong bắp cày', 0.12, 0xe06a12, 0x2a1004, 12, 5.5, 10, false, 2, 40],
  ['Ong sọc xanh', 0.04, 0x35c8ff, 0x0b1a33, 2, 5, 5, false, 2, 150],
  ['Ong ngọc lục', 0.038, 0x19e08a, 0x06402c, 3, 5, 6, false, 2, 130],
  ['Ong lửa đỏ', 0.05, 0xff3b30, 0x2a0505, 5, 5, 7, true, 2, 100],
  ['Ong tím', 0.06, 0x9b4dff, 0x1c0b38, 4, 3.5, 8, false, 2, 70],
  ['Ong hồng', 0.032, 0xff7ac8, 0xffffff, 1, 4, 5, false, 2, 150],
] as const).map(([name, size, body, stripe, dmg, speed, points, ground, nests, per]) => ({ name, size, body, stripe, dmg, speed, points, ground, nests, per }));
const time = { value: 0 };
function beeGeometry(k: Kind) {
  const part = (g: THREE.BufferGeometry, color: number, wing = 0, striped = false) => {
    g = g.index ? g.toNonIndexed() : g;
    g.deleteAttribute('uv');
    const p = g.attributes.position, col = new Float32Array(p.count * 3), w = new Float32Array(p.count).fill(wing);
    for (let i = 0; i < p.count; i++) c.setHex(striped && Math.floor((p.getZ(i) + 2) * 3) % 2 ? k.stripe : color).convertSRGBToLinear().toArray(col, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('wing', new THREE.BufferAttribute(w, 1));
    return g;
  };
  const wing = (e: number) => part(new THREE.CircleGeometry(0.6, 6).rotateX(-Math.PI / 2).scale(1.3, 1, 0.6).translate(e * 0.85, 0.55, 0.1), 0xdfefff, 1);
  return BufferGeometryUtils.mergeBufferGeometries([
    part(new THREE.SphereGeometry(0.6, 8, 6).scale(1, 1, 1.5).translate(0, 0, -0.5), k.body, 0, true),
    part(new THREE.SphereGeometry(0.45, 6, 4).translate(0, 0.05, 0.75), k.stripe),
    part(new THREE.ConeGeometry(0.14, 0.5, 5).rotateX(-Math.PI / 2).translate(0, 0, -1.6), 0x111111),
    wing(-1), wing(1),
  ]).scale(k.size, k.size, k.size);
}
const beeMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
beeMat.onBeforeCompile = (s) => {
  s.uniforms.uTime = time;
  s.vertexShader = 'uniform float uTime;\nattribute float wing;\n' + s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\ntransformed.y += wing * abs(position.x) * 0.7 * sin(uTime * 60.0 + instanceMatrix[3].x * 9.0);');
};

// ---- tổ và đàn: dữ liệu phẳng, không tạo object mỗi khung hình ----
type Nest = { parts?: THREE.Object3D[]; taken?: boolean; k: number; x: number; y: number; z: number; r: number; anger: number; calm: number; food: THREE.Vector3[] };
const nests: Nest[] = [];
function tex(draw: (g: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  draw(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  t.encoding = THREE.sRGBEncoding;
  return new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide });
}
const comb = tex((g) => {
  g.fillStyle = '#d99a1e'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#6b440c'; g.lineWidth = 2;
  for (let y = 0; y < 14; y++) for (let x = 0; x < 13; x++) { g.beginPath(); for (let a = 0; a < 7; a++) g.lineTo(x * 10.4 + (y % 2) * 5.2 + 6 * Math.sin(a * 1.047), y * 9 + 6 * Math.cos(a * 1.047)); g.stroke(); }
});
const paper = tex((g) => {
  for (let y = 0; y < 128; y += 4) { g.fillStyle = `hsl(32,30%,${35 + ((y * 7) % 31)}%)`; g.fillRect(0, y, 128, 4); }
});
const holeMat = new THREE.MeshBasicMaterial({ color: 0x140c06 }), soilMat = new THREE.MeshLambertMaterial({ color: 0x6b4a2c });
const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); scene.add(o); return o; };
function makeNest(ki: number, x: number, y: number, z: number) {
  const first = scene.children.length;
  const k = KINDS[ki];
  let r = 0.6;
  if (k.ground) {
    add(new THREE.ConeGeometry(1.2, 0.55, 9, 1, true), soilMat, x, y - 0.2, z);
    add(new THREE.CircleGeometry(0.35, 10).rotateX(-Math.PI / 2), holeMat, x, y + 0.02, z);
    for (let i = -1; i <= 1; i++) add(new THREE.CircleGeometry(0.24, 12), ki === 2 ? paper : comb, x + i * 0.17, y + 0.1, z + i * 0.08);
  } else if (ki === 4) {
    const shape = [0.05, 0.35, 0.55, 0.62, 0.55, 0.38, 0.14].map((w, i) => new THREE.Vector2(w, -i * 0.25));
    add(new THREE.LatheGeometry(shape, 14), paper, x, y, z);
    add(new THREE.SphereGeometry(0.12, 8, 6), holeMat, x, y - 1.1, z + 0.4);
    y -= 0.75;
  } else {
    r = ki ? 0.4 : 0.7;
    for (let i = 0; i < (ki ? 1 : 4); i++) add(new THREE.CircleGeometry(r * (i % 3 ? 1 : 0.8), 18, Math.PI, Math.PI).scale(1, 1.6, 1), comb, x, y, z + (i - (ki ? 0 : 1.5)) * 0.16);
    add(new THREE.CylinderGeometry(0.08, 0.08, r * 2.4, 6).rotateZ(Math.PI / 2), soilMat, x, y, z);
    y -= r * 0.7;
  }
  const food = Array.from({ length: 12 }, (_, i) => {
    const a = rnd() * 6.283, d = 4 + rnd() * 12, fx = x + Math.cos(a) * d, fz = z + Math.sin(a) * d;
    return new THREE.Vector3(fx, i % 3 || k.ground ? height(fx, fz) + 0.6 : y + rnd() * 5, fz);
  });
  nests.push({ k: ki, x, y, z, r, anger: 0, calm: 0, food, parts: scene.children.slice(first) });
}
KINDS.forEach((k, ki) => {
  if (k.ground) for (let n = 0; n < k.nests; n++) { const [x, z] = spread(1, 1, 8)[0]; makeNest(ki, x, height(x, z) + 0.35, z); }
});
const treeKinds = KINDS.flatMap((k, ki) => (k.ground ? [] : Array<number>(k.nests).fill(ki)));
treeKinds.forEach((ki, i) => { const p = branches[(i * 3 + Math.floor(i / 8)) % branches.length]; makeNest(ki, p.x, p.y, p.z); });
const swarms = KINDS.map((k, ki) => {
  const own = nests.filter((n) => n.k === ki), count = own.length * k.per;
  const mesh = new THREE.InstancedMesh(beeGeometry(k), beeMat, count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const pos = new Float32Array(count * 3), vel = new Float32Array(count * 3), dead = new Float32Array(count), phase = new Float32Array(count);
  for (let i = 0; i < count; i++) { const n = own[i % own.length]; pos.set([n.x, n.y, n.z], i * 3); phase[i] = rnd() * 100; }
  return { k, own, count, mesh, pos, vel, dead, phase };
});

// ---- người chơi ----
const pos = new THREE.Vector3(0, 0, 0), keys: Record<string, number> = {};
let yaw = 0, pitch = 0.35, hp = 100, score = 0, caught = 0, hurt = 0, swing = 0, smoke = 0, suit = false, deadFor = false;
let vy = 0, air = 0, walked = 0, chirp = 3;
const jump = () => { if (hp > 0 && air <= 0.001) { vy = 6.5; air = 0.002; sfx('grass', 0.8); tone('sine', 180, 620, 0.25, 0, 40); } };
// tiếng ong tổng hợp: mỗi giọng là hai sóng răng cưa lệch nhau, có rung, gắn với một con ong ở gần
let actx: AudioContext | undefined;
const voices: { o: OscillatorNode[]; g: GainNode; p: StereoPannerNode }[] = [];
function startBuzz() {
  startAudio();
  setVolume(volume);
  if (actx) { actx.resume(); return; }
  actx = new AudioContext();
  for (let i = 0; i < 10; i++) {
    const g = actx.createGain(), p = actx.createStereoPanner(), f = actx.createBiquadFilter(), lfo = actx.createOscillator(), depth = actx.createGain();
    g.gain.value = 0;
    f.type = 'bandpass'; f.frequency.value = 500 + i * 110; f.Q.value = 0.9;
    lfo.frequency.value = 5 + i * 1.7; depth.gain.value = 9;
    lfo.connect(depth); lfo.start();
    const o = [1, 1.013].map((m) => { const osc = actx!.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 200 * m; depth.connect(osc.frequency); osc.connect(f); osc.start(); return osc; });
    f.connect(g).connect(p).connect(actx.destination);
    voices.push({ o, g, p });
  }
}
addEventListener('pointerdown', startBuzz);
addEventListener('keydown', startBuzz);
const PITCH = [230, 300, 160, 130, 100, 260, 275, 180, 120, 290];
const near: { d: number; dx: number; dz: number; k: number }[] = [];
const hero = new THREE.Group();
const mk = (g: THREE.BufferGeometry, color: number, parent: THREE.Object3D, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: new THREE.Color(color).convertSRGBToLinear() }));
  m.position.set(x, y, z); parent.add(m); return m;
};
const ball = (r: number) => new THREE.SphereGeometry(r, 14, 10), bar = (a: number, b: number, h: number) => new THREE.CylinderGeometry(a, b, h, 8);
mk(ball(0.42), 0xff8a1e, hero, 0, 0.75, 0).scale.set(1, 1.05, 0.9); // bụng phệ
const head = new THREE.Group(); head.position.y = 1.45; hero.add(head);
const skin = mk(ball(0.46), 0xffd2a6, head).material as THREE.MeshLambertMaterial;
for (const e of [-1, 1]) {
  mk(ball(e < 0 ? 0.17 : 0.12), 0xffffff, head, e * 0.17, 0.1, 0.38); // mắt lồi, to nhỏ lệch nhau
  mk(ball(0.05), 0x111111, head, e * 0.14, 0.1, e < 0 ? 0.54 : 0.5);
  mk(ball(0.1), 0xffd2a6, head, e * 0.48, 0, 0); // tai
}
mk(ball(0.11), 0xff7a6a, head, 0, -0.06, 0.46);
mk(new THREE.TorusGeometry(0.17, 0.035, 6, 14, Math.PI), 0x6a1414, head, 0, -0.18, 0.4).rotation.z = Math.PI;
const tongue = mk(new THREE.BoxGeometry(0.11, 0.18, 0.04), 0xff5a8a, head, 0.05, -0.4, 0.4);
mk(new THREE.SphereGeometry(0.48, 14, 8, 0, 6.283, 0, 1.1), 0x2e7dff, head, 0, 0.06, 0); // mũ chong chóng
const prop = new THREE.Group(); prop.position.y = 0.62; head.add(prop);
mk(new THREE.BoxGeometry(0.6, 0.02, 0.09), 0xffe020, prop);
mk(bar(0.02, 0.02, 0.14), 0xdd2222, head, 0, 0.56, 0);
const limbOf = (x: number, y: number, len: number, color: number, foot: number) => {
  const g = new THREE.Group(); g.position.set(x, y, 0); hero.add(g);
  mk(bar(0.09, 0.08, len), color, g, 0, -len / 2, 0);
  mk(ball(0.12), foot, g, 0, -len, 0.04);
  return g;
};
const legs = [limbOf(-0.18, 0.5, 0.4, 0x35507a, 0xd8362c), limbOf(0.18, 0.5, 0.4, 0x35507a, 0xd8362c)];
const arms = [limbOf(-0.48, 1.02, 0.45, 0xff8a1e, 0xffd2a6), limbOf(0.48, 1.02, 0.45, 0xff8a1e, 0xffd2a6)];
scene.add(hero);
const TOOLS = [
  { name: 'Vợt', range: 2.2, arc: 0.2, cool: 0.5, catches: true },
  { name: 'Kiếm', range: 2.8, arc: -0.3, cool: 0.6, catches: false },
  { name: 'Dao', range: 1.5, arc: 0.4, cool: 0.22, catches: false },
  { name: 'Chảo', range: 2, arc: 0, cool: 0.45, catches: false },
  { name: 'Đuốc', range: 2.2, arc: 0, cool: 0.7, catches: false },
];
const held = TOOLS.map((_, i) => {
  const g = new THREE.Group(); g.position.set(0, -0.47, 0.05); g.rotation.x = 1.57; arms[1].add(g);
  mk(bar(0.035, 0.035, i === 0 ? 0.8 : 0.3), 0x7a4a22, g, 0, i === 0 ? 0.35 : 0.1, 0);
  if (i === 0) mk(new THREE.TorusGeometry(0.28, 0.025, 6, 18), 0xffffff, g, 0, 1, 0), mk(new THREE.ConeGeometry(0.28, 0.45, 10, 3, true).rotateX(-1.57), 0xffffff, g, 0, 1, -0.22).material.wireframe = true;
  if (i === 1 || i === 2) mk(new THREE.BoxGeometry(0.09, i === 1 ? 1.1 : 0.4, 0.025), 0xdfe6ee, g, 0, i === 1 ? 0.8 : 0.45, 0), mk(new THREE.BoxGeometry(0.3, 0.05, 0.07), 0xd8a820, g, 0, 0.24, 0);
  if (i === 3) mk(bar(0.28, 0.24, 0.07), 0x33363c, g, 0, 0.52, 0).rotation.x = 1.57;
  if (i === 4) mk(ball(0.13), 0xff9a10, g, 0, 0.36, 0).material.emissive.set(0xcc4400);
  return g;
});
const puff = add(ball(1), new THREE.MeshBasicMaterial({ color: 0xcccccc, transparent: true, opacity: 0.3, depthWrite: false }), 0, 0, 0);
let tool = 0;
const equip = (i: number) => { tool = i % TOOLS.length; held.forEach((g, n) => (g.visible = n === tool)); $('tool').textContent = t2(`Đồ: ${TOOLS[tool].name}`, `Tool: ${['Net', 'Sword', 'Knife', 'Pan', 'Torch'][tool]}`); };
// ---- lồng tiếng: giọng tiếng Việt của trình duyệt, đẩy cao cho ngộ nghĩnh, kèm bong bóng chữ ----
const LINES = {
  vi: {
    hurt: ['Ái da!', 'Ối giời ơi, cái mông tui!', 'Chích đâu kỳ vậy má!', 'Mẹ ơi cứu con!', 'Mặt tui thành cái bánh bao rồi!'],
    taunt: ['Lêu lêu, chích hụt rồi nha!', 'Đông vậy mà chích hổng trúng hả?', 'Ong gì mà bay chậm như rùa!', 'Mật đâu, nộp ra đây mau!'],
    hit: ['Bốp! Trúng phóc!', 'Bay về méc mẹ đi!', 'Một em đi chầu trời!'],
    climb: ['Khỉ còn phải gọi tui bằng sư phụ!', 'Cao quá, tui run quá à!'],
    loot: ['Há há, mật của tui hết!', 'Ngọt lịm tim luôn!'],
    die: ['Tui xỉu đây, đừng ai cứu... à mà cứu đi!', 'Ong ơi tui thua rồi!'],
  },
  en: {
    hurt: ['Yeowch!', 'Not my butt!', 'Who stings there?!', 'Mommy, help!', 'My face is a balloon now!'],
    taunt: ['Na na, you missed me!', 'Is that all you got, fuzzy jellybeans?', 'My grandma flies faster!', 'Hand over the honey, tiny ones!'],
    hit: ['Bonk! Gotcha!', 'Go tell your queen!', 'Bye bye, buzzy!'],
    climb: ['Monkeys call me boss!', 'Do not look down, do not look down!'],
    loot: ['Ha ha, all mine!', 'Sweet, sweet victory!'],
    die: ['Tell my honey, I love honey!', 'Okay, you win, bees!'],
  },
};
type Lang = keyof typeof LINES;
let lang: Lang = 'vi';
try { if (localStorage.getItem('lang') === 'en') lang = 'en'; } catch { /* không có bộ nhớ */ }
const t2 = (vi: string, en: string) => (lang === 'vi' ? vi : en);
// ---- tiếng hét, cười, boing: tổng hợp bằng WebAudio ----
let screamUntil = 0;
function tone(type: OscillatorType, from: number, to: number, dur: number, at = 0, wobble = 0) {
  if (!actx || !volume) return;
  const now = actx.currentTime + at, o = actx.createOscillator(), g = actx.createGain(), lfo = actx.createOscillator(), depth = actx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, now);
  o.frequency.exponentialRampToValueAtTime(to, now + dur);
  lfo.frequency.value = 13; depth.gain.value = wobble; lfo.connect(depth).connect(o.frequency);
  g.gain.setValueAtTime(0.001, now);
  g.gain.exponentialRampToValueAtTime(volume * 0.25, now + 0.03);
  g.gain.exponentialRampToValueAtTime(0.001, now + dur);
  if (type === 'sine') o.connect(g);
  else for (const hz of [850, 1300]) { const f = actx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = 4; o.connect(f).connect(g); } // hai cộng hưởng nghe như âm "a"
  g.connect(actx.destination);
  o.start(now); lfo.start(now); o.stop(now + dur); lfo.stop(now + dur);
}
function scream(dur: number) {
  const now = performance.now();
  if (now < screamUntil) return;
  screamUntil = now + dur * 1000 + 400;
  const f = 420 + Math.random() * 260;
  tone('sawtooth', f, f * 2, dur * 0.35, 0, 35);
  tone('sawtooth', f * 2, f * 0.8, dur * 0.65, dur * 0.33, 70);
}
const laugh = () => { for (let i = 0; i < 5; i++) tone('sawtooth', 520 - i * 35, 330 - i * 20, 0.11, i * 0.15); };
let quiet = 0, bubble = 0;
function say(kind: keyof typeof LINES['vi'], force = false) {
  const now = performance.now();
  if (!force && now < quiet) return;
  quiet = now + 3500;
  const list = LINES[lang][kind], text = list[Math.floor(Math.random() * list.length)];
  $('say').textContent = text;
  $('say').hidden = false;
  clearTimeout(bubble);
  bubble = window.setTimeout(() => ($('say').hidden = true), 2000);
  if (!('speechSynthesis' in window) || !volume) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
  u.voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith(lang)) ?? null;
  u.pitch = 1.8; u.rate = 1.15; u.volume = volume;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
const taunt = () => {
  if (hp <= 0) return;
  say('taunt', true);
  laugh();
  for (const n of nests) if (Math.hypot(pos.x - n.x, pos.z - n.z) < 14) { n.anger = 1; n.calm = 0; }
};

// ---- leo cây: bám thân, đi ra cành thấp ----
type Climb = { t: (typeof climbTrees)[number]; a: number; h: number; b: number; u: number };
let climb: Climb | null = null, loot = 0, looted = 0;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const stem = new THREE.CatmullRomCurve3([V(0, -1, 0), V(0.6, 8, 0.2), V(-0.5, 17, -0.3), V(0.3, 27, 0)]);
const boughs = [0, 1, 2].map((i) => {
  const a = i * 2.09 + 0.4, y = 6 + i, x = Math.cos(a) * 10, z = Math.sin(a) * 10;
  return { a, h: y - 1, curve: new THREE.CatmullRomCurve3([V(0, y - 2, 0), V(x / 2, y + 1.2, z / 2), V(x, y + 1, z)]) };
});
const gap = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
function letGo() {
  if (!climb) return;
  climb = null;
  air = Math.max(0.01, pos.y - height(pos.x, pos.z));
  vy = 0;
}
function grab() {
  if (climb) return letGo();
  const t = climbTrees.find((q) => Math.hypot(pos.x - q.x, pos.z - q.z) < 3 * q.s + 1.8);
  if (!t || hp <= 0) return;
  const local = pos.clone().applyMatrix4(t.m.clone().invert());
  climb = { t, a: Math.atan2(local.z, local.x), h: 1, b: -1, u: 0 };
  yaw = Math.atan2(pos.x - t.x, pos.z - t.z);
  air = vy = 0;
  say('climb');
}
function toBough() {
  if (!climb) return;
  if (climb.b >= 0) { if (climb.u < 0.3) climb.b = -1; return; }
  const c = climb, i = boughs.findIndex((q) => Math.abs(q.h - c.h) < 1.5 && gap(q.a, c.a) < 1.1);
  if (i >= 0) { c.b = i; c.u = 0.25; c.h = boughs[i].h; c.a = boughs[i].a;
    const out = V(Math.cos(c.a), 0, Math.sin(c.a)).applyAxisAngle(V(0, 1, 0), c.t.turn);
    if (first) yaw = Math.atan2(-out.x, -out.z);
  }
}
function climbStep(f: number, r: number, dt: number) {
  const c = climb!;
  let p: THREE.Vector3;
  if (c.b >= 0) {
    c.u = Math.max(0.22, Math.min(0.85, c.u + f * dt * 0.22));
    p = boughs[c.b].curve.getPointAt(c.u);
    p.y += 0.9 - 0.72 * c.u;
  } else {
    c.h = Math.max(0.5, Math.min(18, c.h + f * dt * 3));
    c.a -= r * dt * 1.2;
    yaw += r * dt * 1.2;
    const k = (c.h + 1) / 28, rad = (2.8 - 2.1 * k) * 1.12 + 0.35;
    p = stem.getPointAt(k);
    p.x += Math.cos(c.a) * rad; p.z += Math.sin(c.a) * rad; p.y = c.h;
    if (c.h <= 0.5 && f < 0) { letGo(); return; }
  }
  pos.copy(p.applyMatrix4(c.t.m));
}
const reachable = () => nests.find((n) => !n.taken && Math.hypot(pos.x - n.x, pos.z - n.z) < 2.8 && Math.abs(pos.y - n.y) < 3.5);

const useNet = () => { if (!swing && hp > 0) { swing = TOOLS[tool].cool; sfx(tool === 1 || tool === 2 ? 'mine' : 'wood', 0.5); } };
const applyLang = () => {
  document.documentElement.lang = lang;
  document.title = t2('Bắt Ong', 'Bee Catcher');
  const text: Record<string, [string, string]> = {
    help: ['WASD đi · Shift chạy · Space nhảy · F đánh · 1–5 đổi đồ · C trèo · T trêu ong · giữ R lấy tổ · P đổi góc nhìn · Q khói · E bảo hộ', 'WASD move · Shift run · Space jump · F attack · 1–5 tools · C climb · T taunt · hold R loot · P view · Q smoke · E suit'],
    jump: ['Nhảy', 'Jump'], net: ['Đánh', 'Attack'], climb: ['Trèo', 'Climb'], bough: ['Cành', 'Branch'], loot: ['Lấy tổ', 'Loot'], taunt: ['Trêu', 'Taunt'], view: ['Góc nhìn', 'View'], smoke: ['Khói', 'Smoke'], suit: ['Bảo hộ', 'Suit'],
    dead: ['Bạn đã bị ong chích quá nhiều', 'The bees got you'], again: ['Chơi lại', 'Play again'],
  };
  for (const id in text) $(id).textContent = t2(...text[id]);
  $('lang').textContent = t2('🌐 English', '🌐 Tiếng Việt');
  equip(tool);
};
applyLang();
$('lang').onclick = () => {
  lang = lang === 'vi' ? 'en' : 'vi';
  try { localStorage.setItem('lang', lang); } catch { /* bỏ qua */ }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  applyLang();
  say('taunt', true);
};
$('tool').onclick = () => equip(tool + 1);
let volume = 0.8, zoom = 7, first = false;
const toggleView = () => {
  first = !first;
  if (!first) pitch = Math.max(-0.6, Math.min(1.2, pitch));
  head.visible = !first;
  hero.children[0].visible = !first; // giấu bụng để khỏi che mắt
  $('cross').hidden = !first;
};
$('vol').oninput = (e) => { volume = +(e.target as HTMLInputElement).value / 100; setVolume(volume); };
addEventListener('wheel', (e) => (zoom = Math.max(3, Math.min(20, zoom + e.deltaY * 0.01))));
const useSmoke = () => { if (smoke <= 0 && hp > 0) smoke = 8; sfx('splash', 0.5); };
const useSuit = () => { suit = !suit; };
const restart = () => location.reload();
$('net').onclick = useNet; $('smoke').onclick = useSmoke; $('suit').onclick = useSuit; $('again').onclick = restart; $('climb').onclick = grab; $('bough').onclick = toBough; $('taunt').onclick = taunt; $('view').onclick = toggleView;
$('loot').onpointerdown = () => (keys.KeyR = 1); $('loot').onpointerup = $('loot').onpointerleave = () => (keys.KeyR = 0); $('jump').onclick = jump;
onkeydown = (e) => { keys[e.code] = 1; if (e.repeat) return; if (e.code === 'Space') { e.preventDefault(); if (climb) letGo(); else jump(); } if (e.code === 'KeyC') grab(); if (e.code === 'KeyV') toBough(); if (e.code === 'KeyT') taunt(); if (e.code === 'KeyP') toggleView(); if (e.code === 'KeyF') useNet(); if (/^Digit[1-5]$/.test(e.code)) equip(+e.code[5] - 1); if (e.code === 'KeyQ') useSmoke(); if (e.code === 'KeyE') useSuit(); };
onkeyup = (e) => (keys[e.code] = 0);
onblur = () => Object.keys(keys).forEach((k) => (keys[k] = 0));
const el = ren.domElement;
el.style.touchAction = 'none';
el.onpointerdown = (e) => el.setPointerCapture(e.pointerId);
el.onpointermove = (e) => { if (el.hasPointerCapture(e.pointerId)) { yaw -= e.movementX * 0.005; pitch = Math.max(first ? -1.45 : -0.6, Math.min(first ? 1.45 : 1.2, pitch + e.movementY * 0.004)); } };
document.querySelectorAll<HTMLElement>('[data-k]').forEach((b) => { b.onpointerdown = () => (keys[b.dataset.k!] = 1); b.onpointerup = b.onpointerleave = b.onpointercancel = () => (keys[b.dataset.k!] = 0); });

let last = performance.now(), frames = 0, fpsAt = last, fps = 0;
ren.setAnimationLoop((now: number) => {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  time.value = now / 1000;
  const alive = hp > 0;
  const f = alive ? (keys.KeyW || 0) - (keys.KeyS || 0) : 0, r = alive ? (keys.KeyD || 0) - (keys.KeyA || 0) : 0;
  const run = !suit && !!(keys.ShiftLeft || keys.ShiftRight), moving = !!(f || r);
  if (climb) climbStep(f, r, dt);
  else if (moving) {
    const s = ((run ? 7 : suit ? 2.8 : 4) * dt) / Math.hypot(f, r);
    const dx = (-Math.sin(yaw) * f + Math.cos(yaw) * r) * s, dz = (-Math.cos(yaw) * f - Math.sin(yaw) * r) * s;
    const free = (x: number, z: number) => Math.hypot(x, z) < R && !trunks.some((t) => { const d = Math.hypot(x - t[0], z - t[1]); return d < t[2] && d < Math.hypot(pos.x - t[0], pos.z - t[1]); });
    if (free(pos.x + dx, pos.z)) pos.x += dx;
    if (free(pos.x, pos.z + dz)) pos.z += dz;
    hero.rotation.y = Math.atan2(dx, dz);
  }
  if (!climb && air > 0) {
    vy -= 18 * dt;
    air += vy * dt;
    if (vy < -10) scream(1.4);
    if (air <= 0) { if (vy < -14) { hp = Math.max(0, hp + (vy + 14) * 4); say('hurt', true); } air = 0; vy = 0; sfx('dig', 0.5); }
  }
  if (!climb) pos.y = height(pos.x, pos.z) + air;
  if (moving && !climb && !air && (walked += dt * (run ? 7 : 4)) > (run ? 2.3 : 1.6)) { walked = 0; sfx('grass', run ? 0.7 : 0.4); }
  if ((chirp -= dt) < 0) { chirp = 2 + Math.random() * 6; sfx('bird', 0.25, Math.random() * 2 - 1); }
  ambient('wind', 0.12);
  near.length = 0;
  swing = Math.max(0, swing - dt);
  smoke -= dt;
  hurt -= dt;
  if (first && alive) hero.rotation.y = yaw + Math.PI; // đánh theo hướng đang nhìn
  const face = hero.rotation.y, fx = Math.sin(face), fz = Math.cos(face);
  hero.position.copy(pos);
  const step = moving && !air ? Math.sin(time.value * (run ? 15 : 10)) : 0, act = swing ? swing / TOOLS[tool].cool : 0, puffed = 1 - hp / 100;
  legs.forEach((l, i) => (l.rotation.x = air ? -0.7 : step * (i ? -0.9 : 0.9)));
  arms[0].rotation.x = air ? -2.6 : step * -0.8;
  arms[1].rotation.x = act ? -2.4 + (1 - act) * 2.4 : -0.5 + step * 0.4;
  arms[1].rotation.y = act ? (act - 0.5) * 1.6 : 0;
  if (first && !climb) { // giơ tay lên trong tầm mắt
    arms[1].rotation.x = act ? -2.6 + (1 - act) * 1.8 : -1.55 + step * 0.08;
    arms[0].rotation.x = -1.2 + step * 0.15;
  }
  head.scale.setScalar(1 + puffed * 0.45); // bị chích càng nhiều, đầu càng sưng
  skin.color.setHex(0xffd2a6).lerp(c.setHex(0xe0303a), puffed).convertSRGBToLinear();
  head.rotation.z = Math.sin(time.value * 2) * 0.08;
  tongue.rotation.x = Math.sin(time.value * 9) * 0.4;
  prop.rotation.y += dt * (moving ? 20 : 5);
  hero.rotation.x += ((alive ? 0 : -1.45) - hero.rotation.x) * Math.min(1, dt * 6);
  if (climb) {
    if (climb.b < 0) hero.rotation.y = Math.atan2(climb.t.x - pos.x, climb.t.z - pos.z);
    const grip = Math.sin((climb.h + climb.u * 20) * 5);
    if (climb.b < 0) { arms.forEach((m, i) => (m.rotation.x = -2.6 + grip * (i ? -0.5 : 0.5))); legs.forEach((l, i) => (l.rotation.x = -0.6 + grip * (i ? 0.5 : -0.5))); }
  }
  const prize = alive ? reachable() : undefined;
  loot = prize && keys.KeyR ? loot + dt : 0;
  if (prize && loot > 2) {
    prize.taken = true; prize.anger = 1; prize.calm = 0; loot = 0; looted++;
    score += KINDS[prize.k].points * 25;
    prize.parts?.forEach((o) => (o.visible = false));
    say('loot', true);
  }
  $('tip').textContent = prize ? (loot ? t2('Đang gỡ tổ…', 'Looting…') + ` ${Math.round(loot * 50)}%` : t2('Giữ R để lấy tổ', 'Hold R to loot the nest')) : climb ? (climb.b < 0 ? t2('W/S leo · A/D vòng quanh · V ra cành · Space nhảy xuống', 'W/S climb · A/D circle · V onto branch · Space jump off') : t2('W/S đi trên cành · V về thân', 'W/S walk the branch · V back to trunk')) : climbTrees.some((q) => Math.hypot(pos.x - q.x, pos.z - q.z) < 3 * q.s + 1.8) ? t2('Bấm C để trèo cây', 'Press C to climb') : '';
  puff.visible = smoke > 5;
  puff.position.set(pos.x + fx * 2, pos.y + 1, pos.z + fz * 2);
  puff.scale.setScalar(1 + (8 - smoke) * 1.4);
  for (const n of nests) {
    const d = Math.hypot(pos.x - n.x, pos.z - n.z);
    if (smoke > 5 && d < 7) n.calm = 12;
    n.calm -= dt;
    const near = alive && n.calm <= 0 && d < (run ? 10 : 5);
    n.anger = n.calm > 0 ? 0 : n.taken && n.anger > 0.5 && d < 18 ? 1 : Math.max(0, Math.min(1, n.anger + (near ? dt : -dt * 0.15)));
  }
  let angry = 0, shown = 0;
  for (const s of swarms) {
    const { pos: p, vel: v, dead, phase, own, k } = s, arr = s.mesh.instanceMatrix.array as Float32Array;
    let drawn = 0;
    for (let i = 0; i < s.count; i++) {
      const n = own[i % own.length], j = i * 3;
      if (dead[i] > 0) { if ((dead[i] -= dt) <= 0) { p[j] = n.x; p[j + 1] = n.y; p[j + 2] = n.z; } continue; }
      if (Math.abs(n.x - pos.x) + Math.abs(n.z - pos.z) > 70) continue; // tổ ở xa: khỏi tính, khỏi vẽ
      // một phần đàn đuổi theo khi tổ bị chọc giận, và bỏ cuộc nếu người chơi chạy xa
      const chase = alive && n.anger > (i % 10) / 10 + 0.05 && Math.hypot(pos.x - n.x, pos.z - n.z) < 18;
      const t = time.value * (0.6 + (i % 7) * 0.12) + phase[i], role = i % 20;
      let tx: number, ty: number, tz: number, crawl = false;
      if (chase) {
        tx = pos.x + Math.cos(t * 2) * 0.5; ty = pos.y + 1.1 + Math.sin(t * 3.1) * 0.6; tz = pos.z + Math.sin(t * 2.3) * 0.5;
      } else if (role < 8) { // bò trên tổ
        const a = phase[i] + Math.sin(t * 0.3) * 1.5, b = ((i * 0.618) % 1) * 2 - 1, rr = n.r * Math.sqrt(1 - b * b * 0.7);
        tx = n.x + Math.cos(a) * rr; ty = n.y + b * n.r + Math.sin(t * 0.7) * 0.05; tz = n.z + Math.sin(a) * rr * 0.7;
        crawl = true;
      } else if (role < 18) { // đi kiếm ăn: tổ -> hoa hoặc tán cây -> tổ
        const fd = n.food[i % 12], span = n.food[i % 12].distanceTo(pos)* 0 + 5 + (i % 9);
        const q = ((t / span) % 2 + 2) % 2, u = Math.max(0, Math.min(1, (q < 1 ? q : 2 - q) * 1.3 - 0.15));
        tx = n.x + (fd.x - n.x) * u + Math.sin(t * 3) * 0.4; ty = n.y + (fd.y - n.y) * u + Math.sin(u * Math.PI) * 1.5 + Math.sin(t * 5) * 0.2; tz = n.z + (fd.z - n.z) * u + Math.cos(t * 2.6) * 0.4;
      } else { // lính canh lượn rộng
        const rr = 2 + (i % 5);
        tx = n.x + Math.cos(t * 0.8) * rr; ty = n.y + Math.sin(t * 1.3) * 1.5; tz = n.z + Math.sin(t * 0.8) * rr;
      }
      let dx = tx - p[j], dy = ty - p[j + 1], dz = tz - p[j + 2];
      const dist = Math.hypot(dx, dy, dz) || 1, want = (chase ? k.speed : crawl ? Math.min(k.speed, dist * 2) * 0.5 : k.speed * 0.7) / Math.max(dist, 0.5), turn = Math.min(1, dt * 4);
      v[j] += (dx * want - v[j]) * turn; v[j + 1] += (dy * want - v[j + 1]) * turn; v[j + 2] += (dz * want - v[j + 2]) * turn;
      p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt;
      if (chase) angry++;
      const ex = p[j] - pos.x, ez = p[j + 2] - pos.z, d2 = ex * ex + ez * ez + (p[j + 1] - pos.y - 1.5) ** 2;
      if (d2 < 49 && (near.length < 10 || d2 < near[9].d)) {
        near.push({ d: d2, dx: ex, dz: ez, k: KINDS.indexOf(k) });
        near.sort((a, b) => a.d - b.d);
        near.length = Math.min(near.length, 10);
      }
      dx = p[j] - pos.x; dz = p[j + 2] - pos.z; dy = p[j + 1] - pos.y - 1.1;
      const flat = Math.hypot(dx, dz);
      const w = TOOLS[tool];
      if (swing && flat < w.range && Math.abs(dy) < 1.2 && dx * fx + dz * fz > w.arc * flat) {
        dead[i] = 30; caught++; say('hit'); if (w.catches) score += k.points; else n.anger = 1;
        if (tool === 4) n.calm = 8;
        continue;
      }
      if (chase && hurt <= 0 && flat < 0.5 && Math.abs(dy) < 0.9) {
        hp = Math.max(0, hp - k.dmg * (suit ? 0.2 : 1));
        hurt = 0.35;
        sfx('dig', 0.9);
        say('hurt');
        scream(k.dmg > 4 ? 0.9 : 0.4);
        if (k.name === 'Ong mật') dead[i] = 30; // ong mật chích xong thì chết
      }
      // ghi thẳng ma trận: xoay theo hướng bay
      const len = Math.hypot(v[j], v[j + 2]) || 1, sin = v[j] / len, cos = v[j + 2] / len, m = drawn++ * 16;
      arr[m] = cos; arr[m + 1] = 0; arr[m + 2] = -sin; arr[m + 3] = 0;
      arr[m + 4] = 0; arr[m + 5] = 1; arr[m + 6] = 0; arr[m + 7] = 0;
      arr[m + 8] = sin; arr[m + 9] = 0; arr[m + 10] = cos; arr[m + 11] = 0;
      arr[m + 12] = p[j]; arr[m + 13] = p[j + 1]; arr[m + 14] = p[j + 2]; arr[m + 15] = 1;
    }
    s.mesh.count = drawn;
    s.mesh.instanceMatrix.needsUpdate = true;
    shown += drawn;
  }
  if (actx) voices.forEach((vo, i) => {
    const b = near[i], at = actx!.currentTime;
    vo.g.gain.setTargetAtTime(b && hp > 0 ? volume * 0.055 * (1 - Math.sqrt(b.d) / 7) * (angry ? 1.6 : 1) : 0, at, 0.08);
    if (!b) return;
    vo.p.pan.setTargetAtTime(Math.max(-1, Math.min(1, (b.dx * Math.cos(yaw) - b.dz * Math.sin(yaw)) / 3)), at, 0.08);
    vo.o.forEach((o, m) => o.frequency.setTargetAtTime(PITCH[b.k] * (1 + m * 0.013) * (angry ? 1.15 : 1) * (1 + Math.sin(time.value * 3 + i) * 0.05), at, 0.05));
  });
  if (alive && !angry) hp = Math.min(100, hp + dt);
  if (hp <= 0 && !deadFor) { deadFor = true; $('over').hidden = false; letGo(); say('die', true); screamUntil = 0; scream(2.2); }
  cam.position.set(pos.x + Math.sin(yaw) * Math.cos(pitch) * zoom, pos.y + 1.5 + Math.sin(pitch) * zoom, pos.z + Math.cos(yaw) * Math.cos(pitch) * zoom);
  cam.position.y = Math.max(cam.position.y, height(cam.position.x, cam.position.z) + 0.5);
  cam.lookAt(pos.x, pos.y + 1.6 + Math.max(0, -pitch) * 14, pos.z);
  if (first) {
    cam.position.set(pos.x, pos.y + 1.6, pos.z);
    cam.rotation.set(-pitch, yaw, 0, 'YXZ');
  }
  ren.render(scene, cam);
  if (++frames && now - fpsAt > 500) { fps = Math.round((frames * 1000) / (now - fpsAt)); frames = 0; fpsAt = now; }
  $('hud').textContent = `❤ ${Math.ceil(hp)}  ·  ${t2('Hạ/bắt', 'Caught')} ${caught} (${score} ${t2('điểm', 'pts')})  ·  ${looted} ${t2('tổ', 'nests')}  ·  ${t2('Đang đuổi', 'Chasing')} ${angry}  ·  ${shown} ${t2('ong', 'bees')}  ·  ${fps} FPS${suit ? t2('  ·  Đang mặc đồ bảo hộ', '  ·  Suit on') : ''}`;
});
