import { expect, it } from 'vitest';
import { isEpisodes, empty } from './archive.js';
import { page, step } from './walk.js';
import { planting } from './farm.js';
import { carried } from './letters.js';
import { sceneState } from './actions.js';
function record(i, route, stage = 0) {
  const id = i === 7 ? 'MAS-FRM' : 'STO-FRM-' + i;
  return { ...empty(), active: id, records: { [id]: { route, stage } } };
}
function take(s, order) {
  let r = s;
  for (const key of order) {
    const p = page(r);
    expect(p.action.next).toBe(key);
    expect(step(r, 'item', (key + 1) % p.action.items.length)).toBe(r);
    expect(step(r, 'talk', 0)).toBe(r);
    r = step(r, 'item', key);
    expect(isEpisodes(r)).toBe(true);
  }
  expect(page(r).action.ready).toBe(true);
  return r;
}
function read(s) {
  const p = page(s);
  return sceneState(p.story, p.route, p.at, p.stage);
}
it('carries the council’s actual message but allows the salt agreement to be retold', () => {
  const r = record(1, '');
  r.records['STO-MKT-6'] = { route: '00002', stage: 0 };
  expect(carried(r, 0).pair[1]).toContain('four sacks');
  const a = step(r, 'talk', 0);
  const b = step(r, 'talk', 1);
  expect(read(a).sacks).toBe(false);
  expect(read(b).sacks).toBe(true);
  expect(a.records['STO-MKT-6']).toBe(r.records['STO-MKT-6']);
  const hand = record(1, '1' + '0'.repeat(11));
  const alt = page(hand).turn.text[0];
  const ordinary = page(record(1, '0'.repeat(12))).turn.text[0];
  expect(step(hand, 'line', ordinary)).toBe(hand);
  expect(isEpisodes(step(hand, 'line', alt))).toBe(true);
});
it('keeps only three picked carrots and the actual count of the water rule', () => {
  expect(read(take(record(1, '000000'), [0, 0, 0])).picked).toBe(3);
  expect(read(take(record(2, '000100'), [2, 1, 0])).placed).toBe(3);
  const run = take(record(2, '0001000'), [1, 3, 0]);
  expect(read(run)).toMatchObject({ cloud: true, run: true });
  expect(read(record(2, '0'.repeat(10) + '1')).fed).toBe(false);
  expect(read(record(2, '0'.repeat(11))).fed).toBe(true);
});
it('sends the jar to two different people and keeps Yahya’s actual question about taste or smell', () => {
  take(record(3, '00000'), [2, 0, 1]);
  expect(page(record(3, '00000020')).answers[0].text[1]).toContain('traveller');
  expect(page(record(3, '00000010')).answers[0].text[1]).toContain('pot');
  expect(page(record(3, '0'.repeat(9) + '1')).turn.text[1]).toContain('smell');
});
it('holds off on closing the gate until the things seen have been reported', () => {
  const r = take(record(4, '0000'), [0, 1, 2]);
  expect(read(r).closed).toBe(false);
  expect(read(step(r, 'talk', 0)).closed).toBe(true);
  expect(read(record(4, '0'.repeat(10))).groups).toBe(true);
  expect(read(record(4, '0'.repeat(9) + '1')).groups).toBe(false);
});
it('sets down each of three different lengths for Samah', () => {
  let r = record(5, '00030');
  const widths = [];
  for (const k of [1, 0, 2]) {
    widths.push(read(r).size);
    r = step(r, 'item', k);
  }
  expect(widths).toEqual([88, 39, 60]);
  expect(read(record(5, '00030010'))).toMatchObject({ long: true, finish: true });
});
it('distinguishes a call from a lesson under the tree and lets the cook retrieve the lost share', () => {
  take(record(6, '0000000'), [0, 1, 2]);
  const taught = take(record(6, '0100000'), [2, 0, 1]);
  const late = step(step(taught, 'talk', 1), 'paper');
  expect(read(late).loads).toEqual([3, 0, 0]);
  const first = step(late, 'item', 1);
  expect(read(first).loads).toEqual([2, 0, 1]);
  const service = take(JSON.parse(JSON.stringify(first)), [0, 2]);
  expect(read(service).loads).toEqual([1, 1, 1]);
  expect(page(service).turn.text[1]).toContain('onion');
});
it('preserves direction, distance, spacing and the detour for each possible first row', () => {
  const all = new Set();
  for (const side of [0, 1])
    for (const gap of [0, 1])
      for (const bend of [0, 1, 2])
        for (const stop of [0, 1]) {
          const route = '0000' + side + '00' + gap + '0' + bend + '00' + stop;
          const r = record(7, route);
          expect(isEpisodes(r)).toBe(true);
          expect(read(r).closed).toBe(true);
          const shown = read(step(r, 'talk', 0));
          expect(shown.closed).toBe(false);
          expect(shown.row).toEqual(planting(route));
          expect(shown.row).toHaveLength(Math.floor((10 - stop) / (gap + 1)));
          expect(shown.row.some(([, v]) => v === [0, -8, 8][bend])).toBe(true);
          all.add(JSON.stringify(shown.row));
        }
  expect(all.size).toBe(24);
});
it('will resume with two counters remaining and never accept a phantom extra counter', () => {
  const s = record(7, '00000000', 2);
  expect(read(s).count).toBe(2);
  expect(read(take(s, [0, 2])).count).toBe(4);
  expect(isEpisodes(record(7, '00000000', 5))).toBe(false);
});
