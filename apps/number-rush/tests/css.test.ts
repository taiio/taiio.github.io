import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Regression: a hover rule once turned the dark "primary" button white while its text stayed cream (white on white).
test('button hover styles only apply on real pointers and never override the primary button colours unsafely', () => {
  const css = readFileSync('src/globals.css', 'utf8');
  const outsideMedia = css.replace(/@media \(hover:hover\)\{[\s\S]*?\n\}/g, '');
  assert.ok(!/\.btn[^{}]*:hover[^{}]*\{[^}]*background/.test(outsideMedia), 'a .btn:hover background rule exists outside @media (hover:hover)');
  assert.match(css, /\.btn\.primary:hover:not\(:disabled\)\{background:#000\}/);
  assert.match(css, /\.btn:not\(\.primary\):not\(\.done\):hover/);
});
