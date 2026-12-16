// Checks every Arabic string the rebuilt game (/play) can show. No network.
//   node scripts/revamp/check-arabic.mjs          prints the findings, exits 1 on a hard failure
//   node scripts/revamp/check-arabic.mjs --json   the same findings as JSON
// The same logic runs in src/revamp/__tests__/arabic.test.js.
//
// Where the Arabic comes from:
//   the word list WORDS (src/data/opening/learning.js), PHRASES (experiments/five/shared/data.js), the Souk
//   price lines (src/data/oasis/soukMarket.js), the Spring route lines (src/data/oasis/springRoute.js),
//   Ibrahim's verse notebook (src/data/oasis/scholarsQuran.js), every Arabic string literal written in
//   src/revamp (names in `whoAr`, P('Name', '...'), villager('Name', '...'), option text), and the place
//   names (`labelAr`) in public/revamp/places/<id>/place.json, traced back to scripts/revamp/places/*.py.
//   Data strings are traced to the file and line that writes them by searching the data files' literals.
//
// (a) Harakat. A word is split into letters, each with the marks written after it. Marks that count:
//   fathatan, dammatan, kasratan, fatha, damma, kasra, shadda, sukun (U+064B to U+0652) and the dagger
//   alif (U+0670). A letter may legitimately carry no mark when it is:
//     1. plain alif ا (long vowel, the alif of al-, a hamzat al-wasl written plainly, the silent alif
//        after the plural waw, the seat of tanwin fath), alif wasla ٱ, alif madda آ (its madda is its mark),
//        or alif maqsura ى;
//     2. waw و straight after a letter with damma, or ya ي straight after a letter with kasra (madd);
//     3. the lam of al- before a sun letter: a bare ل after the article's alif (at the start of the word,
//        or after one prefix letter و ف ب ك ل), or the second lam of لِل, when the next letter has shadda;
//     4. the last letter of a word (the pausal reading names are written in, as in خَدِيجَة). Words outside
//        names and place names whose last letter is bare are still listed (BARE ENDING, informational),
//        because the word list otherwise writes every ending.
//   Every other letter "needs" a mark. A word with no mark at all is UNMARKED (hard failure). A word where
//   more than half of the letters that need a mark are bare is MOSTLY BARE (reported, not failed). A word
//   with at least one bare letter that needs a mark is PARTLY BARE (listed for the native speaker only).
//   Verse text is Uthmani script and is checked only against the Quran file, never by these rules.
//   Single letters shown on their own (letter lessons, the letter-name table) are not words and are skipped.
//   Marks in impossible places are also reported (never failed): a mark with no letter, the same mark twice,
//   two vowels or a vowel and sukun on one letter, tanwin before the end of a word, shadda or sukun on the
//   first letter, sukun on a long alif, no fatha before ة, ى after a kasra, two sukuns in a row inside a
//   word, and tanwin on a word that starts with al-. Words with the same letters but different marks
//   (endings aside) are listed too, so a native speaker can confirm they are really different words.
// (b) Mechanical faults in an Arabic string: Latin letters, tatweel ـ, doubled spaces, space at either end,
//   tabs or new lines, invisible direction or zero-width characters, Persian look-alike letters (ی ک ە ہ)
//   or Persian digits, Latin , ; ? instead of ، ؛ ؟, a string that starts with end punctuation (typed in
//   the wrong direction), and a space before punctuation.
//   A string is Arabic when it has more Arabic letters than Latin ones; an English line that quotes an
//   Arabic letter (Hani's hamza seats) is left alone.
// (c) Verses. Every item with a surah and ayah must equal asset-library/data/quran/quran-uthmani.txt for that
//   surah and ayah, character for character, marks included (a fragment must be exactly a run of whole words
//   of that verse); its highlighted token must appear in it. The file writes the basmala before verse 1 of
//   every surah but 1 and 9; it is not part of that verse and is taken off before comparing. Every
//   other string is also searched for in the Quran (marks and spelling variants ignored): three or more words
//   anywhere in a verse, two words as a whole verse, and any string using Quran-only marks (ٱ and the small
//   Uthmani signs) is listed whether found or not, so a verse shown without a reference is caught. Source
//   lines that mention a surah, ayah or verse are listed too.
// (d) Every word id used by a trial (src/data/oasis/districtTrials.js) or by a thing to look at in a built
//   place must exist in WORDS with a non-empty `ar` and `tr`.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
export const QURAN_FILE = path.join(ROOT, 'asset-library/data/quran/quran-uthmani.txt');

