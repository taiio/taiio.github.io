import * as THREE from 'three';
import { GLTFLoader, GLTF } from 'three/examples/jsm/loaders/GLTFLoader';
import './style.css';
import { play, ambient, startAudio, setVolume } from './audio';

const $ = (id: string) => document.getElementById(id)!;
const R = 42, // bán kính bản đồ
  base = import.meta.env.BASE_URL + 'models/';
const col = (c: number) => new THREE.Color(c).convertSRGBToLinear();
const lit = (c: number) => new THREE.MeshLambertMaterial({ color: col(c) });
const ren = new THREE.WebGLRenderer({ antialias: true }),
  scene = new THREE.Scene(),
  cam = new THREE.PerspectiveCamera(68, 1, 0.1, 500);
ren.outputEncoding = THREE.sRGBEncoding;
ren.setPixelRatio(Math.min(devicePixelRatio, 1.5));
ren.shadowMap.enabled = true;
ren.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(ren.domElement);
onresize = () => {
  ren.setSize(innerWidth, innerHeight);
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
};
window.dispatchEvent(new Event('resize'));
const sky = new THREE.Color(),
  fog = new THREE.Fog(0, 45, 120);
scene.background = sky;
scene.fog = fog;
const amb = new THREE.HemisphereLight(0xcfe0ff, 0x6d5c3c, 0.7),
  sun = new THREE.DirectionalLight(0xfff0d0, 0.9);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, far: 200 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.05;
scene.add(amb, sun);

// ---- mặt đất: vẽ tay một tấm cho cả bản đồ nên không lặp, đường chuyển mềm ----
const cv = document.createElement('canvas');
cv.width = cv.height = 2048;
const g = cv.getContext('2d')!,
  px = (v: number) => (v / (2 * R + 16) + 0.5) * 2048;
let seed = 3;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const dab = (x: number, y: number, a: number, b: number, c: string) => {
  g.fillStyle = c;
  g.beginPath();
  g.ellipse(x, y, a, b, rand() * 3, 0, 7);
  g.fill();
};
g.fillStyle = '#6fa043';
g.fillRect(0, 0, 2048, 2048);
for (let i = 0; i < 9000; i++)
  dab(rand() * 2048, rand() * 2048, 8 + rand() * 30, 5 + rand() * 12, `hsla(${78 + rand() * 35},45%,${32 + rand() * 24}%,.45)`);
const path = (x0: number, z0: number, x1: number, z1: number) => {
  for (let i = 0; i < 260; i++) {
    const t = i / 260,
      x = px(x0 + (x1 - x0) * t + (rand() - 0.5) * 2.2),
      y = px(z0 + (z1 - z0) * t + (rand() - 0.5) * 2.2);
    dab(x, y, 22, 18, 'rgba(160,122,78,.5)');
    if (i % 3 === 0) dab(x, y, 9, 7, `hsl(35,14%,${52 + rand() * 20}%)`);
  }
};
[[0, -13, 0, 22], [-18, -6, 18, -6], [-18, 12, 18, 12]].forEach(([a, b, c, d]) => path(a, b, c, d));
g.fillStyle = '#6b4a30';
g.fillRect(px(6), px(-1), px(18) - px(6), px(8) - px(-1));
for (let i = 0; i < 900; i++)
  dab(px(6 + rand() * 12), px(-1 + rand() * 9), 9, 4, rand() < 0.5 ? '#4f3522' : '#86613f');
const tex = new THREE.CanvasTexture(cv);
tex.encoding = THREE.sRGBEncoding;
tex.anisotropy = 8;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(2 * R + 16, 2 * R + 16).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: tex }));
ground.receiveShadow = true;
scene.add(ground);

// ---- va chạm ----
const circles: [number, number, number][] = [],
  walls: { x0: number; x1: number; z0: number; z1: number; y0: number; y1: number }[] = [];
