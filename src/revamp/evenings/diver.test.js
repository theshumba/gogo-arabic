import { describe, it, expect } from 'vitest';
import { DIVER, PEARL_BOOK, diverLimit, canAskSalwa } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/diver.js';
import { diver, headings, nextTide, markTide } from './tales/diver/index.js';
describe('The diver and the school on shore', () => {
  it('sorts observations separately from the basket of recovered objects', () => {
    checkReadings(DIVER, diver, [...headings, ...diver.flatMap((b) => [b.response, b.concern])]);
    expect(new Set(diver.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(diver.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(diver.map((b) => b.response.ar)).size).toBe(24);
    expect(new Set(diver.map((b) => b.connect.answer.ar)).size).toBe(4);
    for (const b of diver) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 220]);
      expect(seats[1].role).toBe('Salwa');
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
    id: DIVER,
    nights: diver,
    invitation: PEARL_BOOK,
    gate: 'coastalArrivalPassed',
    canAsk: canAskSalwa,
    field: 'soundings',
    limit: diverLimit,
    action: 'noteDive',
    next: nextTide,
    record: markTide,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.concern);
      expect(words).toBe(book.response);
    },
  });
});