const AR_LETTER = /[\u0621-\u063A\u0641-\u064A\u066E-\u066F\u0671-\u06D3\u06D5\u06EE-\u06EF\u06FA-\u06FF]/;
const AR_LETTER_G = new RegExp(AR_LETTER.source, 'g');
const MARK = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
const HARAKA = /[\u064B-\u0652\u0670]/;
const TANWIN = /[\u064B-\u064D]/;
const SHORT_VOWEL = /[\u064E-\u0650]/;
const LATIN_G = /[A-Za-z]/g;
const SELF_MARKED = new Set(['ا', 'ٱ', 'آ', 'ى']);
const PREFIX = new Set(['و', 'ف', 'ب', 'ك', 'ل']);

// ---------- reading source files ----------

// The string literals in a JS or JSON source, with the line each starts on and the text before it on that line.
export function jsLiterals(src) {
  const out = [];
  let i = 0, line = 1, lineStart = 0, prev = '';
  const n = src.length;
  const unescape = (raw) => raw.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)/gs, (m, e) => {
    if (e[0] === 'u') return String.fromCodePoint(parseInt(e[1] === '{' ? e.slice(2, -1) : e.slice(1), 16));
    if (e[0] === 'x') return String.fromCharCode(parseInt(e.slice(1), 16));
    return { n: '\n', t: '\t', r: '\r', '\n': '' }[e] ?? e;
  });
  while (i < n) {
    const c = src[i];
    if (c === '\n') { line++; lineStart = i + 1; i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); const end = e < 0 ? n : e + 2; for (let k = i; k < end; k++) if (src[k] === '\n') { line++; lineStart = k + 1; } i = end; continue; }
    if (c === '/' && (prev === '' || '(,=:[!&|?{};+-*%<>~^'.includes(prev))) {
      let k = i + 1, cls = false;
      while (k < n && src[k] !== '\n') { if (src[k] === '\\') { k += 2; continue; } if (src[k] === '[') cls = true; else if (src[k] === ']') cls = false; else if (src[k] === '/' && !cls) break; k++; }
      i = k + 1; prev = '/'; continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      const startLine = line, before = src.slice(lineStart, i);
      let k = i + 1, raw = '';
      while (k < n && src[k] !== c) {
        if (src[k] === '\\') { raw += src.slice(k, k + 2); if (src[k + 1] === '\n') { line++; lineStart = k + 2; } k += 2; continue; }
        if (c === '`' && src[k] === '$' && src[k + 1] === '{') {
          let depth = 1; k += 2;
          while (k < n && depth) { if (src[k] === '{') depth++; else if (src[k] === '}') depth--; if (src[k] === '\n') { line++; lineStart = k + 1; } k++; }
          raw += '\u2026'; continue;
        }
        if (src[k] === '\n') { if (c !== '`') break; line++; lineStart = k + 1; }
        raw += src[k]; k++;
      }
      out.push({ value: unescape(raw), line: startLine, before, template: c === '`' && raw.includes('\u2026') });
      i = k + 1; prev = 'x'; continue;
    }
    if (!/\s/.test(c)) prev = c;
    i++;
  }
  return out;
}

// Python string literals on one line (enough to find where a place name is written).
function pyLiterals(src) {
  const out = [];
  src.split('\n').forEach((text, k) => {
    const code = text.replace(/^\s*#.*$/, '');
    for (const m of code.matchAll(/'([^'\n]*)'|"([^"\n]*)"/g)) out.push({ value: m[1] ?? m[2], line: k + 1, before: code.slice(0, m.index) });
  });
  return out;
}

function walk(dir, exts, skip = []) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (skip.some((s) => p.includes(s))) continue;
    if (e.isDirectory()) files.push(...walk(p, exts, skip));
    else if (exts.some((x) => e.name.endsWith(x))) files.push(p);
  }
  return files;
}

const hasArabic = (s) => AR_LETTER.test(s);
const arabicCount = (s) => (s.match(AR_LETTER_G) || []).length;
const latinCount = (s) => (s.match(LATIN_G) || []).length;
export const isArabicString = (s) => hasArabic(s) && arabicCount(s) > latinCount(s);
const isSingleLetter = (s) => { const t = s.replace(/[\s\u0640]/g, '').replace(new RegExp(MARK.source, 'g'), ''); return t.length === 1 && AR_LETTER.test(t); };

// Bilingual manuscripts store the player line separately from its translation.
// Check each Arabic field as displayed, keeping exact source line numbers and
// preserving accidental spaces or Latin letters inside the Arabic itself.
export function displayedLiterals(src, file) {
  const out = [];
  const paired = /(?:^|[/\\])(?:reading[/\\]cases|evenings[/\\]tales|letters[/\\]mail|thread)(?:[/\\])/.test(file);
  for (const lit of jsLiterals(src)) {
    if (!hasArabic(lit.value)) continue;
    if (!paired || !lit.value.includes('|')) {
      out.push(lit);
      continue;
    }
    lit.value.split('\n').forEach((row, index) => {
      for (const value of row.split(/[|~]/u))
        if (hasArabic(value)) out.push({ ...lit, value, line: lit.line + index });
    });
  }
  return out;
}

