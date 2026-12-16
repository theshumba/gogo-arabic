import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import {
  harbour,
  station,
  merchantWord,
  ports,
  press,
  restSeat,
  stopAt,
  path,
  destAt,
  at,
  point,
  facing,
  ground,
  view,
} from './quays.js';
import {
  defaultCharacter,
  decode,
  fitGear,
  origins,
  slots,
  item,
  readCharacter,
  writeCharacter,
} from './profile.js';
import { drawDevice, diagram } from './deviceArt.js';
import { greetings } from './greetings.js';
import { jobs, commissionFor } from './commissions.js';
import { puzzle, guide, replay } from './bench.js';
import {
  journey,
  labels,
  stage,
  solved,
  usable,
  limits,
  activeEquipment,
  serviceCost,
  unavailable,
  destination,
  walking,
  earnings,
} from './journey.js';
import { readWork, blankWork } from './workbook.js';
import { actions, equipment, improve, upgradeCost, effects } from './equipment.js';
import { familyFit } from './finishes.js';
import { grid, aids } from './tailor.js';

it('supports one family welcome per stall on each trip and stores all 24 notes', () => {
  const p = wearer(0);
  let w = start(p);
  expect(new Set(greetings).size).toBe(24);
  for (const id of ports) {
    w = go(w, station(id), p);
    const next = journey(p, w, { kind: 'greet' });
    expect(next.contacts & (1 << id)).toBe(1 << id);
    expect(next.active.assist).toBe(Math.min(8, w.active.assist + 1));
    expect(journey(p, next, { kind: 'greet' })).toBe(next);
    w = readWork(next);
  }
  expect(w.contacts).toBe(0xffffff);
});

it('makes the gentler path a real detour without forcing a crossing over broken stones', () => {
  let choices = 0;
  for (const id of ports) {
    const a = station(id).position,
      b = press(id).position;
    const gentle = path(a, b, true),
      direct = path(a, b, false);
    expect(direct.length).toBeLessThanOrEqual(gentle.length);
    if (gentle.length > direct.length) choices++;
    expect(gentle.every((n) => ground(n) !== 'rough')).toBe(true);
  }
  expect(choices).toBeGreaterThan(0);
});

const wearer = (origin = 0) => ({ ...defaultCharacter(), origin });
const go = (w, s, p = wearer()) => journey(p, w, { kind: 'go', pos: s.position });
const start = (p, id = p.origin, w = p.work) => journey(p, w, { kind: 'begin', id });

it('links every mat across the six districts without walking through stonework or water', () => {
  expect(harbour.stops).toHaveLength(36);
  expect(new Set(harbour.stops.map((o) => o.position)).size).toBe(36);
  for (const o of harbour.stops) {
    expect(stopAt(o.position)).toBe(o);
    expect(destAt(at(o.x, o.y))).toBe(o.position);
    expect(harbour.open.has(o.position)).toBe(true);
    const [x, y] = point(o.position),
      cam = view(o.position);
    expect(x >= cam.x && x < cam.x + cam.w && y >= cam.y && y < cam.y + cam.h).toBe(true);
    for (const gentle of [true, false]) {
      const to = station(1).position;
      const result = path(o.position, to, gentle);
      expect(result).toBeTruthy();
      let last = o.position;
      for (const pos of result) {
        if (
          !facing(last, pos) ||
          !harbour.open.has(pos) ||
          ground(pos) === 'water' ||
          harbour.cells[pos]
        )
          throw Error('blocked ' + pos);
        last = pos;
      }
      expect(last).toBe(to);
    }
  }
  expect(path(-1, station(1).position)).toBeNull();
});

