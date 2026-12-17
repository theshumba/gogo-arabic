import { assists } from './glossary.js';
import { expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { WORLDS, worldOf, districtOf } from '../atlas.js';
import { stories, byCode } from './collection.js';
import {
  itinerary,
  orderFor,
  decide,
  loadJournal,
  writeJournal,
  available,
  visitState,
  restore,
  truthCount,
  contactTip,
  journalKey,
} from './journal.js';
import { lastLine, echo } from './echo.js';
const end = {
  facts: Object.fromEntries(
    [
      ...WORLDS.flatMap((w) => [w.master.fact, ...w.districts.map((d) => d.fact)]),
      'boundManuscript',
      'basketKnot',
      'heardMumRoad',
      'delivered',
      'errand',
      'gaveWater',
      'guidedSami',
    ].map((f) => [f, true])
  ),
};
const small = { facts: { errand: true, basketKnot: true } };
const start = () => restore(null);
function storage() {
  const map = new Map();
  return { setItem: (k, v) => map.set(k, v), getItem: (k) => map.get(k) };
}
import { key as mumKey } from '../mumsRoad/archive.js';

it.each([0, 1])(
  'uses the sea letter for fresh visits to Fadil, respects earlier visits, choice %s',
  (pick) => {
    const db = storage(),
      id = 'CST-1',
      s = byCode[id],
      [startAt, mum, fadil] = itinerary(id);
    const recent = { facts: { ...end.facts, seaLetterNeeded: true } };
    let j = start();
    const ask = (place, step, op, value) => decide(j, recent, place, id, step, op, value, db);
    j = ask(startAt.place, 0, 'answer', startAt.reading.answer);
    j = ask(startAt.place, 0, 'promise', pick);
    expect(j.records[id].step).toBe(1);
    expect(writeJournal(j, db)).toBe(true);
    const place = mum.place;
    const view = () => visitState(s, j, recent, place, db);
    const wait = () => {
      expect(view().phase).toBe('waiting');
      expect(view().destination).toContain('The letter');
      expect(ask(place, 1, 'answer', mum.reading.answer)).toBe(j);
      expect(contactTip(recent, place, 'umm', db)).toMatchObject({
        id: 'mumsRoad',
        entry: 'MUM-CST-4',
      });
    };
    wait();
    // An old game that heard Mum before the evenings were released keeps both
    // open replies even while the new scene is still being read.
    const load = (n) =>
      db.setItem(
        mumKey,
        JSON.stringify({
          v: 1,
          active: 'MUM-CST-4',
          records: { 'MUM-CST-4': { at: 0, written: 0, answers: Array(n).fill(2) } },
        })
      );
    load(11);
    wait();
    expect(visitState(s, j, end, place, db).ready).toBe(true);
    const old = decide(j, end, place, id, 1, 'answer', mum.reading.answer, db);
    expect(visitState(s, old, end, fadil.place, db).ready).toBe(true);
    load(12);
    expect(view().ready).toBe(true);
    expect(
      visitState(s, j, { facts: { ...recent.facts, heardMumRoad: false } }, place, db).ready
    ).toBe(false);
    expect(contactTip(recent, place, 'umm', db)).toMatchObject({ id: 'thread', entry: id });
    j = ask(place, 1, 'answer', mum.reading.answer);
    expect(j.records[id].step).toBe(2);
    expect(writeJournal(j, db)).toBe(true);
    j = loadJournal(db);
    db.setItem(mumKey, '{broken');
    j = ask(fadil.place, 2, 'answer', fadil.reading.answer);
    const completed = visitState(s, j, recent, fadil.place, db);
    expect(completed.done).toBe(true);
    expect(lastLine(completed, j)).toBe(s.choices[pick].ending);
  }
);
it('has a real place and speaker at all 122 meetings, and puts no word or meaning in two slots', () => {
  const seen = new Set(),
    slots = [0, 0, 0];
  expect(stories.length).toBe(50);
  for (const s of stories) {
    expect(existsSync('public/assets/revamp/ui/items/' + s.item + '.png')).toBe(true);
    for (const [i, at] of itinerary(s.id).entries()) {
      expect(worldOf(at.place)).toBeTruthy();
      expect(districtOf(at.place)).toBeTruthy();
      const place = JSON.parse(readFileSync('public/revamp/places/' + at.place + '/place.json'));
      expect(place.people.some((person) => person.id === at.person)).toBe(true);
      const q = at.reading;
      expect(q.ar).toMatch(/[\u064b-\u0652]/);
      expect(seen.has(q.ar)).toBe(false);
      seen.add(q.ar);
      const answers = orderFor(s, i);
      expect(new Set(answers).size).toBe(3);
      slots[answers.indexOf(q.answer)]++;
    }
  }
  expect(seen.size).toBe(122);
  expect(Math.min(...slots)).toBeGreaterThan(30);
});
it('gates a later reply, persists a missed reading and keeps help separate', () => {
  let j = start();
  const id = 'HOME-1',
    s = byCode[id];
  expect(available(j, small, 'downstairs').map((v) => v.s.id)).toEqual(['HOME-1', 'OAS-3']);
  const act = (op, v) => (j = decide(j, small, 'downstairs', id, 0, op, v));
  expect(act('promise', 0).records).toEqual({});
  act('answer', s.start.reading.others[0]);
  act('assist');
  act('answer', s.start.reading.answer);
  act('decline');
  expect(visitState(s, j, small, 'downstairs').phase).toBe('aside');
  act('return');
  act('promise', 0);
  const db = storage();
  expect(writeJournal(j, db)).toBe(true);
  j = loadJournal(db);
  const v = visitState(s, j, small, 'downstairs');
  expect(v.phase).toBe('waiting');
  expect(v.r.returned).toBe(true);
  expect(truthCount(v)).toBe(0);
  expect(decide(j, small, 'downstairs', id, 1, 'answer', s.end.reading.answer)).toBe(j);
  expect(decide(j, end, 'downstairs', id, 0, 'answer', s.start.reading.answer)).toBe(j);
  const next = decide(j, end, 'downstairs', id, 1, 'answer', s.end.reading.answer);
  expect(visitState(s, next, end, 'downstairs').done).toBe(true);
  expect(truthCount(visitState(s, next, end, 'downstairs'))).toBe(1);
  expect(contactTip(small, 'downstairs', 'umm', db).entry).toBe('OAS-3');
});
it('takes all 101 routes, allowing people to walk away and return, with a reload at every turn', () => {
  let count = 0;
  for (const s of stories)
    for (const [pick, choice] of s.choices.entries()) {
      let j = start();
      const route = itinerary(s.id);
      for (let i = 0; i < route.length; i++) {
        const at = route[i],
          act = (op, v) => (j = restore(JSON.stringify(decide(j, end, at.place, s.id, i, op, v))));
        const view = visitState(s, j, end, at.place);
        expect(view.phase, s.id + ' ' + i).toBe('read');
        expect(typeof echo(view, j, end)).toBe('string');
        expect(view.scene).toBeTruthy();
        expect(view.at.person).toBe(at.person);
        act('answer', at.reading.answer);
        if (i === 0) {
          act('decline');
          expect(visitState(s, j, end, at.place).phase).toBe('aside');
          act('return');
          act('promise', pick);
        }
      }
      const v = visitState(s, j, end, s.end.place);
      expect(v.done).toBe(true);
      expect(v.r.pick).toBe(pick);
      expect(v.r.returned).toBe(true);
      expect(lastLine(v, j)).toBe(choice.ending);
      expect(truthCount(v)).toBe(route.length);
      count++;
    }
  expect(count).toBe(101);
});
it('keeps the walk in reverse order and lets the cart collect only the remaining replies', () => {
  const s = byCode['HOME-3'],
    id = s.id;
  let j = decide(start(), end, s.start.place, id, 0, 'answer', s.start.reading.answer);
  j = decide(j, end, s.start.place, id, 0, 'promise', 0);
  expect(visitState(s, j, end, s.start.place).phase).toBe('waiting');
  const route = itinerary(id);
  expect(route.slice(1, 8).map((a) => worldOf(a.place).id)).toEqual([
    'coast',
    'mountain',
    'camp',
    'farm',
    'market',
    'library',
    'oasis',
  ]);
  j = decide(j, end, 'record-room', id, 1, 'answer', route[1].reading.answer);
  const cart = decide(j, end, 'record-room', id, 2, 'post');
  expect(visitState(s, cart, end, 'record-room').phase).toBe('read');
  expect(cart.records[id].step).toBe(2);
});
it('records real effects without filling in a different history or erasing unrecognised saves', () => {
  let j = start();
  const id = 'LIB-4',
    s = byCode[id],
    chart = byCode['CMP-3'];
  expect(echo(visitState(chart, j, end, 'chart-tent'), j, end)).toBe('');
  j = decide(j, end, s.start.place, id, 0, 'answer', s.start.reading.answer);
  j = decide(j, end, s.start.place, id, 0, 'promise', 1);
  expect(echo(visitState(chart, j, end, 'chart-tent'), j, end)).toContain('copied hour');
  const db = storage();
  db.setItem(journalKey, 'bad');
  const broken = loadJournal(db);
  expect(broken.locked).toBe(true);
  expect(writeJournal(broken, db)).toBe(false);
  expect(db.getItem(journalKey)).toBe('bad');
  expect(() => restore({ version: 1, records: { [id]: { step: 9, pick: 0 } } })).toThrow();
});

it('never helps a reader with the other side of the library vowel puzzle', () => {
  expect(assists('جَمَلٌ')[0].en).toBe('camel');
  expect(assists('جُمَلٌ')[0].en).toBe('sentences');
  expect(assists('جُمَلًا').some((v) => v.en === 'camel')).toBe(false);
  expect(assists('جمل')).toEqual([]);
  expect(assists('الْجَمَلِ')[0].en).toBe('camel');
});