const floor = (x: number, z: number) => hill(x, z);
const blocked = (x: number, z: number, y: number) =>
  Math.hypot(x, z) > R ||
  circles.some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r + 0.3) ||
  walls.some((w) => x > w.x0 - 0.3 && x < w.x1 + 0.3 && z > w.z0 - 0.3 && z < w.z1 + 0.3 && y + 1.7 > w.y0 && y + 0.5 < w.y1) ||
  (Math.abs(x - streamX(z)) < 1.8 && Math.abs(z + 6) > 1.1) ||
  (shut && Math.abs(x) < 1.1 && Math.abs(z + 14) < 0.45);
const door = new THREE.Group();
door.position.set(-0.5, 0, -14);
scene.add(door);
let shut = false,
  wasNight = false;

// ---- asset: Quaternius (làng), low-poly (cây, đá), KayKit (nhân vật) ----
const loader = new GLTFLoader();
const cache = new Map<string, Promise<GLTF>>();
const load = (url: string) => cache.get(url) ?? cache.set(url, loader.loadAsync(base + url)).get(url)!;
const shade = (o: THREE.Object3D) => o.traverse((m) => (m.castShadow = m.receiveShadow = true));
/** mảnh ghép làng (Quaternius), lưới 2 m, tường cao 3 m */
async function part(parent: THREE.Object3D, name: string, x: number, y: number, z: number, turn = 0) {
  const o = (await load(`village/${name}.gltf`)).scene.clone();
  o.position.set(x, y, z);
  o.rotation.y = turn;
  shade(o);
  parent.add(o);
}
/** nhãn nổi để chọn mẫu */
function label(text: string, x: number, y: number, z: number) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 48;
  const t = c.getContext('2d')!;
  t.fillStyle = 'rgba(0,0,0,.6)';
  t.fillRect(0, 0, 256, 48);
  t.fillStyle = '#fff';
  t.font = '24px sans-serif';
  t.textAlign = 'center';
  t.fillText(text, 128, 32);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c) }));
  sp.position.set(x, y, z);
  sp.scale.set(3.2, 0.6, 1);
  scene.add(sp);
  return sp;
}
/** w, d: số ô 2 m; turn là bội của PI/2, mặt tiền hướng +z trước khi xoay */
type House = {
  name: string; x: number; z: number; turn: number; w: number; d: number; floors: number;
  brick: boolean; door: string; win: 'Wide_Round' | 'Wide_Flat' | 'Thin_Round';
  tower?: boolean; shutters?: boolean; balcony?: boolean; vine?: string; open?: boolean;
};
const rects: [number, number, number, number][] = [];
function house(c: House) {
  const { x, z, turn, w, d, floors } = c;
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = turn;
  scene.add(g);
  const shape = c.door.endsWith('Flat') ? 'Flat' : 'Round';
  for (let f = 0; f < floors; f++) {
    const y = f * 3,
      kind = c.brick && !f ? 'UnevenBrick' : 'Plaster';
    const sides: [number, number, number, number][] = [[w, 0, d, 0], [w, 0, -d, Math.PI], [d, -w, 0, -Math.PI / 2], [d, w, 0, Math.PI / 2]];
    sides.forEach(([n, cx, cz, a], side) => {
      for (let i = 0; i < n; i++) {
        const o = (i - (n - 1) / 2) * 2,
          px = cx + o * Math.cos(a),
          pz = cz - o * Math.sin(a),
          isDoor = !f && side === 0 && i === Math.floor(n / 2),
          isWin = !isDoor && (side === 0 || (i + f) % 2 === 1);
        part(g, isDoor ? `Wall_${kind}_Door_${shape}` : isWin ? `Wall_${kind}_Window_${c.win}` : f ? 'Wall_Plaster_WoodGrid' : `Wall_${kind}_Straight`, px, y, pz, a);
        if (isWin) part(g, `Window_${c.win}1`, px, y, pz, a);
        if (isWin && c.shutters) part(g, 'WindowShutters_Wide_Flat_Open', px, y, pz, a);
        if (isDoor && !c.open) part(g, c.door, px - 0.5, y, pz, a);
        if (side === 0 && f === 1 && c.balcony) part(g, 'Balcony_Simple_Straight', px, y, pz, a);
        if (side === 0 && !f && !isDoor && c.vine) part(g, c.vine, px, y + 2.6, pz + 0.12, a);
      }
    });
    for (const cx of [-w, w]) for (const cz of [-d, d]) part(g, 'Corner_Exterior_Wood', cx, y, cz);
  }
  for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) part(g, 'Floor_WoodDark', 2 * i - w + 1, 0.03, 2 * j - d + 1);
  const top = floors * 3;
  if (c.tower) part(g, 'Roof_Tower_RoundTiles', 0, top, 0);
  else {
    part(g, `Roof_RoundTiles_${2 * w}x${2 * d}`, 0, top, 0);
    part(g, `Roof_Front_Brick${2 * w}`, 0, top, d);
    part(g, `Roof_Front_Brick${2 * w}`, 0, top, -d, Math.PI);
    part(g, 'Prop_Chimney', w / 2, top + 1.2, -1);
  }
  const side = Math.abs(Math.sin(turn)) > 0.5,
    hw = side ? d : w,
    hd = side ? w : d;
  rects.push([x, z, hw, hd]);
  label(c.name, x, top + 6.5, z);
  const wall = (x0: number, x1: number, z0: number, z1: number) => walls.push({ x0, x1, z0, z1, y0: 0, y1: top });
  if (!c.open) return wall(x - hw, x + hw, z - hd, z + hd);
  wall(x - w, x + w, z - d - 0.1, z - d + 0.1);
  for (const e of [-1, 1]) {
    wall(x + e * w - 0.1, x + e * w + 0.1, z - d, z + d);
    wall(x + (e < 0 ? -w : 0.65), x + (e < 0 ? -0.65 : w), z + d - 0.2, z + d + 0.1);
  }
}
const H = Math.PI / 2;
const HOUSES: House[] = [
  { name: 'Nhà 1 · Nhà chính', x: 0, z: -18, turn: 0, w: 3, d: 4, floors: 2, brick: true, door: 'Door_1_Round', win: 'Wide_Round', open: true },
  { name: 'Nhà 2 · Nhà nhỏ', x: -12, z: -15, turn: 0, w: 2, d: 3, floors: 1, brick: false, door: 'Door_2_Flat', win: 'Wide_Flat', shutters: true },
  { name: 'Nhà 3 · Ban công', x: 12, z: -15, turn: 0, w: 3, d: 3, floors: 2, brick: true, door: 'Door_4_Round', win: 'Thin_Round', balcony: true },
  { name: 'Nhà 4 · Nhà dài', x: -18, z: 3, turn: H, w: 3, d: 5, floors: 1, brick: true, door: 'Door_8_Flat', win: 'Wide_Flat', vine: 'Prop_Vine2' },
  { name: 'Nhà 5 · Tháp', x: -15, z: 20, turn: H, w: 2, d: 2, floors: 3, brick: true, door: 'Door_1_Round', win: 'Thin_Round', tower: true },
  { name: 'Nhà 6 · Dinh thự', x: 13, z: 21, turn: -H, w: 4, d: 4, floors: 2, brick: false, door: 'Door_4_Round', win: 'Wide_Round', balcony: true, vine: 'Prop_Vine4' },
  { name: 'Nhà 7 · Nhà hẹp', x: 24, z: -12, turn: -H, w: 2, d: 4, floors: 2, brick: false, door: 'Door_2_Flat', win: 'Wide_Flat', shutters: true },
];
HOUSES.forEach(house);

