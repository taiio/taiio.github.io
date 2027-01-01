import * as THREE from 'three';
import { BufferGeometryUtils } from 'three/examples/jsm/utils/BufferGeometryUtils';

// [số con, cỡ, cao thấp nhất, dao động, tốc độ, vòng lượn, nhịp vỗ cánh]
const FLOCKS = [
  [6, 0.7, 52, 8, 6, 12, 14],
  [4, 1.4, 60, 10, 5, 22, 8],
  [2, 3, 72, 10, 4, 34, 3],
];
const COLORS = [0xffffff, 0x3a3a48, 0xe0605a, 0x4f8fe0, 0xf2c14e, 0x9a6b48];

/** cả đàn chim dùng chung một InstancedMesh: 1 lần vẽ, cánh vỗ trong shader */
export function createBirds(scene: THREE.Scene) {
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, c: number) => {
    const g = new THREE.BoxGeometry(w, h, d).translate(x, y, z),
      col = new THREE.Color(c),
      n = g.attributes.position.count;
    const a = new Float32Array(n * 3).map((_, i) => [col.r, col.g, col.b][i % 3]);
    return g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  };
  const geo = BufferGeometryUtils.mergeBufferGeometries([
    box(0.3, 0.25, 0.7, 0, 0, 0, 0xffffff),
    box(0.22, 0.22, 0.22, 0, 0.1, 0.42, 0xffffff),
    box(0.08, 0.08, 0.18, 0, 0.08, 0.6, 0xf0b030),
    box(0.7, 0.05, 0.35, -0.5, 0, 0, 0xdddddd),
    box(0.7, 0.05, 0.35, 0.5, 0, 0, 0xdddddd),
  ])!;
  const list = FLOCKS.flatMap(([count, size, low, span, speed, radius, beat]) =>
    Array.from({ length: count }, (_, i) => ({
      size: size * (0.8 + Math.random() * 0.4),
      y: low + Math.random() * span,
      r: radius * (0.5 + Math.random()),
      a: Math.random() * 7,
      v: (i % 2 ? 1 : -1) * speed * (0.8 + Math.random() * 0.4),
      cx: Math.random() * 60 - 30,
      cz: Math.random() * 60 - 30,
      beat,
    })),
  );
  geo.setAttribute(
    'beat',
    new THREE.InstancedBufferAttribute(new Float32Array(list.map((b) => b.beat)), 1),
  );
  const time = { value: 0 };
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }) // bay cao vẫn thấy, không bị sương che;
  mat.onBeforeCompile = (s) => {
    s.uniforms.uTime = time;
    s.vertexShader =
      'uniform float uTime;\nattribute float beat;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
transformed.y += sin(uTime * beat + beat * position.z) * max(0.0, abs(position.x) - 0.15) * 0.8;`,
      );
  };
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  mesh.frustumCulled = false;
  list.forEach((_, i) => mesh.setColorAt(i, new THREE.Color(COLORS[i % COLORS.length])));
  scene.add(mesh);
  const o = new THREE.Object3D();
  return {
    update(dt: number, center: THREE.Vector3, visible: boolean) {
      mesh.visible = visible;
      if (!visible) return;
      time.value += dt;
      list.forEach((b, i) => {
        b.a += (b.v / b.r) * dt;
        const s = Math.sign(b.v);
        o.position.set(
          center.x + b.cx + Math.cos(b.a) * b.r,
          b.y + Math.sin(time.value + i),
          center.z + b.cz + Math.sin(b.a) * b.r,
        );
        o.rotation.y = Math.atan2(-Math.sin(b.a) * s, Math.cos(b.a) * s);
        o.scale.setScalar(b.size);
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
