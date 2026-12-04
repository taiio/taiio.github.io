import test from 'node:test';
import assert from 'node:assert/strict';
import { INTRO, MESSAGE, bootLines, catLines, hexdump, run, scramble } from '../src/lib/script.ts';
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
  const rows = run('banner', ctx).lines.filter((l) => l[0].fit);
  assert.equal(rows.length, 5);
  assert.equal(new Set(rows.map((r) => r[0].fit!.cols)).size, 1, 'every row shares one width, so the font is the same on every row');
});
test('contact has a mailto link and the profile links', () => {
  const hrefs = run('contact', ctx).lines.flat().map((p) => p.href);
  assert.ok(hrefs.includes(`mailto:${resume.email}`));
  resume.links.forEach((l) => assert.ok(hrefs.includes(l.href)));
});
test('boot log scans the real apps and is deterministic for a given random source', () => {
  const a = text(bootLines(apps, 'Tai Pham', () => 0.5)), b = text(bootLines(apps, 'Tai Pham', () => 0.5));
  assert.equal(a, b);
  assert.match(a, /2 services found/);
  assert.match(a, /\/caro\/\s+open\s+Caro Online/);
  assert.match(a, /loading profile: tai pham/);
  assert.match(a, /ACCESS GRANTED/);
});
test('the hex dump really contains the hidden message: bytes and text column both decode to it', () => {
  const rows = hexdump(MESSAGE);
  const bytes = rows.flatMap((r) => r[0].text.slice(8).trim().split(/\s+/).map((h) => parseInt(h, 16)));
  assert.equal(new TextDecoder().decode(new Uint8Array(bytes)), MESSAGE);
  assert.equal(rows.map((r) => r[1].text).join(''), MESSAGE);
  assert.ok(rows.every((r) => r[1].decode && r[0].text.length + r[1].text.length <= 44), 'rows are short enough for a phone');
});
test('scramble keeps length and spaces, reveals from the left, and ends as the real text', () => {
  const msg = 'Hi! You found me';
  const mid = scramble(msg, 4, () => 0.1);
  assert.equal(mid.length, msg.length);
  assert.equal(mid.slice(0, 4), 'Hi! ');
  assert.equal(mid[7], ' ');
  assert.equal(scramble(msg, msg.length), msg);
});
test('joke commands: hack and coffee print live, fortune is random but deterministic for a source, rm is polite', () => {
  assert.equal(run('hack', ctx).slow, true);
  assert.equal(run('coffee', ctx).slow, true);
  assert.equal(text(run('fortune', ctx, () => 0).lines), text(run('fortune', ctx, () => 0).lines));
  assert.notEqual(text(run('fortune', ctx, () => 0).lines), text(run('fortune', ctx, () => 0.99).lines));
  assert.match(text(run('rm -rf /', ctx).lines), /nice try/);
});
test('the rice cat: coloured rows that share one width, fur white, nori green, nose amber', () => {
  const rows = catLines();
  assert.ok(rows.length > 20 && rows.length < 60);
  assert.equal(new Set(rows.map((r) => r[0].fit!.cols)).size, 1);
  const tones = new Set(rows.flat().map((p) => p.tone));
  for (const tone of ['cmd', 'ok', 'warn']) assert.ok(tones.has(tone as never), tone);
  assert.ok(rows.every((r) => r.map((p) => p.text).join('').length <= r[0].fit!.cols));
  assert.ok(run('meow', ctx).lines.length > rows.length);
});
