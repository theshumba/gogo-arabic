import { expect, it } from 'vitest';
import { choicesAt } from '../story/offers.js';
import { panelFor } from '../shell/panels/index.js';
import { authorNote, sakinaId } from './packet.js';
import { bookshelfKey } from './progress.js';
import { threadKey } from './blueThread.js';
import { PALACE_STORY } from '../story/palace.js';
import { checkHarakat, checkMechanical } from '../../../scripts/revamp/check-arabic.mjs';
const facts = {
  errand: true,
  roadOpen: true,
  boundManuscript: true,
  heardMumRoad: true,
  royalMasterPassed: true,
};

it('preserves the letters and manuscript, and offers the same packet on either side of the journey', () => {
  for (const [place, name, original] of [
    ['bedroom', 'bookshelf', 'letters'],
    ['manuscript-hall', 'the manuscript', 'manuscript'],
  ]) {
    const open = (state, storage) => choicesAt(place, name, state, panelFor, storage);
    for (const condition of ['boundManuscript', 'heardMumRoad']) {
      expect(
        open({ facts: { ...facts, [condition]: false } }).some((p) => p.id === 'bookshelf')
      ).toBe(false);
    }
    expect(open({ facts, trial: { status: 'active' } })).toEqual([]);
    const blank = { getItem: () => null };
    const [kept, newBook] = open({ facts }, blank);
    expect(kept.id).toBe(original);
    expect(newBook).toEqual({ id: 'bookshelf', entry: sakinaId, label: 'Read Sakina’s draft' });
    for (const phase of [0, 1, 2]) {
      const store = {
        getItem: (k) =>
          k === bookshelfKey
            ? JSON.stringify({ last: sakinaId, marks: { [sakinaId]: [3, phase, 0, 1] } })
            : null,
      };
      expect(open({ facts }, store)[1].label).toBe(
        phase ? 'Sakina’s last letter' : 'Back to Sakina’s book'
      );
    }
  }
});

it('lets Sakina respond to both kinds of thread and both recommendations without recording the private note', () => {
  const words = [];
  for (const [phase, marks, meaning] of [
    [null, [], /copy/],
    [0, [], /Where did/],
    [0, [-3], /lost interest/],
    [0, [3], /keep that line/],
    [0, [3, -2], /another/],
    [1, [-2], /Asma/],
    [2, [1], /Salima/],
  ]) {
    const disk = {
      getItem: (k) =>
        k === bookshelfKey && phase !== null
          ? JSON.stringify({ last: sakinaId, marks: { [sakinaId]: [6, phase, 0, 1] } })
          : k === threadKey
            ? JSON.stringify([...marks, ...Array(28 - marks.length).fill(0)])
            : null,
    };
    const note = authorNote(disk);
    expect(note.en).toMatch(meaning);
    words.push({ id: words.length, text: note.ar });
  }
  expect(new Set(words.map((w) => w.text)).size).toBe(7);
  expect([...Object.values(checkHarakat(words)).flat(), ...checkMechanical(words)]).toEqual([]);
  const stay = (f) =>
    PALACE_STORY['manuscript-hall'].talk
      .sakina({ facts: f })
      .at(-1)
      .options.find((x) => x.key === 'stay')
      .then();
  expect(stay({ ...facts, heardMumRoad: false })).toHaveLength(1);
  expect(stay(facts).at(-1)).toMatchObject({ who: 'Sakina', kind: 'line', ar: expect.any(String) });
});