it('records both endings of all 24 commissions, with a distinct existing word, connected route and free hints', () => {
  expect(new Set(jobs.map((j) => j.word)).size).toBe(24);
  expect(new Set(jobs.flatMap((j) => j.choices.map((c) => c.letter))).size).toBe(48);
  let w = blankWork(),
    n = 0;
  for (const branch of [0, 1]) {
    for (const [i, id] of ports.entries()) {
      if (branch === 0 && i) expect(w.next).toBe(id);
      const p = wearer(id);
      w = start(p, id, w);
      const job = commissionFor(id);
      expect(WORDS[job.word]).toMatchObject({
        ar: expect.any(String),
        tr: expect.any(String),
        en: expect.any(String),
      });
      expect(stage(w.active)).toBe('gather');
      expect(journey(p, w, { kind: 'deliver' })).toBe(w);
      expect(journey(p, w, { kind: 'choose', index: branch })).toBe(w);
      for (const required of [...job.needs, ...(branch ? [job.extra] : [])]) {
        const st = station(required);
        w = go(w, st, p);
        expect(labels(w.active, required)).toContain(st.name);
        expect(journey(p, w, { kind: 'collect', word: 'wrong' })).toBe(w);
        w = journey(p, w, { kind: 'collect', word: merchantWord(required) });
        expect(w.active.bag).toContain(required);
        expect(journey(p, w, { kind: 'collect', word: st.name })).toBe(w);
        w = journey(p, go(w, press(id), p), { kind: 'unload' });
        expect(usable(readWork(w).active)).toBe(true);
        w = readWork(w);
      }
      expect(stage(w.active)).toBe('work');
      const game = puzzle(id),
        hint = guide(game);
      expect(hint.route.length).toBeGreaterThan(0);
      expect(replay(game, [6])).toBeNull();
      for (const index of hint.route) w = journey(p, w, { kind: 'move', index });
      expect(solved(w.active)).toBe(true);
      expect(stage(w.active)).toBe('dispatch');
      w = journey(p, w, { kind: 'choose', index: branch });
      expect(stage(w.active)).toBe('deliver');
      const dest = destination(p, w.active);
      expect(dest.id).toBe(job.choices[branch].to);
      w = go(w, dest, p);
      const stock = w.stock,
        gain = earnings(p, w.active);
      w = journey(p, w, { kind: 'deliver' });
      expect(w.stock).toEqual(stock.map((amt, i) => amt + gain[i]));
      expect(w.next).toBe(dest.id);
      expect(w.active).toBeNull();
      expect(journey(p, w, { kind: 'deliver' })).toBe(w);
      expect(w.records[id].mask).toBe(branch ? 3 : 1);
      n++;
    }
  }
  expect(n).toBe(48);
  expect(readWork(w)).toEqual(w);
});

it('recovers an impossible loom from a hint and never requires a tool', () => {
  const p = wearer(14),
    game = puzzle(14);
  let w = start(p);
  for (const id of commissionFor(14).needs) {
    w = journey(p, go(w, station(id), p), { kind: 'collect', word: merchantWord(id) });
    w = journey(p, go(w, press(14), p), { kind: 'unload' });
  }
  w = journey(p, w, { kind: 'move', index: 3 });
  expect(guide(game, w.active.moves).undo).toBe(1);
  w = journey(p, w, { kind: 'undo' });
  expect(w.active.moves).toEqual([]);
  w = journey(p, w, { kind: 'move', index: 0 });
  expect(journey(p, w, { kind: 'reset' }).active.moves).toEqual([]);
  expect(journey(p, w, { kind: 'assist' })).toBe(w);
  w = journey(p, { ...w, active: { ...w.active, assist: 1 } }, { kind: 'assist' });
  expect(w.active.assist).toBe(0);
  expect(w.active.moves).toEqual(guide(game).route.slice(0, 1));
});

it('takes the same physical steps with a stick, wheels, other supports or none at all', () => {
  const p = wearer(12),
    w = start(p);
  expect(
    new Set(origins.map((_, i) => JSON.stringify(grid(familyFit(p.fit, i), 'down', 0)))).size
  ).toBe(24);
  const leg = path(w.active.pos, destination(p, w.active).position);
  const arrival = walking(p, w.active, leg);
  for (let a = 0; a < aids.length; a++) {
    const q = { ...p, fit: { ...p.fit, support: a } };
    expect(limits(q)).toEqual(limits(p));
    let now = w;
    for (const pos of leg)
      now = journey(q, now, { kind: 'step', dir: facing(now.active.pos, pos) });
    expect(now.active).toEqual(arrival);
  }
});

