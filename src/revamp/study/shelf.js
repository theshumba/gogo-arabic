import { papers } from './papers.js';
import { WORDS } from '../../data/opening/learning.js';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { WORLDS } from '../atlas.js';
import { voiceFor } from '../shell/sound.js';

export function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function mix(arr, seed) {
  const a = [...arr];
  let h = hash(String(seed)) || 1;
  for (let i = a.length - 1; i > 0; i--) {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    const j = (h >>> 0) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function canonical(text, vowels = true) {
  const s = text
    .normalize('NFKC')
    .replace(/[\u200b-\u200f\u0640\u061c]/gu, '')
    .replace(/[^\p{Letter}\p{Number}\p{Mark}\s]/gu, ' ')
    .trim()
    .replace(/\s+/gu, ' ');
  return vowels ? s : s.replace(/[\u064b-\u0652\u0670]/gu, '');
}
export function compareWritten(answer, model) {
  if (!canonical(answer)) return 'empty';
  if (canonical(answer) === canonical(model)) return 'exact';
  if (canonical(answer, false) === canonical(model, false)) return 'letters';
  return 'different';
}
export const groups = [
  'Oasis',
  'Library',
  'Marketplace',
  'Farmland',
  'Camp',
  'Mountain',
  'Coast',
  'Palace',
  'Roads beyond',
  'Letters from afar',
];
const speakers = {
  sabah: 'Mum',
  hadhaKhubz: 'Fatima',
  maadha: 'Fatima',
  salam: 'Fatima',
  tariqTrial: 'Shaykh Tariq',
};
const byText = new Map();
export const shelves = [];
export const rows = [];
export const cards = new Map();
const wordsUsed = new Set();
function add(group, title, id, language, kind = 'passage') {
  const book = { group, title, id, kind, items: [], voiced: 0 };
  const local = new Set();
  for (const [source, o] of Object.entries(language)) {
    if (!o.ar?.trim() || !o.en?.trim()) continue;
    // The old distance take is held for review (RETURN 14, REV-011).
    // Keep the bookmark and the learner's history on the same card.
    const ar = source === 'dpNoDistance' ? 'لَا تُوجَدُ مَسَافَةٌ مُسَجَّلَةٌ.' : o.ar.trim();
    const key = canonical(ar);
    if (!key || local.has(key)) continue;
    local.add(key);
    const clip = voiceFor(
      source,
      ar,
      kind === 'greeting' ? speakers[source] || 'Player' : undefined
    );
    let c = byText.get(key);
    if (!c) {
      const uid = hash(canonical(o.ar)).toString(36);
      if (cards.has(uid)) throw Error('Duplicate paper key for ' + source);
      c = {
        uid,
        ar,
        en: o.en.trim(),
        tr: o.tr,
        kind,
        source,
        book: id,
        length: ar.split(/\s+/u).length,
      };
      byText.set(key, c);
      cards.set(uid, c);
      rows.push(c);
    }
    if (clip && !c.voice) {
      c.voice = { id: source, ar, speaker: clip.speaker };
    }
    book.items.push(c);
    if (kind === 'word') wordsUsed.add(source);
  }
  if (book.items.length) shelves.push(book);
}
const addWords = (group, title, id, list) =>
  add(group, title, id, Object.fromEntries(list.map((w) => [w, WORDS[w]])), 'word');
for (let i = 0; i < groups.length; i++) {
  const group = groups[i];
  if (WORLDS[i]) {
    for (const district of WORLDS[i].districts) {
      const trial = Object.values(NATIVE_TRIALS).find((t) => t.fact === district.fact);
      if (!trial) continue;
      addWords(
        group,
        district.en + ' · word tray',
        district.id === 'village' ? 'village' : 'words_' + district.id,
        trial.words
      );
    }
    if (i === 0) add(group, 'Your first morning', 'greetings', PHRASES, 'greeting');
  }
  for (const [g, n, k, lines] of papers) if (g === group) add(g, n, k, lines);
}
const rest = Object.keys(WORDS).filter((w) => !wordsUsed.has(w));
if (rest.length) addWords(groups[8], 'More words from the road', 'road_words', rest);
for (const b of shelves) b.voiced = b.items.filter((r) => r.voice).length;
export const byId = new Map(shelves.map((b) => [b.id, b]));
export const voiced = rows.filter((c) => c.voice);
export const forMode = (book, mode) =>
  mode === 'listen' ? book.items.filter((c) => c.voice) : book.items;
export const initialBook = (pref, placeId) => {
  if (pref?.topic && byId.has(pref.topic)) return pref.topic;
  const district = WORLDS.flatMap((w) => w.districts).find((d) => d.places.includes(placeId));
  return district && byId.has('words_' + district.id) ? 'words_' + district.id : 'village';
};
const clean = (s) =>
  canonical(s)
    .toLowerCase()
    .replace(/^(a|an|the) /, '');
export function contrast(card, book, seed) {
  const unique = new Set([clean(card.en)]);
  const options = [card];
  const pick = (list) => {
    for (const r of mix(list, seed)) {
      if (options.length >= 3) return;
      if (
        r.uid === card.uid ||
        unique.has(clean(r.en)) ||
        canonical(r.ar, false) === canonical(card.ar, false)
      )
        continue;
      options.push(r);
      unique.add(clean(r.en));
    }
  };
  pick(book.items.filter((r) => Math.abs(r.length - card.length) <= 2));
  pick(book.items);
  if (options.length < 3) pick(rows.filter((r) => r.kind === card.kind));
  return mix(options, seed + 'answers');
}
// Arabic order is preserved. A duplicate word has its own tile identity.
export function tiles(card, seed) {
  const words = card.ar.split(/\s+/u);
  const pieces =
    words.length > 1 ? words : Array.from(card.ar.matchAll(/[\p{L}][\p{M}]*/gu), (m) => m[0]);
  const rack = mix(
    pieces.map((text, i) => ({ text, i })),
    seed
  );
  if (rack.every(({ text }, i) => text === pieces[i]) && rack.length > 1) rack.push(rack.shift());
  return { rack, join: words.length > 1 ? ' ' : '' };
}
export function nextUnseen(book, mode, seen, start = 0) {
  const list = forMode(book, mode);
  for (let i = 0; i < list.length; i++) {
    const index = (i + start) % list.length;
    if (!Object.hasOwn(seen, mode[0] + list[index].uid)) return index;
  }
  return -1;
}
