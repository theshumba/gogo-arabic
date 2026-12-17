import { expect, it } from 'vitest';
import { step, page } from './walk.js';
import { isEpisodes } from './archive.js';
import { targets, sceneState } from './actions.js';
function record(n, route, stage = 0) {
  const id = n === 7 ? 'MAS-LIB' : 'STO-LIB-' + n;
  return { v: 1, active: id, records: { [id]: { route, stage } } };
}
function picture(s) {
  const { at, stage, route, story } = page(s);
  return sceneState(story, route, at, stage);
}
it('carries the five words without paper, then files the loose sheets by catchword', () => {
  for (const [n, order] of [
    [1, [3, 1, 4, 0, 2]],
    [2, [2, 0, 3, 1]],
  ]) {
    let r = record(n, '0000');
    for (const k of order) {
      expect(step(r, 'item', (k + 1) % order.length)).toBe(r);
      expect(step(r, 'talk', 0)).toBe(r);
      r = step(r, 'item', k);
      expect(isEpisodes(r)).toBe(true);
    }
    expect(page(r).action.ready).toBe(true);
    expect(step(r, 'talk', 0)).not.toBe(r);
  }
});
it('a correct vowel still needs a reason, from the man by the window or the slip', () => {
  const start = record(3, '000000');
  expect(step(start, 'item', 0)).toBe(start);
  const marked = step(start, 'item', 1),
    p = page(marked);
  const [basil, slip] = targets(p.id, p.at, picture(marked), p.action);
  expect(basil[0]).toBeGreaterThan(slip[0]);
  expect(step(marked, 'talk', 2)).toBe(marked);
  expect(step(marked, 'talk', 0)).not.toEqual(step(marked, 'talk', 1));
});
it('the blank observation moves when the sleeper changes', () => {
  const earlier = record(5, '000000', 1),
    later = record(5, '000010', 1);
  expect(page(earlier).action.next).toBe(1);
  expect(page(later).action.next).toBe(3);
  expect(picture(earlier).gap).toBe(2);
  expect(picture(later).gap).toBe(1);
  expect(step(later, 'item', 1)).toBe(later);
});
it('Latif asks the eyewitness to show him a depth. Nobody else gets a ruler', () => {
  const r = record(6, '000000002');
  expect(page(record(6, '000000000')).action).toBeUndefined();
  expect(isEpisodes(record(6, '000000001', 1))).toBe(false);
  for (const n of [0, 1, 2]) {
    const pick = step(r, 'item', n);
    expect(isEpisodes(pick)).toBe(true);
    expect(picture(pick).n).toBe([5, 2, 0][n]);
    expect(picture(step(pick, 'talk', 0)).n).toBe(0);
  }
});
it('Ilyas reads all six wrong substitutions and keeps the last correct tray empty', () => {
  let r = record(7, '00000000');
  const lines = [];
  for (const k of [1, 0, 2]) {
    const { items, echo } = page(r).action;
    items.forEach((_, i) => {
      if (i !== k) {
        lines.push(echo[i][0]);
        expect(step(r, 'item', i)).toBe(r);
      }
    });
    r = step(r, 'item', k);
    expect(picture(r).used).toContain(k);
  }
  expect(new Set(lines).size).toBe(6);
  expect(page(r).action.ready).toBe(true);
});
it('the conversation changes on each letter route, also when revisiting a kept reply', () => {
  for (const [k, line] of ['one more line', 'stopped drinking', 'if he could walk'].entries()) {
    const r = record(1, '00000' + k + '00');
    expect(page(r).turn.text[1]).toContain(line);
    const advanced = step(r, 'talk', 0);
    expect(page(advanced, 8).answers).toEqual(page(r).answers);
  }
  const awake = record(5, '00000000'),
    sleep = record(5, '00001000');
  expect(page(sleep).turn.text).not.toEqual(page(awake).turn.text);
});
