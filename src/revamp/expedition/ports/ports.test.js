import { it, expect } from 'vitest';
import { siteFor, initial, move, worlds, loadState, saveKey } from '../routes.js';
import { country, pathTo, same } from '../country.js';
import { fieldMove } from '../fieldProgress.js';
import { community, fieldRequest, portMove, portRecord } from './ledger.js';
import { orderFor } from './orders.js';
import { ports, portMap, atPin, destination } from './places.js';
import { lanes } from './passages.js';

const step = (st, act, value) => portMove(st, { type: 'port', site: st.site, act, value });
const travel = (st, world) => move(st, { type: 'travel', site: world.sites[0].id, mode: 0 });
const walk = (st, pin) => step(st, 'walk', pin);
const rest = (st) => move(st, { type: 'rest' });
const reload = (st) => JSON.parse(JSON.stringify(st));
function collect(s) {
  const request = fieldRequest(s, country(siteFor(s.site)));
  const st = fieldMove(s, { type: 'field', site: s.site, act: 'arrive', value: request.pin });
  const options = request.order.options;
  expect(step(st, 'collect', options[1].id)).toBe(st);
  const next = step(st, 'collect', options[0].id);
  expect(next).not.toBe(st);
  expect(step(next, 'collect', options[0].id)).toBe(next);
  return next;
}
it('has 12 distinct ports with a touch and walking route to every address and hidden find', () => {
  const shapes = new Set();
  for (const { c } of ports) {
    const b = portMap(c);
    shapes.add([...b.water].join(','));
    expect(b.pins).toHaveLength(6);
    expect(b.clear(b.start.x, b.start.y)).toBe(true);
    for (const target of [...b.pins, b.mark]) {
      expect(destination(b, target), b.plan.name).toMatchObject({ x: target.x, y: target.y });
      expect(b.clear(target.x, target.y), b.plan.name).toBe(true);
      expect(b.blocks.has(target.x + target.y * 38)).toBe(false);
      for (const from of [b.start, ...b.pins]) {
        const path = pathTo(b, from, target);
        expect(path).not.toBeNull();
        expect(path.at(-1) || from).toMatchObject({ x: target.x, y: target.y });
      }
    }
    expect(atPin(b, b.mark)).toBeUndefined();
    expect(destination(b, b.mark)).toEqual(b.mark);
    expect(lanes[c][4].length).toBeGreaterThan(5);
  }
  expect(shapes.size).toBe(12);
});
it('only accepts a valid site and occupied address, preserves legacy progress and restores a position from storage', () => {
  const state = {
    ...initial(),
    position: 3,
    done: { '0.0': 15 },
    visited: { '0.0': true, '1.0': true },
    turn: 4,
    samples: 3,
    health: { 0: 4 },
  };
  const invalid = {
    ...state,
    ports: { 0: { done: -1, spot: { x: 4, y: 99 }, choice: 77, met: 255 } },
  };
  const { board } = community(state);
  expect(community(invalid).at).toEqual(board.start);
  expect(community(invalid).data).toMatchObject({ choice: 0, done: 0, met: 7 });
  expect(step(state, 'choose', 1)).toBe(state);
  expect(step(state, 'walk', null)).toBe(state);
  expect(step(state, 'walk', { x: 0, y: 3 })).toBe(state);
  expect(portMove(state, { site: '1.0', act: 'walk', value: board.mark })).toBe(state);
  const after = step(walk(state, board.pins[0]), 'choose', 1);
  expect(after).toMatchObject(state);
  expect(step(after, 'choose', 2)).toBe(after);
  localStorage.setItem(saveKey, JSON.stringify(after));
  const loaded = loadState();
  expect(community(loaded).at).toMatchObject({ x: board.pins[0].x, y: board.pins[0].y });
  expect(community(loaded).data.choice).toBe(1);
});
it('has 300 individually answerable errands and active field origins in all 1280 site maps', () => {
  let total = 0;
  const answers = new Set(),
    prompts = new Set();
  for (const world of worlds) {
    const order = orderFor(world.id);
    expect(order.options.length).toBeGreaterThan(1);
    answers.add(order.options[0].ar);
    prompts.add(order.prompt);
    for (const answer of order.options) {
      expect(answer.ar).toMatch(/[ً-ْ]/u);
      expect(answer.en).toBeTruthy();
    }
    expect(new Set(order.options.map((o) => o.ar)).size).toBe(order.options.length);
    for (const site of world.sites) {
      const board = country(site);
      const { pin } = fieldRequest({ ...initial(), site: site.id }, board);
      expect(pin?.id).toBe(order.pin);
      expect(pathTo(board, board.inn, pin)).not.toBeNull();
      total++;
    }
  }
  expect(total).toBe(1280);
  expect(answers.size).toBe(300);
  expect(prompts.size).toBe(300);
});
it('keeps parcels between clusters, rejects duplicates, honours the rota and completes every district', () => {
  let st = initial();
  for (const world of worlds) st = collect(travel(st, world));
  for (const { c } of ports) expect(portRecord(st, c).pending).toBe(33554431);
  for (const { c } of ports) {
    st = travel(st, worlds[c * 25]);
    for (let n = 0; n < 25; n++) {
      const { ready, board, staff } = community(st);
      const office = staff.find((o) => o.who === ready[0].who);
      st = walk(st, board.pins[office.i]);
      const parcel = office.parcel.n;
      st = rest(st);
      expect(step(st, 'deliver', parcel)).toBe(st);
      const newOffice = community(st).staff.find((o) => o.who === office.who);
      expect(newOffice.i).toBe(office.i === 1 ? 3 : office.i - 1);
      st = walk(st, board.pins[newOffice.i]);
      st = step(st, 'deliver', parcel);
      expect(step(st, 'deliver', parcel)).toBe(st);
    }
    const end = community(reload(st));
    expect(end.ready).toHaveLength(0);
    expect(end.todo).toHaveLength(0);
    expect(end.count).toBe(25);
    expect(end.staff.every((s) => s.deliveries.length >= 8)).toBe(true);
  }
});
it('opens each of the 24 public projects only after delivery and a shift change and keeps discoveries unique', () => {
  const endings = new Set();
  for (const { c } of ports)
    for (const choice of [1, 2]) {
      let st = travel(initial(), worlds[c * 25]);
      const b = portMap(c);
      st = step(walk(st, b.pins[0]), 'choose', choice);
      expect(step(rest(st), 'finish')).toEqual(rest(st));
      expect(step(st, 'find')).toBe(st);
      for (let j = 4; j <= 5; j++) st = step(walk(st, b.pins[j]), 'inspect');
      expect(community(st).data.yards).toBe(3);
      st = step(walk(st, b.mark), 'find');
      expect(step(st, 'find')).toBe(st);
      expect(same(community(st).at, b.mark)).toBe(true);
      st = collect(st);
      const { staff } = community(st);
      const officer = staff.find((s) => s.parcel);
      st = step(walk(st, b.pins[officer.i]), 'deliver', officer.parcel.n);
      st = walk(st, b.pins[0]);
      expect(step(st, 'finish')).toBe(st);
      st = rest(reload(st));
      const finished = step(st, 'finish');
      expect(finished.samples - st.samples).toBe(choice === 2 ? 2 : 0);
      expect(finished.fares - st.fares).toBe(choice === 1 ? 2 : 0);
      expect(step(finished, 'finish')).toBe(finished);
      endings.add(community(finished).project.outcomes[choice - 1]);
    }
  expect(endings.size).toBe(24);
});