// Every Arabic literal in the data files, so a value from WORDS or PHRASES can be traced to file and line.
function literalIndex() {
  const index = new Map();
  const files = [...walk(path.join(ROOT, 'src/data/oasis'), ['.js', '.json'], ['__tests__']), ...walk(path.join(ROOT, 'src/data/opening'), ['.js'], ['__tests__']),
    ...walk(path.join(ROOT, 'experiments/five/shared'), ['.js']),
    ...walk(path.join(ROOT, 'docs/complete-game'), ['Lexicon.json', 'Words.json'])];
  for (const f of files) {
    const src = fs.readFileSync(f, 'utf8');
    if (!hasArabic(src)) continue;
    const lines = src.split('\n');
    for (const lit of jsLiterals(src)) {
      if (!hasArabic(lit.value)) continue;
      const list = index.get(lit.value) || [];
      list.push({ file: rel(f), line: lit.line, text: lines[lit.line - 1] || '' });
      index.set(lit.value, list);
    }
  }
  return index;
}

// ---------- worlds ----------

const STORY_WORLD = {
  opening: 'Oasis', groves: 'Oasis', spring: 'Oasis', souk: 'Oasis', scholars: 'Oasis', caravan: 'Oasis',
  library: 'Library', binders: 'Library', catalogue: 'Library', script: 'Library', observatory: 'Library', archives: 'Library',
  marketplace: 'Marketplace', farmland: 'Farmland', camp: 'Camp', mountain: 'Mountain', coast: 'Coast', palace: 'Palace',
};
const BUILDER_WORLD = {
  market_world: 'Marketplace', farm_world: 'Farmland', camp_world: 'Camp', mountain_world: 'Mountain', coast_world: 'Coast', palace_world: 'Palace',
  library_court: 'Library', library_rooms: 'Library', binders_yard: 'Library', binders_rooms: 'Library', catalogue_hall: 'Library',
  script_court: 'Library', script_rooms: 'Library', observatory: 'Library', archives: 'Library',
};
export const WORLD_ORDER = ['Oasis', 'Library', 'Marketplace', 'Farmland', 'Camp', 'Mountain', 'Coast', 'Palace', 'Shared', 'Not used by any trial or place'];

// ---------- collecting ----------

