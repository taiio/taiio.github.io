import { gcd, isPrime } from "./bigmath.ts";
import type { Gen, T } from "./types.ts";

export type Generated = { ok: true; gen: Gen; p: bigint; q: bigint; e: bigint } | { ok: false; error: string };

/** Picks p, q (random odd numbers tested until prime) in [lo, hi] and a public exponent e. `rand32` returns a random unsigned 32-bit integer. */
export function generateKeys(lo: number, hi: number, rand32: () => number, t: T): Generated {
  if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo < 2 || hi > 1e9 || lo > hi) {
    return { ok: false, error: t("Khoảng p, q phải là số nguyên: 2 ≤ từ ≤ đến ≤ 1000000000.", "The p, q range needs integers: 2 ≤ from ≤ to ≤ 1000000000.") };
  }
  let count = 0;
  for (let x = Math.max(3, lo | 1); x <= hi && count < 2; x += 2) if (isPrime(BigInt(x))) count++;
  if (count < 2) return { ok: false, error: t(`Khoảng ${lo}…${hi} cần có ít nhất 2 số nguyên tố lẻ.`, `The range ${lo}…${hi} needs at least 2 odd primes.`) };

  const find = (): bigint[] => {
    const log: bigint[] = [];
    let x: bigint;
    do {
      let c = (lo + (rand32() % (hi - lo + 1))) | 1;   // set the lowest bit: an odd number
      if (c > hi) c -= 2;
      x = BigInt(c);
      log.push(x);
    } while (!isPrime(x));
    return log;
  };
  const P = find();
  let Q: bigint[];
  do Q = find(); while (Q[Q.length - 1] === P[P.length - 1]);

  const p = P[P.length - 1], q = Q[Q.length - 1], phi = (p - 1n) * (q - 1n);
  let e = 65537n < phi ? 65537n : 17n < phi ? 17n : 3n;
  while (gcd(e, phi) !== 1n) e += 2n;
  return { ok: true, gen: { p: P, q: Q, lo, hi }, p, q, e };
}
