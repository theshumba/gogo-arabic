import { describe, it, expect } from 'vitest';
import { works, catalogue } from './cases.js';
import { initial, restore, nextBook, save, read, checkText, change, view } from './studio.js';
import { isWriters } from './archive.js';
import { tokens } from './forms.js';
import { connections, recallVisit, keptVisits, visitorsBook, transcript } from './encounters.js';

const guests = works.filter((w) => w.form === 'visitor');
const id = (code) => 'STR-' + code;
const bound = (choice = 0) => ({ bound: [[choice, 1 - choice]] });
describe('Visitors', () => {
  it('links every visitor to a different visit and never invents unearned memories', () => {
    expect(guests).toHaveLength(96);
    const ids = connections.flatMap(([a, b]) => [id(a), id(b)]).sort();
    expect(ids).toEqual(guests.map((w) => w.id).sort());
    for (const [a, b, position, first, second] of connections) {
      expect(a).not.toBe(b);
      expect([0, 1]).toContain(position);
      const left = catalogue.get(id(a)),
        right = catalogue.get(id(b));
      const s = { ...initial(), files: { [left.id]: bound() } };
      expect(recallVisit(s, left)).toBeNull();
      expect(recallVisit(s, right)).toBeNull();
      s.files[right.id] = bound(1);
      expect(recallVisit(s, left, (w) => w === left)).toBeNull();
      expect(recallVisit(s, left)).toMatchObject({ question: second, choice: 1 - position });
      expect(recallVisit(s, right)).toMatchObject({ question: first, choice: position });
    }
  });
  it('keeps the conversation at first delivery with two real replies per visitor', () => {
    for (const g of guests) {
      const p = g.pages[0];
      for (const a of [0, 1])
        for (const b of [0, 1]) {
          const rows = transcript(g, [a, b]);
          expect(rows[0][1]).toBe(p.witness);
          expect(rows[1][1]).toBe(p.parts[0][a]);
          expect(rows[2][1]).toBe(p.answers[a]);
          expect(rows[2][1].ar).not.toEqual(p.answers[1 - a].ar);
          expect(rows[3][1]).toBe(p.parts[1][b]);
          expect(rows[2][0]).toBe(p.answers[a].person);
          for (const [, line] of rows)
            expect(checkText(line.ar, tokens(line.ar)), line.ar).toBe(-1);
        }
    }
  });
  it('prioritises the next local guest and keeps the visitor notebook under the original archive key', () => {
    let s = { ...initial(), work: guests[0].id };
    for (const [index, w] of guests.entries()) {
      s = restore({
        ...s,
        work: w.id,
        mode: 'read',
        files: { ...s.files, [w.id]: bound(index % 2) },
      });
      expect(isWriters(s)).toBe(true);
      expect(keptVisits(s)).toHaveLength(index + 1);
      if (index < 95) expect(nextBook(s, () => true).id).toBe(guests[index + 1].id);
      expect(change(s, 'revise')).toBe(s);
      expect(view(change(s, 'open', w.id)).stage).toBe('read');
    }
    const text = visitorsBook(s, { 'STR-OAS-01/0': 'My unrecorded thoughts' });
    expect(text).toContain('My unrecorded thoughts');
    for (const [i, w] of guests.entries()) {
      expect(text).toContain(w.title);
      expect(text).toContain(w.pages[0].answers[i % 2].ar);
    }
    const local = visitorsBook(s, {}, (w) => w.world === 'Oasis');
    expect(local).toContain(guests[0].title);
    expect(local).not.toContain(guests[12].title);
    let stored;
    const cache = {
      setItem: (_k, v) => {
        stored = v;
      },
      getItem: () => stored,
    };
    expect(save(s, cache)).toBe(true);
    expect(stored.length).toBeLessThan(5000);
    expect(stored).not.toContain('unrecorded');
    expect(read(cache).state).toEqual(s);
  });
});