// ---- suối, cầu, đồi, núi, thác ----
const streamX = (z: number) => 34 + 2.5 * Math.sin(z / 9);
const hill = (x: number, z: number) => 5 * Math.max(0, 1 - ((x + 27) ** 2 + (z + 22) ** 2) / 121) ** 2;
const wc = document.createElement('canvas');
wc.width = wc.height = 128;
const w2 = wc.getContext('2d')!;
w2.fillStyle = '#3f8fc0';
w2.fillRect(0, 0, 128, 128);
w2.fillStyle = 'rgba(220,245,255,.55)';
for (let i = 0; i < 60; i++) w2.fillRect((i * 47) % 128, (i * 29) % 128, 2, 10 + (i % 5) * 3);
const water = new THREE.CanvasTexture(wc);
water.wrapS = water.wrapT = THREE.RepeatWrapping;
water.encoding = THREE.sRGBEncoding;
const waterMat = new THREE.MeshLambertMaterial({ map: water, transparent: true, opacity: 0.88 });
const ribbon = (half: number, y: number, mat: THREE.Material) => {
  const g = new THREE.PlaneGeometry(half * 2, 104, 1, 80).rotateX(-Math.PI / 2),
    p = g.attributes.position,
    uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    p.setX(i, p.getX(i) + streamX(p.getZ(i)));
    uv.setY(i, uv.getY(i) * 24);
  }
  scene.add(new THREE.Mesh(g, mat));
};
ribbon(2.4, 0.02, lit(0x8a7d62));
ribbon(1.8, 0.05, waterMat);
scene.children[scene.children.length - 2].position.y = 0.02;
scene.children[scene.children.length - 1].position.y = 0.05;
const fall3 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 11), waterMat);
fall3.position.set(streamX(-52), 5.5, -52);
scene.add(fall3);
for (let i = -3; i <= 3; i++) {
  const plank = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.14, 2.4), lit(0x8a5c38));
  plank.position.set(streamX(-6) + i * 0.82, 0.14, -6);
  scene.add(plank);
}
const hg = new THREE.PlaneGeometry(22, 22, 32, 32).rotateX(-Math.PI / 2);
for (let i = 0, p = hg.attributes.position; i < p.count; i++) p.setY(i, hill(p.getX(i) - 27, p.getZ(i) - 22) - 0.03);
hg.computeVertexNormals();
const hm = new THREE.Mesh(hg, lit(0x6fa043));
hm.position.set(-27, 0, -22);
hm.receiveShadow = true;
scene.add(hm);
const mg = new THREE.RingGeometry(50, 100, 120, 10).rotateX(-Math.PI / 2).toNonIndexed(),
  mp = mg.attributes.position,
  mc = new Float32Array(mp.count * 3);
