import { postage, filed, matchesFilter } from './post.js';
import { lettersByJob } from './letters.js';
import { packet } from './packet.js';
import { it, expect } from 'vitest';
import { office, loadOffice } from '../operation.js';
import { ledger, benefits, readLedger, enlist, release } from '../dockets.js';
import { commissions } from '../commissions.js';
import { seals } from '../inspections.js';
import { faults, cabinets, adjust, gauge, readCabinet, fresh } from './cabinet.js';
import { diagram, unwind, move, rescue } from './instrument.js';
import { fittings } from './plans.js';
import { engraving } from './arcade.js';
import { make } from './fixtures.js';

const start = () => ({ ...office(), headworks: ledger() });
const replay = (s, id, tape) => Array.from(tape, Number).reduce((w, n) => adjust(w, id, n), s);
const reload = (s) => {
  const a = loadOffice(JSON.parse(JSON.stringify({ ops: s })));
  return { ...a, headworks: readLedger(a) };
};
const permute = (a) =>
  a.length < 2 ? [a] : a.flatMap((x) => permute(a.filter((n) => n !== x)).map((p) => [x, ...p]));
// Compare the playable graphs even if someone renames every setting, rotates
// the controls, or swaps the order of the gauges. Traverse from the start
// and relabel all reachable positions in order of discovery.
function signature(d, order) {
  const found = new Map([[0, 0]]),
    lines = [];
  for (const [state] of found) {
    const row = order.map((i) => {
      const to = d.routes[state][i];
      if (to < 0) return '-';
      if (!found.has(to)) found.set(to, found.size);
      return found.get(to);
    });
    lines.push((state === d.finish ? '!' : '') + row.join(','));
  }
  return lines.join('|');
}
it('every fault has its own reachable mechanism, repair and consequence', () => {
  const signatures = new Map();
  for (const key of ['id', 'ar', 'en', 'tip', 'after']) {
    expect(new Set(faults.map((p) => p[key])).size, key).toBe(faults.length);
  }
  expect(faults.length).toBe(cabinets.length * 16);
  const g = engraving({ fillRect() {} }, 0);
  for (const [k, rows] of cabinets.entries()) {
    expect(rows.length).toBe(16);
    for (const [i, p] of rows.entries()) {
      const { id } = p;
      expect(id).toBe(k + i * 10);
      expect(commissions[id].shape).toBe(k);
      expect(seals[id].word).toBeTruthy();
      expect(p.actions.length).toBeGreaterThanOrEqual(3);
      expect(p.actions.length).toBeLessThanOrEqual(4);
      expect(new Set(p.actions.map((a) => a.name)).size).toBe(p.actions.length);
      expect(new Set(p.labels).size).toBe(3);
      expect(fittings(id).length).toBe(3);
      fittings(id).forEach((name, j) => make(g, 0, name, p.first[j], p.caps[j], 0));
      const d = diagram(p);
      expect(d.par.length, id).toBeGreaterThanOrEqual(4);
      expect(unwind(p, d.par)).toEqual(p.last);
      expect(unwind(p, d.par + '0')).toBeUndefined();
      expect(p.caps.every((n) => n > 0 && n < 10)).toBe(true);
      expect(p.first.every((n, i) => n <= p.caps[i])).toBe(true);
      expect(
        p.caps.every((_, i) => d.states.some((s) => s[i] !== p.first[i])),
        id + ' static gauge'
      ).toBe(true);
      for (const [j, a] of p.actions.entries()) {
        expect(
          d.routes.some((r, k) => r[j] !== -1 && d.path(d.states[k]) != null),
          id + ' ' + a.name
        ).toBe(true);
      }
      const key = permute(p.actions.map((_, i) => i))
        .map((order) => signature(d, order))
        .sort()[0];
      expect(signatures.get(key), 'Duplicate of ' + id).toBeUndefined();
      signatures.set(key, id);
    }
  }
});
it('the hint can recover every reachable configuration including a jam', () => {
  for (const p of faults) {
    const d = diagram(p),
      paths = [''];
    for (const [i, row] of d.routes.entries()) {
      row.forEach((j, n) => {
        if (j !== -1 && paths[j] == null) paths[j] = paths[i] + n;
      });
      const tape = paths[i];
      const { path, rewind } = rescue(p, tape);
      if (rewind === 0 && path !== d.path(d.states[i])) throw Error('Wrong route ' + p.id);
      const sequence = tape.slice(0, tape.length - rewind) + path;
      if (unwind(p, sequence)?.join('') !== p.last.join(''))
        throw Error('Fault ' + p.id + ' after ' + tape);
      if (rewind && d.path(d.states[i]) != null) throw Error('Wrong advice ' + p.id);
    }
  }
});
it('each first solve pays once, persists and shortens only this job', () => {
  let s = start();
  for (const [n, p] of faults.entries()) {
    const { id } = p,
      tape = diagram(p).par,
      config = { ...s.config, machine: id };
    s = adjust(s, id, 'visit');
    expect(benefits(s.headworks, config).trained).toBe(0);
    expect(adjust(s, id, 4)).toBe(s);
    s = replay(s, id, tape);
    expect(s.bolts).toBe(n + 1);
    expect(s.headworks.faults.gold[id]).toBe(1);
    expect(benefits(s.headworks, config).trained).toBe(1);
    expect(adjust(s, id, 'undo')).toBe(s);
    expect(adjust(s, id, 'hint')).toBe(s);
    s = replay(adjust(s, id, 'reset'), id, tape);
    expect(s.bolts).toBe(n + 1);
  }
  const next = reload(s);
  expect(next.headworks.faults).toEqual(s.headworks.faults);
  expect(next.bolts).toBe(faults.length);
  const mission = enlist(next);
  expect(mission.headworks.active.rebuilt.trained).toBe(1);
  expect(mission.headworks.faults.open).toBeNull();
  expect(adjust(mission, 0, 'visit')).toBe(mission);
  expect(reload(mission).headworks.active.rebuilt.trained).toBe(1);
  expect(release(mission).headworks.faults.gold).toEqual(s.headworks.faults.gold);
});
it('resumes two unfinished jobs independently, with help and undo costing gold only for one attempt', () => {
  let s = start();
  for (const p of faults.slice(0, 2)) {
    s = replay(adjust(s, p.id, 'visit'), p.id, diagram(p).par.slice(0, 2));
  }
  s = reload(s);
  for (const [i, p] of faults.slice(0, 2).entries()) {
    const { id } = p,
      tape = diagram(p).par;
    s = adjust(s, id, 'visit');
    expect(gauge(s.headworks.faults, id).state).toEqual(unwind(p, tape.slice(0, 2)));
    s = adjust(s, id, i ? 'undo' : 'hint');
    s = replay(s, id, tape.slice(i ? 1 : 2));
    expect(s.headworks.faults.gold[id]).toBeUndefined();
    expect(s.headworks.faults.best[id]).toBe(tape);
    s = replay(adjust(s, id, 'reset'), id, tape);
    expect(s.headworks.faults.gold[id]).toBe(1);
  }
  expect(s.bolts).toBe(2);
});
it('opens an old save and discards unearned records or invalid presses without losing unrelated repairs', () => {
  const before = start();
  delete before.headworks.faults;
  expect(reload(before).headworks.faults).toEqual(fresh());
  const tape = diagram(faults[0]).par;
  const a = readCabinet({
    open: 200,
    work: { 0: { tape }, 10: { tape: '123'.repeat(51) } },
    best: { 0: tape, 10: 'z', 190: tape },
    gold: { 0: 1, 10: 1 },
  });
  expect(a).toEqual({
    open: null,
    work: { 0: { tape, help: false } },
    best: { 0: tape },
    gold: { 0: 1 },
    mail: {},
    reading: false,
  });
  expect(move(faults[0], faults[0].first, null)).toBeUndefined();
  expect(adjust(start(), -1, 'visit')).toEqual(start());
});
it('all 160 customers send different notes, complete with a clue in the text and one accepted choice', () => {
  const orders = Object.values(lettersByJob);
  expect(faults).toHaveLength(160);
  expect(orders).toHaveLength(faults.length);
  expect(new Set(orders.map((p) => p.ar)).size).toBe(faults.length);
  const slot = [0, 0, 0];
  let s = start();
  for (const panel of faults) {
    const { id } = panel;
    const note = postage(id);
    expect(note.ar).toContain(note.phrase);
    expect(note.question.endsWith('?')).toBe(true);
    expect(new Set(note.choices).size).toBe(3);
    expect(note.choices[note.right]).toBe(lettersByJob[id].choices[0]);
    slot[note.right]++;
    for (const pos of [0, 0.45, 1]) packet({ fillRect() {} }, panel, pos);
    s = adjust(s, id, 'visit');
    expect(adjust(s, id, 'post')).toBe(s);
    s = replay(s, id, diagram(panel).par);
    s = adjust(s, id, 'post');
    expect(s.headworks.faults.reading).toBe(true);
    expect(adjust(s, id, 'reset')).toBe(s);
    expect(adjust(s, id, 'reply3')).toBe(s);
    expect(adjust(s, id, 'reply' + ((note.right + 1) % 3)).headworks.faults.mail[id]).toBe('clue');
    s = adjust(s, id, 'reply' + note.right);
    expect(s.headworks.faults.mail[id]).toBe('alone');
    expect(adjust(s, id, 'meaning')).toBe(s);
  }
  expect(slot.every((n) => n > 30)).toBe(true);
  expect(reload(s).headworks.faults).toEqual(s.headworks.faults);
  expect(s.bolts).toBe(faults.length);
});
it('a wrong reading, a marked phrase or the English survive a return without being counted as independent', () => {
  const { right } = postage(0);
  for (const action of ['reply' + ((right + 2) % 3), 'clue', 'meaning']) {
    let s = adjust(start(), 0, 'visit');
    s = replay(s, 0, diagram(faults[0]).par);
    s = adjust(s, 0, 'post');
    s = reload(adjust(s, 0, action));
    expect(s.headworks.faults.reading).toBe(true);
    expect(filed(s.headworks.faults.mail[0])).toBe(false);
    s = adjust(s, 0, 'close');
    expect(s.headworks.faults.reading).toBe(false);
    s = adjust(s, 0, 'visit');
    expect(adjust(s, 0, 'reply' + right)).toBe(s);
    s = adjust(s, 0, 'post');
    s = adjust(s, 0, 'reply' + right);
    expect(s.headworks.faults.mail[0]).toBe('read');
    s = adjust(s, 0, 'post');
    s = adjust(s, 0, 'reset');
    expect(reload(s).headworks.faults.mail[0]).toBe('read');
    expect(s.bolts).toBe(1);
  }
  const fake = readCabinet({ open: 0, reading: true, mail: { 0: 'alone', 1: 'read' } });
  expect(fake.reading).toBe(false);
  expect(fake.mail).toEqual({});
});
it('keeps all sixteen orders on the first page while filtering crew and customer slips independently', () => {
  const bench = fresh();
  const count = (filter) =>
    cabinets[0]
      .filter(({ id }) => matchesFilter(filter, bench, { 10: true, 20: true }, id))
      .map((p) => p.id);
  expect(count('all')).toHaveLength(16);
  expect(count('mail')).toHaveLength(0);
  bench.best[10] = '1';
  expect(count('all')).toHaveLength(16);
  expect(count('mail')).toEqual([10]);
  expect(count('pair')).toEqual([20]);
  bench.mail[10] = 'read';
  expect(count('mail')).toEqual([]);
  expect(count('all')).toHaveLength(16);
});
