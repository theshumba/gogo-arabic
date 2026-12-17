import { expect, it } from 'vitest';
import { choices, empty, isEpisodes } from './archive.js';
import { page, step } from './walk.js';
import { sceneState } from './actions.js';
import { carried } from './letters.js';

function start(k, route, stage = 0, records = {}) {
  const id = k === 7 ? 'MAS-MTN' : 'STO-MTN-' + k;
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

it('leaves the last bend to Kamal or lets Latifa come down to meet him', () => {
  const s = take(start(1, '10010'), [2, 0, 1]);
  expect(painted(s).tried).toBe(3);
  expect(painted(start(1, '1001000')).home).toBe(false);
  expect(painted(start(1, '1001001')).home).toBe(true);
  const records = { 'STO-MKT-5': { route: '000002', stage: 0 } };
  expect(carried(start(1, '', 0, records), 0).pair[1]).toContain('riddle');
});
it('shows both footsteps and the stopped footsteps after a carefully reported message', () => {
  take(start(2, '0000'), [0, 1, 2]);
  const rushed = start(2, '000001');
  expect(page(rushed).turn.text[1]).toContain('footprints');
  expect(painted(rushed)).toMatchObject({ sit: false, hurry: true });
  const still = start(2, '000002');
  expect(page(still).turn.text[1]).toContain('stopped');
  expect(painted(still)).toMatchObject({ sit: true, hurry: false });
  expect(painted(step(rushed, 'talk', 0)).sit).toBe(true);
});
it('warms two families, keeps a half-served table and brings in Dalia’s actual jar', () => {
  take(start(3, '000'), [1, 0, 0, 1]);
  expect(painted(start(3, '00001')).wood).toBeGreaterThan(painted(start(3, '00000')).wood);
  let s = start(3, '00001000', 0, { 'STO-FRM-3': { route: '0000002', stage: 0 } });
  expect(carried(s, 8).pair[1]).toContain('sour');
  for (const i of [4, 0, 2, 0]) {
    s = step(s, 'item', i);
    expect(isEpisodes(s)).toBe(true);
  }
  expect(painted(s).food).toBe(20);
  expect(step(s, 'talk', 1)).toBe(s);
  for (const i of [5, 3, 0, 1]) s = step(s, 'item', i);
  expect(painted(s).food).toBe(63);
  expect(page(s).action.ready).toBe(true);
  expect(isEpisodes(start(3, '00001000', 64))).toBe(false);
});
it('moves exactly one of three signals and remembers what the households did', () => {
  const s = take(start(4, '0000'), [0, 2, 1]);
  expect(painted(s).pull).toBe(1);
  for (let i = 0; i < 3; i++) {
    const after = step(step(s, 'talk', 0), 'talk', i);
    expect(painted(after)).toMatchObject({ pull: i === 0 ? 0 : 1, replies: [5, 2, 1][i] });
    expect(carried(start(6, '0000', 0, after.records), 4).pair[1]).toContain(
      ['twice', 'waited', 'clear'][i]
    );
  }
  take(start(4, '0'.repeat(8)), [1, 2, 0]);
});
it('opens the door when asked and changes the password if Layla’s secret was given away', () => {
  const s = start(5, '02');
  expect(painted(s).open).toBe(false);
  expect(painted(start(5, '00')).open).toBe(true);
  expect(carried(s, 4).pair[1]).toContain('upside down');
  const a = start(5, '0201', 0, { 'STO-OAS-5': { route: '00002', stage: 0 } });
  expect(carried(a, 4).pair[1]).toContain('everybody');
  const wait = take(step(a, 'talk', 0), [1, 0, 0]);
  expect(step(wait, 'talk', 1)).toBe(wait);
  expect(painted(step(wait, 'talk', 0)).open).toBe(true);
  expect(painted(take(start(5, '0'.repeat(8)), [1, 2, 0])).inside).toBe(true);
});
it('raises the thread on the little pass only after placing the second cairn', () => {
  const wet = take(start(6, '000'), [0, 1, 2]);
  expect(painted(wet)).toMatchObject({ flood: true, high: true });
  const nod = start(6, '00000001'),
    repeat = start(6, '00000000');
  expect(painted(nod).left).toBe(3);
  expect(page(nod).turn.speaker).toBe('Sawsan');
  expect(page(repeat).turn.speaker).toBe('Husam');
  expect(painted(repeat).left).toBe(2);
  const asked = take(repeat, [0, 1, 2]);
  expect(painted(asked)).toMatchObject({ high: false, path: 6 });
  expect(painted(step(asked, 'talk', 0))).toMatchObject({ high: true, left: 3, path: 8 });
  take(start(6, '0'.repeat(11)), [0, 1, 2]);
  take(start(6, '0'.repeat(12)), [0, 0, 1]);
});
it('lets Adila call, keeps the last correct mark if a turn is mistaken, and brings all three in', () => {
  take(start(7, '00000'), [0, 2, 1]);
  const s = start(7, '0100001000', 2);
  expect(page(s).turn.text[1]).toContain('knees');
  expect(step(s, 'item', 3)).toBe(s);
  expect(painted(s).step).toBe(2);
  const advanced = take(s, [2, 1, 0]);
  expect(painted(advanced)).toMatchObject({ step: 5, lights: 5 });
  let next = step(advanced, 'talk', 0);
  expect(page(next).turn.text[1]).toContain('Adila reading');
  for (let j = 1; j <= 3; j++) {
    next = step(next, 'talk', 0);
    expect(painted(next).arrived).toBe(j);
  }
  expect(choices['MAS-MTN'].length).toBe(18);
});
