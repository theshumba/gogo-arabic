import { test, expect } from 'vitest';
import { makeTray, adilsSlip, roadNotes, readyForHome, breakLength } from './road.js';
import { WORDS } from '../../data/opening/learning.js';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { voiceFor } from '../shell/sound.js';
test('the invitation never interrupts the first morning or a trial', () => {
  const o = { facts: { errand: true } },
    now = breakLength * 2;
  expect(readyForHome(o, 1, now)).toBe(true);
  for (const t of [0, breakLength, NaN, now + 3]) expect(readyForHome(o, t, now)).toBe(false);
  expect(readyForHome({ facts: {} }, 1, now)).toBe(false);
  expect(readyForHome({ ...o, trial: { status: 'active' } }, 1, now)).toBe(false);
  expect(voiceFor('sabah', PHRASES.sabah.ar, 'Mum')?.file).toContain('1af73fd6ecdfe688fbe6c61d');
});
test('a visit remembers the first loaf, a word from a month before leaving and the last word used', () => {
  const day = 86400000;
  const o = {
    words: {
      maa: { heardAt: 50 * day },
      khubz: { taughtAt: 1 },
      khalf: { taughtAt: 13 * day },
      tamr: { taughtAt: 14 * day, modalities: { read: { lastSupportAt: 45 * day } } },
      zabib: { taughtAt: 17 * day },
      unknown: { taughtAt: 50 * day },
    },
  };
  expect(makeTray(o).map((t) => t.id)).toEqual(['khubz', 'zabib', 'tamr']);
  expect(makeTray({})).toEqual([]);
  const saved = JSON.stringify(o);
  for (let i = 0; i < 15; i++) {
    for (const t of [...makeTray(o, i), ...makeTray({ words: { khubz: o.words.khubz } }, i)]) {
      expect(new Set(t.choices.map((k) => WORDS[k].ar)).size).toBe(3);
      expect(t.choices).toContain(t.id);
    }
  }
  expect(JSON.stringify(o)).toBe(saved);
});
test('Adil always corrects himself from a fact the player can check', () => {
  for (const facts of [
    { errand: true },
    { errand: true, cup: true },
    { errand: true, cup: true, guidedSami: true },
  ]) {
    const slip = adilsSlip({ facts });
    expect(slip.ids).toContain(slip.key);
    expect(slip.ids.every((k) => WORDS[k]?.ar)).toBe(true);
  }
  const entries = roadNotes({ facts: { loafLayla: true, reservedLoaf: true, promisedLoaf: true } });
  expect(entries.map((e) => e.title)).toEqual(['The washing line', 'Layla']);
  expect(entries[0].message).toContain('waiting');
});
