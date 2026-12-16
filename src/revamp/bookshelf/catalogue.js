import { WORLDS, worldOf, isReached } from '../atlas.js';
import { canonical, mix } from '../study/text.js';
import { validBook, lastBookPage } from './progress.js';
import first from './stories/first.js';
import pairs from './stories/pairs.js';
import desk from './stories/desk.js';
import roads from './stories/roads.js';
import corners from './stories/corners.js';
import village from './stories/village.js';
import pagesFromBooks from './stories/pages.js';
import tracks from './stories/tracks.js';
import field from './stories/field.js';
import market from './stories/market.js';
import names from './stories/names.js';
import circle from './stories/circle.js';
import lastEvenings from './stories/circleTail.js';
export const places = [
  'Oasis',
  'Library',
  'Marketplace',
  'Farmland',
  'Camp',
  'Mountain',
  'Coast',
  'Palace',
  'Home',
];
export const stops = [
  'Khadija’s stall at the spring',
  'Dima’s catalogue desk',
  'The stall beside the scales',
  'The keeper’s seed library',
  'The loom tent',
  'The last shelf at the pass',
  'The harbour record room',
  'The gallery of readings',
  'Mum’s upstairs shelf',
];
export const targetWords = [700, 60, 150, 350, 600, 900, 1200, 1400];
export const sittingCounts = [5, 1, 2, 4, 8, 12, 20, 28];
const phrase = (ar, en) => ({ ar, en });
const leaf = (ar, en) => ({ ar, en, words: ar.split(/\s+/) });
export function parseBooks(text) {
  return text
    .trim()
    .split(/\n\s*\n/u)
    .map((block) => {
      const [head, ...rows] = block.split('\n');
      const [id, place, title, ar, reader, picture, invitation] = head.split('|');
      const region = places.indexOf(place),
        isCircle = id.startsWith('CIR-');
      const grade = isCircle ? 0 : Number(id[4]);
      if (!validBook(id) || region < 0 || head.split('|').length !== 7)
        throw Error('heading ' + id);
      const vocabulary = [],
        chapters = [],
        pages = [];
      let find = null,
        chapter,
        yes,
        no;
      for (const row of rows) {
        const cols = row.slice(1).split('|');
        const [a, b, c, d, e, f, g] = cols;
        const check = (n) => {
          if (cols.length !== n || cols.some((x) => !x.trim())) throw Error(id + ' ' + row);
        };
        switch (row[0]) {
          case '@':
            check(3);
            vocabulary.push({ ar: a, say: b, en: c });
            break;
          case '~':
            check(3);
            find = { drawer: Number(a), clue: phrase(b, c) };
            break;
          case ':':
            check(2);
            chapter = {
              name: a,
              picture: b,
              start: pages.length,
              lines: [],
              index: chapters.length,
            };
            chapters.push(chapter);
            break;
          case '^':
            check(6);
            if (chapter.variant || chapter.check || b.split('…').length !== 2 || c === d)
              throw Error(id + ' invalid reading');
            chapter.variant = { ask: a, line: b, answer: c, miss: d, why: e, at: Number(f) - 1 };
            break;
          case '!':
            check(7);
            chapter.check = {
              ask: a,
              answer: phrase(b, c),
              miss: phrase(d, e),
              at: Number(f) - 1,
              why: g,
            };
            pages.push({ chapter, test: true });
            break;
          case '+':
          case '-': {
            check(4);
            const option = { model: phrase(a, b), ending: c, cue: d };
            if (row[0] === '+') yes = option;
            else no = option;
            break;
          }
          default: {
            check(2);
            const pair = leaf(...row.split('|'));
            chapter.lines.push(pair);
            pages.push({ chapter, pair, within: chapter.lines.length - 1 });
            break;
          }
        }
      }
      if (
        !vocabulary.length ||
        !chapters.length ||
        !yes ||
        !no ||
        chapters.some(
          (h) =>
            !h.check ||
            !h.lines[h.check.at] ||
            (h.variant &&
              !h.lines[h.variant.at]?.ar.includes(h.variant.line.replace('…', h.variant.answer)))
        ) ||
        pages.length > lastBookPage
      )
        throw Error(id + ' missing section');
      const shortEdition = chapters.some(
        (h) => h.lines.reduce((n, l) => n + l.words.length, 0) < targetWords[grade]
      );
      return {
        shortEdition,
        id,
        place,
        region,
        title,
        ar,
        reader,
        picture,
        invitation,
        grade,
        isCircle,
        find,
        vocabulary,
        chapters,
        pages,
        yes,
        no,
        wordCount: chapters.flatMap((h) => h.lines).reduce((n, l) => n + l.words.length, 0),
      };
    });
}
export const books = [
  first,
  village,
  pairs,
  desk,
  roads,
  corners,
  names,
  market,
  field,
  tracks,
  pagesFromBooks,
  circle.trim() + '\n' + lastEvenings.trim(),
].flatMap(parseBooks);
export const byId = new Map(books.map((t) => [t.id, t]));
export function available(t, opening, placeId, journal, book) {
  if (book?.marks?.[t.id]) return true;
  const f = opening?.facts || {};
  if (!f.errand) return false;
  if (t.isCircle)
    return !!(f.palaceCouncilPassed || journal?.records?.['PAL-1']?.step > 0 || f.boundManuscript);
  const w = WORLDS[t.region];
  return w
    ? isReached(w, opening, placeId) || !!(f[w.master.fact] || f.boundManuscript)
    : !!(f.heardMumRoad && f.boundManuscript);
}
export function nearby(opening, placeId) {
  if (['bedroom', 'downstairs'].includes(placeId) && opening?.facts?.heardMumRoad) return 8;
  return Math.max(0, WORLDS.indexOf(worldOf(placeId)));
}
export function arrange(items, book, region) {
  const rank = (t) => {
    const m = book.marks[t.id];
    if (t.id === book.last && m && !m[1]) return -2;
    if (m && !m[1]) return -1;
    if (m?.[1]) return 50;
    return (t.region === region ? 0 : 10) + (t.isCircle ? 0 : t.grade) + (t.find ? 8 : 0);
  };
  return [...items].sort((a, b) => rank(a) - rank(b));
}
export function clues(chapter, seed) {
  const { check, lines } = chapter;
  // Point back at a specific piece of evidence without pretending only one page can explain it.
  const rest = mix(
    lines.map((l, i) => i).filter((i) => i !== check.at),
    seed + 'rest'
  ).slice(0, 2);
  return mix([check.at, ...rest], seed + 'passages').map((i) => ({ i, line: lines[i] }));
}
export function cueNode(chapter, seed) {
  const proof = chapter.lines[chapter.check.at];
  const word =
    mix(
      proof.words.filter((w) => canonical(w, false).length > 2),
      seed
    )[0] || proof.words[0];
  return { word, proof };
}
export function noteWords(
  t,
  choice,
  sample = (choice === 1 ? t.yes : t.no).model,
  other = (choice === 1 ? t.no : t.yes).model,
  seed = t.id + choice
) {
  const answer = sample.ar.split(' ');
  const choices = answer.concat(
    other.ar
      .split(' ')
      .filter((w) => !answer.includes(w))
      .slice(0, 2)
  );
  const deck = mix(
    choices.map((word, id) => ({ word, id })),
    seed
  );
  if (answer.every((w, i) => w === deck[i].word)) deck.push(deck.shift());
  return { answer, deck };
}
export function tileFeedback(word, target) {
  if (canonical(word, false) !== canonical(target, false))
    return 'Another word comes first. You can ask for it below.';
  if (stem(canonical(word)) === stem(canonical(target)))
    return 'Same letters. Compare the last vowel. In this sentence the ending changes what the word does.';
  return 'Same letters. Look inside the word for a different vowel.';
}
export function arabicWords(text) {
  return [
    ...new Set(
      canonical(text, false)
        .split(' ')
        .filter((w) => /^[ء-غف-ي]+$/u.test(w))
    ),
  ];
}
export function sufficient(text, t) {
  const sample = [t.yes.model, t.no.model];
  const count = arabicWords(text).length;
  return {
    count,
    enough: count >= Math.max(3, t.grade || 4),
    copied: sample.some((q) => canonical(q.ar, false) === canonical(text, false)),
  };
}
// A printed vowel can change the meaning entirely, as in Mum’s book.
// Prefer the exact marks, then allow a different case ending, and leave
// unmarked homographs alone rather than guessing between two meanings.
const glossaryCache = new WeakMap();
function addUnique(map, key, entry) {
  map.set(key, map.has(key) ? undefined : entry);
}
const stem = (s) => s.replace(/[\u064b-\u0650]$/u, '');
export function wordGuide(t, w) {
  let index = glossaryCache.get(t);
  if (!index) {
    const full = new Map(),
      changeCase = new Map(),
      bare = new Map();
    for (const v of t.vocabulary) {
      const ar = canonical(v.ar);
      addUnique(full, ar, v);
      addUnique(changeCase, stem(ar), v);
      addUnique(bare, canonical(ar, false), v);
    }
    index = { full, changeCase, bare };
    glossaryCache.set(t, index);
  }
  const key = canonical(w);
  return (
    index.full.get(key) ?? index.changeCase.get(stem(key)) ?? index.bare.get(canonical(key, false))
  );
}