for (let i = 0; i < mp.count; i++) {
  const x = mp.getX(i),
    z = mp.getZ(i),
    a = Math.atan2(z, x),
    t = Math.sin((Math.PI * (Math.hypot(x, z) - 50)) / 50),
    y = Math.max(0, t) * (13 + 7 * Math.sin(a * 7) + 4 * Math.sin(a * 17 + x * 0.2));
  mp.setY(i, y - 0.1);
  col(y > 17 ? 0xeef2f5 : y > 10 ? 0x7d7a70 : 0x55803a).toArray(mc, i * 3);
}
mg.setAttribute('color', new THREE.BufferAttribute(mc, 3));
mg.computeVertexNormals();
scene.add(new THREE.Mesh(mg, new THREE.MeshLambertMaterial({ vertexColors: true })));

// ---- NPC và thú để chọn mẫu ----
type Npc = { o: THREE.Object3D; mix: THREE.AnimationMixer; tag: THREE.Sprite };
const npcs: Npc[] = [];
async function npc(file: string, name: string, x: number, z: number, height: number) {
  const gl = await load(`${file}.glb`),
    o = gl.scene;
  o.updateMatrixWorld(true);
  let lo = Infinity,
    hi = -Infinity;
  const v = new THREE.Vector3();
  o.traverse((m) => {
    m.castShadow = true;
    m.frustumCulled = false;
    if (m instanceof THREE.Bone) {
      m.getWorldPosition(v);
      lo = Math.min(lo, v.y);
      hi = Math.max(hi, v.y);
    }
  });
  if (file.startsWith('char/')) o.traverse((m) => /Knife|Crossbow|Throwable|Sword|Axe|Shield|Mug/.test(m.name) && (m.visible = false));
  const k = height / ((hi - lo) * 1.1);
  o.scale.multiplyScalar(k);
  o.position.set(x, -lo * k, z);
  scene.add(o);
  const mix = new THREE.AnimationMixer(o),
    clip = gl.animations.find((c) => /idle$/i.test(c.name)) ?? gl.animations.find((c) => /idle/i.test(c.name)) ?? gl.animations[0];
  if (clip) mix.clipAction(clip).play();
  npcs.push({ o, mix, tag: label(name, x, height + 0.6, z) });
}
['Knight', 'Rogue_Hooded'].forEach((f, i) => npc(`char/${f}`, `NPC ${i + 4} · ${f}`, -6 + i * 3, 4, 1.9));
([['Cow', 1.7], ['Horse', 2], ['Donkey', 1.6], ['Alpaca', 1.7], ['ShibaInu', 0.8], ['Deer', 1.6]] as const).forEach(([f, h], i) =>
  npc(`npc/${f}`, `Thú ${i + 1} · ${f}`, -9 + i * 3.4, 16, h),
);

