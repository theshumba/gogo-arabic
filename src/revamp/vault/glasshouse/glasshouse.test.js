import { it, expect } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { gardens } from './calls.js';
import { tools, sleeves, output } from './tools.js';
import { point, layouts, origin, hub, bells, cell, valid, dry, wide, high } from './floor.js';
import { xy, pick } from './sunroom.js';
import { start, step, configuration, phase, plate, nextBell, danger } from './round.js';
import { line, trace } from './flight.js';
import { advice } from './guide.js';
import { begin, choose, openLog, pack, shift, newPage, fresh, leave, has } from './log.js';

function course(s, expectedTool, collect) {
  let book = s,
    bolts = 0,
    changes = 0;
  for (let i = 0; i < 380 && !book.active.run.done; i++) {
    const r = book.active.run;
    if (phase(r) === 'wheel') collect?.add(plate(r));
    const { cmd } = advice(r);
    if (cmd.startsWith('tool@')) changes++;
    const next = shift(book, cmd);
    book = next.book;
    bolts += next.bolts;
  }
  const run = book.active.run;
  expect([run.done, run.tool, changes]).toEqual(['restored', expectedTool, 0]);
  expect(openLog(JSON.parse(JSON.stringify(pack(book))))).toEqual(book);
  expect(shift(book, 'tap').bolts).toBe(0);
  return { book, bolts };
}
it('all 14 jobs and 42 calls have their own diagrams and two or three Arabic steps on real word plates', () => {
  expect(gardens).toHaveLength(14);
  expect(layouts).toHaveLength(gardens.length);
  expect(new Set(layouts.map((g) => g.source)).size).toEqual(14);
  expect(new Set(gardens.flatMap((g) => g.notes.map((v) => v.ar))).size).toEqual(42);
  expect(new Set(gardens.map((g) => g.district)).size).toEqual(8);
  const glyphs = new Set();
  for (const g of gardens) {
    const f = layouts[g.id];
    expect(f.floor).toHaveLength(wide * high);
    f.jobs.forEach((n) => glyphs.add(f.source[n]));
    expect([...bells, hub, origin].map((n) => f.floor[n]).join('')).toBe('.....');
    for (const key of g.words) expect(WORDS[key]?.ar).toMatch(/\p{Script=Arabic}/u);
    for (const note of g.notes) {
      expect(note.ar).toMatch(/\p{Script=Arabic}/u);
      expect(note.order).toMatch(/^[012]{2,3}$/);
      expect(new Set(note.order).size).toBe(note.order.length);
    }
    const scene = start(configuration(g.id));
    expect(dry(scene.floor, origin)).toBe(true);
  }
  expect(glyphs.size).toBe(5);
  for (let i = 0; i < wide * high; i++) {
    expect(pick(...xy(i))).toBe(i);
    expect(cell(...point(i))).toBe(i);
  }
  expect(pick(3, 2)).toBe(-1);
});
it('every tool can reach the last wheel and each call with live surge rules, with first-room pay and all 24 materials', () => {
  const plates = new Set();
  for (const g of gardens)
    for (let e = 0; e < 3; e++)
      for (const tool of tools) {
        const c = configuration(g.id, e, tool.id, 1);
        const { bolts } = course(begin(choose(fresh(), c)), tool.id, plates);
        expect(bolts).toBe(2);
      }
  expect(plates.size).toBe(24);
  expect(tools).toHaveLength(14);
  expect(sleeves).toHaveLength(4);
  expect(output(0, 1, 8)).toBeGreaterThan(1);
}, 20000);
it('next room covers 42 different shifts in one book per pace and pays once per garden across every pace', () => {
  let s = fresh(),
    total = 0;
  for (const mode of [0, 2, 1]) {
    s = choose(leave(s), configuration(0, 0, 0, mode));
    for (let i = 0; i < 42; i++) {
      const { book, bolts } = course(begin(s), s.config.tool);
      total += bolts;
      s = newPage(book);
    }
  }
  expect(total).toBe(28);
  expect(Object.keys(s.records)).toHaveLength(126);
  expect(gardens.every((g) => has(s, g.id))).toBe(true);
});
it('a clipped stroke cannot pass a column but a flying marker can, and a grappling hook pulls its owner to a catch', () => {
  const base = { ...start(), at: cell(1, 3), aim: cell(5, 3) };
  expect(trace({ ...base, tool: 2 }, true).cells.includes(base.aim)).toBe(false);
  expect(trace({ ...base, tool: 10 }, false).cells.includes(base.aim)).toBe(true);
  expect(trace({ ...base, tool: 11 }, false).cells.includes(base.aim)).toBe(true);
  const r = { ...start(), tool: 12, at: cell(2, 5), aim: bells[0] };
  expect(trace(r, true).move).toBe(r.at);
  const channel = { ...start(configuration(1)), tool: 12, at: cell(2, 5), aim: bells[0] };
  expect(trace(channel, false).move).toBe(cell(2, 4));
  expect(trace(channel, true).move).toBe(cell(2, 2));
  for (let i = 0; i < 135; i += 3)
    for (const tool of tools) {
      const q = trace({ ...base, tool: tool.id, aim: i }, !!(i % 2));
      expect(q.cells.every(valid) && q.path.every(valid)).toBe(true);
    }
  expect(line(-1, 0)).toEqual([]);
});
it('a pulse must follow connected water, frost cuts that path, a heavy stroke restores it, and heat clears the connected patch', () => {
  const press = (r, sleeve, aim, command = 'tap') =>
    step({ ...r, sleeve, aim, recovery: 0, stamina: 12, tool: 10 }, command);
  let s = start(configuration(3));
  expect(s.pending).toHaveLength(2);
  const joint = cell(7, 5);
  s = press(s, 2, joint);
  expect(s.floor[joint]).toBe('i');
  s = press(s, 3, s.pending[0]);
  expect(s.pending).toHaveLength(1);
  s = press(s, 0, joint, 'press');
  expect(s.floor[joint]).toBe('w');
  s = press(s, 3, cell(1, 4));
  expect(s.pending).toHaveLength(0);
  const r = start();
  const burnt = press(r, 1, cell(6, 6));
  expect(burnt.floor.slice(cell(6, 6), cell(9, 6))).toBe('___');
  expect(r.floor).not.toBe(burnt.floor);
  const frozen = press(start(configuration(2)), 2, cell(7, 5));
  expect(frozen.pending).toHaveLength(1);
  expect(press(frozen, 0, cell(7, 5), 'press').pending).toHaveLength(0);
  const hot = start(configuration(4));
  expect(press(hot, 2, hot.pending[0]).pending.length).toBeLessThan(hot.pending.length);
});
it('a wrong bell does not unlock the wheel or erase earlier bells and a translated return is kept separate from unaided work', () => {
  let s = begin(fresh());
  s = shift(s, 'sleeve@1').book;
  s = shift(s, 'tap').book;
  expect(phase(s.active.run)).toBe('bells');
  const right = nextBell(s.active.run);
  const other = bells.find((n) => n !== right);
  for (const cmd of ['tool@10', 'aim@' + other, 'tap', 'english', 'help', 'lock', 'free', 'aim@97'])
    s = shift(s, cmd).book;
  expect(s.active.run.mistakes).toBe(1);
  expect(s.active.run.hp).toBe(s.active.run.strength);
  const load = openLog(pack(s));
  expect(load.active.run).toEqual(s.active.run);
  const end = course(load, 10);
  expect(end.book.records['0/0/0'].read).toBe(false);
  expect(end.book.active.run.sounded[0]).toBe(right);
});
it('a surge distinguishes a held block, a guard on the last beat and dodging. A finisher needs two light contacts', () => {
  const base = { ...start(), turns: 6 };
  expect(danger(base).tiles.includes(base.at)).toBe(true);
  expect(step(base, 'guard').parries).toBe(1);
  expect(step(base, 'dash').blocked).toBe(1);
  expect(step({ ...base, guard: 2 }, 'rest').blocked).toBe(1);
  expect(step(base, 'rest').spill).toBe(1);
  let r = {
    ...start(configuration(13, 0, 0)),
    at: cell(7, 5),
    aim: hub,
    pending: [],
    sounded: bells,
  };
  for (const cmd of ['tap', 'tap', 'press']) r = step(r, cmd);
  expect(r.combo).toBe(1);
  expect(r.stagger).toBe(4);
  expect(step({ ...r, stamina: 0 }, 'press').turns).toBe(r.turns);
  expect(step({ ...r, mode: 1, turns: 319 }, 'rest').done).toBe('again');
});
it('logs ignore malformed states and only keep the final set of aim changes before each beat', () => {
  const s = begin(fresh());
  let q = s;
  for (let i = 0; i < 700; i++) q = shift(q, 'aim@' + (i % 135)).book;
  expect(q.active.tape).toHaveLength(1);
  expect(openLog(pack(q))).toEqual(q);
  for (const bad of [
    ['aim@135'],
    ['sleeve@99'],
    ['tool@-1'],
    ['lock@1'],
    [{}],
    ['abc'],
    [null],
    Array(7401).fill('rest'),
  ]) {
    expect(openLog({ ...pack(s), active: bad }).active).toBeNull();
  }
  expect(openLog({ config: {} })).toEqual(fresh());
});
