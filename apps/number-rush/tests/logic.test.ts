import test from 'node:test';
import assert from 'node:assert/strict';
import { FONTS } from '../src/lib/fonts.ts';
import { SHAPES, SPINS, cellRatio, isShape, isSpin, mk, layout, needsCue, validConfig, boardAspect, soleWinner, tiltedBox, PAD } from '../src/lib/game.ts';
import { markShape, STYLES } from '../src/lib/mark.ts';
import { DICT, t } from '../src/lib/i18n.ts';
import type { Key } from '../src/lib/i18n.ts';

test('grid is derived from the highest number and always fits', () => {
  for (let m = 2; m <= 400; m++) { const c = mk(m); assert.ok(c.cols * c.rows >= m && c.cols - c.rows <= 1); }
  assert.deepEqual([mk(49).rows, mk(49).cols], [7, 7]);
});
test('config validation', () => {
  assert.ok(validConfig(49, 8)); assert.ok(!validConfig(1, 2)); assert.ok(!validConfig(401, 2)); assert.ok(!validConfig(49, 9)); assert.ok(!validConfig(49, 1));
});
test('layout: deterministic, all numbers, tilt <= 65deg, no overlapping tap areas', () => {
  for (const max of [6, 49, 100, 200, 400]) {
    const cfg = mk(max), a = layout('K7M2', cfg);
    assert.deepEqual(a, layout('K7M2', cfg));
    assert.deepEqual(a.map((i) => i.n).sort((x, y) => x - y), Array.from({ length: max }, (_, i) => i + 1));
    assert.ok(a.every((i) => Math.abs(i.rot) <= 65));
    const k = 1 / boardAspect(cfg); let bad = 0;
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
      const m = (a[i].w + a[j].w) / 2 - 0.4;
      if (Math.abs(a[i].x - a[j].x) < m && Math.abs((a[i].y - a[j].y) * k) < m) bad++;
    }
    assert.equal(bad, 0, `overlaps for max=${max}`);
  }
  assert.notDeepEqual(layout('AAAA', mk(49)), layout('BBBB', mk(49)));
});
test('shapes: every shape holds all the numbers, wide is landscape, tall is portrait, square stays as it was', () => {
  for (let max = 2; max <= 400; max++) {
    for (const shape of SHAPES) {
      const c = mk(max, 0, 2, shape);
      assert.ok(c.cols * c.rows >= max, `${shape} ${max} holds every number`);
      assert.ok(c.cols * c.rows - max < Math.max(c.cols, c.rows), `${shape} ${max} wastes less than one line`);
      if (shape === 'wide') assert.ok(c.cols >= c.rows, `wide ${max}`);
      if (shape === 'tall') assert.ok(c.rows >= c.cols, `tall ${max}`);
    }
    const sq = mk(max); assert.equal(sq.cols, Math.ceil(Math.sqrt(max))); assert.equal(sq.shape, 'square');
  }
  const w = mk(100, 0, 2, 'wide'), t = mk(100, 0, 2, 'tall');
  assert.ok(w.cols / w.rows > 1.4 && w.cols / w.rows < 2.4, `wide 100 is ${w.cols}x${w.rows}`);
  assert.ok(t.rows / t.cols > 1.4 && t.rows / t.cols < 2.4, `tall 100 is ${t.cols}x${t.rows}`);
  assert.ok(boardAspect(w) > 1 && boardAspect(t) < 1);
  assert.ok(isShape('wide') && !isShape('round') && !isShape(undefined));
});
test('stretching the board to fill a frame: positions never change, numbers shrink to the shorter side of their cell, nothing overlaps', () => {
  assert.equal(cellRatio(100, 100 * ((mk(49).rows + 0.8) / (mk(49).cols + 0.8)), mk(49)), 1, 'a frame with the natural shape has square cells');
  assert.ok(cellRatio(800, 300, mk(49)) < 1 && cellRatio(300, 800, mk(49)) > 1);
  for (const rho of [0.5, 0.75, 1.5]) for (const max of [49, 100, 250]) {
    const cfg = mk(max), base = layout('K7M2', cfg), a = layout('K7M2', cfg, undefined, rho);
    const k = rho / boardAspect(cfg);   // height of the board in units of its width
    a.forEach((i, n) => { assert.equal(i.x, base[n].x); assert.equal(i.y, base[n].y); });
    if (rho < 1) assert.ok(a.every((i, n) => i.sz <= base[n].sz + 1e-9), 'wide cells: numbers are no bigger than in square cells');
    const u = 100 / (cfg.cols + 2 * PAD);
    assert.ok(a.every((i) => i.w <= Math.min(1, rho) * u * 0.68 + 1e-9), 'tap areas fit the cell');
    const boxes = a.map((i) => { const b = tiltedBox(String(i.n).length, i.rot); return { x: i.x, y: i.y * k, hw: (b.w * i.sz) / 2, hh: (b.h * i.sz) / 2 }; });
    for (let p = 0; p < boxes.length; p++) for (let q = p + 1; q < boxes.length; q++) {
      assert.ok(!(Math.abs(boxes[p].x - boxes[q].x) < boxes[p].hw + boxes[q].hw && Math.abs(boxes[p].y - boxes[q].y) < boxes[p].hh + boxes[q].hh), `rho ${rho} max ${max}`);
    }
  }
});
test('spin: slight tilt stays readable; free spin turns numbers any way up to upside down, and still never overlaps', () => {
  assert.ok(isSpin('free') && isSpin('tilt') && !isSpin('upside') && SPINS.length === 2);
  for (const shape of SHAPES) for (const max of [49, 100, 250]) {
    const tilt = layout('K7M2', mk(max, 0, 2, shape, 'tilt')), free = layout('K7M2', mk(max, 0, 2, shape, 'free'));
    assert.ok(tilt.every((i) => Math.abs(i.rot) <= 55));
    assert.ok(free.every((i) => Math.abs(i.rot) <= 180));
    assert.ok(free.filter((i) => Math.abs(i.rot) > 90).length >= free.length * 0.3, 'a good share of numbers is upside down');
    assert.ok(free.filter((i) => Math.abs(i.rot) < 30).length >= 1 && free.some((i) => Math.abs(i.rot) > 150), 'upright and near-180 both occur');
    const cfg = mk(max, 0, 2, shape, 'free'), k = 1 / boardAspect(cfg), u = 100 / (cfg.cols + 2 * PAD);
    const boxes = free.map((i) => { const b = tiltedBox(String(i.n).length, i.rot); return { x: i.x, y: i.y * k, hw: (b.w * i.sz) / 2, hh: (b.h * i.sz) / 2 }; });
    for (let a = 0; a < boxes.length; a++) for (let b = a + 1; b < boxes.length; b++) {
      assert.ok(!(Math.abs(boxes[a].x - boxes[b].x) < boxes[a].hw + boxes[b].hw && Math.abs(boxes[a].y - boxes[b].y) < boxes[a].hh + boxes[b].hh), `${shape} ${max} free`);
    }
    for (const i of free) assert.ok(Math.min(i.x / u, (100 - i.x) / u, (i.y * k) / u, ((100 - i.y) * k) / u) >= 0.7);
  }
});
test('layout: on every shape no numbers overlap and none touch the edge', () => {
  for (const shape of SHAPES) for (const max of [12, 49, 100, 250]) {
    const cfg = mk(max, 0, 2, shape), a = layout('K7M2', cfg), k = 1 / boardAspect(cfg), u = 100 / (cfg.cols + 2 * PAD);
    const boxes = a.map((i) => { const b = tiltedBox(String(i.n).length, i.rot); return { x: i.x, y: i.y * k, hw: (b.w * i.sz) / 2, hh: (b.h * i.sz) / 2 }; });
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      assert.ok(!(Math.abs(boxes[i].x - boxes[j].x) < boxes[i].hw + boxes[j].hw && Math.abs(boxes[i].y - boxes[j].y) < boxes[i].hh + boxes[j].hh), `${shape} ${max}`);
    }
    for (const i of a) assert.ok(Math.min(i.x / u, (100 - i.x) / u, (i.y * k) / u, ((100 - i.y) * k) / u) >= 0.7, `${shape} ${max} edge`);
  }
});
test('layout: the tilted numbers themselves never overlap (not just their tap areas)', () => {
  for (const max of [6, 49, 100, 200, 400]) {
    const cfg = mk(max), a = layout('K7M2', cfg), k = 1 / boardAspect(cfg), u = 100 / (cfg.cols + 2 * PAD);
    // each number's bounding box, in percent of the board width
    const boxes = a.map((i) => { const b = tiltedBox(String(i.n).length, i.rot); return { x: i.x, y: i.y * k, hw: (b.w * i.sz) / 2, hh: (b.h * i.sz) / 2 }; });
    let bad = 0;
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      if (Math.abs(boxes[i].x - boxes[j].x) < boxes[i].hw + boxes[j].hw && Math.abs(boxes[i].y - boxes[j].y) < boxes[i].hh + boxes[j].hh) bad++;
    }
    assert.equal(bad, 0, `overlapping numbers for max=${max}`);
    assert.ok(a.every((i) => i.sz <= u * 0.82 + 1e-9), 'numbers stay inside their cell');
  }
});
test('layout: even very wide, tall handwriting fonts (levels 4-5) never overlap', () => {
  for (const glyph of [{ w: 0.7, h: 1 }, { w: 0.9, h: 1.1 }, { w: 1.1, h: 1.3 }]) {
    for (const max of [49, 100, 200, 400]) {
      const cfg = mk(max), a = layout('K7M2', cfg, glyph), k = 1 / boardAspect(cfg);
      const boxes = a.map((i) => { const b = tiltedBox(String(i.n).length, i.rot, glyph); return { x: i.x, y: i.y * k, hw: (b.w * i.sz) / 2, hh: (b.h * i.sz) / 2 }; });
      let bad = 0;
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        if (Math.abs(boxes[i].x - boxes[j].x) < boxes[i].hw + boxes[j].hw && Math.abs(boxes[i].y - boxes[j].y) < boxes[i].hh + boxes[j].hh) bad++;
      }
      assert.equal(bad, 0, `glyph ${glyph.w}x${glyph.h}, max=${max}`);
    }
  }
  assert.ok(layout('K7M2', mk(100), { w: 0.9, h: 1.1 })[0].sz <= layout('K7M2', mk(100))[0].sz, 'a wider font gets a smaller size');
});
test('layout: Rock Salt is drawn at 70% of the size every other font would get', () => {
  const rock = FONTS.findIndex((f) => f.name === 'Rock Salt'), cfg = mk(100), g = { w: 0.9, h: 1.1 };
  const a = layout('K7M2', { ...cfg, font: 0 }, g), b = layout('K7M2', { ...cfg, font: rock }, g);
  assert.ok(rock > 0);
  a.forEach((it, i) => { assert.ok(Math.abs(b[i].sz - it.sz * 0.7) < 1e-9, `number ${it.n}`); assert.equal(b[i].x, it.x); });
});
test('layout: wide numbers are smaller and tilt less than single digits', () => {
  const a = layout('K7M2', mk(200));
  assert.ok(a.filter((i) => i.n >= 100).every((i) => Math.abs(i.rot) <= 35));
});
test('layout: every number keeps clear of the board edge, so the bottom row is never clipped', () => {
  for (const max of [6, 49, 100, 200, 400]) {
    const cfg = mk(max), u = 100 / (cfg.cols + 2 * PAD), k = 1 / boardAspect(cfg);
    for (const i of layout('K7M2', cfg)) {
      const left = i.x / u, right = (100 - i.x) / u, top = (i.y * k) / u, bottom = ((100 - i.y) * k) / u;   // distances in cells
      assert.ok(Math.min(left, right, top, bottom) >= 0.7, `max=${max} number ${i.n} is too close to an edge`);
    }
  }
});
test('series: only a strict leader wins the round', () => {
  assert.equal(soleWinner([3, 1, 0]), 0); assert.equal(soleWinner([1, 4]), 1);
  assert.equal(soleWinner([2, 2, 1]), null); assert.equal(soleWinner([0, 0]), null);
});
test('6/9 cue', () => { assert.ok(needsCue(6) && needsCue(19) && needsCue(96) && !needsCue(7) && !needsCue(48)); });
test('marks: deterministic, six distinct styles, tilt <= 18deg, stays inside the cell', () => {
  assert.equal(STYLES.length, 6);
  assert.equal(new Set(STYLES.map((_, s) => JSON.stringify(markShape(7, s)))).size, 6);
  for (let s = 0; s < 6; s++) for (let seed = 0; seed < 300; seed++) {
    const m = markShape(seed, s); assert.deepEqual(m, markShape(seed, s)); assert.ok(Math.abs(m.rot) <= 18);
    const th = (m.rot * Math.PI) / 180;
    const segs: [string, boolean][] = [...m.paths.map((p): [string, boolean] => [p, true]), ...(m.extra ? [[m.extra, false] as [string, boolean]] : [])];
    for (const [d, rotated] of segs) {
      const n = (d.match(/-?[\d.]+/g) ?? []).map(Number);
      for (let i = 0; i < n.length; i += 2) {
        let x = n[i], y = n[i + 1];
        if (rotated) { const dx = x - 50, dy = y - 50; x = 50 + dx * Math.cos(th) - dy * Math.sin(th); y = 50 + dx * Math.sin(th) + dy * Math.cos(th); }
        assert.ok(x >= 0 && x <= 100 && y >= 0 && y <= 100, `style ${s} seed ${seed} leaves the cell`);
      }
    }
  }
});
test('i18n: vi and en have the same keys and the same {params}', () => {
  assert.deepEqual(Object.keys(DICT.vi).sort(), Object.keys(DICT.en).sort());
  for (const k of Object.keys(DICT.en) as Key[]) assert.deepEqual((DICT.vi[k].match(/\{\w+\}/g) || []).sort(), (DICT.en[k].match(/\{\w+\}/g) || []).sort(), k);
  assert.equal(t('vi', 'progress', { n: 3, max: 49 }), '3 / 49');
});