part(door, 'Door_1_Round', 0, 0, 0);
const HOMES: [number, number][] = [[-12, -11], [12, -11], [-14, 3]];

/** model tự nhiên, co theo chiều cao mong muốn (m) */
async function put(name: string, x: number, z: number, height: number, turn = 0, r = 0) {
  const o = (await load(`nature/${name}.glb`)).scene.clone();
  const b = new THREE.Box3().setFromObject(o),
    k = height / (b.max.y - b.min.y);
  o.scale.setScalar(k);
  o.position.set(x, -b.min.y * k, z);
  o.rotation.y = turn;
  shade(o);
  scene.add(o);
  if (r) circles.push([x, z, r]);
}
/** rải một model bằng InstancedMesh: hàng nghìn cụm cỏ vẫn chỉ tốn vài draw call */
type Spot = [x: number, z: number, height: number, turn: number];
async function scatter(name: string, spots: Spot[], shadow: boolean) {
  const src = (await load(`nature/${name}.gltf`)).scene;
  src.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(src),
    h = b.max.y - b.min.y,
    dummy = new THREE.Object3D(),
    mat = new THREE.Matrix4();
  src.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const material = o.material as THREE.MeshStandardMaterial;
    if (material.transparent || material.alphaTest > 0) {
      material.transparent = false;
      material.alphaTest = 0.5;
      material.side = THREE.DoubleSide;
    }
    const m = new THREE.InstancedMesh(o.geometry, material, spots.length);
    spots.forEach(([x, z, height, turn], i) => {
      const k = height / h;
      dummy.position.set(x, hill(x, z) - b.min.y * k, z);
      dummy.rotation.y = turn;
      dummy.scale.setScalar(k);
      dummy.updateMatrix();
      m.setMatrixAt(i, mat.multiplyMatrices(dummy.matrix, o.matrixWorld));
    });
    m.castShadow = shadow;
    m.receiveShadow = true;
    m.frustumCulled = false; // khung bao của r128 không tính vị trí các bản sao
    scene.add(m);
  });
}
const open = (x: number, z: number, gap: number) =>
  !rects.some(([hx, hz, w, d]) => Math.abs(x - hx) < w + gap && Math.abs(z - hz) < d + gap) &&
  Math.abs(x - streamX(z)) > 2.6 && Math.abs(x) > 1.6 && Math.abs(z + 6) > 1.6 && Math.abs(z - 12) > 1.6 && !(x > 5 && x < 19 && z > -2 && z < 9);
