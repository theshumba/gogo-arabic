import { describe, it, expect } from 'vitest';
import { isWriters, key, subjects } from './archive.js';
import {
  initial,
  openTo,
  view,
  ready,
  restore,
  read,
  save,
  choicesFor,
  total,
  change,
  checkText,
  plainCopy,
  noteKey,
} from './studio.js';
import { clipping, issues, newspaper } from './clippings.js';
import { catalogue, works } from './cases.js';
import { tokens, sentences } from './forms.js';
const noMarks = (str) => str.replace(/[\u064b-\u0652\u0670]/gu, '');
function move(s, op, n) {
  const next = change(s, op, n);
  expect(next, op + ' ' + n).not.toBe(s);
  expect(isWriters(next)).toBe(true);
  return restore(JSON.parse(JSON.stringify(next)));
}
function open(w) {
  return move(move(initial(), 'open', w.id), 'begin');
}
function finish(s, l = 0, r = 1) {
  const { book: w, page, i } = view(s);
  if (page.recall !== undefined) {
    const correct = s.files[w.id].bound[page.recall][0];
    expect(change(s, 'remember', 1 - correct)).toBe(s);
    s = move(s, 'remember', correct);
  }
  expect(view(s).stage).toBe('source');
  expect(change(s, 'file')).toBe(s);
  expect(change(s, 'mark', -2)).toBe(s);
  for (const index of page.proof) s = move(s, 'mark', index);
  for (const index of page.cut?.order || []) {
    expect(change(s, 'set', -1)).toBe(s);
    s = move(s, 'set', index);
  }
  s = move(move(s, 'choose', l), 'choose', r);
  expect(view(s).stage).toBe('line');
  s = move(s, 'line', 1);
  expect(change(s, 'check', 'not Arabic')).toBe(s);
  const line = page.parts[1][r];
  s = move(s, 'check', noMarks(line.ar));
  expect(JSON.stringify(s)).not.toContain(line.ar);
  s = move(s, 'line', 0);
  const j = view(s).words.length;
  s = move(s, 'tile', j - 1);
  expect(change(s, 'tile', j - 1)).toBe(s);
  expect(change(s, 'check')).toBe(s);
  s = move(s, 'lift', 0);
  for (let k = 0; k < j; k++) s = move(s, 'tile', k);
  s = move(s, 'check');
  expect(view(s).stage).toBe('proof');
  const after = move(s, 'file');
  expect(view(after).stage).toBe('read');
  expect(after.files[w.id].bound[i]).toEqual([l, r]);
  return after;
}
describe('Writing room', () => {
  it('keeps every guided page through a reload at each step, with real earlier choices', () => {
    for (const w of works) {
      let s = open(w);
      for (let i = 0; i < w.pages.length; i++) {
        if (i) s = move(s, 'begin');
        s = finish(s, i % 2, 1 - (i % 2));
        expect(total(s)).toBe(i + 1);
      }
      expect(ready(s, w)).toBe(true);
      expect(change(s, 'begin')).toBe(s);
      if (w.form === 'visitor') expect(change(s, 'revise')).toBe(s);
    }
  });
  it('links every case to the small archive table, and permits typing every line without its vowels', () => {
    expect([...catalogue.keys()].sort()).toEqual([...subjects.keys()].sort());
    for (const w of works) {
      expect(subjects.get(w.id)).toBe(w.pages.length);
      for (const p of w.pages) {
        expect(p.proof.every((i) => tokens(p.witness.ar)[i])).toBe(true);
        for (const u of sentences(p)) {
          const t = tokens(u.ar);
          expect(t.length).toBeLessThan(64);
          expect(checkText(u.ar, t), u.ar).toBe(-1);
          expect(checkText(noMarks(u.ar), t)).toBe(-1);
          expect(
            choicesFor(u, w.id)
              .map((x) => x.i)
              .sort((a, b) => a - b)
          ).toEqual(t.map((_, i) => i));
        }
      }
    }
    expect(checkText('كَتَبَ', ['كُتُبٌ'])).toBe(0);
    const quoted = catalogue.get('NEW-47').pages[0].parts[1][1].ar;
    expect(checkText(quoted.replace('«', '“').replace('»', '”'), tokens(quoted))).toBe(-1);
    expect(checkText('كتب', ['كُتُبٌ'])).toBe(-1);
  });
  it('keeps the old page until its revision is accepted and never puts private text in a save', () => {
    const w = works[0],
      state = finish(open(w));
    const revised = move(state, 'revise');
    expect(revised.files[w.id].bound).toEqual([[0, 1]]);
    const next = finish(revised, 1, 0);
    expect(total(next)).toBe(1);
    expect(plainCopy(next)).not.toBe(plainCopy(state));
    const note = 'Private paragraph at home';
    const text = plainCopy(next, { [noteKey(w, 0)]: note, other: 'unrelated' });
    expect(text).toContain(note);
    expect(text).not.toContain('unrelated');
    let raw = '';
    const storage = {
      setItem(k, v) {
        expect(k).toBe(key);
        raw = v;
      },
      getItem: () => raw,
    };
    expect(save({ ...next, note }, storage)).toBe(true);
    expect(raw).not.toContain(note);
    expect(read(storage).state).toEqual(next);
  });
  it('opens no reporting assignment ahead of the coast and gives the first errand room to write', () => {
    const f = { facts: { errand: true } };
    const b = catalogue.get('BOK-01'),
      n = catalogue.get('NEW-01');
    expect(openTo(b, {})).toBe(false);
    expect(openTo(b, f)).toBe(true);
    expect(openTo(n, f)).toBe(false);
    expect(openTo(n, { facts: { errand: true, coastalArrivalReady: true } })).toBe(true);
    const s = initial();
    expect(change(s, 'open', 'NEW-01', (w) => openTo(w, f))).toBe(s);
  });
  it('does not smuggle arbitrary prose or unknown subjects into a backup', () => {
    const s = move(open(works[0]), 'mark', works[0].pages[0].proof[0]);
    const file = s.files[s.work];
    function test(data) {
      expect(isWriters({ ...s, files: { [s.work]: data } })).toBe(false);
    }
    test({ ...file, note: 'private' });
    test({ ...file, bound: [[0, 1, 0]] });
    test({ ...file, bound: [[0, 'x']] });
    for (const injection of [
      { tiles: ['x'] },
      { tiles: [0, 0] },
      { pair: ['private'] },
      { proof: 555 },
      { remembered: 0 },
      { note: 'secret' },
      { at: 10 },
    ]) {
      test({ ...file, draft: { ...file.draft, ...injection } });
    }
    expect(isWriters({ ...s, files: { 'STR-XXX-01': file } })).toBe(false);
    expect(isWriters({ ...s, work: 'my notebook' })).toBe(false);
    expect(
      isWriters({
        v: 1,
        work: 'BOK-01',
        mode: 'read',
        cursor: 0,
        files: { 'BOK-01': { bound: [[0, 1]] } },
      })
    ).toBe(true);
    expect(read({ getItem: () => '{' }).locked).toBe(true);
    expect(
      save(s, {
        setItem() {
          throw Error('blocked');
        },
      })
    ).toBe(false);
  });
});
it('separates the final reading copy of a guide from its private notes and retired pages', () => {
  const id = 'PRO-01',
    w = catalogue.get(id);
  const s = restore({
    v: 1,
    work: id,
    mode: 'read',
    cursor: 19,
    files: { [id]: { bound: w.pages.map(() => [1, 0]) } },
  });
  const notes = { [noteKey(w, 0)]: 'Meeting notes', [noteKey(w, 17)]: 'Corrected first page' };
  const clean = plainCopy(s, notes, true),
    full = plainCopy(s, notes);
  expect(full).toContain('Meeting notes');
  expect(clean).not.toContain('Meeting notes');
  expect(clean).toContain('Corrected first page');
  expect(clean.split('\n\n').slice(1)).toHaveLength(w.finalPages.length);
  expect(clean.startsWith(w.title + '\n\n' + w.pages[17].parts[0][1].ar)).toBe(true);
});

