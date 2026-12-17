import { describe, it, expect } from 'vitest';
import { SHORE, BOTTLE_BOOK, shoreLimit, canAskNisrin } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/shore.js';
import { shore, years, nextYear, fileLetter } from './tales/shore/index.js';
describe('Post for four years', () => {
  it('recovers four years of post by landmarks and restores each packet in order', () => {
    checkReadings(SHORE, shore, [...years, ...shore.flatMap((b) => [b.response, b.concern])]);
    expect(new Set(shore.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(shore.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(shore.map((b) => b.response.ar)).size).toBe(24);
    expect(new Set(shore.map((b) => b.connect.answer.ar)).size).toBe(4);
    for (const b of shore) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 247]);
      expect(seats[1].role).toBe('Nisrin');
      const seen = b.questions[2];
      expect(b.pages[0].ar).toContain(seen.answer);
      expect(b.pages[0].ar).not.toContain(seen.choices.find((c) => c.ar !== seen.answer).ar);
      expect(years).toContain(b.connect.answer);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.questions[5].answer).toBe(b.response.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: SHORE,
    nights: shore,
    invitation: BOTTLE_BOOK,
    gate: 'coastalDeliveriesPassed',
    canAsk: canAskNisrin,
    field: 'postmarks',
    limit: shoreLimit,
    action: 'dateLetter',
    next: nextYear,
    record: fileLetter,
    inspect({ book, answer, words, choices, cursor }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.response);
      expect(words).toBe(book.connect.answer);
      expect(words).toBe(years[cursor % 4]);
    },
  });
});
