import { describe, expect, it } from 'vitest';
import { athletes } from '../athletes.js';
import { elements } from '../match.js';
import { cell, clubs, course, districts, offsets, distance } from './coast.js';
import { advanceRun, command, startRun, orders, effort } from './contest.js';
import { affinity, answer, conditions, radio } from './briefing.js';
import { forward, trace, quick } from './navigate.js';
import {
  register,
  join,
  launch,
  fileResult,
  request,
  prediction,
  reachable,
  table,
  pact,
  replaceBoards,
  rollover,
  selectCaptain,
} from './council.js';
import { openCup, leg } from './cup.js';
import { readCoast, saveCoast, valid, key } from './logbook.js';

const start = (params = {}) =>
  startRun({
    district: 0,
    seed: 97,
    size: 3,
    picks: [0],
    week: 0,
    season: 0,
    mode: 'aid',
    club: 0,
    rival: 1,
    ...params,
  });
const run = (input, n = 170) => {
  let g = input;
  for (let i = 0; !g.finished && i < n; i++) g = advanceRun(g, { guide: true });
  return g;
};
const clone = (x) => JSON.parse(JSON.stringify(x));
const first = (patch = {}) => ({ ...join(register(), 0, true), ...patch });
const settle = (s, mode, award = 0, project = 0) => {
  const ready = launch(s, mode, project);
  expect(ready.active).toBeTruthy();
  const active = run(ready.active);
  return fileResult({ ...ready, active }, 0, award);
};

describe('Lantern Coast routes', () => {
  it('keeps 18 distinct shorelines navigable across both tracks and the three posts', () => {
    const layouts = new Set();
    for (const d of districts) {
      const b = course(d.id);
      layouts.add([...b.open].join(','));
      const reached = new Set([b.home[0][0]]);
      for (const n of reached) for (const m of b.links[n]) reached.add(m);
      expect(reached.size).toBe(b.open.size);
      expect([...b.home.flat(), ...b.marks].every((n) => reached.has(n))).toBe(true);
      expect(new Set([...b.home.flat(), ...b.marks]).size).toBe(13);
      expect(d.links.every((i) => districts[i].links.includes(d.id))).toBe(true);
      for (const { x, y, w, h } of b.banks)
        for (let i = 0; i < w; i++)
          for (let j = 0; j < h; j++)
            if (reached.has(cell(x + i, y + j))) throw Error('Walkable bank at ' + d.name);
    }
    expect(layouts.size).toBe(18);
  });
  it('guides aid and public works through every venue with one, three or five crew', () => {
    for (const { id } of districts)
      for (const size of [1, 3, 5])
        for (const mode of ['aid', 'works']) {
          const g = run(start({ district: id, size, mode, picks: [id] }));
          expect(g.winner).toBe(0);
          expect(g.points[0]).toBe(3);
          expect(g.claim).toEqual([0, 0, 0]);
          expect(g.crew.every((q) => course(id).open.has(q.pos))).toBe(true);
        }
  });
  it('keeps the captain still on hold, respects barriers and follows a tapped path exactly', () => {
    const g = start({ size: 1 }),
      b = course(0);
    expect(advanceRun(g, { hold: true }).crew[0].pos).toBe(g.crew[0].pos);
    g.crew[0].pos = cell(5, 3);
    const step = advanceRun(g, { dir: 0 });
    expect(step.crew[0].pos).toBe(g.crew[0].pos);
    expect(step.notice).toMatch(/bank/);
    const leap = command(g, 'rig');
    expect(advanceRun(leap, { dir: 0 }).crew[0].pos).toBe(cell(8, 3));
    const route = trace(g, g.crew[0], b.marks[2]);
    expect(route.length).toBeGreaterThan(4);
    let auto = command(g, 'target', b.marks[2]);
    for (let i = 0; i < 60 && auto.target !== null; i++) auto = advanceRun(auto);
    expect(auto.crew[0].pos).toBe(b.marks[2]);
    expect(auto.crew[0].cargo).toBe(2);
    expect(orders(auto).target).toBe(b.home[0][0]);
  });
  it('applies a tide, sail trim and an airborne ridge crossing without any wraparound', () => {
    const sea = start({ district: 7 }),
      b = course(7);
    const p = sea.crew[0];
    p.pos = [...b.fast][0];
    expect(quick(sea, p, p.pos, sea.wind)).toBe(true);
    const dir = (sea.wind + 2) % 4;
    expect(quick(sea, p, p.pos, dir)).toBe(false);
    expect(quick(sea, command(sea, 'rig').crew[0], p.pos, dir)).toBe(true);
    expect(conditions(sea, conditions(sea).remaining).rough).not.toBe(conditions(sea).rough);
    const sky = command(start({ district: 13 }), 'rig'),
      board = course(13);
    let jumped = 0;
    for (const n of board.open)
      for (const [i, k] of offsets.entries()) {
        const dest = forward(sky, { ...sky.crew[0], pos: n }, i);
        if (dest === null) continue;
        if (!board.open.has(dest) || distance(n, dest) > 4) throw Error('Invalid ridge landing');
        if (dest !== n + k) jumped++;
      }
    expect(jumped).toBeGreaterThan(0);
  });
  it('uses affinity, facing, stamina, roles and every playable kit', () => {
    const types = new Set();
    for (const a of athletes) {
      const g = start({ mode: 'relay', picks: [a.id], district: a.id % 18, season: a.id % 4 });
      expect(g.crew[0].id).toBe(a.id);
      const prior = clone(g);
      for (let i = 0; i < 4; i++) {
        const x = command(g, 'skill', i);
        expect(x.crew[0].cd[i]).toBeGreaterThan(0);
        expect(command(x, 'skill', i)).toBe(x);
      }
      expect(g).toEqual(prior);
      for (let i = 0; i < 3; i++) types.add(affinity(g, g.crew[0], i).type);
    }
    expect(types.size).toBe(elements.length);
    const g = start({ mode: 'relay' });
    g.crew[0].pos = course(0).marks[0];
    const h = command(g, 'skill', 1);
    expect(effort(h, h.crew[0], 0)).toBeGreaterThan(effort(g, g.crew[0], 0));
  });
  it('decodes fully marked signals using the word list, without permitting repeated claims', () => {
    const signs = new Set();
    for (let season = 0; season < 4; season++)
      for (let week = 0; week < 12; week++)
        for (let district = 0; district < 18; district++) {
          const seed = (season + 1) * 97 + week * 41 + district * 11;
          for (let answered = 0; answered < 3; answered++) {
            const q = radio({ week, seed, district, answered });
            signs.add(q.text);
            if (
              new Set(q.options).size !== 3 ||
              q.terms.some((w) => !w.en || !w.tr || !/[\u064b-\u0652]/.test(w.ar))
            )
              throw Error('Invalid call ' + q.text);
          }
        }
    expect(signs.size).toBeGreaterThan(450);
    const g = start(),
      q = radio(g);
    const h = answer(g, q.correct);
    expect(h.accurate).toBe(1);
    expect(h.crew.every((q) => q.surge === 3)).toBe(true);
    expect(answer(h, 1)).toBe(h);
    const x = answer(g, (q.correct + 1) % 3);
    expect(x.crew).toEqual(g.crew);
    expect(x.tick).toBe(0);
  });
});

