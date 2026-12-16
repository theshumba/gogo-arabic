import { expect, it } from 'vitest';
import { initial, sites, siteFor, worlds, move } from './routes.js';
import {
  chapter,
  fieldMove,
  field,
  progress,
  instrument,
  canRide,
  mapBenefits,
  nextPort,
  startPoint,
} from './fieldProgress.js';
import { country, crossings } from './country.js';
import { fieldNotes } from './fieldNotes.js';
import { delivered, flags, plans, harbour, moored, shipAt, steer } from './shipping.js';
const resume = (st) => JSON.parse(JSON.stringify(st));
const act = (s, pin, act, value, trail) => fieldMove(s, { site: s.site, pin, act, value }, trail);
const travel = (st, dest) => move(st, { type: 'travel', site: dest.id, mode: 0 });
const positions = [0, 1, 2, 3, 4];

it('starts from pre-field saves and keeps every old progress key after reaching a stop', () => {
  for (const n of positions) {
    const legacy = {
      ...initial(),
      position: n,
      done: { '0.0': 31 },
      samples: 5,
      turn: 2,
      health: { 0: 2 },
    };
    const board = country(siteFor(legacy.site));
    expect(startPoint(board, legacy)).toMatchObject({ x: board.pins[n].x, y: board.pins[n].y });
    const next = act(legacy, 'inn', 'arrive', board.inn);
    expect(next).toMatchObject(legacy);
    expect(startPoint(board, resume(next))).toEqual({ x: board.inn.x, y: board.inn.y });
    expect(fieldMove(next, { site: '1.0', pin: 0, act: 'accept', value: 1 })).toBe(next);
  }
});
it('plays both branches in every cluster and requires evidence, a second outpost and a return', () => {
  const endings = new Set();
  for (let c = 0; c < 12; c++)
    for (let choice = 0; choice <= 1; choice++) {
      const home = worlds[c * 25 + 11].sites[0];
      let st = travel(initial(), home);
      expect(act(st, 3, 'accept', choice)).toBe(st);
      st = act(st, 0, 'accept', choice);
      const { route, stop, next } = chapter(st);
      expect(next.world).not.toBe(home.world);
      expect(worlds[next.world].c).toBe(c);
      expect(act(st, stop, 'reply', route.pick[1])).toBe(st);
      expect(act(st, 0, 'reply', route.pick[0])).toBe(st);
      st = act(st, stop, 'reply', route.pick[0]);
      expect(chapter(st).step).toBe(2);
      expect(act(st, 0, 'reply', route.handOver[0])).toBe(st);
      st = travel(resume(st), next);
      st = act(st, 0, 'reply', route.handOver[0]);
      expect(chapter(st).step).toBe(3);
      expect(chapter(st).target).toEqual(home);
      st = travel(resume(st), home);
      st = act(st, 0, 'reply');
      expect(chapter(st).step).toBe(4);
      expect(act(st, 0, 'reply')).toBe(st);
      expect(act(st, 0, 'accept', 1 - choice)).toBe(st);
      expect(st.samples).toBe(1);
      endings.add(chapter(st).route.ending);
    }
  expect(endings.size).toBe(24);
});

