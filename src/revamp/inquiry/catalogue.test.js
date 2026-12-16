import { it, expect } from 'vitest';
import {
  lessons,
  index,
  pieces,
  optionsFor,
  compareWords,
  response,
  sortedRack,
  rackCount,
} from './catalogue.js';
import { observe } from './sample.js';
import { sampleKey } from '../shell/active.js';
import { voiceFor } from '../shell/sound.js';
import { deskKey, isInquiry, fresh, readDesk, saveDesk, step, limits } from './progress.js';
import { canonical } from '../study/text.js';
const id = 'PAT-001',
  first = index[id];
it('puts genuinely contrasting examples before a rule and brings the class a new note', () => {
  expect(lessons.length).toBeGreaterThan(0);
  expect(new Set(lessons.map((l) => l.id))).toEqual(new Set(Object.keys(limits)));
  for (const l of lessons) {
    const names = new Set(l.example.map((r) => r[0]));
    expect(names.size, l.id).toBe(l.bins.length);
    expect(new Set(l.sort.map((r) => r[0])), l.id).toEqual(names);
    expect(l.sort.length, l.id).toBeGreaterThanOrEqual(8);
    expect(l.tasks.length, l.id).toBe(limits[l.id]);
    expect(l.tasks[0].kind).toBe('notice');
    expect(l.tasks.at(-1).kind).toBe('post');
    expect(
      l.ink.every((r) => r.length >= 3),
      l.id
    ).toBe(true);
    expect(new Set(l.tasks.filter((t) => t.ar).map((t) => canonical(t.ar))).size, l.id).toBe(
      l.tasks.length - 1
    );
  }
});
it('replays the complete class on one save and accepts only the intended words and marks', () => {
  let log = fresh();
  for (const l of lessons) {
    for (const [i, t] of l.tasks.entries()) {
      const opts = optionsFor(l.id, i);
      if (t.kind === 'ink') {
        const chips = pieces(l.id, i);
        expect(chips.join(' ')).not.toEqual(canonical(t.ar));
        const exact = canonical(t.ar).split(' ');
        for (const w of exact) {
          const pos = chips.indexOf(w);
          expect(pos, l.id).toBeGreaterThanOrEqual(0);
          chips.splice(pos, 1);
        }
        expect(chips.length).toBeGreaterThan(0);
        expect(response(t, exact.join(' ')), l.id).toBe('right');
        expect(response(t, exact.slice(1).join(' '))).not.toBe('right');
      } else {
        const answers = opts.filter((a) => response(t, a) === 'right');
        expect(answers, l.id).toEqual([t.labels[t.answer]]);
        expect(new Set(opts).size).toBeGreaterThan(1);
      }
      log = step(log, l.id, i, 'right');
    }
    expect(log.files[l.id].marks.length).toBe(l.tasks.length);
    expect(step(log, l.id, l.tasks.length, 'right')).toBe(log);
  }
  expect(isInquiry(log)).toBe(true);
  expect(JSON.stringify(log).length).toBeLessThan(128 * 1024);
});
it('offers all fourteen matched lines and both ways to hear the article in full context', () => {
  const lines = first.tasks.filter((t) => t.kind === 'sort');
  expect(lines).toHaveLength(14);
  const recordings = lines.map((t) => voiceFor('', t.ar, 'Arabic narrator'));
  expect(recordings.every((v, i) => v?.text === lines[i].ar)).toBe(true);
  expect(new Set(recordings.map((v) => v.file)).size).toBe(14);
  for (const t of lines) {
    const target = t.ar.match(/ال([ْ]?)(.)/u);
    expect(target?.[1] === 'ْ' ? 0 : 1, t.ar).toBe(t.answer);
  }
});
it('requires the discriminating vowel when two tray choices have the same consonants', () => {
  const t = { kind: 'ink', ar: 'كَتَبَ أَخِي.', extras: ['كُتِبَ'] };
  expect(response(t, 'كتب أخي')).toBe('ambiguous');
  expect(response(t, 'كَتب أخي')).toBe('right');
  expect(response(t, 'كُتب أخي')).toBe('marks');
  expect(response(t, 'كَتب اخي')).toBe('words');
  expect(compareWords(t.ar, 'كَتَبَ')).toBe(2);
});
function db() {
  const map = new Map();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, x) => map.set(k, x) };
}
it('never overwrites a second tab, a changed question or a damaged save', () => {
  const storage = db(),
    a = readDesk(storage),
    b = readDesk(storage);
  const help = step(a.log, id, 0, 'help');
  const wrong = step(help, id, 0, 'try');
  const done = step(wrong, id, 0, 'right');
  expect(done.files[id]).toEqual({ marks: '3', now: 0 });
  expect(step(done, id, 0, 'right')).toBe(done);
  expect(saveDesk(a, done, storage).log).toEqual(done);
  expect(saveDesk(b, wrong, storage).locked).toBe(true);
  expect(readDesk(storage).log).toEqual(done);
  storage.setItem(deskKey, 'broken data');
  const locked = readDesk(storage);
  expect(locked.locked).toBe(true);
  expect(saveDesk(locked, fresh(), storage).locked).toBe(true);
  expect(storage.getItem(deskKey)).toBe('broken data');
});
it('measures a single explicit listen and reveal even after interruptions and attempts to repeat it', () => {
  const storage = db();
  let t = 0;
  const now = () => t,
    a = observe('listen', storage, now);
  a.sound(true);
  t += 800;
  a.sound(false);
  t += 600;
  a.sound(true);
  t += 800;
  a.sound(false);
  a.preview('line');
  t += 300;
  a.pause();
  t += 5000;
  a.finish();
  const saved = () => JSON.parse(storage.getItem(sampleKey)).listen;
  expect(saved()).toEqual({ listen: 800, read: 300, ms: 1100, done: true });
  const b = observe('listen', storage, now);
  b.sound(true);
  t += 900;
  b.finish();
  expect(saved().ms).toBe(1100);
  observe('empty', storage, now).finish();
  expect(JSON.parse(storage.getItem(sampleKey)).empty).toBeUndefined();
});

it('shows only sorted slips on the board and fills each space before any further practice', () => {
  for (const l of lessons) {
    const special = rackCount(l.id);
    const n = special || l.sort.length;
    const complete = sortedRack(l, n);
    const all = complete.flatMap((g) => g.rows);
    expect(all.length, l.id).toBe(n);
    expect(
      complete.every((g) => (special ? g.rows.length === 1 : g.rows.length > 0)),
      l.id
    ).toBe(true);
    expect(sortedRack(l, 0).every((g) => g.rows.length === 0)).toBe(true);
    expect(
      sortedRack(l, n - 1)
        .flatMap((g) => g.rows)
        .every((t) => t.n < n)
    ).toBe(true);
    expect(sortedRack(l, l.sort.length)).toEqual(complete);
  }
});

it('keeps the printer’s marked readings with their unpointed counterparts throughout the final lesson', () => {
  const l = index['PAT-120'];
  const bare = l.tasks.filter((t) => t.cover);
  expect(bare).toHaveLength(9);
  for (const t of bare) {
    expect(t.cover).not.toBe(t.ar);
    expect(t.cover).not.toMatch(/[\u064b-\u0652\u0670]/u);
    expect(canonical(t.cover, false)).toBe(canonical(t.ar, false));
    expect(t.cover).toContain('كتب');
  }
  for (const t of l.tasks.filter((t) => t.kind === 'ink')) {
    expect(response(t, canonical(t.ar, false))).toBe('ambiguous');
  }
});
