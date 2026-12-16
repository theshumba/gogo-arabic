import { it, expect } from 'vitest';
import { kitchenTable, supperProgress, invitations } from '../story/supper.js';
import { firstMorning, kitchen, lining, homecoming } from '../story/basket.js';
import { carried } from '../bag.js';
import reducer, { setOpeningFact } from '../../store/slices/openingSlice.js';
import { WORDS } from '../../data/opening/learning.js';
const apply = (s, k) => reducer(s, setOpeningFact(k));
it('preserves separate histories for the loaf and the knot', () => {
  let s = apply(undefined, 'openedKnot');
  expect(s.facts.openedKnot).toBeFalsy();
  for (const k of [
    'errand',
    'basketKnot',
    'openedKnot',
    'bread',
    'loafShared',
    'loafHome',
    'delivered',
  ])
    s = apply(s, k);
  expect(s.facts.loafHome).toBeFalsy();
  expect(carried(s.facts)[0].text).toContain('Seven');
  expect(kitchen(s)[0].options.map((x) => x.key)).not.toContain('thread');
  expect(lining(s.facts)[0].en).toMatch(/yours/);
  expect(lining({})).toEqual([]);
  expect(homecoming({})).toEqual([]);
  const words = firstMorning({ ...s.facts, cup: true })[0].options[0].then();
  expect(words[2].page.wordId).toBe('maa');
  expect(words[3].en).toMatch(/Hassan/);
});
it('connects seven saved activities to Mum without granting any trial credit', () => {
  const records = [
    { found: { soup: true } },
    { guide: { 0: true } },
    { friends: { 0: { gift: 0 } } },
    { visited: { a: true, b: true } },
    { books: { 0: { orders: 1 } } },
    { wins: 1 },
    { village: 0 },
  ];
  const storage = {
    getItem: (k) =>
      JSON.stringify(records[invitations.findIndex(([id]) => k === 'gogo-revamp:' + id + '-v1')]),
  };
  let s = apply(undefined, 'supper0');
  expect(s.facts.supper0).toBeFalsy();
  for (const k of ['errand', 'bread', 'delivered']) s = apply(s, k);
  for (let i = 0; i < 7; i++) {
    const prompt = kitchenTable(s.facts, storage)[0].options[0].then()[0];
    expect(prompt.options.filter((x) => x.correct)).toHaveLength(1);
    expect(prompt.options.find((x) => x.correct).ar).toBe(WORDS[invitations[i][2]].ar);
    s = apply(s, 'supper' + i);
  }
  expect(s.facts.supperBook).toBe(true);
  expect(supperProgress(s.facts, storage).count).toBe(7);
  expect(kitchenTable(s.facts, storage)).toEqual([]);
  expect(s.trialHistory).toEqual([]);
});
