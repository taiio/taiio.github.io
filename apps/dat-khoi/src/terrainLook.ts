import type * as THREE from 'three';
import { SEA, rnd } from './terrain';

/**
 * Xô lệch đỉnh để mép khối bớt thẳng. Chỉ phụ thuộc vị trí nên các mặt vẫn khít nhau.
 * Chỉ ảnh hưởng hình ảnh: va chạm và đặt/phá khối vẫn theo lưới.
 * Không xô ở mực nước để bờ không hở.
 */
export function wobble(x: number, y: number, z: number): [number, number, number] {
  if (y <= SEA + 1) return [x, y, z];
  const j = (k: number, amp: number) => (rnd(x * 1.7 + k + y * 0.31, z * 2.3 - k) - 0.5) * amp;
  return [x + j(1, 0.16), y + j(2, 0.12), z + j(3, 0.16)];
}

/** biến thiên màu theo toạ độ thế giới ở hai tỉ lệ, phá cảm giác texture lặp lại */
export function enrich(material: THREE.Material) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWorld;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;',
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vWorld;
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x),
             mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
}`,
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
float broad = vnoise(vWorld.xz / 11.0 + vWorld.y * 0.13);
float fine = vnoise(vWorld.xz / 2.7 - vWorld.y * 0.4);
diffuseColor.rgb *= 0.84 + broad * 0.22 + fine * 0.1;
diffuseColor.rgb *= mix(vec3(0.95, 0.99, 1.06), vec3(1.06, 1.0, 0.91), broad);`,
      );
  };
}
