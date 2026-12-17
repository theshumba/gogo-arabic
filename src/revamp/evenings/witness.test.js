import { describe, it, expect } from 'vitest';
import { WITNESS, AMBER_BOOK, witnessLimit, canAskLuay } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/witness.js';
import {
  witness,
  headings,
  verdictChoices,
  nextDeposition,
  fileTestimony,
} from './tales/witness/index.js';
describe('The harbour hearing', () => {
  it('keeps evidence separate from inference and asks who physically moved the lamp', () => {
    checkReadings(WITNESS, witness, [
      ...headings,
      ...verdictChoices,
      ...witness.flatMap((b) => [b.response, b.concern]),
    ]);
    expect(
      new Set(witness.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(witness.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(witness.map((b) => b.response.ar)).size).toBe(24);
    expect(new Set(witness.map((b) => b.connect.answer.ar)).size).toBe(5);
    for (const b of witness) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 233]);
      expect(seats[1].role).toBe('Luay');
      const seen = b.questions[2];
      expect(b.pages[0].ar).toContain(seen.answer);
      expect(b.pages[0].ar).not.toContain(seen.choices.find((c) => c.ar !== seen.answer).ar);
      if (b.number === 24) expect(b.connect.answer).toBe(verdictChoices[3]);
      else expect(headings).toContain(b.connect.answer);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.questions[5].answer).toBe(b.response.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: WITNESS,
    nights: witness,
    invitation: AMBER_BOOK,
    gate: 'coastalDeliveriesPassed',
    canAsk: canAskLuay,
    field: 'statements',
    limit: witnessLimit,
    action: 'giveEvidence',
    next: nextDeposition,
    record: fileTestimony,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.concern);
      expect(words).toBe(book.response);
    },
  });
});
