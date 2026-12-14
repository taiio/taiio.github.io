import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from '../src/lib/steps.ts';
import { generateKeys } from '../src/lib/generate.ts';
import { getBytes, showBytes } from '../src/lib/input.ts';
import { parseCalc } from '../src/lib/markup.ts';
import { fmt } from '../src/lib/format.ts';
import { isPrime } from '../src/lib/bigmath.ts';
import { makeT } from '../src/lib/types.ts';

const t = makeT('en');
const base = { type: 'dec' as const, msg: '65 100', p: '61', q: '53', e: '17', base: 10 as const, gen: null, t };
const ok = (o = {}) => { const r = build({ ...base, ...o }); assert.ok(r.ok, r.ok ? '' : r.error); return r.ok ? r : (undefined as never); };

test('textbook key p=61 q=53 e=17: n=3233, phi=3120, d=2753; 65 encrypts to 2790 and decrypts back', () => {
  const { keys } = ok();
  assert.deepEqual([keys.n, keys.phi, keys.d], [3233n, 3120n, 2753n]);
  assert.equal(keys.c[0], 2790n);
  assert.deepEqual(keys.m, [65n, 100n]);
  assert.deepEqual(keys.c, keys.bytes.map((m) => BigInt(m) ** 17n % 3233n));
});
test('the steps tell a consistent story: counters never go back, the last step ends the walk and says everything matched', () => {
  const { steps, keys } = ok();
  for (let i = 1; i < steps.length; i++) {
    assert.ok(steps[i].nc >= steps[i - 1].nc && steps[i].nm >= steps[i - 1].nm && steps[i].stage >= steps[i - 1].stage, `step ${i}`);
  }
  assert.equal(steps.at(-1)!.end, true);
  assert.match(steps.at(-1)!.calc, /✓/);
  assert.equal(steps.at(-1)!.nc, keys.c.length);
  assert.equal(steps.filter((s) => s.done === 'c').length, 2);
  assert.equal(steps.filter((s) => s.done === 'm').length, 2);
});
test('square-and-multiply runs one step per exponent bit, plus one that stores the result', () => {
  const { steps } = ok({ msg: '65' });
  const bitsE = 17n.toString(2).length, bitsD = 2753n.toString(2).length;
  assert.equal(steps.filter((s) => s.hm === 0).length, bitsE + 1);
  assert.equal(steps.filter((s) => s.hc === 0).length, bitsD + 1);
});
test('calculation markers are balanced in every step (the screen can always draw them)', () => {
  for (const s of ok().steps) assert.equal((s.calc.match(/\{\{/g) ?? []).length, (s.calc.match(/\}\}/g) ?? []).length);
});
test('the base only changes how numbers are written, not the result', () => {
  assert.deepEqual(ok({ base: 2 }).keys.c, ok({ base: 16 }).keys.c);
  assert.match(ok({ base: 16 }).steps.at(-2)!.calc, /[0-9a-f]{2}/);
});
test('text input: UTF-8 bytes, so a short word round-trips through a real-size key', () => {
  const { keys } = ok({ type: 'text', msg: 'Hi', p: '1000003', q: '1000033', e: '65537' });
  assert.deepEqual(keys.m.map(Number), [72, 105]);
});
test('bad input is refused with a message, never a crash', () => {
  const err = (o: object) => { const r = build({ ...base, ...o }); assert.equal(r.ok, false); return r.ok ? '' : r.error; };
  assert.match(err({ p: '60' }), /two different primes/);
  assert.match(err({ q: '61' }), /two different primes/);
  assert.match(err({ p: 'abc' }), /positive integer/);
  assert.match(err({ msg: '' }), /1 to 32 bytes/);
  assert.match(err({ msg: '4000' }), /smaller than n = 3233/);
  assert.match(err({ e: '15' }), /gcd/);
  assert.match(err({ type: 'hex', msg: 'zz' }), /groups of 2/);
});
test('random key generation: primes in range, p != q, e coprime with phi, and the log ends with the chosen numbers', () => {
  let seed = 12345;
  const rand32 = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0);
  const g = generateKeys(1000, 5000, rand32, t);
  assert.ok(g.ok);
  if (!g.ok) return;
  assert.ok(isPrime(g.p) && isPrime(g.q) && g.p !== g.q);
  assert.ok(g.p >= 1000n && g.p <= 5000n && g.q >= 1000n && g.q <= 5000n);
  assert.equal(g.gen.p.at(-1), g.p);
  assert.ok(g.gen.p.slice(0, -1).every((x) => !isPrime(x)), 'every earlier candidate was rejected');
  assert.ok(build({ ...base, msg: '65', p: String(g.p), q: String(g.q), e: String(g.e), gen: g.gen }).ok);
  assert.equal(generateKeys(10, 11, rand32, t).ok, false, 'not enough primes in the range');
  assert.equal(generateKeys(5, 2, rand32, t).ok, false);
});
test('input types: parse, and show the same values in another type', () => {
  assert.deepEqual(getBytes('hex', '48 69', t), [72, 105]);
  assert.deepEqual(getBytes('bin', '01001000', t), [72]);
  assert.deepEqual(getBytes('dec', '1, 2  3', t), [1, 2, 3]);
  assert.deepEqual(getBytes('text', 'é', t), [195, 169]);
  assert.equal(showBytes('hex', [72, 105]), '48 69');
  assert.equal(showBytes('text', [72, 105]), 'Hi');
  assert.equal(showBytes('hex', [300]), null, 'a value bigger than a byte cannot be written as hex/text/bin');
  assert.equal(showBytes('dec', [300, 5]), '300 5');
  assert.equal(fmt(5, 2), '00000101');
  assert.equal(fmt(10, 16), '0a');
  assert.equal(fmt(10n, 10), '10');
});
test('markup: marked values keep their role, terms get a tooltip, words that merely contain a term do not', () => {
  const segs = parseCalc('r = {{cur|42}} mod 5\nmodulus {{sa|7}}²', t);
  assert.deepEqual(segs.filter((s) => s.cls).map((s) => [s.cls, s.text]), [['cur', '42'], ['sa', '7']]);
  assert.ok(segs.find((s) => s.text === 'mod' && s.tip));
  assert.ok(segs.find((s) => s.text === '²' && s.tip));
  assert.equal(segs.find((s) => s.text.includes('modulus'))?.tip, undefined);
  assert.equal(segs.map((s) => s.text).join(''), 'r = 42 mod 5\nmodulus 7²', 'nothing is lost or duplicated');
});
