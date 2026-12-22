import { it, expect } from 'vitest';
import {
  isBookshelf,
  cleanBookshelf,
  changeMark,
  readBookshelf,
  bookshelfKey,
  validBook,
} from './progress.js';
import {
  targetWords,
  sittingCounts,
  wordGuide,
  available,
  arrange,
  sufficient,
  tileFeedback,
  nearby,
  clues,
  noteWords,
} from './catalogue.js';
import { titles, openVolume, titleById, cardFor } from './volumes.js';
const books = await Promise.all(titles.map(openVolume));
const byId = new Map(books.map((t) => [t.id, t]));
const empty = cleanBookshelf(null);
function memory() {
  const cache = new Map();
  return { getItem: (k) => cache.get(k) ?? null, setItem: (k, v) => cache.set(k, v) };
}
const left = 'SHE-1-01',
  right = 'CIR-01';
it('has space for every unsealed book and no drafts or unwritten classics', () => {
  const marks = {};
  for (let n = 1; n <= 7; n++)
    for (let j = 1; j <= 20; j++)
      marks['SHE-' + n + '-' + String(j).padStart(2, '0')] = [4095, 1, 1, 1];
  for (let j = 1; j <= 24; j++) marks['CIR-' + String(j).padStart(2, '0')] = [4095, 2, 1, 1];
  const full = { marks, last: 'SHE-7-20' };
  expect(Object.keys(marks)).toHaveLength(164);
  expect(isBookshelf(full)).toBe(true);
  expect(new TextEncoder().encode(JSON.stringify(full)).length).toBeLessThan(8192);
  const old = { marks: { [left]: [255, 2, 1, 1] }, last: left };
  expect(cleanBookshelf(old)).toEqual(old);
  expect(cleanBookshelf(full)).toEqual(full);
  for (const id of [
    'CLA-01',
    'SHE-0-01',
    'SHE-4-21',
    'SHE-3-1',
    'CIR-0',
    'CIR-00',
    'CIR-25',
    'CIR-01\n',
    null,
    'constructor',
    '__proto__',
  ])
    expect(validBook(id)).toBe(false);
  for (const v of [
    [-1, 1, 1, 1],
    [0, 0, 1, 1],
    [4096, 0, 0, 0],
    [0, 3, 1, 1],
    [1, null, 0, 1],
    [1, 1, 2, 0],
    [1, 2, 1, 2],
    new Array(4),
    [0, 1, 1, 1, 'my note'],
    ['0', 1, 1, 1],
    [],
  ]) {
    const old = { marks: { [left]: v }, last: left };
    expect(isBookshelf(old)).toBe(false);
    expect(cleanBookshelf(old)).toEqual(empty);
  }
  expect(isBookshelf({ ...full, private: 'my note' })).toBe(false);
  expect(isBookshelf({ ...empty, last: left })).toBe(false);
});
it('keeps other windows, favourites and closed books intact', () => {
  const s = memory();
  const a = changeMark(empty, left, [0, 0, 0, 0], s);
  const b = changeMark(empty, right, [2, 0, 0, 0], s);
  expect(b.marks[left]).toEqual(a.marks[left]);
  const star = changeMark(a, left, [0, 0, 0, 1], s);
  const leaf = changeMark(a, left, [1, 0, 0, 0], s);
  expect(leaf.marks[left]).toEqual([1, 0, 0, 1]);
  expect(leaf.marks[right]).toEqual([2, 0, 0, 0]);
  expect(changeMark(star, left, [1, 1, 0, 1], s)).toBeNull();
  expect(readBookshelf(s)).toEqual(leaf);
  s.setItem(bookshelfKey, '{');
  expect(changeMark(leaf, left, [2, 0, 0, 1], s)).toBeNull();
  expect(readBookshelf(s)).toEqual(empty);
  expect(changeMark(empty, left, [0, 0, 0, 0], {})).toBeNull();
});
it('offers a local book, a return ribbon and only the right evenings', () => {
  const first = byId.get(left),
    council = byId.get(right);
  const opening = { facts: { errand: true } };
  expect(available(first, {})).toBe(false);
  expect(available(first, opening)).toBe(true);
  expect(available(council, opening)).toBe(false);
  expect(available(council, opening, null, { records: { 'PAL-1': { step: 1 } } })).toBe(true);
  expect(available(council, { facts: { errand: true, palaceCouncilPassed: true } })).toBe(true);
  const home = { region: 8, id: 'SHE-1-16' };
  expect(available(home, opening)).toBe(false);
  expect(
    available(home, { facts: { errand: true, boundManuscript: true, heardMumRoad: true } })
  ).toBe(true);
  const other = { region: 1, id: 'SHE-1-09' };
  expect(available(other, opening, 'village-corner')).toBe(false);
  expect(available(other, opening, 'tea-room')).toBe(true);
  expect(nearby(opening, 'tea-room')).toBe(1);
  expect(arrange(books, empty, 0)[0]).toBe(first);
  expect(arrange(books, { marks: { [right]: [1, 0, 0, 0] }, last: right }, 0)[0]).toBe(council);
});
it('keeps all twenty fourth-grade books and the forty passages from Hanan’s village', () => {
  const fourth = books.filter((t) => t.grade === 4);
  expect(fourth.map((t) => t.id).sort()).toEqual(
    Array.from({ length: 20 }, (_, i) => 'SHE-4-' + String(i + 1).padStart(2, '0'))
  );
  expect(fourth.filter((t) => !!t.find)).toHaveLength(4);
  expect(byId.get('SHE-4-17').chapters.flatMap((h) => h.lines)).toHaveLength(40);
});
it('checks the complete text, attached glossary, answers and evidence on every page', () => {
  expect(books.length).toBe(byId.size);
  const good = (s, id) => {
    if (!s || /[a-z|]/iu.test(s) || s.split(/\s+/).some((w) => !/[\u064b-\u0652]/u.test(w)))
      throw Error(id + ' check vowel marks ' + s);
  };
  for (const t of books) {
    expect(t.pages.length).toBeLessThanOrEqual(4095);
    expect(t.wordCount, t.id).toBeGreaterThanOrEqual(60);
    expect(t.chapters.length, t.id).toBe(sittingCounts[t.grade]);
    if (
      (t.grade > 0 && t.grade <= 3) ||
      t.id === 'CIR-02' ||
      t.id === 'CIR-03' ||
      t.id === 'CIR-04' ||
      t.id === 'CIR-05' ||
      t.id === 'CIR-06' ||
      t.id === 'CIR-07' ||
      t.id === 'CIR-08' ||
      t.id === 'CIR-09' ||
      t.id === 'CIR-10' ||
      t.id === 'CIR-11' ||
      t.id === 'CIR-12' ||
      t.id === 'CIR-13' ||
      t.id === 'CIR-14' ||
      t.id === 'CIR-15' ||
      t.id === 'CIR-16' ||
      t.id === 'CIR-17' ||
      t.id === 'CIR-18' ||
      t.id === 'CIR-19' ||
      t.id === 'CIR-20' ||
      t.id === 'CIR-21' ||
      t.id === 'CIR-22' ||
      t.id === 'CIR-23' ||
      t.id === 'CIR-24' ||
      t.id === 'SHE-5-01' ||
      t.id === 'SHE-5-02' ||
      t.id === 'SHE-5-03' ||
      t.id === 'SHE-5-04' ||
      t.id === 'SHE-5-05' ||
      t.id === 'SHE-5-06' ||
      t.id === 'SHE-5-07' ||
      t.id === 'SHE-5-08' ||
      t.id === 'SHE-5-09' ||
      t.id === 'SHE-5-10' ||
      t.id === 'SHE-5-11' ||
      t.id === 'SHE-5-12' ||
      t.id === 'SHE-5-13' ||
      t.id === 'SHE-5-14' ||
      t.id === 'SHE-5-15' ||
      t.id === 'SHE-5-16' ||
      t.id === 'SHE-5-17' ||
      t.id === 'SHE-5-18' ||
      t.id === 'SHE-5-19' ||
      t.id === 'SHE-5-20' ||
      [
        'SHE-4-01',
        'SHE-4-04',
        'SHE-4-06',
        'SHE-4-08',
        'SHE-4-10',
        'SHE-4-12',
        'SHE-4-14',
        'SHE-4-16',
        'SHE-4-18',
        'SHE-4-19',
        'SHE-4-20',
      ].includes(t.id)
    ) {
      expect(t.shortEdition, t.id).toBe(false);
      for (const h of t.chapters)
        expect(h.lines.flatMap((l) => l.words).length, t.id).toBeGreaterThanOrEqual(
          targetWords[t.grade]
        );
    }
    if (t.isCircle) expect(t.chapters.length).toBe(5);
    else expect(!!t.find).toBe(Number(t.id.slice(-2)) > 16);
    good(t.ar, t.id);
    if (t.find) {
      expect([0, 1, 2]).toContain(t.find.drawer);
      good(t.find.clue.ar, t.id);
    }
    // Walk each public page once. Keep identity, including ambiguous forms,
    // so a different dictionary entry cannot stand in for the term under test.
    const found = new Set();
    for (const p of t.pages) if (p.pair) for (const w of p.pair.words) found.add(wordGuide(t, w));
    for (const v of t.vocabulary) {
      good(v.ar, t.id);
      expect(found.has(v), t.id + ' ' + v.ar).toBe(true);
    }
    for (const h of t.chapters) {
      if (h.variant) {
        const v = h.variant;
        expect(v.answer).not.toBe(v.miss);
        const restored = v.line.replace('…', v.answer);
        good(restored, t.id);
        good(v.miss, t.id);
        expect(h.lines[v.at].ar, t.id).toContain(restored);
      }
      const c = h.check;
      expect(t.pages[h.start].chapter).toBe(h);
      expect(h.lines[c.at]).toBeTruthy();
      expect(c.answer.ar).not.toBe(c.miss.ar);
      const choices = clues(h, t.id + h.index);
      expect(choices.filter((o) => o.line === h.lines[c.at])).toHaveLength(1);
      for (const l of [...h.lines, c.answer, c.miss, t.yes.model, t.no.model]) {
        good(l.ar, t.id);
        if (!l.en || /[\u0600-\u06ff]/u.test(l.en)) throw Error(t.id + ' invalid caption');
      }
      for (const { answer, deck } of [
        noteWords(t, 1, c.answer, c.miss, t.id + h.index),
        noteWords(t, 1),
        noteWords(t, 2),
      ]) {
        const text = deck
          .filter((d) => d.id < answer.length)
          .sort((a, b) => a.id - b.id)
          .map((d) => d.word);
        expect(text, t.id).toEqual(answer);
      }
    }
  }
});
it('only checks script, word count and reuse of a printed model', () => {
  const t = byId.get(left);
  expect(sufficient('abc three words', t).enough).toBe(false);
  expect(sufficient('نعم نعم نعم', t).enough).toBe(false);
  expect(sufficient(t.no.model.ar, t).copied).toBe(true);
  expect(sufficient('أين الدجاجة السوداء', t)).toMatchObject({
    count: 3,
    enough: true,
    copied: false,
  });
});

