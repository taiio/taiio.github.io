import type { EuclidRow, T } from "./types.ts";

/** Small primes: a quick filter, and the bases of the Miller-Rabin test. */
export const SMALL_PRIMES = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];

/** b^x mod m by square-and-multiply. */
export function pow(b: bigint, x: bigint, m: bigint): bigint {
  let r = 1n;
  b %= m;
  while (x) {
    if (x & 1n) r = (r * b) % m;
    b = (b * b) % m;
    x >>= 1n;
  }
  return r;
}

export const gcd = (a: bigint, b: bigint): bigint => (b ? gcd(b, a % b) : a);

/** n - 1 = 2^k * d with d odd. */
function split(n: bigint): { d: bigint; k: number } {
  let d = n - 1n, k = 0;
  while (!(d & 1n)) { d >>= 1n; k++; }
  return { d, k };
}

/** Deterministic for every n < 3.3e24 with these 12 bases (more than the 24 digits the app accepts for p and q). */
export function isPrime(n: bigint): boolean {
  if (n < 2n) return false;
  for (const a of SMALL_PRIMES) if (n % a === 0n) return n === a;
  const { d, k } = split(n);
  return SMALL_PRIMES.every((a) => {
    let x = pow(a, d, n);
    if (x === 1n || x === n - 1n) return true;
    for (let r = 1; r < k; r++) {
      x = (x * x) % n;
      if (x === n - 1n) return true;
    }
    return false;
  });
}

/** The same test as isPrime, written out step by step for the screen. */
export function primalityReport(n: bigint, t: T): { ok: boolean; log: string } {
  if (SMALL_PRIMES.includes(n)) return { ok: true, log: t(`${n} nằm trong bảng số nguyên tố nhỏ ✓`, `${n} is in the small prime table ✓`) };
  const a0 = SMALL_PRIMES.find((a) => n % a === 0n);
  if (a0) return { ok: false, log: `${n} = ${a0} × ${n / a0}\n✗ ${t("hợp số, bỏ", "composite, rejected")}` };
  const { d, k } = split(n);
  let log = t("Không chia hết cho các số nguyên tố từ 2 đến 37.\nMiller–Rabin:\n", "Not divisible by any prime from 2 to 37.\nMiller–Rabin:\n") + `n − 1 = 2^${k} × ${d}\n\n`;
  for (const a of SMALL_PRIMES) {
    let x = pow(a, d, n);
    const seq = [x];
    let ok = x === 1n || x === n - 1n;
    for (let j = 1; j < k && !ok; j++) {
      x = (x * x) % n;
      seq.push(x);
      ok = x === n - 1n;
    }
    log += `a=${a}: ${seq.join(" → ")} ${ok ? "✓" : "✗"}\n`;
    if (!ok) return { ok, log: log + t("✗ hợp số, bỏ", "✗ composite, rejected") };
  }
  return { ok: true, log: log + t(`✓ ${n} là số nguyên tố`, `✓ ${n} is prime`) };
}

/** Extended Euclid on (phi, e): every row satisfies t * e ≡ r (mod phi); the last row has r = 1, so its t is d (mod phi). */
export function euclidRows(phi: bigint, e: bigint): EuclidRow[] {
  const rows: EuclidRow[] = [[phi, null, 0n], [e, null, 1n]];
  while (rows[rows.length - 1][0] !== 1n) {
    const [a, b] = rows.slice(-2), k = a[0] / b[0];
    rows.push([a[0] - k * b[0], k, a[2] - k * b[2]]);
  }
  return rows;
}

export const privateExponent = (rows: EuclidRow[], phi: bigint): bigint => ((rows[rows.length - 1][2] % phi) + phi) % phi;
