import { deliver, orderFor, notes } from './after.js';
import { describe, expect, it } from 'vitest';
import { readCoast, valid, saveCoast } from '../straits/logbook.js';
import {
  openWatch,
  fileWatch,
  register,
  join,
  watchInvite,
  request,
  rollover,
} from '../straits/council.js';
import { message } from './calls.js';
import { chart, replay, launchPoint, path, ride, returned, drift, maxOrders } from './pilot.js';
import {
  lineOf,
  current,
  provision,
  steer,
  auxiliary,
  courseFor,
  stageOf,
  card,
  rivalTape,
  resultOf,
} from './service.js';
const harbour = (compete = false) => join(register(0, 5), 0, compete);
function walk(s, dirs) {
  for (const d of dirs) {
    if (['letter', 'met', 'miss'].includes(lineOf(current(s)).dialog)) s = auxiliary(s, 'sail');
    s = steer(s, +d);
    if (!valid(s)) throw Error('invalid after ' + d + ' on ' + JSON.stringify(current(s)));
  }
  return s;
}
function reach(s) {
  const b = courseFor(s);
  return walk(s, path(b, replay(b, lineOf(current(s)).tape)));
}
function finish(s, k1 = 1, k2 = 2) {
  return reach(provision(reach(provision(reach(s), k1)), k2));
}
describe('three districts per rescue', () => {
  it('keeps thirty real calls and eighteen maps legible through every season and kit', () => {
    const maps = new Set();
    let n = 0;
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 3; j++)
        for (const kit of j ? [1, 2] : [0]) {
          const c = message(i, j, kit);
          expect(c.ar.includes(c.word)).toBe(true);
          expect(c.en.length).toBeGreaterThan(35);
          if (kit === 2) expect(c.post).not.toBe(message(i, j, 1).post);
          for (let season = 0; season < 4; season++)
            for (const works of [[], [0, 1, 2]]) {
              const b = chart(i, j, c.post, season, works, kit);
              expect(b.lines.every((row) => row.length === 15)).toBe(true);
              expect([...b.mask].filter((v) => 'abcIO'.includes(v)).length).toEqual(5);
              expect(b.posts[0] < b.posts[1] && b.posts[1] < b.posts[2]).toBe(true);
              maps.add(b.mask);
              const p = path(b, launchPoint(b)),
                q = rivalTape(b, i % 4);
              expect(p.length).toBeGreaterThan(13);
              expect(returned(b, replay(b, p))).toBe(true);
              expect(returned(b, replay(b, q))).toBe(true);
              expect(q.length).toBeGreaterThanOrEqual(p.length);
              n++;
            }
        }
    expect(maps.size).toBe(18);
    expect(n).toBe(240);
  });
  it('rides actual currents, checks flood before moving, raises bridges and uses windbreaks', () => {
    const b = chart(0, 1, 1),
      k = b.mask.indexOf('='),
      g = { ...launchPoint(b), clock: 2, pos: k - 1 };
    expect(ride(b, g, 0).pos).toBe(k - 1);
    expect(ride({ ...b, kit: 1 }, g, 0).pos).toBe(k);
    const water = b.mask.indexOf('>'),
      w = { ...g, pos: water - 1 };
    expect(drift(b, water)).toBe(0);
    expect(ride(b, w, 0).pos).toBe(water + 1);
    expect(ride({ ...b, kit: 2 }, w, 0).pos).toBe(water);
    expect(ride({ ...b, shelter: true }, w, 0).pos).toBe(water);
    expect(ride(b, { ...w, picked: true }, 0).pos).toBe(water);
    const f = chart(0, 2, 1),
      t = f.mask.indexOf('T'),
      gate = f.mask.indexOf('=');
    const h = ride(f, { ...launchPoint(f), pos: t - 1 }, 0);
    expect(h.charge).toBe(3);
    expect(ride(f, { ...h, pos: gate - 1 }, 0).charge).toBe(0);
    expect(ride({ ...f, kit: 1 }, launchPoint(f), 4).charge).toBe(2);
  });
  it('lets a passenger correct a wrong post. The original reading survives undo, restart, reload and a different choice', () => {
    let s = openWatch(harbour(), 3);
    const b = courseFor(s),
      p = path(b, launchPoint(b), b.posts[0]);
    s = walk(s, p + '4');
    expect(lineOf(current(s)).dialog).toBe('miss');
    const old = card(current(s));
    expect(s.watch.answers[old]).toBe(0);
    const undo = auxiliary(s, 'undo');
    expect(lineOf(current(undo)).tape).toBe(p);
    expect(lineOf(current(undo)).spent).toBe(p.length + 1);
    let saved;
    saveCoast(undo, {
      setItem(_, v) {
        saved = v;
      },
    });
    const loaded = readCoast(0, 3, { getItem: () => saved });
    expect(loaded.failed).toBe(false);
    s = auxiliary(loaded.state, 'restart');
    s = reach(s);
    expect(lineOf(current(s)).spent).toBeGreaterThan(p.length + 1);
    expect(s.watch.answers[old]).toBe(0);
    s = provision(s, 1);
    expect(stageOf(current(s))).toBe(1);
    s = auxiliary(s, 'read');
    expect(s.watch.answers[card(current(s))]).toBe(2);
    const again = openWatch(auxiliary(s, 'leave'), 3);
    expect(again.week).toBe(0);
    expect(again.watch.answers[old]).toBe(0);
  });
  it('settles three real districts together exactly once and preserves local progress over the winter', () => {
    let s = harbour();
    const first = openWatch(s, 0);
    expect(request(first, 'aid')).toMatch(/Finish/);
    expect(openWatch(first, 2)).toBe(first);
    expect(fileWatch(first)).toBe(first);
    for (let i = 0; i < 12; i++) {
      s = finish(openWatch(s, i % 6), i >= 6 ? 2 : 1, 1);
      expect(resultOf(s).tally).toEqual([1, 1, 1]);
      s = fileWatch(s);
      expect(fileWatch(s)).toBe(s);
      expect(valid(s)).toBe(true);
      expect(s.week).toBe(i + 1);
      expect(s.travel).toBe(Math.min(6, i + 1));
      if (i === 0) expect(s.boards).toBe(4);
      if (i === 5) expect(s.areas.every((a) => a.peace === 2)).toBe(true);
    }
    expect(s.areas.every((a) => a.rescues === 2 && a.visits === 2)).toBe(true);
    expect(s.areas.map((a) => a.owner)).toEqual(harbour().areas.map((a) => a.owner));
    expect(openWatch(s, 0)).toBe(s);
    expect(rollover(s).watch.records.every((r) => r.clothing === 5 && r.journeys === 2)).toBe(true);
  });
  it('respects a truce, declined competition, missing pass and outstanding repairs. Opting out mid-race keeps the rescue', () => {
    const off = harbour(),
      on = harbour(true);
    expect(openWatch(off, 0, 6)).toBe(off);
    expect(openWatch(on, 2, 8)).toBe(on);
    const locked = { ...on, debt: 2 };
    expect(openWatch(locked, 0, 6)).toBe(locked);
    const truce = harbour(true);
    truce.areas[6].peace = 1;
    expect(openWatch(truce, 0, 6)).toBe(truce);
    expect(watchInvite(on, 6)).toBe('');
    let a = openWatch(on, 0, 6);
    a = finish(auxiliary(a, 'withdraw'));
    expect(resultOf(a).other).toBe(0);
    expect(fileWatch(a).areas.map((g) => g.owner)).toEqual(on.areas.map((g) => g.owner));
    const abroad = { ...on, travel: 1 };
    const won = finish(openWatch(abroad, 2, 8));
    expect(resultOf(won).won).toBe(1);
    expect(fileWatch(won).areas[8].owner).toBe(on.club);
    expect(fileWatch(won).travel).toBe(1);
    let lost = walk(openWatch(abroad, 2, 8), '4'.repeat(25));
    lost = finish(lost);
    expect(resultOf(lost).won).toBe(-1);
    expect(fileWatch(lost).areas[8].owner).toBe(current(lost).opponent);
  });
  it('does not trust an edited result or allow a full tape to get stuck', () => {
    const before = harbour();
    expect(valid(before)).toBe(true);
    const s = openWatch(before, 0);
    const full = walk(s, '4'.repeat(maxOrders));
    expect(lineOf(current(full)).dialog).toBe('limit');
    expect(steer(full, 2)).toBe(full);
    expect(lineOf(current(auxiliary(full, 'restart'))).tape).toBe('');
    const bad = structuredClone(s);
    lineOf(current(bad)).dialog = 'finish';
    expect(valid(bad)).toBe(false);
    const badK = structuredClone(s);
    current(badK).kits[0] = 100;
    expect(valid(badK)).toBe(false);
    const badC = structuredClone(s);
    current(badC).col = -1;
    expect(valid(badC)).toBe(false);
    const q = finish(openWatch(before, 3));
    expect(valid(q)).toBe(true);
    const badD = structuredClone(q);
    lineOf(current(badD)).tape += '4';
    expect(readCoast(0, 3, { getItem: () => JSON.stringify(badD) }).failed).toBe(true);
  });
});
it('brings a supply back once to the actual district and keeps an assisted reading separate', () => {
  const s = harbour();
  expect(deliver(s, 0, 0)).toBe(s);
  let after = fileWatch(finish(openWatch(s, 2)));
  expect(deliver(after, 1, 0)).toBe(after);
  const a = deliver(after, 8, 2);
  expect(a.watch.after[8]).toBe(0);
  const b = deliver(a, 8, 0);
  expect(b.boards).toBe(after.boards + 1);
  expect(b.watch.after[8]).toBe(4);
  expect(deliver(b, 8, 0)).toBe(b);
  const c = deliver(deliver(b, 14, 3), 14, 0);
  expect(c.watch.after[14]).toBe(6);
  const d = deliver(c, 2, 0);
  expect(d.watch.after[2]).toBe(3);
  expect(valid(d)).toBe(true);
  expect(notes).toHaveLength(18);
  for (let i = 0; i < notes.length; i++) {
    expect([...orderFor(i)].sort()).toEqual([0, 1, 2]);
    expect(new Set(notes[i].items.map((t) => t.ar)).size).toBe(3);
  }
});
