import { expect, it } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { fresh, loadField, storageKey } from '../field.js';
import { pasture, care, pair, advance } from '../herd.js';
import { places, path, stepOf, directions, vectors } from './places.js';
import { chapters, assignment, sign } from './journey.js';
import {
  start,
  move,
  rest,
  restInfo,
  halt,
  recall,
  come,
  resumed,
  extra,
  answer,
  record,
  write,
  ledger,
  progress,
  staff,
  finish,
  choices,
  canSee,
  compass,
  kin,
  lock,
  target,
  instructions,
  square,
  result,
  replay,
  history,
  pauseReason,
} from './league.js';
const load = (s) => loadField({ getItem: (k) => (k === storageKey ? JSON.stringify(s) : null) });
function travel(r, point) {
  const m = places[r.id];
  for (const q of path(m, r.position, point)) {
    if (r.partner && !r.energy && !r.held) r = rest(r);
    const next = move(r, stepOf(r.position, q));
    if (next.position !== q) throw Error('Blocked ' + m.name + ' ' + r.position + ' to ' + q);
    r = next;
  }
  return r;
}
function complete(s, id, index, day = 0, member = -1, doExtra = false) {
  s = start(s, id, index, 0, member, day);
  let r = resumed(s);
  expect(r?.id).toBe(id);
  const { m, order, marks } = instructions(r);
  if (doExtra) {
    for (const q of marks) {
      r = travel(r, q);
      if (index === 7) r = rest(r);
    }
    if (index === 1) {
      const start = [...m.floor].find((p) => [1, 2, 3, 4].every((n) => m.floor.has(p + n)));
      r = travel(r, start);
      if (r.energy < 4) r = rest(r);
      for (let i = 0; i < 4; i++) r = move(r, 'right');
    }
  }
  for (let j = 0; j < order.route.length; j++) {
    r = travel(r, square(r));
    if (doExtra && j === 0 && index === 4) r = halt(r);
    if (r.held && j === 1) {
      r = recall(r);
      for (let i = 0; i < 120 && r.recall; i++) r = come(r);
    }
    s = write(s, { run: r });
    r = answer(r, sign(id, target(r)));
  }
  expect(result(r).done).toBe(true);
  if (doExtra) expect(result(r).extra, m.name + ' ' + index).toBe(true);
  const out = finish(s, r, day);
  expect(resumed(out)).toBeNull();
  return out;
}
it('all maps, goals, signs and extras are reachable on dry land or bridges', () => {
  const unique = new Set();
  for (const m of places) {
    expect(m.pads).toHaveLength(7);
    expect(new Set(m.pads).size).toBe(7);
    for (const p of m.floor) {
      expect(
        m.lake.has(p) ||
          m.beds.has(p) ||
          m.posts.includes(p) ||
          m.trees.includes(p) ||
          m.guest === p ||
          m.host === p ||
          p < 60
      ).toBe(false);
    }
    for (const p of [m.stall, ...m.bridge, ...m.pads]) expect(path(m, m.start, p)).toBeTruthy();
    for (const k of [...chapters[m.id].signs, ...chapters[m.id].watch.map((w) => w[3])])
      expect(WORDS[k]?.ar).toBeTruthy();
    for (let i = 0; i < 11; i++) {
      const order = assignment(m.id, i);
      unique.add(order.name);
      expect(new Set(order.route).size).toBe(order.route.length);
      for (const n of order.route) expect(m.pads[n]).toBeDefined();
    }
  }
  expect(unique.size).toBe(132);
});
it('completes every job in both styles for the full 396 ribbons and replays their routes', () => {
  let s = fresh();
  const list = [0, 8, 1, 9, 2, 10, 3, 4, 5, 6, 7];
  for (const m of places) {
    for (const n of list) {
      const id = m.id;
      expect(lock(s, id, n, 0)).toBe('');
      s = complete(s, id, n, 0);
      s = complete(s, id, n, 0, -1, true);
      const row = record(s, id, n);
      expect(row.beat, m.name + ' ' + n).toBe(true);
      expect(row.extra).toBe(true);
      expect(replay(id, row).at(-1)).toBe(m.pads[assignment(id, n).route.at(-1)]);
    }
  }
  expect(progress(load(s))).toMatchObject({ stars: 396, visits: 132, finals: 12, watches: 36 });
  expect(s.tended).toEqual([4, 4, 4, 4, 4, 4]);
  expect(JSON.stringify(s).length).toBeLessThan(75000);
});
it('restores the map, asks only supported signs, keeps follow-ups and old guide entries', () => {
  const initial = { ...fresh(), guide: { 222: { best: 22 } }, site: 3 };
  const s = start(initial, 0, 8, 0, -1, 0);
  let r = resumed(load(s));
  expect(canSee(r)).toBeFalsy();
  expect(lock(s, 0, 7, 0)).toMatch(/three/);
  const d = compass(r);
  expect(WORDS[d.word]).toBeTruthy();
  r = move(r, d.direction);
  expect(compass(r).steps).toBe(d.steps - 1);
  const stopped = resumed(load(write(s, { run: r })));
  expect(stopped).toEqual(r);
  r = travel(r, square(r));
  const label = sign(0, target(r));
  const wrong = choices(r).find((k) => k !== label);
  const miss = answer(r, wrong);
  expect(miss.error).toBe(true);
  expect(answer(miss, label).correct).toBe(0);
  const out = complete(initial, 0, 8);
  expect(lock(out, 0, 9, 0)).toMatch(/another/);
  expect(lock(out, 0, 9, 1)).toBe('');
  expect(out.guide).toEqual(initial.guide);
  expect(out.site).toBe(3);
  expect(out.tended[0]).toBe(1);
  expect(out.tended[3]).toBe(0);
  expect(out.reserve.zones[0].compost).toBe(2);
  expect(complete(out, 0, 8).reserve.zones[0].compost).toBe(2);
});
it('requires real care and caps work for each individual while local teams stay open', () => {
  function groom(p) {
    return { ...[0, 1, 2].reduce((q, n) => care(q, n), p), prepared: true };
  }
  let p = pair(groom(pasture()), 0, 3);
  for (let n = 0; n < 2; n++) p = groom(advance(p));
  let s = { ...fresh(), pastures: { 0: p } };
  expect(staff(s, 0, 4, 0).rule).toMatch(/Young/);
  expect(staff(s, 0, 0, 0).rule).toMatch(/Parents/);
  for (let n = 0; n < 3; n++) p = groom(advance(p));
  const a = p.herd[4],
    family = kin(p, a);
  expect(family.marks).toHaveLength(2);
  expect(family.inherited).toBeTruthy();
  s = { ...s, pastures: { 0: p } };
  const adult = staff(s, 0, 4, 0);
  expect(adult.rule).toBe('');
  expect(adult.birth).toBe(true);
  expect(staff(s, 0, 4, 7).capacity).toBe(adult.capacity - 3);
  s = complete(s, 0, 0, 0, 4);
  expect(history(s, 0, 4).rank).toBe(1);
  expect(s.care[0].bond).toBe(1);
  s = complete(s, 0, 0, 0, 4);
  expect(s.care[0].bond).toBe(1);
  expect(start(s, 0, 0, 0, 4, 0)).toBe(s);
  expect(staff(s, 0, 4, 1).rule).toBe('');
  expect(staff(s, 0, -1, 0).rule).toBe('');
  const next = start(s, 0, 0, 0, 4, 1);
  const paused = { ...next, care: [{ bond: 5, needs: [5, 5, 5] }, ...s.care.slice(1)] };
  expect(pauseReason(paused, resumed(next), 1)).toMatch(/Sanctuary/);
});
it('walks never cross closed tiles, and fatigue requires an actual rest before another step', () => {
  const s = start(fresh(), 0, 0, 0, -1, 0);
  let r = resumed(s);
  const blocked = directions.find((k) => !places[0].floor.has(r.position + vectors[k]));
  expect(move(r, blocked)).toBe(r);
  for (let n = 0; n < r.capacity; n++) r = move(r, n % 2 ? 'down' : 'up');
  expect(r.energy).toBe(0);
  expect(move(r, 'up')).toBe(r);
  expect(rest(r).energy).toBe(r.capacity);
  expect(rest(r).pauses).toBe(restInfo(r).cost);
  expect(extra(r)).toHaveLength(2);
  for (const patch of [
    { id: 99 },
    { leg: -2 },
    { position: 1 },
    { partner: null },
    { found: [999] },
    { trace: [] },
  ]) {
    expect(resumed(write(s, { run: { ...r, ...patch } }))).toBeNull();
  }
  expect(ledger({})).toEqual({});
});
