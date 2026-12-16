import { describe, expect, it } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { house, step, guide, begin, retrace } from './journey.js';
import { message, houses } from './calls.js';
import { drawing, deck } from './floor.js';
import { plant, solve, solved } from './plant.js';
import { archive, issue, release, start, post } from './register.js';
import { configFor, office, loadOffice } from '../operation.js';
import { ledger } from '../dockets.js';
import { facing, path, stride } from '../works.js';
import { berthPoints } from './berths.js';
import { callsAtGate, limit } from './watch.js';
const config = (machine = 0, variant = 0) => ({
  ...configFor(),
  size: [10, 20, 40][variant % 3],
  course: machine % 120,
  machine,
  variant,
});
const fresh = () => {
  const s = { ...office(), headworks: ledger() };
  return { ...s, underways: archive(s) };
};
const restore = (s) => {
  const value = loadOffice({ ops: JSON.parse(JSON.stringify(s)) });
  return { ...value, underways: archive(value) };
};
function walk(r, to) {
  for (const p of path(deck(r).open, r.pos, to)) r = step(r, facing(p - r.pos));
  return r;
}
describe('Underways', () => {
  it('links every landing, spare bridge and call desk without putting a boat on a path', () => {
    const layouts = new Set();
    for (let i = 0; i < 120; i++)
      for (let phase = 0; phase < 3; phase++)
        for (let v = 0; v < 8; v++) {
          const m = drawing(config(i, v), phase);
          const seen = new Set([m.start]);
          for (const p of seen)
            for (const n of Object.values(stride)) if (m.open.has(p + n)) seen.add(p + n);
          if (seen.size !== m.open.size) throw Error('Disconnected landing ' + [i, v, phase]);
          const stations = new Set([m.start, m.desk, m.exit, ...m.consoles]);
          if (stations.size !== 7 || [...stations].some((p) => !seen.has(p)))
            throw Error('Bad contact ' + [i, v, phase]);
          const free = new Set([...m.open, ...m.bridges.flat()]);
          for (const [x, y, w, h] of berthPoints(m))
            for (let j = y; j < y + h; j += 16)
              for (let a = x; a < x + w; a += 16)
                if (free.has((27 * j + a) / 16)) throw Error('Berth on a path');
          if (v === 0 && i < 10) layouts.add([...m.open].sort().join('.'));
        }
    expect(layouts.size).toBe(30);
  }, 20000);
  it('has an exit in all 480 machine rooms and a recoverable state after taking a wrong turn', () => {
    for (let machine = 0; machine < 160; machine++)
      for (let phase = 0; phase < 3; phase++) {
        const p = plant(machine, phase, machine % 120);
        const a = p.step(p.initial, machine % 4, p),
          route = solve(p, a);
        if (!route || solved(p, p.initial)) throw Error('Unusable target ' + [machine, phase]);
        if (
          !solved(
            p,
            route.reduce((d, i) => p.step(d, i, p), a)
          )
        )
          throw Error('Wrong finish');
      }
  }, 20000);
  it('can guide all order rules through three gates in timed play with every crew size', () => {
    for (let machine = 0; machine < 160; machine++)
      for (let v = 0; v < 3; v++) {
        const c = { ...config(machine, v), calm: false };
        let r = begin(c);
        for (let turn = 0; !r.done && turn < 1000; turn++) {
          const g = guide(r);
          r = step(r, g.action);
          if (r.stopped) throw Error('Timeout ' + [machine, v, r.phase, limit(r)]);
        }
        if (
          r.done !== 'Restored' ||
          r.milestones.length !== 3 ||
          r.teams.reduce((n, t) => n + t.calls, 0) < 6
        )
          throw Error('Incomplete ' + [machine, v]);
      }
  }, 30000);
  it('retains the letter while reading and a crew reply on reload, in all thirty stories', () => {
    const texts = new Set();
    for (const h of houses) {
      let r = begin(config(h.id));
      for (let phase = 0; phase < 3; phase++) {
        r = walk(r, deck(r).desk);
        r = step(r, 'tap');
        const msg = message(r);
        texts.add(msg.ar);
        expect(WORDS[msg.word]?.ar).toBeTruthy();
        expect(house(r)).toBe(h);
        expect(step(r, 'tick')).toBe(r);
        r = step(r, 'choice' + ((msg.answer + 1) % 3));
        expect(r.wrong).toBe(true);
        r = step(r, 'choice' + msg.answer);
        expect(r.teams.every((t) => t.work === 100)).toBe(true);
        expect(r.aided).toBe(true);
        while (!r.done && r.phase === phase && r.beats < 1400) r = step(r, guide(r).action);
      }
      expect(r.done).toBe('Restored');
      expect(r.replies).toBe(3);
      expect(retrace(r.config, r.support, r.record)).toEqual(r);
    }
    expect(texts.size).toBe(30);
  }, 15000);
  it('lets a failed relay reset without losing the machine or the first room', () => {
    let r = begin(config(9, 2));
    while (r.phase === 0 && r.beats < 900) r = step(r, guide(r).action);
    for (let i = 0; i < 800; i++) {
      const a = guide(r).action;
      r = step(r, a);
      if (r.gate === 1) break;
    }
    expect(callsAtGate(r).length).toBe(2);
    expect(r.window).toBeGreaterThan(0);
    for (let n = 0; n < 9; n++) r = step(r, 'rest');
    expect(r.cleared).toBe(true);
    expect(r.gate).toBe(0);
    expect(r.milestones.length).toBe(1);
  });
  it('restarts just the current room when high water arrives', () => {
    let r = begin({ ...config(), calm: false });
    while (r.phase === 0 && r.beats < 900) r = step(r, guide(r).action);
    while (!r.stopped && r.beats < 900) r = step(r, 'tick');
    expect(r.stopped).toBe(true);
    r = step(r, 'retry');
    expect(r.phase).toBe(1);
    expect(r.turn).toBe(0);
    expect(r.milestones).toHaveLength(1);
  });
  it('shares bolts and work history without inventing Headworks stamps, and pays just once', () => {
    let s = start(fresh(), config(5, 1));
    for (let i = 0; i < 1000 && !s.underways.active.done; i++)
      s = issue(s, guide(s.underways.active).action);
    expect(s.bolts).toBeGreaterThan(0);
    expect(Object.keys(s.headworks.staff)).toHaveLength(19);
    expect(s.headworks.stamps).toEqual({});
    s = post(s, 2);
    expect(post(s, 1)).toBe(s);
    expect(restore(s)).toEqual(s);
    expect(issue(s, 'tap')).toBe(s);
    const newJob = start(release(restore(s)), config(5, 1));
    expect(newJob.bolts).toBe(s.bolts);
    expect(newJob.underways.active.support.post).toBe(2);
    const damaged = JSON.parse(JSON.stringify(newJob));
    damaged.underways.active.record = '!';
    const v = restore(damaged);
    expect(v.underways.active).toBe(null);
    expect(v.underways.total).toBe(1);
  });
});
