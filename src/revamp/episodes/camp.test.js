import { expect, it } from 'vitest';
import { choices, empty, isEpisodes } from './archive.js';
import { page, step } from './walk.js';
import { sceneState } from './actions.js';
import { carried } from './letters.js';
import { fireside } from './camp.js';
function start(k, route, stage = 0, records = {}) {
  const id = k === 7 ? 'MAS-CMP' : 'STO-CMP-' + k;
  return { ...empty(), active: id, records: { ...records, [id]: { route, stage } } };
}
function painted(s) {
  const p = page(s);
  return sceneState(p.story, p.route, p.at, p.stage);
}
function take(s, items) {
  let r = s;
  for (const j of items) {
    expect(step(r, 'talk', 0)).toBe(r);
    expect(page(r).action.next).toBe(j);
    r = step(r, 'item', j);
    expect(isEpisodes(r)).toBe(true);
  }
  expect(page(r).action.ready).toBe(true);
  return r;
}
it('changes Sahm’s question and the tray depending on how you dealt with Rania’s name', () => {
  const cup = start(1, '00001'),
    lamp = start(1, '00002');
  expect(painted(cup)).toMatchObject({ lit: false, spilt: true });
  expect(painted(lamp)).toMatchObject({ lit: true, spilt: false });
  expect(page(cup).turn.text[1]).toContain('sandal');
  expect(page(lamp).turn.text[1]).toContain('Father');
  take(start(1, '000020'), [0, 1, 2]);
});
it('allows a keeper to uncover only the wooden marks they claimed', () => {
  take(start(2, '0000'), [3, 2, 0, 1]);
  for (const count of [5, 6]) {
    const s = start(2, '00000' + (count - 5));
    expect(page(s).action.items.length).toBe(count);
    let next = s;
    for (let j = count - 1; j >= 0; j--) next = step(next, 'item', j);
    expect(page(next).action.ready).toBe(true);
    expect(painted(next).mask).toBe((1 << count) - 1);
    expect(isEpisodes(next)).toBe(true);
    expect(step(s, 'item', count)).toBe(s);
  }
  expect(isEpisodes(start(2, '000000', 32))).toBe(false);
  expect(isEpisodes(start(2, '000001', 32))).toBe(true);
});
it('keeps the traveller’s pattern and the hidden knot distinct from asking for more thread', () => {
  const knot = start(3, '00012100'),
    stripe = start(3, '00000000');
  expect(painted(knot)).toMatchObject({ day: 2, red: true, style: 1 });
  expect(painted(stripe)).toMatchObject({ day: 0, red: false, style: 0 });
  expect(painted(take(knot, [1, 0, 2])).woven).toBe(4);
});
it('always has the starting errand and admits each other subject only after that visit', () => {
  const s = start(4, '000');
  expect(page(s).answers.map((a) => !!a.hidden)).toEqual([false, true, true, true]);
  for (const [i, id] of fireside.entries()) {
    if (!id) continue;
    const route = '0'.repeat(choices[id].length);
    const unavailable = start(4, '000', 0, { [id]: { route: route.slice(1), stage: 0 } });
    expect(step(unavailable, 'talk', i)).toBe(unavailable);
    const r = start(4, '000', 0, { [id]: { route, stage: 0 } });
    const next = step(r, 'talk', i);
    expect(next).not.toBe(r);
    expect(page(next).turn.from).toBe(3);
    expect(page(next).turn.which).toBe(String(i));
    expect(painted(take(next, [1, 2, 0])).items.length).toBe(3);
    const ending = start(4, '000' + i + '0'.repeat(9));
    expect(page(ending).turn.which).toBe(String(i));
    expect(page(ending, 3).answers[i].hidden).toBeFalsy();
  }
});
it('allows time to think, then interrupts the story with rain and keeps a place at the next fire', () => {
  const s = take(start(4, '200000000'), [2, 3, 0, 1]);
  expect(painted(s).fuel).toBe(8);
  const wet = step(s, 'talk', 0);
  expect(painted(wet).rain).toBe(true);
  const well = start(4, '0'.repeat(12));
  expect(painted(step(well, 'talk', 1))).toMatchObject({ rain: false, after: false, fuel: 7 });
  expect(painted(step(well, 'talk', 0)).after).toBe(true);
});
it('lets a wrong chart travel to Mariam with a separate correction', () => {
  take(start(5, '000'), [2, 1, 0]);
  const copy = start(5, '00002010');
  expect(painted(copy).east).toBe(true);
  expect(painted(take(copy, [2, 0, 1])).compare).toBe(true);
  const earlier = start(5, '000020100', 0, { 'STO-LIB-5': { route: '000000001', stage: 0 } });
  expect(carried(earlier, 9).pair[1]).toContain('whole night');
});
it('keeps each of two contradictory departure rumours tied to the exact letter', () => {
  const first = take(start(6, '0000'), [0, 3, 0, 3, 0, 3]);
  const second = take(start(6, '1000'), [1, 2, 1, 2, 1, 2]);
  for (const r of [first, second]) {
    const delivery = step(r, 'talk', 0);
    expect(page(delivery).answers[0].text[1]).toContain(
      r === first ? 'time changed' : 'destination changed'
    );
    expect(page(step(delivery, 'talk', 1)).turn.text[1]).toContain('bread');
  }
  expect(painted(start(6, '00000000201'))).toMatchObject({
    empty: true,
    late: true,
    east: false,
    gift: 2,
  });
});
it('keeps the impossible house when requested and lets Hafsa correct the drawing', () => {
  const bed = start(7, '0000001');
  expect(painted(bed).stove).toBe(true);
  expect(painted(step(bed, 'talk', 0)).stove).toBe(false);
  expect(painted(step(bed, 'talk', 1)).stove).toBe(true);
  take(start(7, '0000001100'), [3, 1, 2, 0]);
  take(start(7, '0'.repeat(14)), [1, 2, 0]);
});
