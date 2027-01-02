import * as THREE from 'three';

export type Fx = 'zap' | 'slash' | 'stab' | 'boong' | 'fire' | 'keng' | 'coong';
export type Tool = {
  name: string; en: string; icon: string; fx: Fx; word: string;
  range: number; arc: number; cool: number; catches: boolean; calm: number; model?: string;
};
// arc: cos góc đánh trúng (-1 là đánh cả vòng tròn); calm: số giây đàn ong bị choáng
export const TOOLS: Tool[] = [
  { name: 'Vợt', en: 'Net', icon: 'net', fx: 'zap', word: 'Tách!', range: 2.2, arc: 0.2, cool: 0.5, catches: true, calm: 0 },
  { name: 'Kiếm', en: 'Sword', icon: 'sword', fx: 'slash', word: 'Xoẹt!', range: 2.8, arc: -0.3, cool: 0.6, catches: false, calm: 0 },
  { name: 'Dao', en: 'Knife', icon: 'knife', fx: 'stab', word: 'Phập!', range: 1.5, arc: 0.4, cool: 0.22, catches: false, calm: 0 },
  { name: 'Chảo', en: 'Pan', icon: 'pan', fx: 'boong', word: 'BOONG!', range: 3.4, arc: 0, cool: 0.7, catches: false, calm: 0, model: 'Pan' },
  { name: 'Đuốc', en: 'Torch', icon: 'torch', fx: 'fire', word: 'Phừng!', range: 2.2, arc: 0, cool: 0.7, catches: false, calm: 8 },
  { name: 'Xoong', en: 'Saucepan', icon: 'saucepan', fx: 'keng', word: 'KENG!', range: 2.9, arc: -0.3, cool: 0.6, catches: false, calm: 3, model: 'Pot_Small' },
  { name: 'Nồi', en: 'Pot', icon: 'pot', fx: 'coong', word: 'CÒONG!', range: 3.8, arc: -1, cool: 1, catches: true, calm: 2, model: 'Pot' },
];

export const heavy = (fx: Fx) => fx === 'boong' || fx === 'keng' || fx === 'coong';
const clamp = (v: number) => Math.max(0, Math.min(1, v));
/** lấy đà (-1), bổ xuống thật nhanh (+1), giữ một nhịp rồi thu về */
export function power(k: number) {
  if (k < 0.35) return -Math.sin(clamp(k / 0.35) * Math.PI / 2);
  if (k < 0.5) return -1 + 2 * ((k - 0.35) / 0.15) ** 2;
  return k < 0.68 ? 1 : 1 - clamp((k - 0.68) / 0.32);
}
export type Swing = { style: number; side: number; tilt: number };
/** mỗi cú đánh một hướng: bổ dọc, quét ngang hoặc chém chéo, từ trái hoặc phải */
export const randomSwing = (): Swing => ({ style: Math.floor(Math.random() * 3), side: Math.random() < 0.5 ? -1 : 1, tilt: Math.random() * 0.5 - 0.25 });
export function pose(hand: THREE.Object3D, base: THREE.Vector3, fx: Fx, k: number, on: boolean, w: Swing) {
  hand.rotation.set(0, 0, 0);
  hand.position.copy(base);
  hand.scale.setScalar(1);
  if (!on) return;
  const p = power(k), out = Math.max(0, p), big = heavy(fx) ? 1 : 0.5;
  if (fx === 'stab') hand.rotation.y = w.tilt;
  else if (fx === 'fire') hand.rotation.set(-0.5, w.side * k * Math.PI * 2, w.tilt);
  else if (w.style === 0) hand.rotation.set(p * 1.7 - 0.3, w.tilt, w.side * 0.2);
  else if (w.style === 1) hand.rotation.set(w.tilt, w.side * p * 1.9, w.side * -0.3);
  else hand.rotation.set(p * 1.2, w.side * p * 1.3, w.side * (0.9 - p * 0.5));
  // vươn sâu ra trước và phóng to đồ lúc giáng xuống
  hand.position.z += p * 0.9 * big + (fx === 'stab' ? out * 0.6 : 0);
  hand.position.y += (w.style === 0 ? -p * 0.5 : 0) * big;
  hand.scale.setScalar(1 + out * 0.6 * big);
}

