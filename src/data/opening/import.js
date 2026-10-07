import { ALPHABET } from '../../../experiments/five/shared/data.js';
import { freshOpeningLearning, DISTRICT, OPENING_REVIEW_DELAY } from './learning.js';
import { WORDS } from '../../../experiments/five/shared/data.js';
import { getOpeningMap, openingBlocked } from './placements.js';

export const OPENING_VARIANTS = { 'v1-pixel': 'DS pixel', 'v2-hd2d': 'HD-2D', 'v3-toon': 'Toon', 'v4-chunky': 'Chunky', 'v5-storybook': 'Storybook' };
const object = (value) => value && typeof value === 'object' && !Array.isArray(value);
const fail = () => { throw new Error('This is not a valid original opening save. Your progress has not changed.'); };

export function importOpeningExperiment(text, variant, at = Date.now()) {
  if (typeof text !== 'string' || text.length > 100000 || !Number.isFinite(at) || at <= 0) return fail();
  let original;
  try { original = JSON.parse(text); } catch { return fail(); }
  if (original?.format === 'gogo-opening-experiment') { variant = original.variant; original = original.data; }
  if (!Object.hasOwn(OPENING_VARIANTS, variant) || !object(original)) return fail();
  const { space, x, y, dir, level, carrying, flags, words, letters, how, strong, due } = original;
  if (!['bedroom', 'downstairs', 'village', 'bakery'].includes(space) || !Number.isInteger(x) || !Number.isInteger(y) || !['up', 'down', 'left', 'right'].includes(dir)
    || ![null, 'new', 'letters', 'reads'].includes(level) || ![null, 'bread'].includes(carrying)) return fail();
  if (![flags, words, letters, how, strong, due].every(object)) return fail();
  if (Object.values(flags).some((value) => typeof value !== 'boolean')) return fail();
  if (Object.entries(words).some(([id, value]) => !Object.hasOwn(WORDS, id) || !['heard', 'learned'].includes(value))) return fail();
  if (Object.entries(letters).some(([letter, value]) => !ALPHABET.includes(letter) || !['known', 'learned'].includes(value))) return fail();
  if (Object.entries(how).some(([id, value]) => words[id] !== 'learned' || !['listen', 'read'].includes(value))) return fail();
  if (Object.entries(strong).some(([id, value]) => words[id] !== 'learned' || typeof value !== 'boolean')) return fail();
  if (Object.entries(due).some(([id, value]) => words[id] !== 'learned' || !Number.isFinite(value) || value < 0)) return fail();
  if (flags.gotErrand && !flags.metMum || flags.hasBread && !flags.gotErrand || flags.gaveBread && !flags.hasBread
    || flags.hasBread && !flags.gaveBread && carrying !== 'bread' || carrying === 'bread' && (!flags.hasBread || flags.gaveBread)
    || flags.tariqOpen && (!flags.gaveBread || DISTRICT.words.some((id) => words[id] !== 'learned'))) return fail();
  const opening = freshOpeningLearning();
  opening.started = true; opening.profile = { new: 'beginner', letters: 'letters', reads: 'reader' }[level] || null;
  opening.showSupport = opening.profile !== 'reader';
  const facts = { errand: flags.gotErrand, metMum: flags.metMum, greetedFatima: flags.greetedFatima, bread: flags.hasBread, delivered: flags.gaveBread, readSign: flags.readSign, roadOpen: flags.tariqOpen };
  opening.facts = Object.fromEntries(Object.entries(facts).filter(([, value]) => value === true));
  const map = getOpeningMap(space, opening.facts);
  if (x < 0 || y < 0 || x >= map.width || y >= map.height) return fail();
  opening.map = space; opening.position = openingBlocked(map, x, y) ? { ...map.start } : { x, y, dir };
  for (const [id, value] of Object.entries(words)) {
    const word = { heardAt: at, imported: true, modalities: {} };
    if (value === 'learned') {
      const modality = how[id] || (level === 'new' || !level ? 'listen' : 'read');
      Object.assign(word, { taughtAt: at, primary: modality, context: 'original-opening' });
      word.modalities[modality] = { taughtAt: at, assisted: 0, independent: 0, dueAt: at + OPENING_REVIEW_DELAY };
    }
    opening.words[id] = word;
  }
  for (const [letter, value] of Object.entries(letters)) opening.letters[letter] = { source: 'original-opening', recognized: value === 'learned', support: value, assessed: false };
  opening.imported = { variant, at, originalRoadOpen: Boolean(flags.tariqOpen), safeArrivalChanged: openingBlocked(map, x, y), originalStrongFlagsNotImported: true };
  return opening;
}

export function availableOpeningExperiments(storage) {
  try { storage ??= window.localStorage; } catch { return []; }
  return Object.entries(OPENING_VARIANTS).flatMap(([variant, label]) => {
    try {
      const text = storage.getItem(`gogo-five-learning-${variant}`);
      return text ? [{ variant, label, text, opening: importOpeningExperiment(text, variant) }] : [];
    } catch { return []; }
  });
}