/** [tên, cao (m), số lượng, vòng trong, vòng ngoài, bán kính va chạm] */
const PLANTS: [string[], number, number, number, number, number][] = [
  [['CommonTree_1', 'CommonTree_3', 'CommonTree_5'], 7, 70, 27, 49, 0.6],
  [['Pine_1', 'Pine_3', 'Pine_5'], 8.5, 70, 33, 50, 0.6],
  [['TwistedTree_2', 'TwistedTree_4'], 6, 10, 25, 40, 0.7],
  [['DeadTree_2'], 5, 5, 28, 40, 0.5],
  [['Bush_Common', 'Bush_Common_Flowers'], 1.1, 90, 6, 42, 0],
  [['Fern_1', 'Plant_1', 'Plant_7'], 0.7, 120, 10, 44, 0],
  [['Rock_Medium_1', 'Rock_Medium_2'], 0.9, 24, 12, 42, 0.8],
  [['Grass_Common_Short', 'Grass_Common_Tall', 'Grass_Wispy_Tall'], 0.55, 1100, 2, 42, 0],
  [['Flower_3_Group', 'Flower_4_Group', 'Flower_7_Group'], 0.6, 220, 3, 38, 0],
  [['Clover_1'], 0.25, 160, 3, 38, 0],
  [['Mushroom_Common', 'Mushroom_Laetiporus'], 0.35, 45, 18, 42, 0],
];
for (const [names, height, count, r0, r1, radius] of PLANTS) {
  const spots: Spot[][] = names.map(() => []);
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2,
      d = Math.sqrt(r0 * r0 + rand() * (r1 * r1 - r0 * r0)),
      x = Math.cos(a) * d,
      z = Math.sin(a) * d;
    if (!open(x, z, height > 3 ? 3 : 0.5)) continue;
    spots[i % names.length].push([x, z, height * (0.75 + rand() * 0.5), rand() * 6.3]);
    if (radius && d < R) circles.push([x, z, radius]);
  }
  names.forEach((n, i) => scatter(n, spots[i], height > 0.6));
}
put('campfire', -6, 4, 0.6, 0, 0.8);
put('log', -6, 6, 0.5, 1.2, 0.6);
for (const [x, z] of [[-8, -10], [8, -10], [-11, 8], [9, 16]]) {
  put('barrel', x, z, 1.1, 0, 0.5);
  part(scene, 'Prop_Crate', x + 1.2, 0, z + 0.3, 0.5);
  circles.push([x + 1.2, z + 0.3, 0.6]);
}
part(scene, 'Prop_Wagon', 3.5, 0, 7, 0.8);
circles.push([3.5, 7, 1.3]);
for (let x = 6; x < 19; x += 2) for (const z of [-2, 9]) part(scene, 'Prop_WoodenFence_Single', x, 0, z);
const clouds: THREE.Object3D[] = [];
const crop = new THREE.ConeGeometry(0.22, 0.7, 5),
  green = lit(0xb9c84a);
for (let x = 7; x < 18; x += 1.4)
  for (let z = 0; z < 8; z += 1.4) {
    const m = new THREE.Mesh(crop, green);
    m.position.set(x, 0.35, z);
    scene.add(m);
  }

// ---- nông dân: ngày làm ruộng, tối về nhà ----
type Farmer = { o: THREE.Object3D; mix: THREE.AnimationMixer; walk: THREE.AnimationAction; work: THREE.AnimationAction; idle: THREE.AnimationAction; t: number; goal: THREE.Vector3 };
const farmers: Farmer[] = [];
['Rogue', 'Mage', 'Barbarian'].forEach(async (n, i) => {
  const gl = await load(`char/${n}.glb`),
    o = gl.scene;
  o.scale.setScalar(0.75);
  o.position.set(8 + i * 3, 0, 3);
  o.traverse((m) => {
    m.castShadow = true;
    if (/Knife|Crossbow|Throwable|Sword|Axe|Shield|Staff|Wand|Spellbook|Mug/.test(m.name)) m.visible = false;
  });
  scene.add(o);
  const mix = new THREE.AnimationMixer(o),
    act = (a: string) => mix.clipAction(THREE.AnimationClip.findByName(gl.animations, a));
  const tag = label(`NPC ${i + 1} · ${n}`, 0, 3.4, 0);
  scene.remove(tag);
  tag.position.set(0, 3.4, 0);
  tag.scale.set(4.2, 0.8, 1);
  o.add(tag);
  farmers[i] = { o, mix, walk: act('Walking_A'), work: act('PickUp'), idle: act('Idle'), t: i, goal: o.position.clone() };
});
function farm(f: Farmer, i: number, dt: number, night: boolean) {
  const [hx, hz] = HOMES[i];
  if (night) f.goal.set(hx, 0, hz);
  const p = f.o.position,
    d = f.goal.clone().sub(p),
    moving = d.length() > 0.3;
  if (moving) {
    p.addScaledVector(d.normalize(), 2 * dt);
    f.o.rotation.y = Math.atan2(d.x, d.z);
  } else if (!night && (f.t -= dt) < 0) {
    f.t = 4;
    f.goal.set(7 + rand() * 10, 0, rand() * 7);
  }
  f.o.visible = !night || moving;
  const now = moving ? f.walk : night ? f.idle : f.work;
  for (const a of [f.walk, f.work, f.idle]) if (a !== now) a.stop();
  now.play();
  f.mix.update(dt);
}

