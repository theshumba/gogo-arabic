import { it, expect } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { sites, siteFor, initial, worlds, mix } from '../routes.js';
import { country, pathTo, pinAt, col } from '../country.js';
import { lanes } from './lane.js';
import { outlook, roundMove } from './day.js';
import { orders, meals, weatherKits } from './orders.js';
import { desk } from './tasks.js';

it('keeps all existing paths, pins, landing positions and secrets and adds four reachable doorsteps to every biome', () => {
  for (const site of sites) {
    const old = country(site),
      b = lanes(old);
    if (b.buildings.length !== 4 || old.clear !== b.clear || old.blocks !== b.blocks)
      throw Error(site.id);
    for (const building of b.buildings) {
      const { pin, a, b: right, y } = building;
      if (pinAt(b, pin) !== pin || !pathTo(b, b.inn, pin) || pinAt(old, pin, true))
        throw Error(site.id + ' · ' + pin.name);
      for (let x = a; x <= right; x++) {
        if (old.clear(x, y) || old.water.has(col(x, y)))
          throw Error(site.id + ' · invalid footprint');
      }
      if (b.pins.filter((p) => p.id === pin.id).length !== 1) throw Error(site.id + ' · duplicate');
    }
  }
}, 25000);
it('uses marked labels for supplies and meals and names a concrete task in each family', () => {
  expect(Object.keys(orders).length).toBe(64);
  expect(new Set(Object.values(orders).map((o) => o.title)).size).toBe(64);
  expect(new Set(Object.values(orders).map((o) => o.kind)).size).toBe(5);
  const labels = [
    ...Object.values(weatherKits).flatMap(([a, b]) => [a, b]),
    ...meals.flatMap((m) => m.slice(1)),
  ];
  for (const id of labels) {
    expect(WORDS[id]?.ar).toMatch(/[\u064b-\u0652]/u);
    expect(WORDS[id].tr).toBeTruthy();
  }
  for (const w of worlds) {
    if (!orders[w.type] || w.weather.some((id) => !weatherKits[id])) throw Error(w.type);
  }
});
it('resolves all five tools from reachable mistakes across three levels of weather pressure', () => {
  const kinds = [...new Set(Object.values(orders).map((o) => o.kind))];
  for (const kind of kinds) {
    for (let i = 0; i < 384; i++) {
      const seed = mix(i + 1),
        level = i % 3;
      const make = (v) => desk(kind, seed, level, v);
      let task = make();
      for (let j = 0; j < 5; j++) task = make(task.move(mix(seed + j) % task.choices.length));
      for (let k = 0; k < 32 && !task.solved; k++) {
        const hint = task.hint(),
          next = task.move(hint);
        if (next === task.value) throw Error(kind + ' · bad hint ' + hint);
        task = make(next);
      }
      if (!task.solved) throw Error(kind + ' · stuck ' + seed);
    }
  }
});
const walk = (s, id) => {
  const pin = lanes(country(siteFor(s.site))).buildings[id].pin;
  return { ...s, field: { ...s.field, location: { site: s.site, x: pin.x, y: pin.y } } };
};
const send = (st, pin, act, value) => roundMove(st, { site: st.site, pin, act, value });
it('projects a daily forecast and locks a packed job across a weather change and reload', () => {
  const early = initial(),
    q = outlook(early);
  expect(send(early, 'weather', 'pack', q.kit)).toBe(early);
  const there = walk(early, 0);
  expect(send(there, 'weather', 'pack', [q.kit[0], q.kit[0]])).toBe(there);
  const packed = send(there, 'weather', 'pack', q.kit);
  const later = outlook(JSON.parse(JSON.stringify({ ...packed, turn: 21 })));
  expect(later.seed).toBe(q.seed);
  expect(later.quarter).toBe(0);
  expect(later.accepted).toBe(true);
  expect(later.goal).toBe(1);
  expect(later.today.season).toBe('Winter');
  expect(outlook({ ...early, turn: 1 }).today).toEqual(q.tomorrow);
});
it('plays all four seasons at one stop per tool and collects meals and awards only once', () => {
  const kinds = new Set();
  for (const w of worlds) {
    const { kind } = orders[w.type];
    if (kinds.has(kind)) continue;
    kinds.add(kind);
    let st = { ...initial(), site: w.sites[0].id, health: { [w.id]: 0 } };
    for (let j = 0; j < 4; j++) {
      st = walk({ ...st, turn: j * 6 }, 0);
      const job = outlook(st);
      expect(job.goal).toBe(0);
      st = walk(send(st, 'weather', 'pack', job.kit), 1);
      for (let k = 0; k < 24; k++) {
        const t = outlook(st).tool;
        if (t.solved) break;
        expect(send(st, 'yard', 'approve')).toBe(st);
        st = send(st, 'yard', 'adjust', t.hint());
      }
      st = send(st, 'yard', 'approve');
      expect(outlook(st).goal).toBe(2);
      st = walk(st, 2);
      st = send(st, 'market', 'submit', (j % 2) + 1);
      expect(outlook(st).total).toBe(j + 1);
      expect(send(st, 'market', 'submit', 1)).toBe(st);
      st = walk(st, 3);
      const count = st.samples;
      expect(outlook(st).trayDue).toBe(true);
      st = send(st, 'kitchen', 'deliver', outlook(st).ingredients);
      expect(st.samples).toBe(count + 1);
      expect(send(st, 'kitchen', 'deliver', outlook(st).ingredients)).toBe(st);
      expect(outlook(st).goal).toBe(null);
    }
    expect(st.fares).toBe(8);
    expect(st.field.spares).toBe(3);
    expect(st.health[w.id]).toBe(5);
    expect(outlook({ ...st, turn: 24 }).total).toBe(4);
  }
});
