import * as THREE from 'three';
import { COL } from './terrain';

const N = 128,
  GRID = 4;
let seed = 7;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
type Ctx = CanvasRenderingContext2D;

const canvas = (size: number) => {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return [c, c.getContext('2d')!] as const;
};
const css = (c: THREE.Color, light: number, warm = 0) =>
  '#' + c.clone().offsetHSL(warm, 0, light).getHexString();

/** một nét cọ, vẽ lặp qua mép để texture ghép liền */
function stroke(g: Ctx, color: string, len: number, wid: number, angle: number, alpha: number) {
  const x = rand() * N,
    y = rand() * N;
  g.fillStyle = color;
  g.globalAlpha = alpha;
  for (const dx of [-N, 0, N])
    for (const dy of [-N, 0, N]) {
      g.beginPath();
      g.ellipse(x + dx, y + dy, len, wid, angle, 0, 7);
      g.fill();
    }
  g.globalAlpha = 1;
}
function strokes(g: Ctx, base: THREE.Color, n: number, len: number, wid: number, angle: number, spread: number) {
  for (let i = 0; i < n; i++)
    stroke(
      g,
      css(base, (rand() - 0.5) * spread * 1.5, (rand() - 0.5) * 0.09),
      len * (0.5 + rand()),
      wid * (0.5 + rand()),
      angle + (rand() - 0.5) * 0.6,
      0.7,
    );
}

function tile(t: number) {
  const [c, g] = canvas(N),
    base = COL[t === 12 ? 2 : t].clone();
  if (t === 4) base.setHex(0xd6b77a); // cát ấm, không cháy sáng
  if (t === 9) base.setHex(0xcbdaee); // tuyết ánh xanh
  g.fillStyle = css(base, 0);
  g.fillRect(0, 0, N, N);
  strokes(g, base, 60, 22, 10, 0.5, 0.14); // mảng màu lớn
  if (t === 1 || t === 10) strokes(g, base, 140, 11, 2, -1.4, 0.28); // lá cỏ, lúa
  else if (t === 15) strokes(g, base, 25, 14, 9, 0.2, 0.07);
  else if (t === 3) {
    // đá cuội: viên không đều, mạch tối, mép trên sáng
    g.fillStyle = css(base, -0.16, 0.04);
    g.fillRect(0, 0, N, N);
    for (let i = 0; i < 16; i++) {
      const x = (i % 4) * 32 + 16 + (rand() - 0.5) * 10 + ((i >> 2) % 2) * 6,
        y = (i >> 2) * 32 + 16 + (rand() - 0.5) * 8,
        l = (rand() - 0.5) * 0.14;
      for (const [dy, k, s] of [[0, l + 0.08, 1], [2, l, 0.86]]) {
        g.fillStyle = css(base, k, (l - 0.02) * 0.3);
        g.beginPath();
        g.ellipse(x, y + dy, 15 * s, 13 * s, rand(), 0, 7);
        g.fill();
      }
    }
  } else if (t === 5 || t === 11) strokes(g, base, 50, 30, 2.5, 1.57, 0.3); // thớ gỗ
  else if (t === 4 || t === 8) strokes(g, base, 35, 26, 2, 0.1, t === 4 ? 0.12 : 0.3); // gợn cát, sóng
  else strokes(g, base, 90, 5, 3, 0.4, 0.22);
  if (t === 2 || t === 4 || t === 12)
    // sỏi nhỏ có bóng dưới
    for (let i = 0; i < 9; i++) {
      const x = 8 + rand() * 112,
        y = 30 + rand() * 90,
        r = 2 + rand() * 3;
      for (const [dy, light] of [[2, -0.18], [0, 0.08]]) {
        g.fillStyle = css(base, light);
        g.beginPath();
        g.ellipse(x, y + dy, r * 1.4, r, 0, 0, 7);
        g.fill();
      }
    }
  if (t === 7) {
    // mạch gạch
    g.fillStyle = css(base, 0.22);
    for (let row = 0; row < 4; row++) {
      g.fillRect(0, row * 32, N, 4);
      for (let x = row % 2 ? 0 : 32; x < N; x += 64) g.fillRect(x, row * 32, 4, 32);
    }
  }
  if (t === 1)
    // bụi cỏ: gốc tối, ngọn sáng
    for (let i = 0; i < 22; i++) {
      const x = 8 + rand() * 112,
        y = 20 + rand() * 100;
      for (let b = -2; b <= 2; b++) {
        g.strokeStyle = css(base, b % 2 ? 0.14 : -0.07, b * 0.012);
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x + b * 2, y);
        g.quadraticCurveTo(x + b * 3, y - 7, x + b * 5, y - 10 - rand() * 5);
        g.stroke();
      }
    }
  if (t === 12)
    // mặt bên của khối cỏ: cỏ rủ xuống
    for (let x = 0; x < N; x += 7) {
      g.fillStyle = css(COL[1], (rand() - 0.5) * 0.15);
      g.beginPath();
      g.ellipse(x + 3, 4, 7, 20 + rand() * 22, 0, 0, 7);
      g.fill();
    }
  // cạnh trên bắt sáng, cạnh dưới đổ tối
  // chỉ vật liệu ghép (gỗ, gạch, đá) mới có viền; đất, cỏ, cát liền mảng
  if (t === 7) {
    g.globalAlpha = 0.28;
    g.fillStyle = css(base, 0.25, 0.02);
    g.fillRect(0, 0, N, 9);
    g.fillRect(0, 0, 7, N);
    g.fillStyle = css(base, -0.25, -0.03);
    g.fillRect(0, N - 9, N, 9);
    g.fillRect(N - 7, 0, 7, N);
    g.globalAlpha = 1;
  }
  return c;
}

