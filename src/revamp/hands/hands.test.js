import { expect, it } from 'vitest';
import { lessons } from './lessons.js';
import {
  attempt,
  bare,
  units,
  forms,
  keysFor,
  spots,
  solutions,
  append,
  nextDesk,
  journey,
} from './writing.js';
import { stamp, isHands, ids, handsCount, filled, openBook } from './archive.js';
import { voiceFor } from '../shell/sound.js';
import { stopAt } from '../story/activities.js';

it('visits a real copying desk for all 36 lessons', () => {
  expect(ids).toHaveLength(36);
  expect(lessons.map((l) => l.id)).toEqual(ids);
  expect(new Set(lessons.map((l) => l.answer)).size).toBe(ids.length);
  expect(new Set(lessons.map((l) => l.listen.line)).size).toBe(ids.length);
  expect(stopAt('script-class', 'slate board')?.id).toBe('hands');
});
for (const l of lessons) {
  it(l.id + ' sorts twelve and uses its own letter or mark across three writing jobs', () => {
    const words = l.racks.flat();
    expect(new Set(words.map((w) => w.ar)).size).toBe(12);
    for (let i = 0; i < 2; i++) {
      const answers = solutions(l, i);
      expect(answers.length).toBeGreaterThan(0);
      expect(answers.length).toBeLessThan(6);
    }
    if (l.number <= 28) expect(forms(l).length).toBe('ادذرزو'.includes(l.glyph) ? 2 : 4);
    for (const w of [...words, ...l.mail, ...l.copy, l.listen]) {
      expect(w.ar).toBeTruthy();
      expect(w.tr).toBeTruthy();
      expect(w.en).toBeTruthy();
      expect(w.ar).not.toMatch(/\s/u);
    }
    if (l.number === 19) expect(words.filter((w) => spots(l, w.ar).length)).toHaveLength(8);
    if (l.number === 24) expect(words.filter((w) => spots(l, w.ar).length === 2)).toHaveLength(1);
    for (const word of l.mail) expect(!!l.feedback[word.id]).toBe(word !== l.send);
    for (const w of [...l.copy, l.listen, l.send]) {
      if (!['29-wrote', '31-knew', '32-theBook'].includes(l.number + '-' + w.id))
        expect(spots(l, w.ar).length, w.id).toBeGreaterThan(0);
      const { keys, accents } = keysFor(l, w);
      let a = '';
      const text = l.marks ? w.ar : bare(w.ar);
      for (const c of text) {
        expect([...keys, ...accents], w.id + ' ' + c).toContain(c);
        a = append(a, c);
      }
      expect(attempt(l, w, a), w.id + ' ' + a).toEqual({ ok: true });
      expect(attempt(l, w, w.ar)).toEqual({ ok: true });
      expect(attempt(l, w, bare(w.ar) + 'ب').ok).toBeFalsy();
      if (l.marks) expect(attempt(l, w, bare(w.ar)).ok).toBeFalsy();
    }
    const { id, line, speaker } = l.listen;
    expect(voiceFor(id, line, speaker), line).toMatchObject({
      text: line,
      language: 'ar',
      modelId: 'eleven_v4',
    });
  });
}
it('matches canonical marks and rejects replacements, mixed scripts and punctuation', () => {
  const l = lessons[30],
    w = l.send;
  expect(attempt(l, w, 'عَلَّمَ').ok).toBe(true);
  expect(attempt(l, w, 'عَلَمَ').ok).toBeFalsy();
  for (const a of ['علم', 'عَلِّمْ', '،', '123', '  ', 'learn', 'عَلَّمَ.', 'عَلَّمَُ'])
    expect(attempt(l, w, a).ok).toBeFalsy();
  expect(units('خُبْزٌ')).toEqual(['خُ', 'بْ', 'زٌ']);
  expect(append('', 'َ')).toBe('');
  expect(append('بَ', 'َ')).toBe('بَ');
});
it('keeps completed stations and partial racks but never text or drawing', () => {
  let book = openBook();
  for (const id of ids) {
    book = { ...book, id };
    for (const seal of [1, 2, 4, 8, 16, 32]) book = stamp(book, seal, id === 'HAN-03');
    expect(isHands(book)).toBe(true);
    expect(filled(book.work[id]).every(Boolean)).toBe(true);
  }
  expect(book.work['HAN-03']).toBe(127);
  expect(book.work['HAN-02']).toBe(63);
  expect(handsCount(book)).toBe(ids.length);
  expect(handsCount({})).toBe(0);
  expect(nextDesk(63, 2)).toBe(-1);
  expect(nextDesk(16 + 32, 2)).toBe(0);
  for (const work of [
    null,
    [],
    { 'HAN-00': 1 },
    { 'HAN-01': -1 },
    { 'HAN-01': 64 },
    { 'HAN-01': 128 },
    { 'HAN-01': {} },
    { 'HAN-01': 'words' },
  ])
    expect(isHands({ ...book, work })).toBe(false);
  expect(isHands({ ...book, ink: [] })).toBe(false);
  expect(isHands({ ...book, desk: 4 })).toBe(false);
});
it('walks through the centre of the rug', () => {
  const a = { x: 161, y: 86 },
    b = { x: 106, y: 114 };
  expect(journey(a, b, 450)).toMatchObject({ dir: 'left', y: 114 });
  expect(journey(a, b, 9999)).toBe(b);
});
it('treats each spare letter as its own key, including the six non-joining letters', () => {
  for (const lesson of lessons) {
    expect(Array.isArray(lesson.near)).toBe(true);
    for (const ch of lesson.near) expect(Array.from(ch)).toHaveLength(1);
    for (const sample of lesson.copy) {
      const { keys } = keysFor(lesson, sample);
      for (const ch of lesson.near) expect(keys).toContain(ch);
    }
  }
  expect(lessons[35].glyph).toBe('ا د ذ ر ز و');
});
