import test from 'node:test';
import assert from 'node:assert/strict';
import { localeFromFacebook, roomFromEntry } from '../src/platform/entry.ts';

test('Facebook locale: Vietnamese stays Vietnamese, everything else is English', () => {
  assert.equal(localeFromFacebook('vi_VN'), 'vi');
  assert.equal(localeFromFacebook('en_US'), 'en');
  assert.equal(localeFromFacebook('th_TH'), 'en');
  assert.equal(localeFromFacebook(null), 'en');
});
test('invite entry data: only a well-formed room code is accepted', () => {
  assert.equal(roomFromEntry({ room: 'K7M2Q' }), 'K7M2Q');
  assert.equal(roomFromEntry({ room: 'k7m2q' }), 'K7M2Q');
  for (const bad of [null, undefined, {}, { room: 'K7M2' }, { room: 'K7M2QX' }, { room: 'K7 M2' }, { room: 12345 }, 'K7M2Q', { room: '../../x' }]) {
    assert.equal(roomFromEntry(bad), null);
  }
});