// ---- hiệu ứng: vòng lan + hạt văng ----
const LOOK: Record<Fx, [color: number, count: number, ring: number, rise: number]> = {
  zap: [0x9fe8ff, 10, 0, 0], slash: [0xffffff, 8, 1.4, 0], stab: [0xff5050, 6, 0, 0],
  boong: [0xffd35a, 12, 2.6, 1], fire: [0xff7a10, 22, 0, 3], keng: [0xdfefff, 20, 1.2, 1], coong: [0xc9a6ff, 16, 3.4, 0],
};
const dot = new THREE.OctahedronGeometry(0.07), hoop = new THREE.TorusGeometry(1, 0.04, 6, 32).rotateX(Math.PI / 2);
const domeGeo = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
type Bit = { m: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; v: THREE.Vector3; grow: number; age: number; life: number };
const bits: Bit[] = [];
function add(scene: THREE.Scene, geo: THREE.BufferGeometry, color: number, at: THREE.Vector3, life: number, grow = 0, wire = false) {
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, wireframe: wire }));
  m.position.copy(at); scene.add(m);
  const b: Bit = { m, v: new THREE.Vector3(), grow, age: 0, life };
  bits.push(b);
  return b;
}
export function burst(scene: THREE.Scene, fx: Fx, at: THREE.Vector3, feet: THREE.Vector3) {
  const [color, count, ring, rise] = LOOK[fx];
  for (let i = 0; i < count; i++) add(scene, dot, color, at, 0.5).v.set(Math.random() - 0.5, Math.random() - 0.3 + rise / 4, Math.random() - 0.5).multiplyScalar(5);
  if (ring) add(scene, hoop, color, at, 0.45, ring);
  if (fx === 'coong') add(scene, domeGeo, color, feet, 0.7, 2.6, true);
}
export function dust(scene: THREE.Scene, at: THREE.Vector3) {
  for (let i = 0; i < 3; i++) add(scene, dot, 0xc9b28a, at, 0.35).v.set(Math.random() - 0.5, Math.random(), Math.random() - 0.5).multiplyScalar(1.5);
}
/** cú nện: sóng xung kích và mảnh văng xa theo hướng đánh */
export function slam(scene: THREE.Scene, fx: Fx, at: THREE.Vector3, fwdX: number, fwdZ: number) {
  const color = LOOK[fx][0];
  add(scene, hoop, color, at, 0.35, 2.2);
  for (let i = 0; i < 14; i++) add(scene, dot, color, at, 0.55).v.set(fwdX * (5 + Math.random() * 7) + (Math.random() - 0.5) * 4, 1 + Math.random() * 3, fwdZ * (5 + Math.random() * 7) + (Math.random() - 0.5) * 4);
}
export function updateFx(dt: number) {
  for (let i = bits.length - 1; i >= 0; i--) {
    const b = bits[i], k = (b.age += dt) / b.life;
    if (k >= 1) { b.m.parent?.remove(b.m); b.m.material.dispose(); bits.splice(i, 1); continue; }
    b.m.position.addScaledVector(b.v, dt);
    if (b.grow) b.m.scale.setScalar(0.2 + b.grow * Math.sqrt(k));
    b.m.material.opacity = 1 - k;
  }
}

// ---- âm trúng ong, tổng hợp: [tần số, độ dài] của từng họa âm ----
const RING: Record<Fx, [OscillatorType, [number, number][]]> = {
  boong: ['sine', [[196, 1.6], [392, 1.1], [541, 0.8], [1060, 0.4]]],
  keng: ['triangle', [[880, 0.5], [1320, 0.35], [2370, 0.25]]],
  coong: ['sine', [[98, 1.8], [147, 1.4], [263, 0.7], [402, 0.3]]],
  zap: ['square', [[1800, 0.08], [950, 0.12]]],
  slash: ['sawtooth', [[2600, 0.12], [1700, 0.18]]],
  stab: ['triangle', [[150, 0.12], [90, 0.16]]],
  fire: ['sawtooth', [[70, 0.5], [113, 0.35]]],
};
export function ding(ac: AudioContext | undefined, fx: Fx, volume: number) {
  if (!ac || !volume) return;
  const [type, partials] = RING[fx], now = ac.currentTime;
  partials.forEach(([hz, dur], i) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(hz, now);
    if (fx === 'zap' || fx === 'slash' || fx === 'fire') o.frequency.exponentialRampToValueAtTime(hz * 0.4, now + dur);
    g.gain.setValueAtTime((volume * (type === 'sine' ? 0.35 : 0.14)) / (1 + i * 0.6), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    o.connect(g).connect(ac.destination);
    o.start(now); o.stop(now + dur);
  });
}