const texture = (c: HTMLCanvasElement) => {
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
};

// bảng texture 4x4 cho các khối
const [sheet, sg] = canvas(N * GRID);
for (let t = 1; t <= 15; t += t === 12 ? 3 : 1) sg.drawImage(tile(t), (t % GRID) * N, Math.floor(t / GRID) * N);
export const atlas = texture(sheet);

/** toạ độ trong atlas của điểm (u, v) thuộc ô t, chừa mép để không lem */
export function atlasUV(t: number, u: number, v: number): [number, number] {
  const pad = 4 / N,
    inner = (x: number) => pad + x * (1 - 2 * pad);
  return [((t % GRID) + inner(u)) / GRID, 1 - (Math.floor(t / GRID) + 1 - inner(v)) / GRID];
}

// nét cọ gần trắng, nhân với màu của từng mô hình
const [brush, bg] = canvas(N),
  pale = new THREE.Color(0xe6e6e6);
bg.fillStyle = '#e6e6e6';
bg.fillRect(0, 0, N, N);
strokes(bg, pale, 220, 14, 5, 0.9, 0.35);
export const brushMap = texture(brush);

/** chuyển sắc vẽ tay: đáy tối và lạnh, đỉnh sáng và ấm */
export function gradient(g: THREE.BufferGeometry) {
  g.computeBoundingBox();
  const { min, max } = g.boundingBox!,
    p = g.attributes.position as THREE.BufferAttribute,
    colors: number[] = [];
  for (let i = 0; i < p.count; i++) {
    const k = (p.getY(i) - min.y) / (max.y - min.y || 1);
    colors.push(0.7 + 0.42 * k, 0.68 + 0.4 * k, 0.78 + 0.22 * k);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return g;
}
export const painted = (color: number) =>
  new THREE.MeshLambertMaterial({ color, map: brushMap, vertexColors: true });

// ---- nước, trời, mây ----
const [wc, wg] = canvas(N),
  blue = COL[8].clone();
wg.fillStyle = css(blue, 0);
wg.fillRect(0, 0, N, N);
strokes(wg, blue, 70, 24, 8, 0.15, 0.25);
for (let i = 0; i < 26; i++) stroke(wg, '#e8fbff', 6 + rand() * 12, 1.6, 0.1, 0.7); // bọt sóng
export const waterMap = texture(wc);
waterMap.wrapS = waterMap.wrapT = THREE.RepeatWrapping;

/** vòm trời: chân trời sáng, đỉnh đậm, có vệt cọ; màu chung đổi theo giờ */
export function skyDome() {
  const [c, g] = canvas(512),
    grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#7fa6e8');
  grad.addColorStop(0.65, '#d4e6ff');
  grad.addColorStop(1, '#ffffff');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) {
    g.fillStyle = rand() < 0.5 ? '#ffffff' : '#8fb4ee';
    g.globalAlpha = 0.09;
    g.beginPath();
    g.ellipse(rand() * 512, rand() * 250, 20 + rand() * 50, 3 + rand() * 6, -0.1, 0, 7);
    g.fill();
  }
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(400, 32, 16),
    new THREE.MeshBasicMaterial({ map: texture(c), side: THREE.BackSide, fog: false, depthWrite: false }),
  );
  m.renderOrder = -1;
  return m;
}

/** mây: chùm khối tròn, đáy xanh tím, đỉnh trắng ấm */
export function cloud() {
  const group = new THREE.Group(),
    ball = gradient(new THREE.IcosahedronGeometry(1, 2));
  return (material: THREE.Material) => {
    const puff = group.clone();
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(ball, material),
        r = 3 + rand() * 4;
      m.position.set((i - 2.5) * 3.5, rand() * 2, (rand() - 0.5) * 7);
      m.scale.set(r * 1.2, r * 0.55, r);
      puff.add(m);
    }
    return puff;
  };
}
