import { expect, it } from 'vitest';
import { choices, empty, isEpisodes } from './archive.js';
import { page, step } from './walk.js';
import { sceneState } from './actions.js';
import { carried } from './letters.js';
import { carrier } from './coast.js';
function start(k, route, stage = 0, records = {}) {
  const id = k === 7 ? 'MAS-CST' : 'STO-CST-' + k;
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

function prior(id, changes = {}) {
  return {
    [id]: { route: Array.from(choices[id], (_, i) => changes[i] ?? '0').join(''), stage: 0 },
  };
}
it('brings Husam in at dusk only if the guide let him nod and keeps his own account of that walk', () => {
  for (let k = 0; k < 3; k++) {
    const records = prior('STO-MTN-6', { 7: k });
    const s = start(1, '000', 0, records);
    expect(page(s).tide.here).toBe(k !== 1);
    const reached = step(s, 'talk', 0);
    expect(page(reached).tide).toMatchObject({ late: k === 1, here: true });
    expect(carried(reached, 4).pair[1]).toContain(
      ['short way', 'three new friends', 'my fingers'][k]
    );
  }
  take(start(1, '0'.repeat(8)), [0, 1, 2]);
  take(start(1, '0'.repeat(10)), [0, 1, 2]);
});
it('leaves room for Yasir’s account and fits two sail halves on four marks', () => {
  take(start(2, '0000'), [0, 2, 1]);
  const signed = start(2, '000003');
  expect(page(signed).turn.text[1]).toContain('water');
  const partial = start(2, '00000300', 5);
  expect(painted(partial).seams).toBe(2);
  expect(step(partial, 'talk', 0)).toBe(partial);
  expect(painted(step(step(partial, 'item', 1), 'item', 3)).seams).toBe(4);
  expect(isEpisodes(start(2, '00000300', 16))).toBe(false);
});
it('crosses out the sun before the moon and moves the bag only after a public correction', () => {
  take(start(3, '000'), [0, 1]);
  for (let k = 0; k < 3; k++) {
    const s = start(3, '0000' + k);
    expect(painted(s).far).toBe(k === 0);
    expect(page(s).turn.speaker).toBe('Layla');
  }
  take(start(3, '0'.repeat(9)), [0, 2, 1, 3]);
});
it('keeps the fisher on the island until low tide and lets Layla answer from the rock', () => {
  const s = start(4, '0002');
  expect(painted(s)).toMatchObject({ high: true });
  const next = step(s, 'talk', 0);
  expect(painted(next)).toMatchObject({ high: false, shown: true });
  take(next, [0, 2, 1]);
  take(start(4, '0'.repeat(9)), [0, 1]);
});
it('carries every market delivery through Lubaba’s table, review and replay', () => {
  for (let k = 0; k < 4; k++) {
    const j = { records: { 'MKT-1': { step: 1, pick: (k + 1) % 3 } } };
    const r = prior('STO-MKT-1', { 5: k % 3, 6: k === 3 ? 1 : 0 });
    expect(carrier(r, j)).toBe(k);
    const s = start(5, '00000', 0, r);
    const p = page(s, null, j);
    expect(p.answers.filter((a) => a.ok).length).toBe(1);
    expect(p.answers[k].ok).toBe(true);
    expect(step(s, 'talk', (k + 1) % 4, null, j)).toBe(s);
    const next = step(s, 'talk', k, null, j);
    expect(page(next).tide.jar).toBe([0, 2, 3, 4][k]);
    expect(
      page({ ...next, records: { ...next.records, ...prior('STO-MKT-1', { 5: 1 }) } }).tide.jar
    ).toBe(page(next).tide.jar);
    expect(page(s, null, j, true).answers.every((a) => a.ok)).toBe(true);
  }
  expect(page(start(5, '000004')).turn.text[1]).toContain('second morning');
  expect(carrier({}, { records: { 'MKT-1': { step: 0, left: true } } })).toBe(3);
  expect(carrier({}, { records: { 'MKT-1': { step: 1, pick: 2 } } })).toBe(2);
  expect(carrier({}, {})).toBe(null);
  take(start(5, '000'), [1, 2, 0]);
  take(start(5, '00000200'), [2, 0, 1]);
});
it('distinguishes the ship at anchor from the boat, with a place to sit after the loud mistake', () => {
  const s = start(6, '0003');
  expect(page(s).turn.text[1]).toContain('On foot');
  take(start(6, '000300'), [0, 1, 0]);
  const boat = take(start(6, '00030000'), [0, 1]);
  expect(painted(boat).aboard).toBe(false);
  expect(painted(step(boat, 'talk', 0)).aboard).toBe(true);
});
it('asks before telling the other road and makes space for all seven things on the mat', () => {
  for (const k of [0, 2]) {
    const s = start(7, '000', 0, prior('STO-OAS-5', { 4: k }));
    expect(page(s).tide.back).toBe(k === 2);
    const after = take(s, [1, 2, 0]);
    expect(painted(after).items).toBe(3);
    expect(page(step(after, 'talk', 0)).tide.back).toBe(false);
  }
  expect(painted(take(start(7, '0'.repeat(7)), [1, 0])).items).toBe(5);
  expect(painted(take(start(7, '0'.repeat(12)), [1, 0])).items).toBe(7);
});
