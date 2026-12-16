import { it, expect } from 'vitest';
import { worlds, sites, initial, move } from '../routes.js';
import {
  district,
  revise,
  helpPair,
  ruleFor,
  installed,
  orderFor,
  spares,
  stations,
  waymarks,
  town,
} from './local.js';
import { memories, pictures } from './memories.js';
import { needs, conditions, callSheet } from './care.js';
import { openLanes, path } from './plan.js';
import { WORDS } from '../../../data/opening/learning.js';

function apply(st, act, value, extra = {}) {
  const { data } = district(st);
  return revise(st, {
    type: 'quarter',
    site: st.site,
    act,
    value,
    pattern: data.pattern,
    stage: data.stage,
    ...extra,
  });
}
const goto = (st) => apply(st, 'stand', district(st).aim);
const arrive = (site) => move(initial(), { type: 'travel', site: site.id, mode: 0 });
it('retains 300 distinct memories, addresses, hosts, return visits and 64 recovery tasks', () => {
  for (const k of ['name', 'host', 'firstVisit', 'reply'])
    expect(new Set(memories.map((m) => m[k])).size).toBe(300);
  expect(new Set(Object.values(needs).map((n) => n.task)).size).toBe(64);
  const words = [
    ...pictures,
    ...Object.values(conditions).map((q) => q[0]),
    ...worlds.flatMap((w) => [
      ...spares(w, w.seed),
      ...orderFor(w).slice(0, 3),
      callSheet(w, w.sites[0]).word,
    ]),
  ];
  for (const id of new Set(words))
    expect(WORDS[id], id).toMatchObject({
      ar: expect.stringMatching(/[\u064B-\u0652]/),
      tr: expect.any(String),
      en: expect.any(String),
    });
});
it('keeps all nine addresses open in all four weather and habitat states on every street plan', () => {
  const layouts = new Set();
  for (const world of worlds) {
    const map = town(world),
      { layout } = map;
    expect(layout.pins.length).toBe(9);
    layouts.add(layout.pins.map((p) => p.x + ':' + p.y).join(','));
    const seen = new Set();
    for (const item of layout.things) {
      for (let x = item.x; x < item.x + item.w; x++)
        for (let y = item.y; y < item.y + item.h; y++) {
          const k = x + 60 * y;
          if (seen.has(k)) throw Error('Overlap ' + world.id + ' ' + k);
          seen.add(k);
          if (!layout.blocked[k]) throw Error('Unblocked base ' + world.id + ' ' + item.name);
        }
    }
    for (let j = 0; j < 4; j++) {
      const b = openLanes(layout, j & 1, j & 2);
      if (j !== 0 && !b.walkable.some((v, n) => v && !map.baseline.walkable[n]))
        throw Error('No path opened at ' + world.id + ' ' + j);
      for (const p of b.pins) {
        const list = path(b, b.home, p);
        if (!list || list.some((pt) => !b.clear(pt.x, pt.y)))
          throw Error('Road closed ' + world.id + ' ' + p.id);
      }
    }
    for (const s of world.sites) {
      const marks = waymarks(map, callSheet(world, s), s);
      expect(marks.length).toBe(2 + (s.v % 2));
      if (marks.some((p) => !map.baseline.clear(p.x, p.y))) throw Error('Stamp at ' + s.id);
    }
  }
  expect(layouts.size).toBe(300);
}, 30000);
it('restores and recalls every wall, including saves made halfway through the puzzle', () => {
  for (const w of worlds) {
    let st = arrive(w.sites[0]);
    const old = st;
    st = apply(st, 'start');
    const [first] = stations(w);
    expect(district(st).aim.id).toBe(first);
    expect(apply(st, 'label', memories[w.id].word)).toBe(st);
    st = goto(st);
    expect(apply(st, 'label', 'wrong')).toBe(st);
    st = apply(st, 'label', memories[w.id].word);
    st = goto(st);
    st = apply(st, 'sequence', orderFor(w).slice(0, 3).join(' '));
    st = goto(st);
    expect(district(st).data.stage).toBe(3);
    expect(apply(st, 'mount', 1)).toBe(st);
    for (let t = 0; t < 40; t++) {
      const before = district(st).data.pattern;
      const pair = helpPair(before, ruleFor(w));
      if (!pair) break;
      st = JSON.parse(JSON.stringify(apply(st, 'swap', pair)));
      expect(apply(st, 'swap', pair, { pattern: before })).toBe(st);
    }
    expect(installed(district(st).data.pattern)).toBe(true);
    st = apply(st, 'mount', 1 + (w.id % 2));
    expect(apply(st, 'reply', memories[w.id].word)).toBe(st);
    st = goto(move(st, { type: 'rest' }));
    st = apply(st, 'reply', memories[w.id].word);
    const q = district(st);
    expect(q.data.stage).toBe(5);
    expect(q.data.choice === 1 ? q.board.care : q.board.air).toBe(true);
    expect(st.samples).toBe(1);
    expect(st.done).toEqual(old.done);
    expect(st.visited).toEqual(old.visited);
    expect(apply(st, 'reply', memories[w.id].word)).toBe(st);
  }
}, 30000);
it('can deliver all 1,280 care calls across a weather change without repeating rewards', () => {
  for (const s of sites) {
    let st = apply(arrive(s), 'task', 'care');
    const { sheet } = district(st);
    st = apply(goto(st), 'collect', sheet.word);
    st = move(st, { type: 'rest' });
    for (let i = 0; i < 2 + (s.v % 2); i++) {
      st = apply(goto(st), 'stamp', i);
      if (apply(st, 'stamp', i) !== st) throw Error('Repeated stamp');
    }
    st = goto(st);
    const cue = district(st).weatherOrder[0];
    if (apply(st, 'deliver', 'wrong') !== st) throw Error('Weather mismatch');
    st = apply(st, 'deliver', cue);
    if (!district(st).finished || st.supplies !== 6 || st.fares !== 5)
      throw Error('Missing ' + s.id);
    if (apply(st, 'deliver', cue) !== st) throw Error('Repeated delivery');
  }
}, 45000);
it('reopens with valid coordinates, saves station meetings separately and isolates jobs between biomes', () => {
  let st = initial();
  st.quarters = { 0: { spot: { x: 1e9, y: 5 }, stage: 200, day: 1e10, choice: 4, pattern: 1 } };
  const q = district(st);
  expect(q.data.stage).toBe(0);
  expect(q.at).toEqual({ x: q.board.home.x, y: q.board.home.y });
  for (const p of q.pins.slice(5)) {
    st = apply(st, 'stand', p);
    st = apply(st, 'notice', p.design);
    expect(apply(st, 'notice', p.design)).toBe(st);
  }
  expect(st.samples).toBe(1);
  expect(district(st).data.seen).toBe(15);
  st = apply(st, 'task', 'care');
  st = goto(st);
  st = apply(st, 'collect', q.sheet.word);
  expect(district(st).carrying).toBe(true);
  st = move(st, { type: 'travel', mode: 0, site: worlds[0].sites[1].id });
  expect(district(st).carrying).toBe(false);
  expect(district(st).data.seen).toBe(15);
  st = move(st, { type: 'travel', mode: 0, site: worlds[0].sites[0].id });
  expect(district(st).carrying).toBe(true);
});
