import { it, expect } from 'vitest';
import { fresh, track, conditions, nextTide, loadField, encounter, land } from '../field.js';
import { SPECIES } from '../catalogue.js';
import { surveyZone } from '../beds.js';
import {
  begin,
  forecast,
  finish,
  pulse,
  span,
  advance,
  almanac,
  rodBoard,
  snapshot,
  resumable,
} from './line.js';
function play(v, at = v.centre - v.drift) {
  let m = begin(v, at);
  while (m.status === 'pull') m = advance(v, m, pulse(v, m.ticks).index, span);
  return m;
}
it('reaches all 360 species, 24 beds and the shared aquarium on one clock', () => {
  expect(SPECIES).toHaveLength(360);
  let s = fresh();
  const weather = new Set(),
    sites = new Set(),
    patterns = new Set();
  for (const id of SPECIES.keys()) {
    s = track(s, id);
    s.reserve.rig = surveyZone(id) + 1;
    const [start] = almanac(s, id);
    for (let k = 0; k < start.in; k++) s = nextTide(s);
    const v = forecast(s);
    const m = play(v);
    expect(v.id).toBe(id);
    expect(v.cast.prime).toBe(true);
    expect(m.status).toBe('landed');
    const before = s;
    [s] = finish(s, v, m);
    expect(s.turn).toBe(before.turn + 1);
    expect(s.guide[id].rod.best.score, id + ' at ' + v.tide).toBe(100);
    expect(s.guide[id].rod.best.length).toBe(s.guide[id].best);
    expect(s.guide[id].trophy).toBe(true);
    expect(s.guide[id].rod.clean).toBe(true);
    weather.add(v.weather);
    sites.add(v.site);
    patterns.add(v.family);
  }
  const board = rodBoard(s);
  expect([
    board.rows.length,
    board.trophies,
    board.clean,
    weather.size,
    sites.size,
    patterns.size,
  ]).toEqual([360, 360, 360, 4, 6, 4]);
  expect(s.tank.length).toBe(6);
  expect(Object.keys(s.reserve.surveys)).toHaveLength(24);
});
it('uses the same physics for still turns, real-time inputs and a restored line', () => {
  let s = fresh();
  const drift = new Set();
  for (let n = 0; n < 28; n++) {
    s = track(s, n % 3);
    s.reserve.rig = n % 5;
    const v = forecast(s);
    expect(almanac(s, v.id)).toHaveLength(4);
    drift.add(v.drift);
    for (const item of almanac(s, v.id)) {
      expect(conditions({ ...s, turn: s.turn + item.in })).toEqual({
        weather: item.weather,
        tide: item.tide,
      });
    }
    const a = begin(v, v.centre - v.drift),
      choice = pulse(v, 0).index;
    const first = advance(v, a, choice, 13);
    const saved = snapshot(s, v, first, true);
    const reloaded = loadField({ getItem: () => JSON.stringify(saved) });
    const resume = resumable(reloaded, forecast(reloaded));
    expect(resume.m).toEqual(first);
    expect(advance(v, resume.m, choice, 19)).toEqual(advance(v, a, choice, span));
    expect(resumable(reloaded, forecast(nextTide(reloaded)))).toBeNull();
    expect(resumable(snapshot(s, v, { ...first, distance: -1 }, true), v)).toBeNull();
    s = nextTide(s);
  }
  expect(drift.size).toBeGreaterThan(5);
});
it('sends the fish back on a miss, slack or strain and cannot award a second time', () => {
  const s = fresh(),
    v = forecast(s);
  for (const choice of [0, 2]) {
    let m = begin(v, v.centre - v.drift);
    while (m.status === 'pull') m = advance(v, m, choice, span);
    expect(m.status).toBe(choice ? 'loose' : 'tight');
    const [after] = finish(s, v, m);
    expect(after.turn).toBe(1);
    expect(after.guide).toEqual({});
  }
  const [miss, why] = finish(s, v, begin(v, 100));
  expect(miss.turn).toBe(1);
  expect(why).toContain('outside');
  const good = play(v);
  const [record] = finish(s, v, good);
  expect(finish(record, v, good)[0]).toBe(record);
  const repeat = track(record, v.id);
  const round = encounter(repeat);
  const [net] = land(repeat, round, round.centre);
  expect(net.guide[v.id].rod).toEqual(record.guide[v.id].rod);
  expect(net.guide[v.id].count).toBe(2);
  expect(finish({ ...s, contest: [] }, v, good)[0].turn).toBe(0);
});
