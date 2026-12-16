import { describe, expect, it } from 'vitest';
import { initial, move, sites, worlds } from '../routes.js';
import { profiles } from './families.js';
import { label, landFor, clear, pathTo, gap } from './land.js';
import { controls, hint, model, playback, press, solved, plates } from './works.js';
import { notice, plots } from './season.js';
import { report, seal, notebook } from './observations.js';
import { survey, rangeMove, log } from './log.js';

function traveller(site = sites[0], turn = 0) {
  let st = { ...initial(), site: site.id, turn };
  const step = (act, extra = {}) => {
    st = rangeMove(st, { site: site.id, act, ...extra });
  };
  step('enter');
  const state = () => st;
  const walk = (cell, then) => step('walk', { cell, then });
  const read = () => survey(st);
  const sign = () => {
    const { goal, clue } = read();
    walk(clue[goal].cells[clue[goal].answer], 'note');
  };
  function instrument() {
    const { land, r } = read();
    const m = model(land, r.day);
    let v = playback(m, r.orders).state;
    for (let k = 0; k < 50 && !solved(m, v); k++) {
      const i = hint(m, v);
      walk(land.plate[i], 'press');
      v = press(m, v, i);
    }
  }
  function layer() {
    const { clue } = read();
    walk(clue.D.cells[clue.D.answer]);
    step('dig', { tool: clue.D.tool });
  }
  function stamp() {
    const { land, r } = read();
    step('stamp', { value: seal(land, r).answer });
  }
  return {
    step,
    walk,
    read,
    state,
    sign,
    instrument,
    layer,
    stamp,
    reload() {
      st = JSON.parse(JSON.stringify(st));
    },
    rest() {
      st = move(st, { type: 'rest' });
    },
  };
}
describe('The walk beyond the outpost', () => {
  it('keeps every stop and puzzle connected in poor weather', () => {
    const seen = new Set();
    const stopped = { open: false };
    for (const site of sites) {
      const land = landFor(site.id);
      const stops = [
        ...Object.values(land.pins),
        ...land.sensors,
        ...land.hollows,
        ...plots(land),
        ...land.dig,
        ...land.plate,
      ];
      seen.add([land.profile.name, ...Object.values(land.pins)].join('.'));
      expect(new Set(stops).size).toBe(stops.length - 2);
      for (const tag of Object.keys(land.pins)) expect(label(land, tag)).toBeTruthy();
      // A short path from the last destination tests all the interactions
      // without doing each search from the opposite side of the map.
      let prior = land.pins.O;
      for (const cell of stops) {
        const route = pathTo(land, stopped, prior, cell);
        if (!route) throw Error(site.id + ' blocked stop ' + cell);
        for (const step of route) {
          if (gap(prior, step) !== 1 || !clear(land, stopped, step)) throw Error('Invalid step');
          prior = step;
        }
      }
      expect(
        land.quick.size === 0 || [...land.quick].every((cell) => !clear(land, stopped, cell))
      ).toBe(true);
    }
    expect(seen.size).toBe(sites.length);
  }, 30000);
  it('gives every family a marked clue and every instrument a complete solution using working controls', () => {
    const kinds = new Set();
    for (const site of sites) {
      const land = landFor(site.id);
      const { clue } = survey({ ...initial(), site: site.id });
      for (const tag of ['L', 'C', 'D', 'U'])
        if (!/[\u064b-\u0652]/u.test(clue[tag].ar)) throw Error('Missing vowel marks');
      for (const day of [0, 43]) {
        const m = model(land, day);
        kinds.add(m.kind);
        let v = m.initial;
        if (solved(m, v)) throw Error('Already solved ' + site.id);
        for (let k = 0; k < 40 && !solved(m, v); k++) {
          const i = hint(m, v);
          if (i === null || !controls(m, v).find((c) => c.i === i && c.name) || !plates(m, v)[i])
            throw Error(site.id + ' no controls');
          v = press(m, v, i);
        }
        if (!solved(m, v)) throw Error('No solution ' + site.id);
      }
    }
    expect(kinds.size).toBe(8);
    expect(profiles.size).toBe(64);
  }, 30000);
  it('keeps the original outpost and field data intact, including a legacy snapshot', () => {
    const old = {
      ...initial(),
      field: { location: { site: sites[0].id, x: 6, y: 7 } },
      done: { '0.0': 27 },
      interiors: { '0.0': { choice: 1, returned: true } },
    };
    const landed = rangeMove(old, { site: old.site, act: 'enter' });
    expect(log(landed).at).toBe(landFor(old.site).pins.O);
    expect(rangeMove(landed, { site: old.site, act: 'exit' })).toMatchObject(old);
    expect(rangeMove(old, { site: sites[1].id, act: 'enter' })).toBe(old);
    const inside = { ...old, below: { site: old.site } };
    expect(rangeMove(inside, { site: old.site, act: 'enter' })).toBe(inside);
    const broken = {
      ...landed,
      ranges: {
        [old.site]: {
          orders: 'a-9',
          day: -4,
          at: 9999,
          read: 1000,
          depth: 18,
          choice: 1,
          cared: true,
        },
      },
    };
    expect(log(broken)).toMatchObject({
      at: landFor(old.site).pins.O,
      orders: '',
      read: 0,
      depth: 0,
      cared: false,
    });
  });
  it('rejects wrong readings, skipped tasks, remote presses and invalid tools', () => {
    const t = traveller(),
      q = t.read(),
      { land, clue } = q;
    t.walk(land.sensors[(clue.L.answer + 1) % 4], 'note');
    expect(t.read().r.read).toBe(0);
    t.walk(land.pins.V);
    t.step('care', { value: 1 });
    expect(t.read().r.choice).toBe(0);
    t.sign();
    t.sign();
    t.step('press');
    expect(t.read().r.orders).toBe('');
    const i = hint(model(land), model(land).initial);
    t.walk(land.plate[i], 'press');
    t.reload();
    expect(t.read().r.orders).toBe(String(i));
    t.step('undo');
    expect(t.read().r.orders).toBe('');
    t.instrument();
    t.walk(land.dig[clue.D.answer]);
    t.step('dig', { tool: (clue.D.tool + 1) % 3 });
    expect(t.read().r.depth).toBe(0);
    t.layer();
    t.step('dig', { tool: clue.D.tool });
    expect(t.read().r.depth).toBe(1);
  });
  it('follows each family through two layers, the ruins, seals, keeper, new weather, return and filing', () => {
    const seen = new Set();
    for (const site of sites) {
      const w = worlds[site.world];
      if (seen.has(w.type)) continue;
      seen.add(w.type);
      const t = traveller(site, site.world + 2);
      const { land } = t.read();
      expect(notebook(land)[1][0]).toBe(land.profile.find);
      t.sign();
      t.sign();
      t.instrument();
      t.reload();
      expect(t.read().r.work).toBe(true);
      t.layer();
      t.layer();
      expect(t.read().goal).toBe('U');
      t.sign();
      t.sign();
      expect(t.read().goal).toBe('V');
      t.walk(land.pins.V);
      t.stamp();
      t.stamp();
      const care = 1 + (seen.size % 2);
      t.step('care', { value: care });
      expect(t.read().goal).toBe('O');
      t.walk(land.pins.L);
      t.step('inspect');
      expect(t.read().r.returned).toBe(false);
      t.step('exit');
      t.rest();
      t.reload();
      t.step('enter');
      t.step('inspect');
      expect(t.read().goal).toBe('D');
      t.layer();
      expect(t.read().r.depth).toBe(3);
      t.walk(land.pins.O);
      t.step('file', { value: report(t.read().r).answer });
      expect(t.read().r.cared).toBe(true);
      const result = t.state();
      t.step('file', { value: care });
      t.step('care', { value: care });
      expect(t.state()).toBe(result);
      expect(t.state().fares).toBe(care === 1 ? 7 : 5);
      expect(t.state().samples).toBe(care === 1 ? 4 : 5);
      expect(t.read().weather.health).toBe(5);
      expect(t.read().goal).toBe('');
    }
    expect(seen.size).toBe(profiles.size);
  });

  it('gives each restored bed one stamped job per season, including interrupted visits', () => {
    const t = traveller();
    t.sign();
    t.sign();
    t.instrument();
    t.layer();
    t.layer();
    t.sign();
    t.sign();
    const { land } = t.read();
    t.walk(land.pins.V);
    t.stamp();
    t.stamp();
    t.step('care', { value: 2 });
    t.rest();
    t.walk(land.pins.L);
    t.step('inspect');
    t.layer();
    t.walk(land.pins.O);
    t.step('file', { value: 2 });
    expect(t.read().r.cared).toBe(true);
    const today = () => notice(land, t.read().r, t.read().weather);
    for (let i = 0; i < 4; i++) {
      const n = today();
      expect(n.done).toBe(false);
      t.walk(n.cells[1 - n.side]);
      t.step('tend', { value: n.answer });
      expect(today().ready).toBe(false);
      t.walk(n.cells[n.side]);
      t.step('tend', { value: n.answer });
      t.reload();
      expect(today().ready).toBe(true);
      const fares = t.state().fares;
      t.step('tend', { value: today().answer });
      expect(today().done).toBe(true);
      t.step('tend', { value: n.answer });
      expect(t.state().fares).toBe(fares + 1);
      for (let j = 0; j < 6; j++) t.rest();
    }
    expect(t.read().r.stamp).toBe(15);
    expect(today().done).toBe(true);
  });
});