export async function collect() {
  const { WORDS } = await import(pathToFileURL(path.join(ROOT, 'src/data/opening/learning.js')).href);
  const { PHRASES } = await import(pathToFileURL(path.join(ROOT, 'experiments/five/shared/data.js')).href);
  const { NATIVE_TRIALS } = await import(pathToFileURL(path.join(ROOT, 'src/data/oasis/districtTrials.js')).href);
  const { MARKET_LINES } = await import(pathToFileURL(path.join(ROOT, 'src/data/oasis/soukMarket.js')).href);
  const { SPRING_ROUTE_LINES } = await import(pathToFileURL(path.join(ROOT, 'src/data/oasis/springRoute.js')).href);
  const { SCHOLARS_QURAN, QURAN_SOURCE_SHA256 } = await import(pathToFileURL(path.join(ROOT, 'src/data/oasis/scholarsQuran.js')).href);
  const { BUILT_PLACES } = await import(pathToFileURL(path.join(ROOT, 'src/revamp/places.js')).href);
  const { OASIS_AND_LIBRARY, WORLDS } = await import(pathToFileURL(path.join(ROOT, 'scripts/revamp/worlds.mjs')).href);

  const index = literalIndex();
  const locate = (text, id, preferFile) => {
    const hits = index.get(text) || [];
    const named = (h) => id && new RegExp(`(^|[^A-Za-z0-9_])${id}([^A-Za-z0-9_]|$)`).test(h.text);
    const best = hits.find((h) => h.file === preferFile && named(h)) || hits.find((h) => h.file === preferFile) || hits.find(named) || hits[0];
    return best ? `${best.file}:${best.line}` : null;
  };

  // which world each trial, place and word belongs to
  const trialWorld = {};
  OASIS_AND_LIBRARY.forEach((t, k) => { trialWorld[t] = k < OASIS_AND_LIBRARY.indexOf('libraryEntrance') ? 'Oasis' : 'Library'; });
  const worldName = { market: 'Marketplace', farm: 'Farmland', camp: 'Camp', mountain: 'Mountain', coast: 'Coast', palace: 'Palace' };
  for (const [w, def] of Object.entries(WORLDS)) for (const t of def.trials) trialWorld[t] = worldName[w];
  const trialOrder = [...OASIS_AND_LIBRARY, ...Object.values(WORLDS).flatMap((d) => d.trials)];

  const pyFiles = walk(path.join(ROOT, 'scripts/revamp/places'), ['.py']);
  const pyLits = pyFiles.flatMap((f) => pyLiterals(fs.readFileSync(f, 'utf8')).map((l) => ({ ...l, file: f })));
  const places = BUILT_PLACES.map((id) => {
    const file = path.join(ROOT, 'public/revamp/places', id, 'place.json');
    return { id, file, json: JSON.parse(fs.readFileSync(file, 'utf8')) };
  });
  const placeWorld = {};
  for (const p of places) {
    const lit = p.json.labelAr && pyLits.find((l) => l.value === p.json.labelAr && (l.before.includes(`'${p.id}'`) || l.before.includes(`"${p.id}"`)))
      || (p.json.labelAr && pyLits.find((l) => l.value === p.json.labelAr));
    p.builder = lit ? `${rel(lit.file)}:${lit.line}` : null;
    const fromList = Object.entries(WORLDS).find(([, d]) => d.places.includes(p.id) || d.enter?.includes(p.id));
    placeWorld[p.id] = fromList ? worldName[fromList[0]] : lit ? (BUILDER_WORLD[path.basename(lit.file, '.py')] || 'Oasis') : 'Oasis';
  }
  const wordWorld = {};
  for (const t of trialOrder) for (const w of NATIVE_TRIALS[t]?.words || []) wordWorld[w] ??= trialWorld[t];
  for (const p of places) for (const l of p.json.looks || []) if (l.word) wordWorld[l.word] ??= placeWorld[p.id];

  const items = [];
  const add = (item) => { if (item.text && hasArabic(item.text)) items.push(item); };

  for (const [id, w] of Object.entries(WORDS)) {
    add({ source: 'WORDS', kind: 'word', id, text: w.ar, where: locate(w.ar, id) || (w.source && !w.source.startsWith('asset-library') ? w.source : 'src/data/opening/learning.js (WORDS)'), world: wordWorld[id] || 'Not used by any trial or place' });
  }
  const PH = 'experiments/five/shared/data.js', SM = 'src/data/oasis/soukMarket.js', SR = 'src/data/oasis/springRoute.js', SQ = 'src/data/oasis/scholarsQuran.js';
  for (const [id, p] of Object.entries(PHRASES)) add({ source: 'PHRASES', kind: 'phrase', id, text: p.ar, where: locate(p.ar, id, PH) || PH, world: 'Oasis' });
  for (const [id, p] of Object.entries(MARKET_LINES)) add({ source: 'MARKET_LINES', kind: 'line', id, text: p.ar, where: locate(p.ar, id, SM) || `${SM} (MARKET_LINES.${id}, built from parts)`, world: 'Oasis' });
  for (const [id, p] of Object.entries(SPRING_ROUTE_LINES)) add({ source: 'SPRING_ROUTE_LINES', kind: 'line', id, text: p.ar, where: locate(p.ar, id, SR) || SR, world: 'Oasis' });
  for (const v of SCHOLARS_QURAN) add({ source: 'SCHOLARS_QURAN', kind: 'verse', id: v.word, text: v.text, token: v.token, surah: v.surah, ayah: v.ayah, sourceRef: v.source, where: locate(v.text, null, SQ) || SQ, world: 'Oasis' });

  // literals written straight into the rebuilt game's code
  const sourceRefs = [];
  for (const f of walk(path.join(ROOT, 'src/revamp'), ['.js', '.jsx'], ['__tests__'])) {
    // Player-typed samples deliberately contain bare or incorrect answers.
    // Co-located tests have the same status as files in __tests__.
    if (/\.(?:test|spec)\.jsx?$/.test(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const base = path.basename(f).replace(/\.jsx?$/, '');
    const world = f.includes(`${path.sep}story${path.sep}`) ? (STORY_WORLD[base] || 'Shared') : 'Shared';
    const lines = src.split('\n');
    lines.forEach((text, k) => {
      if (/\b(surah|sura|ayah|ayat|verses?)\b|سُورَة|سورة|آيَة|آية/i.test(text)) sourceRefs.push({ where: `${rel(f)}:${k + 1}`, text: text.trim().slice(0, 160), world });
    });
    for (const lit of displayedLiterals(src, f)) {
      const field = (lit.before.match(/([A-Za-z_$][\w$]*)\s*:\s*$/) || [])[1];
      const person = (lit.before.match(/(?:\bP|villager)\(\s*['"]([^'"]+)['"]\s*,\s*$/) || [])[1];
      // a verse written into story code: a surah and ayah number next to the Arabic
      const near = lines.slice(Math.max(0, lit.line - 2), lit.line + 2).join(' ');
      const surah = (near.match(/\bsurah['"]?\s*:\s*(\d+)/i) || [])[1], ayah = (near.match(/\bayah['"]?\s*:\s*(\d+)/i) || [])[1];
      const kind = surah && ayah ? 'verse' : person || field === 'whoAr' ? 'name' : field === 'ar' ? 'option' : 'text';
      add({ source: 'code', kind, id: person || field || null, text: lit.value, where: `${rel(f)}:${lit.line}`, world, template: lit.template,
        ...(kind === 'verse' ? { surah: +surah, ayah: +ayah } : {}) });
    }
    // Arabic written as JSX text, between tags
    if (f.endsWith('.jsx')) lines.forEach((text, k) => {
      for (const m of text.matchAll(/>([^<>{}]+)</g)) if (hasArabic(m[1])) add({ source: 'code', kind: 'text', id: 'jsx', text: m[1].trim(), where: `${rel(f)}:${k + 1}`, world });
    });
  }

  for (const p of places) {
    if (!p.json.labelAr) continue;
    add({ source: 'place', kind: 'label', id: p.id, text: p.json.labelAr, where: p.builder || rel(p.file), placeFile: rel(p.file), world: placeWorld[p.id] });
  }

  const lookWords = places.flatMap((p) => (p.json.looks || []).filter((l) => l.word).map((l) => ({ word: l.word, place: p.id, name: l.name })));
  return { WORDS, NATIVE_TRIALS, items, sourceRefs, lookWords, places, QURAN_SOURCE_SHA256 };
}

// ---------- (a) harakat ----------

export function splitLetters(word) {
  const letters = [];
  let orphanMarks = 0;
  for (const ch of word) {
    if (AR_LETTER.test(ch)) letters.push({ base: ch, marks: '' });
    else if (MARK.test(ch)) { if (letters.length) letters[letters.length - 1].marks += ch; else orphanMarks++; }
  }
  return { letters, orphanMarks };
}

function isSunLam(letters, i) {
  const next = letters[i + 1];
  if (!next || !next.marks.includes('\u0651')) return false;
  const p = letters[i - 1];
  if (p && (p.base === 'ا' || p.base === 'ٱ') && (i === 1 || (i === 2 && PREFIX.has(letters[0].base)))) return true;
  if (p && p.base === 'ل' && (i === 1 || (i === 2 && PREFIX.has(letters[0].base)))) return true; // لِل: the article's alif is dropped
  return false;
}

export function exempt(letters, i, { pausal = true } = {}) {
  const c = letters[i], p = letters[i - 1];
  if (SELF_MARKED.has(c.base)) return true;
  if (c.base === 'و' && p && p.marks.includes('\u064F')) return true;
  if (c.base === 'ي' && p && p.marks.includes('\u0650')) return true;
  if (c.base === 'ل' && isSunLam(letters, i)) return true;
  return pausal && i === letters.length - 1;
}

export const arabicWords = (text) => text.split(/[^\u0621-\u065F\u0670-\u06FF\u0640]+/).filter((w) => AR_LETTER.test(w));

export function harakatOf(word) {
  const { letters } = splitLetters(word);
  const marked = letters.some((l) => HARAKA.test(l.marks));
  const need = letters.map((l, i) => (!exempt(letters, i) ? i : -1)).filter((i) => i >= 0);
  const bare = need.filter((i) => !HARAKA.test(letters[i].marks));
  const status = !marked ? 'unmarked' : bare.length * 2 > need.length ? 'mostly-bare' : bare.length ? 'partly-bare' : 'ok';
  return { status, letters: letters.length, need: need.length, bare: bare.map((i) => letters[i].base) };
}

// Marks in places Arabic does not allow (reported with (a), never failed).
export function placementFaults(word) {
  const faults = [];
  const { letters, orphanMarks } = splitLetters(word);
  if (orphanMarks) faults.push('a mark with no letter before it');
  const last = letters.length - 1;
  const article = /^[وفبكل]?[اٱ]ل/.test(letters.map((l) => l.base).join('')) && !/[\u064E-\u0650]/.test((letters.find((l) => 'اٱ'.includes(l.base)) || {}).marks || '');
  letters.forEach((l, i) => {
    const marks = [...l.marks];
    if (marks.some((m, k) => marks.indexOf(m) !== k)) faults.push('the same mark twice on one letter');
    if (marks.filter((m) => SHORT_VOWEL.test(m) || TANWIN.test(m)).length > 1) faults.push('two vowels on one letter');
    if (/\u0652/.test(l.marks) && /[\u064B-\u0650]/.test(l.marks)) faults.push('sukun and a vowel on one letter');
    const rest = letters.slice(i + 1).map((x) => x.base).join('');
    if (TANWIN.test(l.marks) && rest && !/^[اى]$/.test(rest)) faults.push('tanwin before the end of the word');
    if (i === 0 && /\u0651/.test(l.marks)) faults.push('shadda on the first letter');
    if (i === 0 && /\u0652/.test(l.marks)) faults.push('sukun on the first letter');
    if ((l.base === 'ا' || l.base === 'ى') && /\u0652/.test(l.marks)) faults.push('sukun on a long alif');
    if (l.base === 'ة' && i > 0 && !['ا', 'آ'].includes(letters[i - 1].base) && !/\u064E/.test(letters[i - 1].marks)) faults.push('no fatha before ة');
    if (l.base === 'ى' && i > 0 && /\u0650/.test(letters[i - 1].marks)) faults.push('ى after a kasra (probably ي)');
    if (i > 0 && i < last && /\u0652/.test(l.marks) && /\u0652/.test(letters[i - 1].marks)) faults.push('two sukuns in a row');
  });
  if (article && TANWIN.test(letters[last]?.marks || '')) faults.push('tanwin on a word with al-');
  return [...new Set(faults)];
}

export function checkHarakat(items) {
  const out = { unmarked: [], mostlyBare: [], partlyBare: [], placement: [], bareEndings: [] };
  for (const it of items) {
    if (it.kind === 'verse' || isSingleLetter(it.text) || !isArabicString(it.text)) continue;
    for (const w of arabicWords(it.text)) {
      if (isSingleLetter(w) && !it.text.trim().includes(' ')) continue;
      const h = harakatOf(w);
      const row = { ...pick(it), word: w, bare: h.bare.join(' ') };
      if (h.status === 'unmarked') out.unmarked.push(row);
      else if (h.status === 'mostly-bare') out.mostlyBare.push(row);
      else if (h.status === 'partly-bare') out.partlyBare.push(row);
      const faults = h.status === 'unmarked' ? [] : placementFaults(w);
      if (faults.length) out.placement.push({ ...pick(it), word: w, faults });
      const { letters } = splitLetters(w), end = letters.length - 1;
      if (it.kind !== 'name' && it.kind !== 'label' && end > 0 && !HARAKA.test(letters[end].marks) && !exempt(letters, end, { pausal: false })) {
        out.bareEndings.push({ ...pick(it), word: w });
      }
    }
  }
  return out;
}

const pick = (it) => ({ world: it.world, where: it.where, kind: it.kind, id: it.id, text: it.text });

// The same letters written with different marks (the ending of the word aside), for a native speaker to
// confirm they really are different words. Informational only.
export function checkVariants(items) {
  const groups = new Map();
  for (const it of items) {
    if (it.kind === 'verse' || !isArabicString(it.text)) continue;
    for (const w of arabicWords(it.text)) {
      const { letters } = splitLetters(w);
      if (letters.length < 2) continue;
      const letterKey = letters.map((l) => l.base).join('');
      const stem = letters.slice(0, -1).map((l) => l.base + [...l.marks].sort().join('')).join('') + letters[letters.length - 1].base;
      const forms = groups.get(letterKey) || new Map();
      if (!forms.has(stem)) forms.set(stem, { word: w, ...pick(it) });
      groups.set(letterKey, forms);
    }
  }
  return [...groups].filter(([, forms]) => forms.size > 1).map(([letters, forms]) => ({ letters, forms: [...forms.values()] }));
}

// ---------- (b) mechanical ----------

export function mechanicalFaults(text, { verse = false } = {}) {
  const faults = [];
  if (!isArabicString(text)) return faults;
  if (latinCount(text)) faults.push(`Latin letters (${[...new Set(text.match(LATIN_G))].join('')})`);
  if (!verse && text.includes('\u0640')) faults.push('tatweel ـ');
  if (/ {2,}/.test(text)) faults.push('doubled space');
  if (/^\s|\s$/.test(text)) faults.push('space at the start or end');
  if (/[\t\n\r]/.test(text)) faults.push('tab or new line');
  if (/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF\u061C]/.test(text)) faults.push('invisible direction or zero-width character');
  if (/[\u06CC\u06A9\u06D5\u06C1\u06C0\u06BE]/.test(text)) faults.push('Persian look-alike letter');
  if (/[\u06F0-\u06F9]/.test(text)) faults.push('Persian digits');
  if (/[,;?]/.test(text)) faults.push('Latin , ; or ? (use ، ؛ ؟)');
  if (/^\s*[.،؟!؛:,?;]/.test(text)) faults.push('starts with end punctuation (wrong direction)');
  if (/\s[.،؟!؛:,?;]/.test(text)) faults.push('space before punctuation');
  return [...new Set(faults)];
}

export function checkMechanical(items) {
  const out = [];
  for (const it of items) {
    const faults = mechanicalFaults(it.text, { verse: it.kind === 'verse' });
    if (faults.length) out.push({ ...pick(it), faults });
  }
  return out;
}

// ---------- (c) verses ----------

// The file writes the basmala at the start of verse 1 of every surah but 1 and 9. It is not part of that
// verse, so it is taken off (and kept aside, to explain a verse shown with it).
export function readQuran(file = QURAN_FILE) {
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file);
  const lines = new Map();
  for (const line of raw.toString('utf8').split('\n')) {
    const m = line.match(/^(\d+)\|(\d+)\|(.*)$/);
    if (m) lines.set(`${+m[1]}:${+m[2]}`, m[3].replace(/\r$/, ''));
  }
  const basmala = lines.get('1:1');
  const verses = new Map(), withBasmala = new Map();
  for (const [ref, text] of lines) {
    const [surah, ayah] = ref.split(':').map(Number);
    if (basmala && ayah === 1 && surah !== 1 && surah !== 9 && text.startsWith(`${basmala} `)) {
      verses.set(ref, text.slice(basmala.length + 1));
      withBasmala.set(ref, text);
    } else verses.set(ref, text);
  }
  return { verses, withBasmala, sha256: crypto.createHash('sha256').update(raw).digest('hex') };
}

// For finding verse text written in ordinary spelling: marks, long vowels and hamza seats are dropped.
export const normaliseForSearch = (s) => s
  .replace(/[ٱأإآ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه')
  .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640اىيء]/g, '')
  .replace(/[^\u0621-\u064A ]+/g, ' ').replace(/\s+/g, ' ').trim();

export function checkVerses(items, quran, sourceRefs = [], expectedSha = null) {
  const verses = [], unreferenced = [];
  if (!quran) return { available: false, verses, unreferenced, sourceRefs, shaMatches: null };
  for (const it of items.filter((x) => x.kind === 'verse')) {
    const ref = `${it.surah}:${it.ayah}`;
    const exact = Number.isInteger(it.surah) && Number.isInteger(it.ayah) ? quran.verses.get(ref) : undefined;
    const problems = [];
    // a fragment counts when it is exactly a run of whole words of the verse it names
    const fragment = exact !== undefined && it.text !== exact && ` ${exact} `.includes(` ${it.text} `);
    if (exact === undefined) problems.push(it.surah == null || it.ayah == null ? 'no reference' : 'reference not in the Quran file');
    else if (it.text === quran.withBasmala?.get(ref)) problems.push(`includes the basmala the file writes before ${ref}; the verse starts after it`);
    else if (it.text !== exact && !fragment) {
      const a = [...it.text], b = [...exact], k = a.findIndex((ch, j) => ch !== b[j]);
      problems.push(`text differs from ${ref} (first difference at character ${k < 0 ? Math.min(a.length, b.length) : k})`);
    }
    if (it.token && !it.text.includes(it.token)) problems.push(`highlighted word ${it.token} is not in the verse`);
    if (it.sourceRef && !it.sourceRef.endsWith(`${it.surah}|${it.ayah}`)) problems.push(`source note says ${it.sourceRef}`);
    verses.push({ ...pick(it), ref, match: problems.length === 0, fragment, problems, expected: exact });
  }
  const norm = [...quran.verses].map(([ref, t]) => [ref, ` ${normaliseForSearch(t)} `]);
  for (const it of items.filter((x) => x.kind !== 'verse')) {
    const n = normaliseForSearch(it.text), size = n ? n.split(' ').length : 0;
    // A single keyboard key or isolated letter is not a verse fragment.
    if (isSingleLetter(it.text)) continue;
    const uthmani = /[\u0671\u06D6-\u06ED]/.test(it.text);
    // three words or more: anywhere in a verse; two words: a whole verse; any Quran-only mark: anywhere
    const refs = size < 2 && !uthmani ? [] : norm.filter(([, t]) => (size >= 3 || uthmani ? t.includes(` ${n} `) : t === ` ${n} `)).map(([r]) => r);
    if (refs.length || uthmani) unreferenced.push({ ...pick(it), refs: refs.slice(0, 5), uthmani });
  }
  return { available: true, verses, unreferenced, sourceRefs, shaMatches: expectedSha ? expectedSha === quran.sha256 : null };
}

// ---------- (d) trial words ----------

export function checkTrialWords(WORDS, NATIVE_TRIALS, lookWords = []) {
  const gaps = [];
  for (const [trial, def] of Object.entries(NATIVE_TRIALS)) {
    for (const w of def?.words || []) {
      const word = WORDS[w];
      const problem = !word ? 'not in WORDS' : !String(word.ar || '').trim() ? 'empty ar' : !String(word.tr || '').trim() ? 'empty tr' : null;
      if (problem) gaps.push({ trial, word: w, problem });
    }
  }
  for (const l of lookWords) {
    const word = WORDS[l.word];
    const problem = !word ? 'not in WORDS' : !String(word.ar || '').trim() ? 'empty ar' : !String(word.tr || '').trim() ? 'empty tr' : null;
    if (problem) gaps.push({ place: l.place, look: l.name, word: l.word, problem });
  }
  return gaps;
}

// ---------- everything ----------

export async function runArabicCheck() {
  const data = await collect();
  const quran = readQuran();
  return {
    counts: { strings: data.items.length, words: data.items.filter((i) => i.kind === 'word').length },
    harakat: checkHarakat(data.items),
    variants: checkVariants(data.items),
    mechanical: checkMechanical(data.items),
    verses: checkVerses(data.items, quran, data.sourceRefs, data.QURAN_SOURCE_SHA256),
    trialGaps: checkTrialWords(data.WORDS, data.NATIVE_TRIALS, data.lookWords),
    missingLabels: data.places.filter((p) => !p.json.labelAr).map((p) => p.id),
    staleLabels: data.places.filter((p) => p.json.labelAr && !p.builder).map((p) => p.id),
  };
}

function printReport(r) {
  const line = (s = '') => process.stdout.write(`${s}\n`);
  const row = (x) => `  ${x.where}  ${x.id ? `[${x.id}] ` : ''}${x.word && x.word !== x.text ? `${x.word}  in  ` : ''}${x.text}`;
  line(`Arabic strings checked: ${r.counts.strings} (${r.counts.words} from WORDS)`);
  line(`\n(a) harakat: ${r.harakat.unmarked.length} unmarked words (fail), ${r.harakat.mostlyBare.length} mostly bare, ${r.harakat.partlyBare.length} partly bare`);
  for (const [name, list] of [['unmarked', r.harakat.unmarked], ['mostly bare', r.harakat.mostlyBare], ['partly bare', r.harakat.partlyBare]]) {
    if (!list.length) continue;
    line(` ${name}:`);
    for (const w of WORLD_ORDER) for (const x of list.filter((y) => y.world === w)) line(`${row(x)}  (${w}; bare: ${x.bare})`);
  }
  line(` marks in impossible places: ${r.harakat.placement.length}`);
  for (const w of WORLD_ORDER) for (const x of r.harakat.placement.filter((y) => y.world === w)) line(`${row(x)}  (${w}): ${x.faults.join('; ')}`);
  line(` bare endings (outside names and place names): ${r.harakat.bareEndings.length}`);
  for (const x of r.harakat.bareEndings) line(`${row(x)}  (${x.world})`);
  line(` same letters, different marks: ${r.variants.length}`);
  for (const g of r.variants) line(`  ${g.letters}: ${g.forms.map((f) => `${f.word} (${f.id || ''} ${f.where})`).join('  |  ')}`);
  line(`\n(b) mechanical: ${r.mechanical.length}`);
  for (const x of r.mechanical) line(`${row(x)}  (${x.world}): ${x.faults.join('; ')}`);
  const v = r.verses;
  line(`\n(c) verses: ${v.available ? `${v.verses.length} shown, ${v.verses.filter((x) => !x.match).length} mismatched, ${v.unreferenced.length} unreferenced Quran matches` : 'Quran text not found, verses not checked'}`);
  if (v.shaMatches === false) line('  note: the Quran file hash differs from QURAN_SOURCE_SHA256 in scholarsQuran.js');
  for (const x of v.verses) line(`  ${x.ref} ${x.match ? (x.fragment ? 'match (a fragment)' : 'match') : `MISMATCH: ${x.problems.join('; ')}`}  ${x.where} [${x.id}]`);
  for (const x of v.unreferenced) line(`  no reference given: ${x.where} ${x.text}  (${x.refs.length ? `found at ${x.refs.join(', ')}` : 'not found'}${x.uthmani ? '; written in Quran script' : ''})`);
  for (const x of v.sourceRefs) line(`  mentions a verse: ${x.where}  ${x.text}`);
  line(`\n(d) trial and look words missing from WORDS or with empty ar or tr: ${r.trialGaps.length}`);
  for (const g of r.trialGaps) line(`  ${g.trial || `${g.place} / ${g.look}`}: ${g.word} ${g.problem}`);
  if (r.missingLabels.length) line(`\nplaces with no Arabic name: ${r.missingLabels.join(', ')}`);
  if (r.staleLabels.length) line(`places whose Arabic name is not in any builder: ${r.staleLabels.join(', ')}`);
}

export const hardFailures = (r) => r.harakat.unmarked.length + r.verses.verses.filter((x) => !x.match).length + r.trialGaps.length;

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const r = await runArabicCheck();
  if (process.argv.includes('--json')) process.stdout.write(`${JSON.stringify(r, null, 2)}\n`);
  else printReport(r);
  process.exitCode = hardFailures(r) ? 1 : 0;
}
