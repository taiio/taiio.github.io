import * as THREE from 'three';

export const LAVA = 21;
const CELL = 256,
  R = 34,
  CRATER = 7;
const hash = (a: number, b: number) => {
  const v = Math.sin(a * 41.3 + b * 289.1) * 43758.5453;
  return v - Math.floor(v);
};

/** tâm núi lửa của một ô lưới; ô (0,-1) luôn có một ngọn gần điểm xuất phát */
function center(i: number, j: number): [number, number] | null {
  if (!i && j === -1) return [78, -52];
  if (hash(i, j) > 0.35) return null;
  return [i * CELL + 60 + hash(j, i) * 136, j * CELL + 60 + hash(i + 7, j) * 136];
}
export function nearest(x: number, z: number) {
  let best: { x: number; z: number; d: number } | null = null;
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) {
      const c = center(Math.floor(x / CELL) + i, Math.floor(z / CELL) + j);
      if (!c) continue;
      const d = Math.hypot(x - c[0], z - c[1]);
      if (!best || d < best.d) best = { x: c[0], z: c[1], d };
    }
  return best;
}
/** độ cao và nham thạch tại một cột thuộc núi lửa */
export function volcano(x: number, z: number) {
  const v = nearest(x, z);
  if (!v || v.d > R) return null;
  const cone = (d: number) => 12 + 28 * (1 - d / R) ** 1.4;
  const rough = hash(x, z) * 1.3,
    h = Math.floor(v.d < CRATER ? cone(CRATER) - 3 : cone(v.d) + rough);
  // hai dòng chảy ngoằn ngoèo từ miệng xuống chân núi
  const angle = Math.atan2(z - v.z, x - v.x) + Math.sin(v.d / 4) * 0.18;
  const stream = [0.9, -2.2].some(
    (a) => Math.abs(Math.atan2(Math.sin(angle - a), Math.cos(angle - a))) * v.d < 1.3,
  );
  return { h, lava: v.d < CRATER || (stream && v.d < R * 0.85) };
}

function texture(size: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d')!);
  return new THREE.CanvasTexture(c);
}
export function lavaMaterial() {
  const map = texture(64, (g) => {
    g.fillStyle = '#ff5a12';
    g.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 45; i++) {
      g.fillStyle = ['#ffb627', '#ffe066', '#c92a0a', '#7d1c0c'][i % 4];
      g.beginPath();
      g.ellipse((i * 23) % 64, (i * 41) % 64, 3 + (i % 5) * 2, 2 + (i % 3), i, 0, 7);
      g.fill();
    }
  });
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  return new THREE.MeshBasicMaterial({ map });
}

/** khói và ánh lửa ở miệng núi gần nhất */
export function createVolcanoFx(scene: THREE.Scene) {
  const puff = texture(64, (g) => {
    const f = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    f.addColorStop(0, 'rgba(255,255,255,0.8)');
    f.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = f;
    g.fillRect(0, 0, 64, 64);
  });
  const p = new Float32Array(60 * 3);
  const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3));
  const smoke = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      map: puff,
      color: 0x55505a,
      size: 9,
      transparent: true,
      depthWrite: false,
    }),
  );
  smoke.frustumCulled = false;
  const glow = new THREE.PointLight(0xff6a1a, 0, 45);
  scene.add(smoke, glow);
  let t = 0;
  return (dt: number, pos: THREE.Vector3) => {
    const v = nearest(pos.x, pos.z);
    smoke.visible = !!v && v.d < 200;
    glow.intensity = 0;
    if (!v || !smoke.visible) return;
    t += dt;
    const top = volcano(v.x, v.z)!.h;
    for (let i = 0; i < 60; i++) {
      const k = (t * 0.07 + i / 60) % 1;
      p.set(
        [v.x + Math.sin(i * 7) * (2 + k * 8) + k * 12, top + 2 + k * 34, v.z + Math.cos(i * 11) * (2 + k * 8)],
        i * 3,
      );
    }
    geo.attributes.position.needsUpdate = true;
    glow.position.set(v.x, top + 4, v.z);
    glow.intensity = 1.6 + Math.sin(t * 5) * 0.3;
  };
}