it('walks each resident through a real daily route and disables repeat lending rewards', async () => {
  const { changeShift, commuters } = await import('./shift.js');
  for (const { c } of ports) {
    const origin = travel(initial(), worlds[c * 25]);
    const { board, staff } = community(origin);
    const next = community(rest(origin)).staff;
    const shifts = changeShift(board, staff, next, 0);
    for (const route of shifts) {
      expect(route.points.length).toBeGreaterThan(1);
      for (const point of route.points) expect(board.clear(point.x, point.y)).toBe(true);
      expect(same(route.points.at(-1), route.to)).toBe(true);
    }
    expect(commuters(shifts, 0)).toHaveLength(3);
    expect(commuters(shifts, 10000)).toHaveLength(0);
    for (const person of staff) {
      const ready = { ...origin, ports: { [c]: { done: 33554431 } } };
      const at = walk(ready, board.pins[person.i]);
      const resident = community(at).staff[person.i - 1];
      expect(step(at, 'lend', { id: 'missing', kind: 1 })).toBe(at);
      const id = orderFor(resident.letter.world.id).options[0].id;
      for (const kind of [1, 2]) {
        const result = step(at, 'lend', { id, kind });
        expect(result.fares - at.fares).toBe(kind === 1 ? 1 : 0);
        expect(result.samples - at.samples).toBe(kind === 2 ? 1 : 0);
        expect(step(result, 'lend', { id, kind: 3 - kind })).toBe(result);
        const friend = community(rest(reload(result))).staff.find((o) => o.who === person.who);
        expect(friend.service).toBe(kind);
      }
    }
  }
});
