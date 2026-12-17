import { describe, it, expect } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { initial, move, worlds } from '../routes.js';
import { memories } from '../quarters/memories.js';
import { signs, orders } from './requests.js';
import { machines, turn, search, desk, typeset, target, print } from './machines.js';
import { street, approach, stationAt, steps, next } from './plans.js';
import { market, plates, marketMove, instruction, register } from './year.js';
import { finds } from './secrets.js';

const act = (st, name, value) => marketMove(st, instruction(market(st), name, value));
function open(w = worlds[0], turn = 0) {
  return act({ ...initial(), site: w.sites[0].id, turn }, 'enter');
}
function visit(st, i) {
  return act(st, 'move', market(st).board.stations[i].n);
}
function supply(st) {
  const { order } = market(st);
  for (const i of order.stations.slice(0, 2)) st = act(visit(st, i), 'take');
  return visit(st, 1);
}
function solve(st) {
  const { job, c, s } = market(st);
  for (const d of desk(c, s, job.log).solution) st = act(st, 'lever', +d);
  return st;
}
describe('The year market', () => {
  it('keeps original bilingual clues and all 48 workshop orders at their addresses', () => {
    const clues = finds.concat(orders.flat().flatMap((row) => [row.call, ...row.lines]));
    expect(clues).toHaveLength(492);
    expect(new Set(finds.map((row) => row.ar))).toHaveLength(300);
    expect(new Set(orders.flat().map((o) => o.title))).toHaveLength(48);
    for (const row of clues) {
      expect(row.ar).toMatch(/[\u064B-\u0652]/u);
      expect(row.en).toMatch(/[a-z]/);
    }
    for (let c = 0; c < 12; c++) {
      expect(signs[c]).toHaveLength(5);
      for (const order of orders[c]) {
        expect(order.stations[2]).toBe(1);
        expect(new Set(order.stations)).toHaveLength(3);
        expect(order.stations.every((i) => signs[c][i])).toBe(true);
      }
    }
  });
  it('offers three real readings and lets each numbered crossing carry an answer', () => {
    const result = [0, 0, 0];
    for (const w of worlds) {
      const { words, right } = plates(w);
      expect(words[right]).toBe(memories[w.id].word);
      expect(new Set(words.map((id) => WORDS[id].ar))).toHaveLength(3);
      expect(plates(w)).toEqual({ words, right });
      result[right]++;
    }
    expect(Math.min(...result)).toBeGreaterThan(65);
  });
  it('reaches all nine counters from the keeper in each season before and after the repairs', () => {
    let places = 0;
    for (const world of worlds)
      for (let s = 0; s < 4; s++)
        for (const bits of [0, 15]) {
          const board = street(world, s, bits),
            start = board.start;
          const seen = new Set([start]);
          for (const at of seen) for (let i = 0; i < 4; i++) seen.add(next(board, at, i));
          for (const pin of board.stations) {
            if (
              !seen.has(pin.n) ||
              stationAt(board, pin.n) !== pin ||
              approach(board, pin.x, pin.top) !== pin.n
            )
              throw Error([world.id, s, bits, pin.id].join('.'));
            places++;
          }
        }
    expect(places).toBe(21600);
  });
  it('every reachable configuration has a path to each seasonal pattern, including after a mistaken move', () => {
    for (const [c, machine] of machines.entries()) {
      const states = search(c, machine.start);
      const patterns = new Set();
      for (let s = 0; s < 4; s++) {
        const goal = target(c, s);
        patterns.add(goal.join(''));
        expect(goal).not.toEqual(machine.start);
        for (const [state, log] of states) {
          const path = search(c, state, goal);
          if (path === null || turn(c, log + path).join() !== goal.join())
            throw Error([c, s, state].join('.'));
        }
      }
      expect(patterns.size).toBe(4);
    }
    for (let i = 0; i < 4; i++) expect(typeset(i, target(9, i))).toBe(print[i][0]);
  });
  it('moves all 48 devices, pays once, and opens every bridge in each region', () => {
    for (let c = 0; c < 12; c++) {
      let st = open(worlds[c * 25]);
      for (let s = 0; s < 4; s++) {
        st = supply(st);
        expect(market(st).job.stage).toBe(2);
        st = solve(st);
        expect(market(st).job.stage).toBe(3);
        expect(st.fares).toBe(5 + s);
        for (const a of ['lever', 'undo', 'reset', 'take']) expect(act(st, a, 0)).toBe(st);
        st = act(st, 'season');
      }
      expect(st.turn).toBe(24);
      expect(market(st).board.restored).toBe(true);
      expect(register(st).cleared).toHaveLength(4);
      st = { ...st, site: worlds[c * 25 + 7].sites[0].id };
      expect(market(st).board.restored).toBe(true);
      expect(act(st, 'enter').fares).toBe(8);
    }
  });
  it('recognises discovery of each town once on a single save and does not repurpose the wall task', () => {
    let st = initial();
    for (const w of worlds) {
      st = act({ ...st, site: w.sites[0].id }, 'enter');
      st = act(st, 'clue', true);
      const { right } = market(st).plates;
      if (w.id % 3 === 0) st = act(visit(st, 5 + ((right + 1) % 3)), 'find');
      if (w.id % 3 === 1) st = act(st, 'help');
      st = act(visit(st, 5 + right), 'find');
      expect(act(st, 'find')).toBe(st);
    }
    expect(st.samples).toBe(300);
    expect(register(st).read).toHaveLength(100);
    expect(st.done).toEqual({});
    expect(st.quarters).toBeUndefined();
    expect(JSON.stringify(st.year).length).toBeLessThan(35000);
  });
  it('ignores stale, crossed and off-site controls, counts distinct help and wrong turn flags', () => {
    let st = open();
    expect(act(st, 'take')).toBe(st);
    expect(act(st, 'find')).toBe(st);
    expect(act(st, 'move', -1)).toBe(st);
    const old = instruction(market(st), 'season');
    st = act(visit(st, 1), 'take');
    expect(market(st).job.miss).toBe(1);
    st = act(st, 'help');
    expect(marketMove(st, old)).toBe(st);
    expect(marketMove(st, { ...instruction(market(st), 'leave'), site: '8.3' })).toBe(st);
    st = act(visit(st, 4), 'take');
    st = act(st, 'help');
    expect(market(st).job.help).toBe(3);
    const room = act(st, 'leave');
    expect(act(room, 'move', market(room).board.start)).toBe(room);
    expect(market(act(room, 'enter')).job.stage).toBe(1);
  });
  it('revisits an unfinished press after a real travel day, a save, four seasons and a change of street', () => {
    let st = supply(open(worlds[0], 1));
    const first = +desk(0, 0, '').solution[0];
    st = act(st, 'lever', first);
    const before = JSON.parse(JSON.stringify(st));
    expect(act(st, 'lever', 8)).toBe(st);
    expect(act(st, 'lever', -1)).toBe(st);
    expect(act(st, 'lever', '1')).toBe(st);
    expect(market(act(st, 'undo')).job.log).toBe('');
    expect(market(act(st, 'reset')).job.log).toBe('');
    st = move(before, { type: 'rest' });
    for (let i = 0; i < 4; i++) st = act(st, 'season');
    expect(market(st).job.log).toBe(String(first));
    st = act({ ...st, site: worlds[9].sites[0].id }, 'enter');
    expect(market(st).job.log).toBe(String(first));
    expect(market(st).here.id).toBe(8);
    expect(act(st, 'lever', 0)).toBe(st);
    st = solve(visit(st, 1));
    expect(market(st).job.stage).toBe(3);
    expect(register(st).finished).toEqual([0]);
  });
  it('recovers a damaged strip without replaying invalid moves or blocking the player', () => {
    const st = supply(open());
    for (const row of [
      false,
      'xx',
      {},
      null,
      { log: '88888', stage: 2 },
      { stage: 2, log: '0'.repeat(81) },
      { stage: 2, log: desk(0, 0, '').solution },
    ]) {
      const s = { ...st, year: { ...st.year, jobs: { 0: row }, towns: { 0: { pos: 999 } } } };
      const m = market(s);
      expect(m.job.log).toBe('');
      expect(m.pos).toBe(m.board.start);
      expect(steps(m.board, m.pos, -1)).toBe(null);
    }
  });
});
