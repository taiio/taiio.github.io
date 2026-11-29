import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { DICT } from '../src/lib/i18n.ts';

const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
test('every translation key used in the UI exists in both languages', () => {
  const files = ['src/pages', 'src/components'].flatMap(walk).filter((f) => /\.(ts|tsx)$/.test(f));
  const keys = new Set<string>();
  for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/\bt\(\s*'([\w.]+)'/g)) if (!m[1].endsWith('.')) keys.add(m[1]);
  assert.ok(keys.size > 40);
  for (const k of keys) { assert.ok(k in DICT.en, `missing en: ${k}`); assert.ok(k in DICT.vi, `missing vi: ${k}`); }
  for (const k of ['status.waiting', 'status.playing', 'status.finished', 'mark.0', 'mark.5', 'pen.blue', 'pen.brown']) assert.ok(k in DICT.vi, k);
});