import { cardLabel, loosePages, excerpt } from './binding.js';
it('makes every possible three-page repair reachable with distinct headings and no solved start', () => {
  for (const t of books)
    for (const h of t.chapters) {
      const n = h.lines.length;
      expect(n, t.id).toBeGreaterThanOrEqual(3);
      const starts = new Set();
      for (let run = 0; run < n - 2; run++) {
        const { order, deck, first, last, start } = loosePages(t, h.index, run);
        starts.add(start);
        if (first) expect(first).toBe(h.lines[start - 1]);
        if (last) expect(last).toBe(h.lines[start + 3]);
        expect(deck, t.id).not.toEqual(order);
        expect([...deck].sort((a, b) => a - b)).toEqual(order);
        expect(new Set(order.map((i) => cardLabel(h.lines, order, i))).size, t.id).toBe(3);
      }
      expect(starts.size).toBe(n - 2);
      expect(excerpt(h.lines[0], 'end')).toContain(h.lines[0].words.at(-1));
    }
});

it('uses short vowels to tell apart the camel and the sentences on a borrowed book', () => {
  const camel = { ar: 'الْجَمَلُ' },
    sentences = { ar: 'الْجُمَلُ' };
  for (const vocabulary of [
    [camel, sentences],
    [sentences, camel],
  ]) {
    const title = { vocabulary };
    expect(wordGuide(title, 'الْجَمَلُ،')).toBe(camel);
    expect(wordGuide(title, 'الْجُمَلُ؟')).toBe(sentences);
    expect(wordGuide(title, 'الْجَمَلِ')).toBe(camel);
    expect(wordGuide(title, 'الْجُمَلَ')).toBe(sentences);
    expect(wordGuide(title, 'الجمل')).toBeUndefined();
  }
});

