import test from 'node:test';
import assert from 'node:assert/strict';
import { GRAVITY, advance, alive, brightness, burst } from '../src/lib/fireworks.ts';
import { parseVoice, speechLang } from '../src/lib/speech.ts';

test('a burst throws sparks in every direction from one point', () => {
  const sparks = burst(100, 100, () => 0.5, 72);
  assert.equal(sparks.length, 72);
  assert.ok(sparks.every((s) => s.x === 100 && s.y === 100 && alive(s)));
  assert.ok(sparks.some((s) => s.vx > 0) && sparks.some((s) => s.vx < 0) && sparks.some((s) => s.vy > 0) && sparks.some((s) => s.vy < 0));
});
test('sparks slow down, fall under gravity, fade and die', () => {
  const s = burst(0, 0, () => 0.5, 8)[0], speed0 = Math.hypot(s.vx, s.vy), b0 = brightness(s);
  advance(s, 0.2);
  assert.ok(Math.hypot(s.vx, s.vy) < speed0, 'drag slows it');
  assert.ok(brightness(s) < b0, 'it dims');
  const still = { x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 5, hue: 0, size: 2 };
  advance(still, 0.5);
  assert.ok(still.y > 0 && still.y < GRAVITY * 0.5, 'gravity pulls it down');
  for (let i = 0; i < 40; i++) advance(s, 0.1);
  assert.ok(!alive(s) && brightness(s) === 0);
});
test('the game sounds are the default; only an explicit 1 switches to the voice', () => {
  assert.equal(parseVoice(null), false);
  assert.equal(parseVoice('0'), false);
  assert.equal(parseVoice('1'), true);
});
test('speech language follows the room language', () => {
  assert.equal(speechLang('vi'), 'vi-VN');
  assert.equal(speechLang('en'), 'en-US');
});
