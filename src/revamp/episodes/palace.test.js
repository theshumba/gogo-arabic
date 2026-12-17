import { expect, it } from 'vitest';
import { choices, empty, isEpisodes } from './archive.js';
import { page, step } from './walk.js';
import { sceneState } from './actions.js';
import { carried } from './letters.js';

function start(k, route, stage = 0, records = {}) {
  const id = k === 7 ? 'MAS-PAL' : 'STO-PAL-' + k;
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
it('preserves both canal outcomes, counts nods and waits for the receipt', () => {
  for (const k of [0, 1]) {
    const s = start(1, '000', 0, prior('STO-FRM-2', { 10: k }));
    expect(carried(s, 1).pair[1]).toContain(k ? 'board' : 'share');
    const t = take(s, [2, 0, 1]);
    expect(painted(t).nods).toBe(0);
    expect(painted(step(t, 'talk', 0)).nods).toBe(1);
    expect(painted(start(1, '000000')).stamp).toBe(false);
    expect(painted(start(1, '0000000')).stamp).toBe(true);
  }
});
it('distinguishes the public slip from the private letter and sends each rider to the right office', () => {
  expect(painted(take(start(2, '000'), [2, 0, 1])).sent).toBe(7);
  for (const n of [0, 1, 2]) {
    const s = start(2, '00000' + n);
    expect(painted(s)).toMatchObject({ replies: n === 1, sent: [0, 7, 2][n] });
    expect(page(s).turn.speaker).toBe('Mail runner');
    expect(painted(take(start(2, '00000' + n + '000'), [1, 0])).sent).toBe(2);
  }
});
it('both stories switch the two marks, then reward the player for following the chosen sheet', () => {
  const right = page(start(3, '00')).turn.text[0].split('.')[1].trim();
  const left = page(start(3, '0000'))
    .turn.text[0].split('.')
    .find((x) => x.includes('دَفَعَتْ'))
    .trim();
  expect(right).not.toBe(left);
  expect(right.replaceAll(/\p{M}/gu, '')).toBe(left.replaceAll(/\p{M}/gu, ''));
  expect(right).toContain('رَشِيدَةُ');
  expect(left).toContain('رَشِيدَةَ');
  take(start(3, '00000'), [0, 1]);
  for (const n of [0, 1, 2]) {
    const s = take(start(3, '0000000' + n + '0'), n === 1 ? [1, 0] : [0, 1]);
    expect(painted(s).towels).toBe(11);
    expect(painted(step(s, 'talk', 0)).towels).toBe(12);
  }
});
it('allows any bucket order, returns to a half count and finds the oven on all four routes', () => {
  const s = step(start(4, '00'), 'item', 2);
  expect(painted(s).watered).toBe(4);
  expect(page(s).action.ready).toBe(false);
  const t = step(step(JSON.parse(JSON.stringify(s)), 'item', 0), 'item', 1);
  expect(page(t).action.ready).toBe(true);
  for (let i = 0; i < 4; i++) {
    const at = start(4, '0000' + i);
    expect(painted(at)).toMatchObject({ found: false, shade: i === 3 });
    expect(painted(step(at, 'talk', 0)).found).toBe(true);
    expect(painted(take(start(4, '0000' + i + '000'), [0, 1, 2])).found).toBe(true);
  }
});
it('respects which speaker went first, invites Layla in and rejoins the circles after hearing both', () => {
  for (const k of [0, 1]) take(start(5, '0000' + k), [1 - k, k]);
  for (let i = 0; i < 3; i++) {
    const s = start(5, '000000' + i);
    expect(painted(s).split).toBe(i === 1);
    expect(painted(step(s, 'talk', 0)).joined).toBe(true);
    expect(painted(take(start(5, '000000' + i + '00'), [2, 0, 1])).moved).toBe(0);
  }
});
it('presents the whole night claim only after the actual signature, leaves others unaccused, counts each stop once', () => {
  for (const k of [undefined, 0, 1, 2]) {
    const s = start(6, '000', 0, k === undefined ? {} : prior('STO-LIB-5', { 8: k }));
    expect(page(s).answers[1].effect.includes('signed')).toBe(k === 1);
  }
  let total = 0;
  for (const [n, buttons] of [
    [1, [2, 0]],
    [5, [0, 2]],
    [8, [1]],
    [10, [2, 0]],
    [11, [0]],
  ]) {
    const s = start(6, '0'.repeat(n));
    expect(painted(s).items).toBe(total);
    total += buttons.length;
    expect(painted(take(s, buttons)).items).toBe(total);
  }
  expect(total).toBe(8);
});
it('Faris preserves the real first request and return even if the Oasis retelling differs', () => {
  for (const cup of [0, 1])
    for (let k = 0; k < 3; k++) {
      const f = { delivered: true, cup, [['loafHome', 'loafShared', 'loafLayla'][k]]: true };
      const before = JSON.stringify(f);
      const s = start(7, '00000000', 0, prior('STO-OAS-1', { 1: 1 - cup, 7: (k + 1) % 3 }));
      expect(step(s, 'talk', 1 - cup, { facts: f })).toBe(s);
      const t = step(s, 'talk', cup, { facts: f });
      expect(t).not.toBe(s);
      expect(step(t, 'talk', (k + 1) % 3, { facts: f })).toBe(t);
      const saved = step(t, 'talk', k, { facts: f });
      expect(saved.records['MAS-PAL'].route).toBe('00000000' + cup + k);
      expect(page(saved, 8, null, false, {}).answers[cup].ok).toBe(true);
      expect(page(saved, 9, null, false, {}).answers[k].ok).toBe(true);
      expect(JSON.stringify(f)).toBe(before);
      expect(isEpisodes(saved)).toBe(true);
      expect(step(t, 'talk', (k + 1) % 3, { facts: f }, null, true)).not.toBe(t);
    }
});
it('leaves old unknown facts open, returns to the selected detail at the cart and reserves the last word at the window', () => {
  expect(page(start(7, '00000000')).answers.every((x) => x.ok)).toBe(true);
  expect(page(start(7, '000000000')).answers.every((x) => x.ok)).toBe(true);
  for (let first = 0; first < 2; first++) {
    const s = take(start(7, '00000' + first), [2, first]);
    expect(painted(s).cart).toBe(true);
    expect(painted(step(s, 'talk', 0)).cart).toBe(false);
    for (let gap = 0; gap < 2; gap++) {
      const t = take(start(7, '00000' + first + '0000' + gap + '00000'), [1, gap ? 2 : 0]);
      expect(painted(t).window).toBe(true);
      const last = step(t, 'talk', 0);
      const end = step(last, 'line', page(last).turn.text[0]);
      expect(painted(end)).toMatchObject({ window: false, hall: true, eighth: true });
    }
  }
});
it('lets Rafid retell eight actual moments with neutral accounts on a blank book', () => {
  const records = Object.assign(
    {},
    ...[
      'STO-OAS-1',
      'STO-LIB-5',
      'STO-MKT-1',
      'STO-FRM-2',
      'STO-CMP-1',
      'STO-MTN-6',
      'STO-CST-6',
      'STO-PAL-1',
    ].map((id) => prior(id))
  );
  const at = (n, stage, book) =>
    page(start(6, '0'.repeat(n), stage, book), null, null, false, { loafShared: true }).action
      .instead[1];
  expect(at(1, 0, records)).toContain('Hassan');
  for (const [n, j, word] of [
    [1, 1, 'saw myself'],
    [5, 0, 'starter'],
    [5, 1, 'share'],
    [8, 0, 'Rania'],
    [10, 0, 'Husam'],
    [10, 1, 'stay put'],
    [11, 0, 'drawing'],
  ]) {
    expect(at(n, j, records)).toContain(word);
    expect(at(n, j, {})).not.toBe(at(n, j, records));
  }
});
