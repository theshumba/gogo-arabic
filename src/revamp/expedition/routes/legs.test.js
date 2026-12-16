import { expect, it } from 'vitest';
import {
  move,
  initial,
  transit,
  worlds,
  sites,
  siteFor,
  travel,
  weatherAt,
  network,
} from '../routes.js';
import { WORDS } from '../../../data/opening/learning.js';
import { leg, schedule, hasMark, lines, voyage, stages } from './legs.js';
import { masterTable, tableRows } from '../quarters/catalogue.js';
import { memories } from '../quarters/memories.js';

const call = (st, site, mode, act, value, i) =>
  voyage(st, { type: 'voyage', site: st.site, dest: site.id, mode, act, value, i });
it('can steer every mode at every site, with a deterministic safe route including future switches', () => {
  for (const dest of sites)
    for (let mode = 0; mode < 9; mode++) {
      const st = { ...initial(), turn: dest.v, field: { gear: dest.v % 2 ? 4 : 0 } };
      const sheet = schedule(st, dest, mode);
      let state = leg(sheet);
      for (let j = 0; j < stages; j++) {
        const at = state.options.find((o) => o.viable);
        if (!at) throw Error(dest.id + ' ' + mode + ' ' + j);
        state = leg(sheet, [...state.used, at.cmd]);
      }
      if (
        !state.done ||
        state.track.some(
          (k, j) => k < 0 || k > 6 || (sheet.targets[j] !== null && sheet.targets[j] !== k)
        )
      )
        throw Error(dest.id + ' ' + mode + ' route incorrect');
    }
}, 30000);
it('charges only on arrival, honours closures, resumes and rewinds, awards one stamp per mode and world', () => {
  for (let mode = 0; mode < 9; mode++) {
    let st = {
      ...initial(),
      ship: true,
      fares: 40,
      visited: Object.fromEntries(sites.map((s) => [s.id, true])),
    };
    const dest = sites.find((s) => s.world !== 0 && !transit(st, s, mode).why);
    const world = worlds[dest.world];
    const trip = () => {
      const sheet = schedule(st, dest, mode);
      expect(call(st, dest, mode, 'board', 'wrong')).toBe(st);
      const fare = transit(st, dest, mode).cost;
      expect(transit(st, dest, mode).why).toBeFalsy();
      const before = st;
      st = call(st, dest, mode, 'board', lines[mode][0]);
      expect(call(st, dest, mode, 'land')).toBe(st);
      let state = leg(sheet);
      for (let j = 0; j < stages; j++) {
        const o = state.options.find((o) => o.viable);
        expect(call(st, dest, mode, 'steer', o.cmd, j + 1)).toBe(st);
        st = JSON.parse(JSON.stringify(call(st, dest, mode, 'steer', o.cmd, j)));
        if (j === 1) {
          st = call(st, dest, mode, 'undo');
          expect(st.pilot.used).toHaveLength(1);
          st = call(st, dest, mode, 'steer', o.cmd, j);
        }
        state = leg(sheet, st.pilot.used);
      }
      expect(st.fares).toBe(before.fares);
      expect(st.turn).toBe(before.turn);
      expect(st.site).toBe(before.site);
      const stale = move(st, { type: 'rest' });
      expect(call(stale, dest, mode, 'land')).toBe(stale);
      st = call(st, dest, mode, 'land');
      expect(st.fares).toBe(before.fares - fare);
      expect(st.site).toBe(dest.id);
      expect(hasMark(st, world, mode)).toBe(true);
      expect(st.pilot).toBeNull();
      expect(st.turn).toBe(before.turn + (mode === 0 ? 2 : 1));
    };
    trip();
    expect(st.samples).toBe(1);
    st = move(st, { type: 'travel', mode: 0, site: sites[0].id });
    for (let x = 0; x < 120 && transit(st, dest, mode).why; x++) st = move(st, { type: 'rest' });
    trip();
    expect(st.samples).toBe(1);
  }
});
it('enforces current network, gravity and weather restrictions, previous visits, gate cooldown and ship construction', () => {
  const base = initial();
  const st = { ...base, ship: true, visited: Object.fromEntries(sites.map((s) => [s.id, true])) };
  for (const world of worlds) {
    const s = world.sites[0];
    for (let m = 0; m < travel.length; m++) {
      const open = network(world)[m] && (m !== 5 || weatherAt(world, s, 0).weather === 'Clear');
      expect(!transit(st, s, m).why).toBe(open);
      if (!open) expect(call(st, s, m, 'board', lines[m][0])).toBe(st);
    }
  }
  const target = sites.at(-1);
  expect(transit(base, target, 7).why).toBeTruthy();
  expect(transit(base, target, 8).why).toBeTruthy();
  const first = move(st, { type: 'travel', mode: 7, site: target.id });
  const rest = move(first, { type: 'rest' });
  expect(transit(rest, sites[0], 7).why).toBeTruthy();
  expect(transit(move(rest, { type: 'rest' }), sites[0], 7).why).toBeFalsy();
  expect(transit({ ...base, fares: 0 }, siteFor('1.0'), 1).why).toBeTruthy();
  expect(transit({ ...base, fares: 0 }, siteFor('1.0'), 1, { travelDiscount: 1 }).why).toBeFalsy();
  for (const [id] of lines) expect(WORDS[id]?.ar).toMatch(/[\u064B-\u0652]/);
});
it('writes the complete, joined offline master sheets without touching player records', () => {
  for (const [name, count] of [
    ['worlds', 300],
    ['biomes', 1280],
    ['routes', 9],
  ]) {
    const [headers, ...rows] = tableRows(name);
    expect(rows).toHaveLength(count);
    if (
      rows.some(
        (r) =>
          r.length !== headers.length || r.some((x) => x === undefined || x === null || x === '')
      )
    )
      throw Error('Missing entry ' + name);
    expect(new Set(rows.map((r) => r[0])).size).toBe(count);
    if (name === 'worlds')
      expect(rows.map((r) => r[headers.indexOf('Local quarter')])).toEqual(
        memories.map((m) => m.name)
      );
    if (name === 'biomes') {
      expect(new Set(rows.map((r) => r[headers.indexOf('Site key')])).size).toBe(count);
      for (const s of sites) {
        const row = rows.find((r) => r[headers.indexOf('Site ID')] === s.id);
        if (
          row[headers.indexOf('Site seed')] !== s.seed ||
          row[headers.indexOf('World ID')] !== s.world
        )
          throw Error(s.id);
      }
    }
    const csv = masterTable(name);
    expect(csv.split('\r\n')).toHaveLength(count + 1);
    expect(csv).not.toContain('undefined');
  }
});