// ---- thời tiết, thời gian ----
let time = 0.35,
  weather = 0,
  next = -1,
  wt = 60,
  cover = 0,
  rainy = 0,
  snowy = 0;
const drops = (n: number, color: number, size: number) => {
  const a = new Float32Array(n * 3).map((_, i) => (i % 3 === 1 ? Math.random() * 24 : (Math.random() - 0.5) * 50));
  const p = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(a, 3)),
    new THREE.PointsMaterial({ color, size, transparent: true }),
  );
  p.frustumCulled = false;
  p.userData.y = a.filter((_, i) => i % 3 === 1);
  scene.add(p);
  return p;
};
const rain = drops(3000, 0xa8c8ff, 0.12),
  snow = drops(2000, 0xffffff, 0.18);
const roofed = (x: number, y: number, z: number) => y < 8 && rects.some(([hx, hz, w, d]) => Math.abs(x - hx) < w + 0.6 && Math.abs(z - hz) < d + 0.6);
function fall(p: THREE.Points, amount: number, speed: number, dt: number) {
  p.visible = amount > 0.01;
  p.position.set(pos.x, 0, pos.z);
  const q = p.geometry.attributes.position,
    ys = p.userData.y as Float32Array;
  p.geometry.setDrawRange(0, (q.count * amount) | 0);
  for (let i = 0; i < q.count; i++) {
    ys[i] = (ys[i] - speed * dt + 24) % 24;
    q.setY(i, roofed(pos.x + q.getX(i), ys[i], pos.z + q.getZ(i)) ? -99 : ys[i]);
  }
  q.needsUpdate = true;
}

// ---- điều khiển ----
const pos = new THREE.Vector3(0, 0, 14),
  keys: Record<string, number> = {};
let yaw = 0,
  pitch = -0.05,
  overview = false;
const useDoor = () => {
  if (Math.hypot(pos.x, pos.z + 14) < 3 && pos.y < 1 && (shut || Math.abs(pos.z + 14) > 0.6)) {
    shut = !shut;
    play('wood', 0.9);
  }
};
const view = () => (overview = !overview);
$('dr').onclick = useDoor;
$('bm').onclick = view;
$('bw').onclick = () => {
  next = ((next < 0 ? weather : next) + 1) % 3;
  wt = 15;
};
$('bt').onclick = () => (time = (time + 0.25) % 1);
let muted = false;
$('bs').onclick = () => {
  muted = !muted;
  setVolume(muted ? 0 : +($('vol') as HTMLInputElement).value / 100);
};
$('vol').oninput = (e) => setVolume(+(e.target as HTMLInputElement).value / 100);
for (const e of ['pointerdown', 'keydown']) addEventListener(e, startAudio, true);
onkeydown = (e) => {
  keys[e.code] = 1;
  if (e.code == 'KeyE' && !e.repeat) useDoor();
  if (e.code == 'KeyM' && !e.repeat) view();
};
onkeyup = (e) => (keys[e.code] = 0);
onblur = () => Object.keys(keys).forEach((k) => (keys[k] = 0));
const el = ren.domElement;
el.style.touchAction = 'none';
el.onpointerdown = (e) => el.setPointerCapture(e.pointerId);
el.onpointermove = (e) => {
  if (!el.hasPointerCapture(e.pointerId)) return;
  yaw -= e.movementX * 0.005;
  pitch = Math.max(-1.4, Math.min(1.4, pitch - e.movementY * 0.005));
};
document.querySelectorAll<HTMLElement>('[data-k]').forEach((b) => {
  b.onpointerdown = () => (keys[b.dataset.k!] = 1);
  b.onpointerup = b.onpointerleave = b.onpointercancel = () => (keys[b.dataset.k!] = 0);
});

let last = performance.now(),
  walked = 0;
