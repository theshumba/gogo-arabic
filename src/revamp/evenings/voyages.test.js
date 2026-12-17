import { describe, it, expect } from 'vitest';
import { VOYAGES, STORM_BOOK, voyagesLimit, canAskZaki } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/voyages.js';
import { voyages, headings, nextContradiction, enterChange } from './tales/voyages/index.js';
describe('Zaki’s eleven voyages', () => {
  it('tracks four kinds of contradiction and checks first accounts', () => {
    checkReadings(VOYAGES, voyages, [
      ...headings,
      ...voyages.flatMap((b) => [b.response, b.concern]),
    ]);
    expect(
      new Set(voyages.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(voyages.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(voyages.map((b) => b.response.ar)).size).toBe(24);
    expect(new Set(voyages.map((b) => b.connect.answer.ar)).size).toBe(4);
    for (const b of voyages) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 250]);
      expect(seats[1].role).toBe('Zaki');
      const seen = b.questions[2];
      expect(b.pages[0].ar).toContain(seen.answer);
      expect(b.pages[0].ar).not.toContain(seen.choices.find((c) => c.ar !== seen.answer).ar);
      expect(headings).toContain(b.connect.answer);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.questions[5].answer).toBe(b.response.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: VOYAGES,
    nights: voyages,
    invitation: STORM_BOOK,
    gate: 'coastalVoyagePassed',
    canAsk: canAskZaki,
    field: 'crossings',
    limit: voyagesLimit,
    action: 'callBluff',
    next: nextContradiction,
    record: enterChange,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.concern);
      expect(words).toBe(book.response);
    },
  });
});
