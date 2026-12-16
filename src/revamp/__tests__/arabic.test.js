import { describe, it, expect, beforeAll } from 'vitest';
import fs from 'node:fs';
import {
  displayedLiterals, runArabicCheck, harakatOf, placementFaults, mechanicalFaults, checkVerses, checkTrialWords, readQuran, QURAN_FILE,
} from '../../../scripts/revamp/check-arabic.mjs';

// Every Arabic string the rebuilt game can show, checked by scripts/revamp/check-arabic.mjs (the rules are
// written at the top of that file). Fails on a verse that differs from the Quran text, a trial word with no
// Arabic or transliteration, and a word with no harakat at all. Softer findings are printed, not failed.
const quranHere = fs.existsSync(QURAN_FILE);
const show = (x) => `${x.where} ${x.id ? `[${x.id}] ` : ''}${x.word || x.text}`;
let r;
beforeAll(async () => { r = await runArabicCheck(); }, 60000);

describe('the rules themselves', () => {
  it('tells a bare word from a vocalised one', () => {
    expect(harakatOf('كتاب').status).toBe('unmarked');
    expect(harakatOf('مَدرسة').status).toBe('mostly-bare');
    expect(harakatOf('كِتاب').status).toBe('partly-bare');
    for (const ok of ['كِتَابٌ', 'الشَّمْسُ', 'لِلشَّمْسِ', 'الْقَمَرُ', 'نُورٌ', 'خَدِيجَة', 'مُنَى', 'هٰذَا']) expect(harakatOf(ok).status, ok).toBe('ok');
  });
  it('finds marks in impossible places', () => {
    expect(placementFaults('الْكِتَابٌ')).toContain('tanwin on a word with al-');
    expect(placementFaults('مَعًهُ')).toContain('tanwin before the end of the word');
    expect(placementFaults('كِتَابٌ')).toEqual([]);
    expect(placementFaults('مِرْآةٌ')).toEqual([]);
    expect(placementFaults('الْمِرْآةُ')).toEqual([]);
    expect(placementFaults('سَلَّةٌ')).toEqual([]);
    expect(placementFaults('سَلِّةٌ')).toContain('no fatha before ة');
  });
  it('finds mechanical faults', () => {
    expect(mechanicalFaults('مَاذَا تُرِيدِينَ?').join()).toMatch(/Latin/);
    expect(mechanicalFaults('كِتَـابٌ').join()).toMatch(/tatweel/);
    expect(mechanicalFaults('كِتَابٌ  جَدِيدٌ').join()).toMatch(/doubled space/);
    expect(mechanicalFaults('؟مَاذَا').join()).toMatch(/wrong direction/);
    expect(mechanicalFaults('مَاذَا تُرِيدِينَ؟')).toEqual([]);
  });
  it.skipIf(!quranHere)('catches a verse that is not word for word, or shown without a reference', () => {
    const quran = readQuran();
    const verse = (surah, ayah, text) => ({ kind: 'verse', surah, ayah, text, where: 'test' });
    const [changed, fragment, basmala] = checkVerses([
      verse(106, 3, 'فَلْيَعْبُدُوا رَبَّ هَٰذَا ٱلْبَيْتِ'),
      verse(50, 10, quran.verses.get('50:10').split(' ').slice(0, 2).join(' ')),
      verse(2, 1, quran.withBasmala.get('2:1')),
    ], quran).verses;
    expect(changed.match).toBe(false);
    expect(fragment).toMatchObject({ match: true, fragment: true });
    expect(basmala.problems.join()).toMatch(/basmala/);
    expect(checkVerses([{ kind: 'line', text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', where: 'test' }], quran).unreferenced[0].refs).toContain('1:2');
  });
  it('catches a trial word with no transliteration', () => {
    expect(checkTrialWords({ a: { ar: 'بَابٌ', tr: '' } }, { t: { words: ['a', 'b'] } })).toHaveLength(2);
  });
});

describe('the Arabic the rebuilt game shows', () => {
  it('collects every word in the word list', () => {
    expect(r.counts.words).toBeGreaterThan(800);
    expect(r.counts.strings).toBeGreaterThan(r.counts.words);
  });
  it('has no word without any harakat', () => {
    expect(r.harakat.unmarked.map(show)).toEqual([]);
  });
  it.skipIf(!quranHere)('shows every verse exactly as the Quran text gives it, with its reference', () => {
    expect(r.verses.verses.length).toBeGreaterThan(0);
    expect(r.verses.verses.filter((v) => !v.match).map((v) => `${v.ref} ${v.where}: ${v.problems.join('; ')}`)).toEqual([]);
  });
  it('has every trial word in the word list, with Arabic and transliteration', () => {
    expect(r.trialGaps.map((g) => `${g.trial || g.place} ${g.word} ${g.problem}`)).toEqual([]);
  });
  it('reports the softer findings without failing', () => {
    const soft = [
      ...r.harakat.mostlyBare.map((x) => `mostly bare: ${show(x)}`),
      ...r.harakat.partlyBare.map((x) => `partly bare: ${show(x)}`),
      ...r.harakat.placement.map((x) => `mark placement: ${show(x)} (${x.faults.join('; ')})`),
      ...r.mechanical.map((x) => `mechanical: ${show(x)} (${x.faults.join('; ')})`),
      ...r.verses.unreferenced.map((x) => `verse text without a reference: ${show(x)} (${x.refs.join(', ')})`),
    ];
    if (soft.length) console.warn(`Arabic check, for a human to look at:\n${soft.join('\n')}`);
    expect(Array.isArray(soft)).toBe(true);
  });
});

it('checks Arabic separately from the English in each note, preserving errors within a field', () => {
  const src = "`A|An object|A witness\nSomeone|هَذَا كِتَابٌ.|This is a book.\nقَلَمٌ?|A pen?\nبَابٌ X|A door.`";
  const fields = displayedLiterals(src, 'src/revamp/reading/cases/test-paper.js');
  expect(fields.map(r => r.line)).toEqual([2,3,4]);
  expect(mechanicalFaults(fields[0].value)).toEqual([]);
  expect(mechanicalFaults(fields[1].value).length).toBeGreaterThan(0);
  expect(mechanicalFaults(fields[2].value).length).toBeGreaterThan(0);
});

it('checks each reply to a letter and each line in an evening story separately', () => {
  const src = "`A note|أَيْنَ؟|Where?\nهُنَا.~هُنَاكَ.|Here.~There.`";
  for (const path of ['letters/mail/a.js', 'evenings/tales/b.js']) {
    const fields = displayedLiterals(src, 'src/revamp/' + path);
    expect(fields.map(r => [r.line, r.value])).toEqual([[1,'أَيْنَ؟'],[2,'هُنَا.'],[2,'هُنَاكَ.']]);
  }
});
