import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePrimeSync, createPublicKey, createPrivateKey } from 'node:crypto';
import { euclidRows, gcd, isPrime, pow, primalityReport, privateExponent } from '../src/lib/bigmath.ts';
import { makePem } from '../src/lib/der.ts';
import { makeT } from '../src/lib/types.ts';

const t = makeT('en');

test('pow is modular exponentiation: the textbook example 65^17 mod 3233 = 2790', () => {
  assert.equal(pow(65n, 17n, 3233n), 2790n);
  assert.equal(pow(2790n, 2753n, 3233n), 65n);
  assert.equal(pow(5n, 0n, 7n), 1n);
});
test('gcd', () => { assert.equal(gcd(48n, 18n), 6n); assert.equal(gcd(17n, 3120n), 1n); });
test('isPrime agrees with trial division for every number below 3000', () => {
  const slow = (n: number) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  for (let n = 0; n < 3000; n++) assert.equal(isPrime(BigInt(n)), slow(n), String(n));
  assert.equal(isPrime(2n ** 61n - 1n), true, 'a Mersenne prime');
  assert.equal(isPrime(2n ** 61n + 1n), false);
});
test('primalityReport gives the same verdict as isPrime and explains it', () => {
  for (const n of [97n, 3233n, 1009n, 1001n, 561n, 7919n]) assert.equal(primalityReport(n, t).ok, isPrime(n), String(n));
  assert.match(primalityReport(561n, t).log, /561 = 3 × 187/);
  assert.match(primalityReport(7919n, t).log, /Miller–Rabin/);
});
test('extended Euclid gives the private exponent: p=61 q=53 e=17 -> d=2753', () => {
  const rows = euclidRows(3120n, 17n), d = privateExponent(rows, 3120n);
  assert.equal(d, 2753n);
  assert.equal((17n * d) % 3120n, 1n);
  assert.ok(rows.every(([r, , tt]) => (tt * 17n - r) % 3120n === 0n), 'every row satisfies t*e = r (mod phi)');
});
test('the DER/PEM written for a real 512-bit key is accepted by OpenSSL and holds the same numbers', () => {
  const p = generatePrimeSync(256, { bigint: true }), q = generatePrimeSync(256, { bigint: true }), e = 65537n;
  const n = p * q, phi = (p - 1n) * (q - 1n), d = privateExponent(euclidRows(phi, e), phi);
  const { pub, priv } = makePem({ n, e, d, p, q });
  const jwk = createPublicKey(pub).export({ format: 'jwk' }) as { n: string; e: string };
  assert.equal(BigInt('0x' + Buffer.from(jwk.n, 'base64url').toString('hex')), n);
  assert.equal(BigInt('0x' + Buffer.from(jwk.e, 'base64url').toString('hex')), e);
  const pj = createPrivateKey(priv).export({ format: 'jwk' }) as { d: string; p: string; q: string };
  assert.equal(BigInt('0x' + Buffer.from(pj.d, 'base64url').toString('hex')), d);
  assert.equal(new Set([BigInt('0x' + Buffer.from(pj.p, 'base64url').toString('hex')), BigInt('0x' + Buffer.from(pj.q, 'base64url').toString('hex'))]).size, 2);
});