it('keeps Mays’s three field notes in order and omits her packed lunch from the five-line report', () => {
  const w = catalogue.get('NEW-12'),
    s = finish(open(w)),
    p = w.pages[0];
  const lines = plainCopy(s)
    .split('\n')
    .filter((v) => /\p{Script=Arabic}/u.test(v));
  expect(lines).toHaveLength(5);
  expect(lines.slice(0, 3)).toEqual([3, 1, 4].map((i) => p.cut.rows[i].ar));
  expect(plainCopy(s)).not.toContain(p.cut.rows[0].ar);
});
it('keeps previous issues on hand without filling in anyone’s unwritten words', () => {
  const earlier = catalogue.get('NEW-15'),
    correction = catalogue.get('NEW-16');
  const first = finish(open(earlier), 1, 1);
  expect(clipping(initial(), correction).rows).toEqual([]);
  const lines = clipping(first, correction).rows;
  expect(lines).toHaveLength(1);
  expect(lines[0].lines.map((r) => r.ar)).toEqual(earlier.pages[0].parts.map((p) => p[1].ar));
  const s = finish(move(first, 'begin'), 0, 1);
  const revised = finish(move(move(s, 'read', 0), 'revise'), 0, 1);
  expect(clipping(revised, correction).rows[0].lines[0].ar).toBe(earlier.pages[0].parts[0][0].ar);
});

it('repeats both lines of the critic’s review in order before allowing Harun an update', () => {
  const w = catalogue.get('NEW-46');
  for (const praise of [0, 1])
    for (const spoon of [0, 1]) {
      const s = move(finish(open(w), praise, spoon), 'begin');
      const c = view(s).page.cut;
      expect(c.order.map((i) => c.rows[i].ar)).toEqual([
        w.pages[0].parts[0][praise].ar,
        w.pages[0].parts[1][spoon].ar,
      ]);
      expect(ready(finish(s), w)).toBe(true);
    }
});
it('prints whole editions with their edits and keeps unbound pages out', () => {
  let s = initial();
  for (const id of ['NEW-25', 'NEW-12', 'NEW-51', 'NEW-52']) {
    const a = finish(move(move(s, 'open', id), 'begin'));
    s = id === 'NEW-52' ? a : finish(move(a, 'begin'));
  }
  const orig = JSON.stringify(s);
  const paper = newspaper(s, { 'NEW-25/1': 'Additional private section', 'NEW-52/0': 'Pending' });
  expect(paper).toContain('Additional private section');
  expect(paper).not.toContain('Pending');
  expect(issues(s).map((w) => w.id)).toEqual(['NEW-12', 'NEW-25', 'NEW-51']);
  const names = issues(s).map((w) => w.title);
  expect(paper.indexOf(names[0])).toBeLessThan(paper.indexOf(names[1]));
  const single = catalogue.get('NEW-51').pages[0];
  expect(paper).toContain(single.parts[0][0].ar + ' ' + single.parts[1][1].ar);
  expect(JSON.stringify(s)).toBe(orig);
});