it('distinguishes a different case ending from a different word during tile work', () => {
  expect(tileFeedback('الْجَمَلَ', 'الْجَمَلُ')).toMatch(/last vowel/);
  expect(tileFeedback('الْجَمَلُ', 'الْجُمَلُ')).toMatch(/inside/);
  expect(tileFeedback('الْجَمَلَ', 'يُوسُفَ')).toMatch(/Another word/);
});

it('keeps all three foundation shelves complete and the four hidden books per grade discoverable', () => {
  for (let grade = 1; grade <= 3; grade++) {
    const volumes = books.filter((t) => t.grade === grade);
    expect(volumes.map((t) => t.id).sort()).toEqual(
      Array.from({ length: 20 }, (_, i) => 'SHE-' + grade + '-' + String(i + 1).padStart(2, '0'))
    );
    expect(volumes.filter((t) => t.find)).toHaveLength(4);
  }
  const copy = byId.get('SHE-3-16');
  const p = copy.chapters[2].lines[1];
  expect(p.words.map((w) => wordGuide(copy, w)?.en).filter(Boolean)).toEqual(
    expect.arrayContaining(['the camel', 'the sentences'])
  );
  const { answer, miss } = copy.chapters[3].check;
  const { deck } = noteWords(copy, 1, answer, miss, copy.id + 3);
  expect(deck.map((d) => d.word)).toContain('الْجَمَلَ');
  expect(deck.map((d) => d.word)).toContain('الْجَمَلُ');
});