it('exercises all 70 separate wearable actions, both tuning paths and service', () => {
  expect(new Set(actions.map((a) => a.description)).size).toBe(70);
  expect(new Set(actions.map((a) => a.effect)).size).toBe(Object.keys(effects).length);
  for (const { slot, id, effect, uid } of actions) {
    const p = fitGear(wearer(11), slot, id);
    const startWork = start(p),
      tool = activeEquipment(p, startWork)[slot];
    expect(tool.label).toBe(slots[slot].items[id].label);
    const w = {
      ...startWork,
      stock: [8, 8, 8, 8],
      active: { ...startWork.active, energy: 1, heat: 2 },
    };
    expect(unavailable(p, w.active, tool)).toBe('');
    const fired = journey(p, w, { kind: 'use', slot });
    expect(fired.parts[uid].wear).toBe(1);
    expect(fired.active.charge).toBe(w.active.charge - tool.cost);
    expect(fired.active.heat).toBe(
      effect === 'cool' ? Math.max(0, 2 - tool.amount) : 2 + tool.heat
    );
    expect(serviceCost(fired, activeEquipment(p, fired)[slot]).parts[uid].wear).toBe(0);
    for (const branch of [1, 2]) {
      const tuned = improve(fired, tool, branch),
        next = equipment(tuned, item(p, slot), slot);
      expect(next.tier).toBe(1);
      expect(tuned.stock).toEqual(fired.stock.map((n, i) => n - upgradeCost(tool, branch)[i]));
      expect(improve(tuned, tool, branch)).toBe(tuned);
      if (branch === 1) expect(next.cost).toBe(tool.cost - 1);
      else expect(next.life).toBe(tool.life + 4);
      const final = improve(tuned, next, 3);
      expect(equipment(readWork(final), item(p, slot), slot).tier).toBe(2);
      expect(improve(final, next, 3)).toBe(final);
    }
  }
});

it('checks heat, charge and maintenance separately and always offers free service', () => {
  const p = fitGear(wearer(0), 0, 0),
    w = start(p);
  for (const delta of [{ heat: limits(p).heat }, { charge: 0 }]) {
    const n = { ...w, active: { ...w.active, ...delta } };
    expect(journey(p, n, { kind: 'use', slot: 0 })).toBe(n);
    expect(journey(p, n, { kind: 'rest' })).not.toBe(n);
  }
  const worn = { ...w, parts: { 0: { wear: 20, uses: 20 } }, stock: [0, 0, 0, 0] };
  expect(journey(p, worn, { kind: 'use', slot: 0 })).toBe(worn);
  expect(journey(p, worn, { kind: 'service' })).toBe(worn);
  const atSeat = go(worn, restSeat(0), p);
  expect(journey(p, atSeat, { kind: 'service' }).parts[0].wear).toBe(0);
});

it('keeps old cuts, equipment, records and safe interrupted deliveries in character-v1', () => {
  const a = fitGear({ ...wearer(0), enabled: true }, 0, 1),
    legacy = { ...a };
  delete legacy.work;
  expect(decode(legacy)).toEqual(a);
  const w = start(a),
    b = { ...a, work: go(w, destination(a, w.active), a) };
  const memory = new Map(),
    store = { getItem: (k) => memory.get(k) ?? null, setItem: (k, val) => memory.set(k, val) };
  expect(writeCharacter(b, store)).toBe(true);
  expect(memory.size).toBe(1);
  expect(readCharacter(store)).toEqual(b);
  expect(
    readWork({ active: { id: 27, pos: 30 }, parts: { 1000: {} }, stock: [-1, 0, 0, 0] })
  ).toEqual({ ...blankWork(), stock: [0, 0, 0, 0] });
  expect(usable({ ...w.active, choice: 0 })).toBe(false);
  expect(usable({ ...w.active, shelf: [0, 0] })).toBe(false);
});

it('draws 70 distinct fitting cards directly inside the native cabinet window', () => {
  const seen = new Set();
  for (const { slot, id } of actions) {
    const rows = Array.from({ length: diagram.h }, () => Array(diagram.w).fill(null));
    drawDevice(
      {
        fillStyle: null,
        fillRect(x, y, w, h) {
          if (!this.fillStyle) throw Error('Missing palette tone');
          for (let j = y; j < y + h; j++)
            for (let i = x; i < x + w; i++) {
              if (rows[j] && i >= 0 && i < diagram.w) rows[j][i] = this.fillStyle;
            }
        },
      },
      slot,
      id
    );
    expect(rows.flat().some(Boolean)).toBe(true);
    seen.add(JSON.stringify(rows));
  }
  expect(seen.size).toBe(70);
});
