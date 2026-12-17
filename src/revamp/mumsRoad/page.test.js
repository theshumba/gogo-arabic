import { it, expect } from 'vitest';
import { ids, key, isMumsRoad, hasSeaAnswer, hasEighthPage } from './archive.js';
import { start, change, read, save } from './road.js';
import { atPage, bookSlots } from './folio.js';
import { leafText, quoted, picks, chosenLines } from './page.js';
import { stories } from './stories.js';
function ending() {
  const state = start();
  for (const id of ids) state.records[id] = { at: 12, answers: Array(12).fill(2), written: 0 };
  return state;
}
function shelf(s) {
  const data = new Map([[key, JSON.stringify(s)]]);
  return { getItem: (k) => data.get(k), setItem: (k, s) => data.set(k, s) };
}
it('takes an exact sentence from every shared story, including when a listener asks no questions', () => {
  expect(picks.length).toBe(48);
  expect(new Set(picks.map((q) => q.pair[0])).size).toBe(48);
  for (const [i, q] of picks.entries()) {
    expect(q.id).toBe(stories[i].id);
    expect(stories[i].body[q.at][1]).toContain(q.pair[0]);
    expect(q.pair[1].length).toBeGreaterThan(15);
    expect(quoted(Math.floor(i / 6), i % 6)).toEqual(q);
  }
});
it('recognises all eight illuminated windows even when you tap near the edge', () => {
  expect(atPage(5, 211)).toBe(-1);
  for (const [i, [x, y]] of bookSlots.entries())
    for (const dx of [-2, 28, 58])
      for (const dy of [-2, 34, 67]) expect(atPage(x + dx, y + dy)).toBe(i);
});
it('preserves readings from earlier releases, allowing the last line to change independently of the other seven', () => {
  const old = ending(),
    store = shelf(old),
    leaves = [1, 2, 3, 4, 5, 0, 1, 2];
  expect(hasEighthPage(store)).toBe(false);
  expect(hasSeaAnswer(store)).toBe(true);
  expect(read(null, store).state).toEqual(old);
  const first = change(old, 'sign', 0);
  expect(isMumsRoad(first)).toBe(true);
  expect(hasEighthPage(shelf(first))).toBe(true);
  const next = change(first, 'bind', { hand: 1, leaves });
  expect(save(next, store)).toBe(true);
  leaves[7] = 4;
  expect(next.leaves[7]).toBe(2);
  const kept = read(null, store).state;
  expect(kept).toEqual(next);
  const r = change(kept, 'bind', { hand: 0, leaves });
  expect(r.records).toEqual(old.records);
  expect(chosenLines(r)).toEqual(leaves);
  expect(leafText(r)).toContain(quoted(7, 4).pair[0]);
  expect(leafText(r)).not.toContain(quoted(7, 2).pair[0]);
  for (const pair of picks) expect(store.getItem(key)).not.toContain(pair.pair[0]);
});
it('cannot infer Mum’s final answer early, accepts old partial records and recovers quietly from unavailable storage', () => {
  const s = ending();
  const r = s.records['MUM-CST-4'];
  r.at = 11;
  r.answers.pop();
  expect(isMumsRoad(s)).toBe(true);
  expect(hasSeaAnswer(shelf(s))).toBe(false);
  expect(change(s, 'bind', { hand: 0, leaves: Array(8).fill(0) })).toBe(s);
  expect(isMumsRoad({ ...s, hand: 0, leaves: Array(8).fill(0) })).toBe(false);
  for (const raw of [
    null,
    {},
    { getItem: () => '{bad' },
    {
      getItem: () => {
        throw Error('Unavailable');
      },
    },
  ]) {
    expect(hasSeaAnswer(raw)).toBe(false);
    expect(hasEighthPage(raw)).toBe(false);
  }
});
it('rejects malformed or private page selections', () => {
  const complete = ending(),
    ok = Array(8).fill(0);
  for (const leaves of [
    null,
    [],
    [1, 2],
    ok.slice(1),
    ok.concat(1),
    [6, ...ok.slice(1)],
    [-1, ...ok.slice(1)],
    ['4', ...ok.slice(1)],
    ['A private memory', ...ok.slice(1)],
    { page: ok },
  ]) {
    expect(change(complete, 'bind', { hand: 1, leaves })).toBe(complete);
    expect(isMumsRoad({ ...complete, hand: 0, leaves })).toBe(false);
  }
  expect(isMumsRoad({ ...complete, leaves: ok })).toBe(false);
  expect(change(complete, 'bind', { hand: 2, leaves: ok })).toBe(complete);
});