it('uses only a title card to choose and resume a long book and can retry a failed opening', async () => {
  const id = 'SHE-4-01';
  const t = titleById.get(id),
    full = byId.get(id);
  expect(t.pages).toBeUndefined();
  expect(t.wordCount).toBe(full.wordCount);
  expect(full.chapters.every((h) => !!h.variant)).toBe(true);
  const book = { last: id, marks: { [left]: [1, 0, 0, 0], [id]: [34, 0, 0, 1] } };
  expect(arrange(titles, book, 0)[0]).toBe(t);
  expect(available(t, {}, null, null, book)).toBe(true);
  let calls = 0;
  const other = cardFor([
    t.heading,
    t.wordCount,
    false,
    async () => {
      if (++calls === 1) throw Error('no copy');
      return t.load();
    },
  ]);
  expect(calls).toBe(0);
  await expect(openVolume(other)).rejects.toThrow('no copy');
  const fetched = await openVolume(other);
  expect(fetched.pages[34].pair.ar).toBe(full.pages[34].pair.ar);
  expect(await openVolume(other)).toBe(fetched);
  expect(calls).toBe(2);
  await expect(openVolume({ ...t, wordCount: 1 })).rejects.toThrow('Wrong edition');
  await expect(openVolume({ ...t, heading: 'stale' })).rejects.toThrow('Wrong volume');
});

it('keeps the clue to the sibling in the market day before the answer is revealed', () => {
  const t = byId.get('SHE-4-04');
  const guests = [];
  for (const h of t.chapters)
    for (const line of h.lines) {
      if (
        /^(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Thirteen|Fourteen|Fifteen|Sixteen|Seventeen|Eighteen|Nineteen|Twenty(?:-[a-z]+)?|Thirty)\./.test(
          line.en
        )
      )
        guests.push(line);
    }
  expect(guests.length).toBe(30);
  expect(guests[21].en).toContain('a woman in grey');
  expect(t.chapters[5].lines[10].en).toContain('her left hand');
  const last = t.chapters.at(-1);
  expect(last.lines[last.check.at].en).toContain('woman in grey');
  expect(last.check.answer.en).toMatch(/^Twenty-two/);
});

import { flipPin, chaptersSoFar } from './casebook.js';
it('lets readers compare three passages without offering later pages or exercises', () => {
  const t = byId.get('SHE-4-04');
  const highest = t.chapters[2].start + 2;
  const soFar = chaptersSoFar(t, highest);
  expect(soFar).toHaveLength(3);
  expect(soFar.at(-1).count).toBe(3);
  let pins = [];
  for (const i of [
    highest + 1,
    -1,
    t.chapters[1].start - 1,
    NaN,
    0,
    highest,
    t.chapters[1].start,
    2,
  ])
    pins = flipPin(t, pins, i, highest);
  expect(pins).toEqual([0, highest, t.chapters[1].start]);
  expect(flipPin(t, pins, highest, highest)).toEqual([0, t.chapters[1].start]);
});

it('passes one word back to the daughter with each successive reply', () => {
  const t = byId.get('SHE-4-11');
  const exchanges = t.chapters.flatMap((h) => h.lines);
  expect(exchanges).toHaveLength(40);
  for (const [i, line] of exchanges.entries()) {
    const [question, answer] = line.ar.split('» «');
    expect(question).toMatch(/^«[^«»]+؟$/u);
    expect(answer).toMatch(/^[^«»]+»$/u);
    expect(answer.split(/\s+/u)).toHaveLength(40 - i);
  }
});
