// Fireworks for the winner. Pure particle maths (no DOM): the canvas component only draws what this computes.
export interface Spark { x: number; y: number; vx: number; vy: number; age: number; life: number; hue: number; size: number }

export const GRAVITY = 260;    // px/s^2

/** One burst: `n` sparks flying out in a ring (with some spread in speed), all the same colour family. */
export function burst(x: number, y: number, rand: () => number = Math.random, n = 72): Spark[] {
  const hue = Math.floor(rand() * 360);
  return Array.from({ length: n }, (_, i) => {
    const angle = (i / n) * Math.PI * 2 + rand() * 0.2, speed = 90 + rand() * 230;
    return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: 0.9 + rand() * 0.8, hue: (hue + rand() * 50) % 360, size: 1.5 + rand() * 2 };
  });
}

/** Moves a spark forward `dt` seconds: air drag, gravity, ageing. Mutates for speed (hundreds of sparks per frame). */
export function advance(s: Spark, dt: number): void {
  const drag = Math.pow(0.12, dt);          // loses ~88% of its speed per second
  s.vx *= drag; s.vy = s.vy * drag + GRAVITY * dt;
  s.x += s.vx * dt; s.y += s.vy * dt; s.age += dt;
}
export const alive = (s: Spark): boolean => s.age < s.life;
/** 1 when new, 0 when gone. */
export const brightness = (s: Spark): number => Math.max(0, 1 - s.age / s.life);
