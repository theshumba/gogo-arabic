import { test, expect } from 'vitest';
import {
  shelves,
  rows,
  voiced,
  byId,
  groups,
  compareWritten,
  contrast,
  tiles,
  canonical,
  cards,
} from './shelf.js';
import {
  writtenContrasts,
  topics,
  fromOpening,
  readStart,
  saveStart,
  newMode,
  showExamples,
} from './starting.js';
import { voiceFor } from '../shell/sound.js';
import { existsSync } from 'node:fs';
test('every shelf is reachable and every exact recording belongs to the checked registry', () => {
  expect(byId.size).toBe(shelves.length);
  expect(shelves.filter((b) => b.kind === 'passage')).toHaveLength(65);
  expect(new Set(shelves.map((b) => b.group))).toEqual(new Set(groups));
  for (const [, s] of topics) expect(byId.has(s), s).toBe(true);
  expect(cards.size).toBe(rows.length);
  expect(voiced.length).toBeGreaterThan(400);
  for (const c of voiced) {
    const clip = voiceFor(c.voice.id, c.voice.ar, c.voice.speaker);
    expect(clip?.modelId).toBe('eleven_v4');
    expect(canonical(clip.text)).toBe(canonical(c.ar));
    expect(existsSync('public/' + clip.file)).toBe(true);
  }
  console.log(
    shelves.length,
    'shelves',
    rows.length,
    'distinct vowelled entries',
    voiced.length,
    'playable readings'
  );
});
test('every line can be solved, with different answers and without damaging Arabic letters', () => {
  for (const b of shelves)
    for (const c of b.items) {
      const possible = contrast(c, b, 9);
      expect(new Set(possible.map((x) => x.en)).size).toBe(3);
      expect(possible).toContain(c);
      const { rack, join } = tiles(c, 34);
      const expected = rack
        .sort((a, b) => a.i - b.i)
        .map((t) => t.text)
        .join(join);
      if (compareWritten(expected, c.ar) !== 'exact') throw Error(c.ar + ' / ' + expected);
    }
  expect(compareWritten('خُبْزٌ', 'خُبْزٌ')).toBe('exact');
  expect(compareWritten('خبز', 'خُبْزٌ')).toBe('letters');
  expect(compareWritten('خبز', 'خَيْرٌ')).toBe('different');
  expect(compareWritten('باب', 'بَأْبٌ')).toBe('different');
});
test('reading, listening and support are independent, with quiet and missing fallbacks', () => {
  const opening = { profile: 'reader', words: {} };
  const opts = { ...fromOpening(opening), prompts: 'listen', examples: true };
  expect(newMode(opening, 'bayt', true, false, opts)).toBe('listen');
  expect(showExamples(opening, opts)).toBe(true);
  expect(newMode(opening, 'bayt', false, false, opts)).toBe('read');
  expect(newMode(opening, 'bayt', true, true, opts)).toBe('read');
  expect(newMode(opening, 'bayt', true, false, { ...opts, prompts: 'read' })).toBe('read');
  const s = {
    getItem() {
      return this.value;
    },
    setItem(k, v) {
      this.value = v;
    },
  };
  saveStart({ ...opts, book: 8000, chapter: -4, privateName: 'test' }, s);
  expect(readStart(s)).toEqual(opts);
});
test('the dry channel can compare against bread taught with sound, but ignores merely seen words and near duplicates', () => {
  const dictionary = {
    below: { icon: 'down', ar: 'تَحْتَ', en: 'below' },
    bread: { icon: 'loaf', ar: 'خُبْزٌ', en: 'bread' },
    water: { icon: 'cup', ar: 'مَاءٌ', en: 'water' },
  };
  const all = {
    ...dictionary,
    copy: { ...dictionary.below, ar: 'other' },
    same: { ...dictionary.bread, icon: 'other' },
  };
  const words = Object.fromEntries(
    Object.keys(all).map((k) => [k, { taughtAt: 32, primary: 'listen' }])
  );
  words.water = { heardAt: 13 };
  expect(writtenContrasts({ words }, 'below', all)).toEqual(['bread']);
});
test('the distance card keeps its bookmark but the old voice is held', () => {
  const c = rows.find((c) => c.source === 'dpNoDistance');
  expect(c.ar).toContain('تُوجَدُ');
  expect(c.voice).toBeFalsy();
  expect(voiceFor(c.source, 'لَا تَوْجَدُ مَسَافَةٌ مُسَجَّلَةٌ.')).toBeFalsy();
});