ren.setAnimationLoop((now: number) => {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const f = (keys.KeyW || 0) - (keys.KeyS || 0),
    r = (keys.KeyD || 0) - (keys.KeyA || 0),
    s = (6 * dt) / (Math.hypot(f, r) || 1),
    x = pos.x + (-Math.sin(yaw) * f + Math.cos(yaw) * r) * s,
    z = pos.z + (-Math.cos(yaw) * f - Math.sin(yaw) * r) * s;
  const ox = pos.x,
    oz = pos.z;
  if (!blocked(x, pos.z, pos.y)) pos.x = x;
  if (!blocked(pos.x, z, pos.y)) pos.z = z;
  pos.y += (floor(pos.x, pos.z) - pos.y) * Math.min(1, dt * 12);
  walked += Math.hypot(pos.x - ox, pos.z - oz);
  if (walked > 1.8) {
    walked = 0;
    play(Math.abs(pos.x) < 3 && Math.abs(pos.z + 18) < 4 ? 'wood' : 'dig', 0.4);
  }
  time = (time + dt / 240) % 1;
  const a = (time - 0.25) * Math.PI * 2,
    h = Math.sin(a),
    light = Math.max(0, Math.min(1, h * 2.5 + 0.4)),
    night = h < -0.1;
  if (night !== wasNight) shut = wasNight = night;
  if (shut && Math.abs(pos.x) < 1.1 && Math.abs(pos.z + 14) < 0.5) shut = false;
  door.rotation.y += ((shut ? 0 : 1.7) - door.rotation.y) * Math.min(1, dt * 6);
  if ((wt -= dt) < 0) {
    if (next < 0) [next, wt] = [(weather + 1 + ((Math.random() * 2) | 0)) % 3, 25];
    else [weather, next, wt] = [next, -1, 60 + Math.random() * 60];
  }
  const to = (v: number, t: number, sec: number) => v + Math.max(-dt / sec, Math.min(dt / sec, t - v)),
    amount = (k: number) => (weather == k ? (next < 0 ? 1 : 0.35) : next == k ? 0.08 : 0),
    dark = [0, 1, 0.6][weather];
  cover = to(cover, next < 0 ? dark : Math.max(dark * 0.5, [0, 0.6, 0.45][next]), 20);
  rainy = to(rainy, amount(1), 14);
  snowy = to(snowy, amount(2), 14);
  fall(rain, rainy, 20, dt);
  fall(snow, snowy, 2.5, dt);
  sky.setHex(0x0d1535).lerp(col(0x9fd0f0), light).lerp(col(0x7c8794), cover * light * 0.7);
  fog.color.copy(sky);
  fog.near = overview ? 90 : 45 - cover * 20;
  fog.far = overview ? 220 : 120 - cover * 40;
  amb.intensity = 0.3 + light * 0.45;
  sun.intensity = light * (1 - 0.7 * cover);
  sun.position.set(Math.cos(a) * 60, Math.max(h, 0.15) * 60, 30);
  ambient('rain', rainy * (roofed(pos.x, pos.y + 1.6, pos.z) ? 0.25 : 0.6));
  ambient('wind', 0.1 + 0.4 * cover);
  ambient('crickets', night && weather == 0 ? 0.35 : 0);
  water.offset.y += dt * 0.35;
  npcs.forEach((n) => n.mix.update(dt));
  farmers.forEach((fm, i) => farm(fm, i, dt, night));
  clouds.forEach((c) => (c.position.x = ((c.position.x + dt + 70) % 140) - 70));
  if (overview) {
    cam.position.set(0, 46, 44);
    cam.lookAt(0, 0, -2);
  } else {
    cam.position.set(pos.x, pos.y + 1.7, pos.z);
    cam.rotation.set(pitch, yaw, 0, 'YXZ');
  }
  $('x').hidden = overview;
  const m = (time * 1440) | 0;
  $('clock').textContent =
    `${String((m / 60) | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')} · ${['Trời quang', 'Mưa', 'Tuyết'][weather]}` +
    (next < 0 ? '' : ['· Sắp tạnh', ' · Sắp mưa', ' · Sắp có tuyết'][next]);
  ren.render(scene, cam);
});
