import { it, expect } from 'vitest';
import { step, page, read, write } from './walk.js';
import { isEpisodes } from './archive.js';
import { carried, original } from './letters.js';
import { sceneState } from './actions.js';
const state = (n, route, stage = 0) => {
  const id = n === 7 ? 'MAS-MKT' : 'STO-MKT-' + n;
  return { v: 1, active: id, records: { [id]: { route, stage } } };
};
function here(s) {
  const { story, at, stage, route } = page(s);
  return sceneState(story, route, at, stage);
}
it('each carrier has his own order, reply, correction and destination', () => {
  for (const [k, name] of ['Mazhar', 'Rida', 'Munawar'].entries()) {
    let r = state(1, '01000' + k);
    const orders = [];
    for (let i = 0; i < 3; i++) {
      const { action } = page(r);
      expect(action.ready).toBe(false);
      orders.push(action.next);
      expect(step(r, 'talk', 0)).toBe(r);
      r = step(r, 'item', action.next);
    }
    expect(orders).toEqual(
      [
        [2, 0, 1],
        [0, 1, 2],
        [1, 2, 0],
      ][k]
    );
    const { turn } = page(r);
    expect(turn.speaker).toContain(name);
    expect(here(step(r, 'talk', 0)).driver).toBe(k);
    expect(here(step(r, 'talk', 1)).driver).toBe(null);
  }
});
it('the twenty coins move one per purse, and a player can take one back', () => {
  const start = state(4, '000');
  const count = step(step(start, 'item', 2), 'item', 0);
  expect(here(count).placed).toBe(5);
  expect(here(step(count, 'item', 2)).placed).toBe(1);
  let raw;
  const storage = {
    getItem: () => raw,
    setItem: (k, v) => {
      raw = v;
    },
  };
  expect(write(count, storage)).toBe(true);
  const after = read({ facts: { boundManuscript: true } }, null, storage).s;
  expect(page(after).action.note).toContain('18 left');
  expect(step(after, 'talk', 0)).toBe(after);
  const all = step(step(after, 'item', 3), 'item', 1);
  expect(page(all).action.ready).toBe(true);
  expect(isEpisodes(state(4, '000', 16))).toBe(false);
});
it('the four ways of handling the change each lead to a different conversation', () => {
  const replies = [];
  for (const pick of [0, 1, 2, 3]) {
    const s = state(4, '00000' + pick);
    replies.push(page(s).turn.text[0]);
    expect(carried(s, 9).pair[0]).toBeTruthy();
  }
  expect(new Set(replies).size).toBe(4);
});
it('both the message and the cause of a reunion can change on the crossing', () => {
  const first = state(2, '0000'),
    repeated = state(2, '0001');
  expect(page(first).action.prompt).toBeUndefined();
  expect(page(repeated).action.prompt[1]).toContain('today');
  let next = first;
  for (const i of [3, 1, 2]) next = step(next, 'item', i);
  expect(here(next).steps).toBe(30);
  const mixup = step(next, 'talk', 2);
  expect(here(mixup).meet).toBe(true);
  expect(page(mixup).turn.speaker).toContain('Bashir');
  expect(here(step(next, 'talk', 0)).meet).toBe(false);
});
it('Razan needs the last clue before the player can point. The next riddle belongs to the player', () => {
  const s = state(5, '0000');
  expect(step(s, 'item', 1)).toBe(s);
  const one = step(s, 'item', 3);
  expect(step(one, 'item', 1)).toBe(one);
  const last = step(one, 'item', 3);
  expect(page(step(last, 'item', 1)).action.ready).toBe(true);
  expect(page(state(5, '000000000')).answers[0].text[1]).toContain('bread');
  expect(page(state(5, '000000001')).answers[0].text[1]).toContain('two');
});
it('a question before the seal changes Suhayl’s freight and the hands needed', () => {
  for (const pick of [0, 1, 2]) {
    let r = state(6, '0000' + pick + '0');
    const cargo = pick === 2 ? 'Sack' : 'Cart';
    expect(here(r).carts).toBe(pick !== 2);
    for (let i = 0; i < 4; i++) {
      const t = page(r).action;
      expect(t.items[t.next][1]).toBe(cargo);
      expect(step(r, 'item', 1 - t.next)).toBe(r);
      r = step(r, 'item', t.next);
      expect(here(r).n).toBe(i + 1);
    }
    expect(page(r).action.ready).toBe(true);
  }
});
it('the full order makes a teacher out of the guest at the start', () => {
  const guest = step(state(7, ''), 'talk', 1);
  expect(here(guest).complete).toBe(true);
  expect(page(guest).turn.text[1]).toContain('teacher');
  expect(page(state(7, '0')).turn.text[1]).toContain('crumb');
  expect(here(state(7, '00000')).hi).toBe(true);
  expect(here(state(7, '10000')).hi).toBe(false);
});
it('a reply comes back from the Library and cannot overwrite the original choice from the thread', () => {
  const s = state(1, '0000010000');
  expect(carried(s, 9)).toBeNull();
  s.records['STO-LIB-1'] = { route: '00000000001', stage: 0 };
  const j = { records: { 'MKT-1': { step: 1, pick: 0 } } };
  expect(carried(s, 9).pair[1]).toContain('bag');
  expect(original(s, j)).toContain('Mazhar');
  expect(j.records['MKT-1'].pick).toBe(0);
});
