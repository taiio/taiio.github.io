import test from 'node:test';
import assert from 'node:assert/strict';
import { INTRO, bootLines, run } from '../src/lib/script.ts';
import type { Context, Line } from '../src/lib/script.ts';
import { resume } from '../src/data/resume.ts';

const apps = [
  { slug: 'caro', name: 'Caro Online', description: 'Gomoku', tags: ['Game'], path: '/caro' },
  { slug: 'number-rush', name: 'Number Rush', description: 'Race', tags: [], path: '/number-rush' },
];
const ctx: Context = { resume, apps };
const text = (lines: Line[]) => lines.map((l) => l.map((p) => p.text).join('')).join('\n');

test('ls lists every app with a clickable url that ends with a slash', () => {
  const out = run('ls', ctx).lines;
  assert.match(text(out), /Caro Online/);
  const links = out.flat().filter((p) => p.href).map((p) => p.href);
  assert.deepEqual(links, ['/caro/', '/number-rush/']);
});
test('the typed intro commands are all real commands', () => {
  for (const cmd of INTRO) assert.ok(run(cmd, ctx).lines.length > 0, cmd);
});
test('open works by slug, name and number, and says so when it cannot', () => {
  for (const arg of ['caro', 'Caro Online', '1']) assert.deepEqual(run(`open ${arg}`, ctx).action, { type: 'open', href: '/caro/' });
  assert.equal(run('open nope', ctx).action, undefined);
  assert.match(text(run('open', ctx).lines), /usage/);
});
test('clear is an action, unknown commands behave like a shell, blank input prints nothing', () => {
  assert.deepEqual(run('clear', ctx).action, { type: 'clear' });
  assert.match(text(run('hack-the-planet', ctx).lines), /command not found/);
  assert.deepEqual(run('   ', ctx).lines, []);
});
test('the banner is a single 5-row block, flagged so the page can scale it to the screen', () => {
  const rows = run('banner', ctx).lines.filter((l) => l[0].big);
  assert.equal(rows.length, 5);
});
test('contact has a mailto link and the profile links', () => {
  const hrefs = run('contact', ctx).lines.flat().map((p) => p.href);
  assert.ok(hrefs.includes(`mailto:${resume.email}`));
  resume.links.forEach((l) => assert.ok(hrefs.includes(l.href)));
});
test('boot log is deterministic for a given random source and mentions the app count', () => {
  const a = text(bootLines(5, () => 0.5)), b = text(bootLines(5, () => 0.5));
  assert.equal(a, b);
  assert.match(a, /5 found/);
  assert.match(a, /ACCESS GRANTED/);
});