describe('District council', () => {
  it('guards all district contests and duels behind opt-in, respects truces and never advances by wall time', () => {
    const s = join(register(), 0, false);
    expect(launch(s, 'relay')).toBe(s);
    expect(launch(s, 'race')).toBe(s);
    expect(openCup(s)).toBe(s);
    expect(prediction(s)).toBeNull();
    const after = settle(s, 'aid');
    expect(after.areas.map((a) => a.owner)).toEqual(s.areas.map((a) => a.owner));
    const before = first(),
      fore = prediction(before),
      truce = pact({ ...before, selected: fore.district });
    expect(truce.areas[fore.district].peace).toBe(3);
    expect(prediction(truce)?.district).not.toBe(fore.district);
    expect(request(truce, 'race')).toMatch(/truce/);
    expect(before.areas[fore.district].peace).toBe(0);
    expect(before.week).toBe(0);
  });
  it('keeps the route connected, consumes an earned pass and uses the advertised rival move', () => {
    let s = first(),
      far = districts.find((d) => !reachable(s, d.id)).id;
    expect(launch({ ...s, selected: far }, 'relay').active).toBeNull();
    const expected = prediction(s);
    s = settle(s, 'aid', 1);
    expect(s.travel).toBe(1);
    expect(s.areas[expected.district].owner).toBe(expected.club);
    s = settle({ ...s, selected: far }, 'relay');
    expect(s.travel).toBe(0);
    expect(s.week).toBe(2);
    expect(table(s)).toHaveLength(4);
  });
  it('earns local works by returning bundles, keeps improvements and settles the closed lane debt', () => {
    let s = settle(first(), 'aid');
    expect(s.boards).toBe(5);
    s = settle(s, 'works');
    expect(s.areas[6].improvements).toEqual([0]);
    expect(s.areas[6].strength).toBe(3);
    expect(request(s, 'works', 0)).toMatch(/Already/);
    let busy = launch(s, 'race');
    busy.active = run(command(busy.active, 'cut'));
    const signed = fileResult(busy);
    expect(fileResult(signed)).toBe(signed);
    expect(signed.debt).toBe(6);
    expect(request(signed, 'relay')).toMatch(/Restore/);
    expect(replaceBoards(signed).debt).toBeNull();
    s = settle(signed, 'redress');
    expect(s.debt).toBeNull();
    expect(s.areas[6].repairs).toBe(1);
    expect(s.areas[6].peace).toBe(2);
  });
  it('runs a three-leg cup without moving the calendar or changing district control', () => {
    let s = openCup(first());
    const before = s.areas.map((a) => a.owner);
    for (let round = 0; round < 3; round++) {
      expect(leg(s).round).toBe(round);
      const next = launch(s, 'cup'),
        game = run(next.active);
      expect(game.bracket).toBe(true);
      expect(game.finished).toBe(true);
      // Force a gold result to cover branches independently from bot balance.
      s = fileResult({ ...next, active: { ...game, winner: 0, points: [100, 90] } });
      expect(valid(s)).toBe(true);
    }
    expect(s.areas.map((a) => a.owner)).toEqual(before);
    expect(s.week).toBe(0);
    expect(s.cups).toBe(1);
    expect(s.cup.rounds.map((r) => r.length)).toEqual([4, 2, 1]);
    expect(leg(s)).toBeNull();
    expect(openCup(s)).toBe(s);
    const a = launch(openCup(first()), 'cup');
    const exit = fileResult({ ...a, active: { ...a.active, finished: true, winner: 1 } });
    expect(exit.cup.winner).not.toBeNull();
    expect(exit.cups).toBe(0);
  });
  it('starts the next season only after twelve completed weeks, retaining a chosen route and buildings', () => {
    let s = first({ contest: false });
    expect(rollover(s)).toBe(s);
    s = settle(s, 'aid');
    s = settle(s, 'works');
    for (let i = 2; i < 12; i++) s = settle(s, 'aid');
    expect(launch(s, 'aid')).toBe(s);
    const id = districts.find((d) => !clubs.some((c) => c[3] === d.id)).id;
    s.areas[id].owner = s.club;
    const next = rollover(s, id);
    expect(next.season).toBe(1);
    expect(next.week).toBe(0);
    expect(next.areas[6].level).toBe(1);
    expect(next.areas[id].owner).toBe(s.club);
    expect(valid(next)).toBe(true);
    expect(next.history).toHaveLength(1);
  });
  it('allows repair of a last-week lane before an unfinished cup, without adding a thirteenth week', () => {
    const signed = openCup(first({ week: 11 }));
    const busy = launch(signed, 'race');
    const debt = fileResult({ ...busy, active: run(command(busy.active, 'cut')) });
    expect(debt.week).toBe(12);
    expect(request(debt, 'cup')).toMatch(/Restore/);
    const restored = settle(debt, 'redress');
    expect(restored.week).toBe(12);
    expect(request(restored, 'cup')).toBe('');
    expect(valid(restored)).toBe(true);
  });
  it('persists every beat in an independent ledger and rejects broken crews without touching the original trials', () => {
    const files = new Map([['gogo-revamp:beacons-v1', 'legacy']]);
    const storage = { getItem: (k) => files.get(k) ?? null, setItem: (k, v) => files.set(k, v) };
    const s = selectCaptain(first(), 0, 199);
    const preview = launch(s, 'relay');
    preview.active = run(preview.active, 19);
    expect(saveCoast(preview, storage)).toBe(true);
    const restored = readCoast(0, 3, storage);
    expect(restored.state).toEqual(preview);
    expect(run(restored.state.active)).toEqual(run(preview.active));
    expect(files.get('gogo-revamp:beacons-v1')).toBe('legacy');
    preview.active.crew[0].pos = 1;
    files.set(key, JSON.stringify(preview));
    expect(readCoast(0, 3, storage).failed).toBe(true);
    expect(
      saveCoast(s, {
        setItem() {
          throw Error('full');
        },
      })
    ).toBe(false);
  });
});
