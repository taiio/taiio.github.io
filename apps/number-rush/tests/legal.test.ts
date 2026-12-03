import test from 'node:test';
import assert from 'node:assert/strict';
import { LEGAL } from '../src/lib/legal.ts';

test('privacy policy and deletion page exist in both languages with the same structure', () => {
  for (const id of ['privacy', 'deletion'] as const) {
    assert.equal(LEGAL.vi[id].sections.length, LEGAL.en[id].sections.length, id);
    LEGAL.en[id].sections.forEach((s, i) => assert.equal(s.p.length, LEGAL.vi[id].sections[i].p.length, `${id} section ${i}`));
  }
});
test('every contact placeholder can become a link, and nothing else in braces is left over', () => {
  for (const l of ['vi', 'en'] as const) for (const id of ['privacy', 'deletion'] as const) {
    const text = LEGAL[l][id].sections.flatMap((s) => s.p).join('\n');
    assert.ok(text.includes('{email}'), `${l}/${id} has no contact`);
    assert.equal(text.replaceAll('{email}', '').match(/[{}]/), null);
  }
});