it('records a reading, a report and a find only once at each site, regardless of the day', () => {
  const tools = new Set();
  for (const site of sites) {
    let st = travel(initial(), site);
    const tool = instrument(st);
    tools.add(tool.kind);
    const tags = fieldNotes[worlds[site.world].type].labels;
    if (
      act(st, 'source', 'read', -1) !== st ||
      act(st, 'cache', 'claim') !== st ||
      act(st, 'record', 'report', tags[0]) !== st
    )
      throw Error('Skipped stage ' + site.id);
    st = act(st, 'source', 'read', tool.answer);
    st = move(resume(st), { type: 'rest' });
    if (progress(st) !== 1 || act(st, 'record', 'report', tags[1]) !== st)
      throw Error('Lost reading ' + site.id);
    st = act(st, 'record', 'report', tags[0]);
    if (progress(st) !== 2 || act(st, 'record', 'report', tags[0]) !== st)
      throw Error('Repeated report ' + site.id);
    st = act(st, 'cache', 'claim');
    if (progress(st) !== 3 || act(st, 'cache', 'claim') !== st || field(st).spares !== 3)
      throw Error('Repeated reward ' + site.id);
  }
  expect(tools).toEqual(new Set(['level', 'compass', 'flags', 'grid']));
});
it('keeps crossings reversible and distinguishes gear, riding and companion bonuses', () => {
  let st = initial();
  expect(canRide(st, null)).toBe(false);
  for (let c = 0; c < crossings.length; c++) {
    st = travel(st, worlds[c * 25].sites[0]);
    expect(act(st, 'west', 'cross', 'gharb')).toBe(st);
    st = act(st, 'west', 'cross', 'sharq', { supply: true });
    expect(st.supplies).toBe(6);
    expect(field(st).location.x).toBe(22);
    st = act(st, 'east', 'cross', 'gharb');
    expect(field(st).location.x).toBe(15);
  }
  expect(canRide(st, null)).toBe(true);
  expect(field(st).crossed).toBe(4095);
  expect(
    mapBenefits(initial(), { scout: true, mount: true, graze: true, supply: true })
  ).toMatchObject({ scout: true, ride: true, care: true, replenish: true });
  expect(act(st, 'inn', 'fit', 0)).toBe(st);
  st = { ...st, field: { ...st.field, spares: 9 } };
  for (let i = 0; i < 3; i++) {
    st = act(st, 'inn', 'fit', i);
    expect(act(st, 'inn', 'fit', i)).toBe(st);
  }
  expect(field(st)).toMatchObject({ gear: 7, spares: 0 });
  expect(mapBenefits(st, null)).toMatchObject({ rack: true, scout: true });
});
function delivery(sea) {
  const queue = [{ boat: moored(sea), path: [] }],
    seen = new Set();
  for (let n = 0; n < queue.length; n++) {
    const { boat, path } = queue[n],
      key = boat.x + ',' + boat.y + ',' + boat.cargo;
    if (seen.has(key)) continue;
    seen.add(key);
    if (delivered(sea, boat)) return path;
    for (let d = 0; d < 4; d++) queue.push({ boat: steer(sea, boat, d), path: [...path, d] });
  }
  return null;
}
it('allows delivery from every harbour with and without the sail trim and saves an unfinished run', () => {
  const start = move({ ...initial(), samples: 6 }, { type: 'build' });
  expect(act(initial(), 'inn', 'steer', 0).ship).toBe(false);
  for (const site of sites) {
    const st = travel(start, site);
    for (const gear of [0, 4]) {
      const state = { ...st, field: { gear } };
      const sea = harbour(state, nextPort(state));
      if (!delivery(sea)) throw Error('No delivery route ' + site.id);
    }
  }
  let st = start;
  const end = nextPort(st),
    sea = harbour(st, end);
  expect(act(st, 'inn', 'sail')).toBe(st);
  for (const d of delivery(sea)) st = resume(act(st, 'inn', 'steer', d));
  expect(delivered(sea, shipAt(sea, field(st).boat))).toBe(true);
  st = act(st, 'inn', 'sail');
  expect(st.site).toBe(end.id);
  expect(field(st).voyages).toBe(1);
  expect(st.fares).toBe(start.fares + 1);
  expect(st.turn).toBe(start.turn + 1);
  expect(act(st, 'inn', 'sail')).toBe(st);
}, 30000);

it('requires fitting every ship part in order and credits the selected pennant on arrival', () => {
  const start = move({ ...initial(), samples: 6 }, { type: 'build' });
  for (const flag of flags) {
    let st = start;
    for (const plan of plans) {
      expect(act(st, 'inn', 'flag', flag.id)).toBe(st);
      expect(act(st, 'inn', 'assemble', plan.labels[1])).toBe(st);
      st = resume(act(st, 'inn', 'assemble', plan.labels[0]));
    }
    st = resume(act(st, 'inn', 'flag', flag.id));
    const end = nextPort(st);
    for (const d of delivery(harbour(st, end))) st = act(st, 'inn', 'steer', d);
    st = act(st, 'inn', 'sail');
    expect(st.site).toBe(end.id);
    expect(field(st).flag).toBe(flag.id);
    expect(st.fares).toBe(start.fares + 1 + Number(flag.id === 'color_red'));
    expect(st.health[end.world] ?? 3).toBe(3 + Number(flag.id === 'color_green'));
    expect(field(st).spares).toBe(Number(flag.id === 'color_blue'));
    expect(act(st, 'inn', 'sail')).toBe(st);
  }
});
