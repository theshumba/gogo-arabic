import { expect, it, test } from 'vitest';
import { books, unlocked } from './catalogue.js';
import { match, trayFor, orderForLetter } from './compose.js';
import { twists } from './paper.js';
import { act, loadLog, mainCount, pageAt, record, restoreLog, saveLog } from './log.js';
import { inkClock } from './clock.js';
import { canonical } from '../study/text.js';

const ladder = books.find((b) => b.id === 'ladder');
function proof(ok, message) {
  if (!ok) throw Error(message);
}
test('a completed case on one save can lead to a new document without counting the other ending', () => {
  let state = restoreLog();
  let count = 0;
  const sentences = new Set();
  const unique = new Set();
  const order = new Set();
  for (const book of books) {
    const id = book.id;
    expect(unlocked(book, {})).toBe(false);
    expect(
      unlocked(book, {
        errand: true,
        boundManuscript: true,
        ...(book.need ? { [book.need]: true } : {}),
      })
    ).toBe(true);
    expect(id.length).toBeLessThan(20);
    expect(book.options.length).toBeGreaterThanOrEqual(2);
    if (book.find != null) expect(book.find).toBe(book.letters.length - 1);
    const move = (a, v, ms) => {
      const old = state;
      state = act(state, id, pageAt(state, book).f.turn, a, v, ms);
      proof(state !== old, id + ' blocked ' + a);
    };
    for (const [i, l] of book.letters.entries()) {
      if (i === book.find) {
        expect(pageAt(state, book).phase).toBe('decision');
        move('choose', 0);
      }
      proof(pageAt(state, book).phase === 'read', id + ' read');
      proof(!!twists[l.twist], id + ' twist');
      proof(
        l.replies.length === 3 &&
          new Set(l.replies.map((q) => canonical(q.ar, Boolean(l.distinction)))).size === 3,
        id + ' replies ' + l.ask
      );
      proof(l.lines.length >= 2 && l.lines.length <= 12, id + ' witnesses');
      for (const r of [...l.lines, ...l.replies, l.report]) {
        if (!/[\u064b-\u0652]/u.test(r.ar) || /[a-zA-Z]/u.test(r.ar) || !r.en)
          throw Error(id + ' incomplete ' + r.ar);
      }
      const answer = canonical(l.report.ar);
      proof(answer.length > 1 && !sentences.has(answer), id + ' repeated report ' + answer);
      sentences.add(answer);
      l.lines.forEach((r) => unique.add(canonical(r.ar)));
      const tray = trayFor(l);
      const words = answer.split(' ');
      proof(tray.length > words.length, id + ' distractor');
      for (const w of words) {
        const pos = tray.indexOf(w);
        proof(pos >= 0, id + ' ' + w);
        tray.splice(pos, 1);
      }
      order.add(orderForLetter(l).indexOf(0));
      for (let j = 0; j < l.lines.length; j++) move('open', j);
      proof(pageAt(state, book).phase === 'ask', id + ' ask');
      move('reply', 0, 800);
      proof(pageAt(state, book).phase === 'compose', id + ' write');
      move('draft');
      move(
        'send',
        {
          mode: i % 2 ? 'tray' : 'type',
          answer: i % 2 || l.distinction ? l.report.ar : canonical(l.report.ar, false),
        },
        400
      );
      proof(pageAt(state, book).phase === 'result', id + ' deliver ' + l.report.ar);
      move('next');
      count++;
    }
    if (mainCount(book) === book.letters.length) move('choose', 1);
    expect(pageAt(state, book).phase).toBe('closed');
    state = restoreLog(JSON.stringify(state));
  }
  expect(order.size).toBe(3);
  expect(record(state)).toMatchObject({
    read: count * 800,
    write: count * 400,
    sent: count,
    cases: books.length,
    readAlone: count,
    assisted: 0,
  });
  console.log(
    'Case files',
    books.length,
    'reports',
    sentences.size,
    'different evidence lines',
    unique.size,
    'save length',
    JSON.stringify(state).length
  );
});
it('preserves supplied vowels, hamza and shadda, and lets a typist omit vowels', () => {
  expect(match('الجمل', 'الْجَمَلُ')).toBe('letters');
  expect(match('الجُمَل', 'الْجَمَلُ')).toBe('marks');
  expect(match('الجمَل', 'الْجَمَلُ')).toBe('letters');
  expect(match('كِتَابٌ،', 'كِتَابٌ.')).toBe('exact');
  expect(match('اين', 'أَيْنَ')).toBe('words');
  expect(match('لقِيتَ', 'لَقِيتِ')).toBe('marks');
  expect(match('تَفَضَّلِي', 'تَفَضَّلِي')).toBe('exact');
  expect(match('سُلَّم', 'سُلَّمُ')).toBe('letters');
});
it('rejects a stale reply, and preserves slips, help and first attempts across a reload', () => {
  let data = null;
  const db = {
    getItem: () => data,
    setItem: (_, v) => {
      data = v;
    },
  };
  const play = (name, v, time = 0) => act(loadLog(db), 'ladder', 0, name, v, time);
  const attempt = (...args) => expect(saveLog(play(...args), db)).toBe(true);
  const old = play('open', 0);
  attempt('open', 0);
  expect(saveLog(old, db)).toBe(false);
  attempt('help');
  attempt('open', 1);
  attempt('open', 2);
  attempt('reply', 2, 1111);
  attempt('reply', 0, 3333);
  attempt('draft');
  attempt('model');
  attempt('send', { answer: 'سِرٌّ', mode: 'type' }, 429);
  expect(data.includes('سِرٌّ')).toBe(false);
  attempt('send', { answer: ladder.letters[0].report.ar, mode: 'tray' }, 5609);
  attempt('next');
  expect(play('open', 0)).toEqual(loadLog(db));
  expect(record(loadLog(db))).toMatchObject({
    read: 1111,
    write: 429,
    assisted: 1,
    sent: 1,
    readAlone: 0,
    written: 0,
    arranged: 1,
  });
  const bad = JSON.parse(data);
  bad.files.ladder.turn = 500;
  expect(() => restoreLog(bad)).toThrow();
  expect(loadLog({ getItem: () => '{' }).locked).toBe(true);
});
it('settles new notes up to 3.5 s, never credits an idle gap or the same edit twice', () => {
  let t = 0;
  const clock = inkClock(true, () => t);
  clock.note();
  t += 1000;
  clock.note();
  t += 4000;
  clock.pause();
  t += 30000;
  clock.edit('م');
  t += 1100;
  clock.edit('م');
  t += 20;
  clock.edit('ما');
  t += 10000;
  clock.edit('ماء');
  t += 15;
  clock.pause();
  t += 800;
  clock.edit('ماءٌ');
  expect(clock.finish()).toBe(5620);
  t += 600;
  clock.edit('ماء');
  expect(clock.finish()).toBe(0);
  const resumed = inkClock(false, () => t);
  resumed.note();
  t += 1000;
  resumed.edit('ماء');
  t += 1000;
  expect(resumed.finish()).toBe(0);
});

