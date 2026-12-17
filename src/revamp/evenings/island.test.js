import { describe, it, expect } from 'vitest';
import { ISLAND, TIDE_BOOK, islandLimit, canAskMays } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/island.js';
import { island, nextTicket, pinTicket } from './tales/island/index.js';
describe('The island of lost property', () => {
  it('matches claims to twenty-four finds, then finds the confirming marks', () => {
    checkReadings(ISLAND, island, [...island.flatMap((b) => [b.response, b.concern])]);
    expect(new Set(island.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(island.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(island.map((b) => b.response.ar)).size).toBe(24);
    expect(new Set(island.map((b) => b.connect.answer.ar)).size).toBe(24);
    for (const b of island) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 238]);
      expect(seats[1].role).toBe('Mays');
      const seen = b.questions[2];
      expect(b.pages[0].ar).toContain(seen.answer);
      expect(b.pages[0].ar).not.toContain(seen.choices.find((c) => c.ar !== seen.answer).ar);
      expect(b.connect.answer).toBe(b.concern);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.questions[5].answer).toBe(b.response.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: ISLAND,
    nights: island,
    invitation: TIDE_BOOK,
    gate: null,
    canAsk: canAskMays,
    field: 'claims',
    limit: islandLimit,
    action: 'matchOwner',
    next: nextTicket,
    record: pinTicket,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.response);
      expect(words).toBe(book.concern);
    },
  });
});
