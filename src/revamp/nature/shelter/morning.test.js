import { it, expect } from 'vitest';
import { checkHarakat, checkMechanical } from '../../../../scripts/revamp/check-arabic.mjs';
import { fresh, loadField } from '../field.js';
import { pasture, care, advance } from '../herd.js';
import { nextVisit, manage } from './beds.js';
import { tales, bookOf, keepTale } from './morning.js';

it('gives each of the seven domestic groups a different morning for each of four seasons', () => {
  const all = tales.flat();
  expect(all).toHaveLength(28);
  for (let key of ['title', 'ar', 'en', 'question', 'after']) {
    expect(new Set(all.map((t) => t[key])).size, key).toBe(28);
  }
  const rows = all.flatMap((t, n) =>
    [t.ar, ...t.choices].map((text, j) => ({ text, id: 'morning-' + n + '-' + j }))
  );
  const checks = checkHarakat(rows);
  for (const key of ['unmarked', 'placement', 'mostlyBare', 'partlyBare', 'bareEndings'])
    expect(checks[key], key).toEqual([]);
  expect(checkMechanical(rows)).toHaveLength(0);
  expect(new Set(all.map((t) => t.answer)).size).toBe(3);
  for (let story of all) expect(new Set(story.choices).size).toBe(3);
});
it('only opens a page after a real night and keeps just the right answer in the seasonal register', () => {
  for (let kind = 0; kind < 7; kind++) {
    let p = pasture();
    for (let i = 0; i < 4; i++) {
      p = { ...p, houseDay: i * 7 };
      let story = bookOf(p, kind)[i];
      expect(story.available).toBe(false);
      expect(keepTale(p, kind, i, story.answer)).toBe(p);
      for (let n = 0; n < 3; n++) p = care(p, n);
      const animal = nextVisit(p, kind, 0);
      p = manage(p, kind, { type: 'move', id: animal.details.seat });
      p = manage(p, kind, { type: 'fit', id: animal.details.feature });
      p = manage(p, kind, { type: 'tuck' });
      story = bookOf(p, kind)[i];
      expect(story.available).toBe(true);
      expect(keepTale(p, kind, i, (story.answer + 1) % 3)).toBe(p);
      p = keepTale(p, kind, i, story.answer);
      expect(keepTale(p, kind, i, story.answer)).toBe(p);
      p = advance({ ...p, prepared: true });
      p = loadField({ getItem: () => JSON.stringify({ ...fresh(), pastures: { [kind]: p } }) })
        .pastures[kind];
      expect(bookOf(p, kind).filter((t) => t.kept)).toHaveLength(i + 1);
    }
  }
});
