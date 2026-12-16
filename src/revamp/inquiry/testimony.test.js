import { it, expect } from 'vitest';
import { readMatter, docket } from './docket.js';
import { currentTurn, bindMatter } from './testimony.js';
import { pieces, response } from './catalogue.js';
import { canonical } from '../study/text.js';
import {
  isInquiry,
  step,
  fresh,
  turns,
  resultOf,
  longLimits,
  readDesk,
  saveDesk,
} from './progress.js';
import { courtOpen, knownPlace, metTeacher, petitions } from './entrance.js';
import { fieldNote } from './table.js';
import { stopAt } from '../story/activities.js';

it('makes every extracted answer come from first-hand material and preserves either finding on the next visit', async () => {
  expect(Object.keys(longLimits).sort()).toEqual(docket.map((l) => l.id).sort());
  const lines = new Set();
  let log = fresh();
  for (const { id, size } of docket) {
    const book = await readMatter(id);
    const all = book.parts.flatMap((p) => p.sources);
    expect(new Set(all.map((s) => s.name)).size).toBeGreaterThan(1);
    const clean = id + ' ';
    let count = 0,
      ink = 0;
    for (let i = 0; i < size; i++) {
      const file = resultOf(log, id);
      const { t, options, n, part, carry } = currentTurn(book, i, file.choices);
      if (n) expect(carry).toBe(book.parts[n - 1].ways[(n - 1) % 2]);
      if (t.kind === 'choose') {
        expect(step(log, id, i, 'right')).toBe(log);
        expect(step(log, id, i, 'help')).toBe(log);
        expect(step(log, id, i, 'right', 3)).toBe(log);
        expect(part.ways[0].ar).not.toBe(part.ways[1].ar);
        expect(part.ways[0].after).not.toBe(part.ways[1].after);
        log = step(log, id, i, 'right', n % 2);
        continue;
      }
      if (t.kind === 'page') {
        count++;
        expect(lines.has(canonical(t.ar)), clean + i).toBe(false);
        lines.add(canonical(t.ar));
        expect(options.filter((x) => response(t, x) === 'right')).toHaveLength(1);
        expect(options.every((x) => t.ar.includes(x))).toBe(true);
      } else {
        ink++;
        const chips = pieces(id, i, t);
        for (const w of canonical(t.ar).split(' ')) {
          const k = chips.indexOf(w);
          expect(k, clean + i).toBeGreaterThanOrEqual(0);
          chips.splice(k, 1);
        }
        expect(chips.length).toBeGreaterThan(0);
        expect(response(t, t.ar)).toBe('right');
        expect(response(t, t.ar + ' ' + chips[0])).toBe('words');
      }
      const a = step(log, id, i, 'help');
      expect(step(a, id, i, 'help')).toBe(a);
      log = step(step(a, id, i, 'try'), id, i, 'right');
      expect(step(log, id, i, 'right')).toBe(log);
    }
    expect(currentTurn(book, size)).toBeNull();
    expect(count).toBe(15 * book.parts.length);
    expect(ink).toBe((book.court ? 12 : 9) * book.parts.length);
    expect(log.files[id].marks).toBe(('3'.repeat(turns(id) - 1) + '0').repeat(book.parts.length));
    expect(isInquiry(log)).toBe(true);
  }
  expect(JSON.stringify(log).length).toBeLessThan(128 * 1024);
});

it('guards the seats and honours petitions already delivered at work', () => {
  const f = { facts: { errand: true } },
    end = { facts: { royalMasterPassed: true } };
  const entries = { 'PET-CMP-1': { step: 4 }, 'PET-FRM-2': { step: 5 }, 'PET-XYZ-3': { step: 7 } };
  const storage = { getItem: () => JSON.stringify({ requests: { entries } }) };
  expect(metTeacher(f)).toBe(false);
  expect(metTeacher({ facts: { metTasnim: true } })).toBe(true);
  expect(petitions(storage)).toBe(1);
  expect(courtOpen(f, 'palace-gate', petitions(storage))).toBe(false);
  entries['PET-CMP-1'].step = 7;
  expect(courtOpen(f, 'bedroom', petitions(storage))).toBe(false);
  expect(courtOpen(f, 'palace-gate', petitions(storage))).toBe(true);
  expect(courtOpen(end, 'bedroom', 0)).toBe(true);
  expect(courtOpen({ facts: { palaceArrivalPassed: true } }, 'palace-gate', 0)).toBe(true);
  expect(stopAt('small-council', 'Sadiqa’s table').entry).toBe('court');
  expect(knownPlace('Oasis', f)).toBe(true);
  expect(knownPlace('Coast', f)).toBe(false);
  expect(knownPlace('Coast', f, 'harbour-quay')).toBe(true);
  expect(knownPlace('Home', end, 'bedroom')).toBe(false);
  expect(
    knownPlace('Home', { facts: { boundManuscript: true, heardMumRoad: true } }, 'bedroom')
  ).toBe(true);
});

it('rejects an extra sentence, an impossible choice or a late save from another desk', () => {
  const id = 'HRG-01';
  const log = (partial) => ({
    v: 1,
    files: { [id]: { marks: '0'.repeat(28), choices: '1', now: 0, ...partial } },
  });
  expect(isInquiry(log())).toBe(true);
  for (const changes of [
    { choices: 1 },
    { choices: '11' },
    { choices: '2' },
    { choices: '' },
    { marks: '0'.repeat(27) + '2' },
    { privateText: 'my answer' },
    { marks: '0'.repeat(27), now: 2, choices: '' },
  ])
    expect(isInquiry(log(changes))).toBe(false);
  let text = null;
  const storage = {
    getItem: () => text,
    setItem: (key, value) => {
      text = value;
    },
  };
  const snap = readDesk(storage);
  expect(saveDesk(snap, log(), storage).log).toEqual(log());
  expect(saveDesk(snap, log({ choices: '0' }), storage).locked).toBe(true);
  expect(readDesk(storage).log).toEqual(log());
  expect(() => bindMatter(id, '@only|the beginning')).toThrow();
});
it('turns each last decision into its own memory at the palm, after six visits only', () => {
  const palm = ['palm-groves', 'date palm'];
  expect(stopAt(...palm)).toMatchObject({ id: 'inquiry', entry: 'INQ-01' });
  const db = (choices, marks = choices.length * 25) => ({
    getItem: () =>
      JSON.stringify({ v: 1, files: { 'INQ-01': { choices, marks: '0'.repeat(marks), now: 0 } } }),
  });
  expect(fieldNote(...palm, db('11111', 149))).toBeUndefined();
  expect(fieldNote(...palm, db('111110'))).toContain('your map');
  expect(fieldNote(...palm, db('000001'))).toContain('white pebbles');
  expect(fieldNote(...palm, db('100000', 149))).toBeUndefined();
  expect(fieldNote('palm-groves', 'grove well', db('100000'))).toBeUndefined();
  expect(
    fieldNote(...palm, {
      getItem() {
        throw Error('private');
      },
    })
  ).toBeUndefined();
});