import { evening } from './cases/evening.js';
import { resultFor } from './compose.js';
it('requires the distinguishing vowel only where it changes the answer', () => {
  const l = evening.letters[5];
  expect(resultFor(l, 'هل وصلت في الوقت المناسب')).toBe('distinction');
  expect(resultFor(l, 'هل وصلتِ في الوقت المناسب')).toBe('letters');
  expect(resultFor(l, 'هل وصلتُ في الوقت المناسب')).toBe('marks');
  expect(resultFor(l, 'هل وصلتْ في الوقت المناسب')).toBe('marks');
  expect(trayFor(l).filter((w) => canonical(w, false) === 'وصلت')).toHaveLength(3);
  expect(unlocked(evening, { errand: true, boundManuscript: true })).toBe(false);
});

import { memoryAt } from './kept.js';
it('keeps each choice on its own street, including when the save is taken home', () => {
  for (const b of books) {
    if (!b.place || !b.object) throw Error('Missing object for ' + b.id);
    let state = restoreLog();
    const move = (a, v) => {
      state = act(state, b.id, pageAt(state, b).f.turn, a, v);
    };
    const visit = (data, facts) =>
      memoryAt(b.place, b.object, facts, {
        getItem: () => JSON.stringify(data),
      });
    const facts = { errand: true, boundManuscript: true, ...(b.need ? { [b.need]: true } : {}) };
    for (const l of b.letters.slice(0, mainCount(b))) {
      l.lines.forEach((_, i) => move('open', i));
      move('reply', 0);
      move('tray');
      move('draft');
      move('send', { mode: 'type', answer: l.report.ar });
      move('next');
    }
    expect(record(state)).toMatchObject({ written: 0, assisted: mainCount(b) });
    expect(visit(state, facts)).toBeNull();
    if (b.find != null) {
      const premature = { ...state.files[b.id], open: 1 };
      expect(() => restoreLog({ ...state, files: { [b.id]: premature } })).toThrow();
    }
    b.options.forEach((o, i) => {
      const chosen = act(state, b.id, mainCount(b), 'choose', i);
      expect(visit(chosen, facts)).toEqual({ book: b.id, en: o[2] });
      expect(visit(chosen, {})).toBeNull();
      expect(act(chosen, b.id, mainCount(b), 'choose', 1 - i)).toBe(chosen);
    });
  }
});

it('asks for the internal vowel that distinguishes grain, land and kindness', () => {
  const casebook = books.find((b) => b.id === 'doorWord');
  const first = casebook.letters[0],
    road = casebook.letters[4];
  expect(resultFor(first, 'هذا سجل البر')).toBe('distinction');
  expect(resultFor(first, 'هذا سجل البرِّ')).toBe('distinction');
  expect(resultFor(first, 'هذا سجل البِر')).toBe('marks');
  expect(resultFor(first, 'هذا سجل البُر')).toBe('letters');
  expect(resultFor(road, 'وصل القمح عن طريق البَر')).toBe('letters');
  expect(resultFor(road, 'وصل القمح عن طريق البُر')).toBe('marks');
  for (const line of [first, road]) {
    const words = trayFor(line).filter((w) => canonical(w, false) === 'البر');
    expect(words.length).toBe(3);
    expect(new Set(words).size).toBe(3);
  }
});
