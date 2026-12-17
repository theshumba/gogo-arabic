import { describe, it, expect } from 'vitest';
import { MURAL, STAIR_BOOK, muralLimit, canAskBadia } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/mural.js';
import { mural, readings, nextVisitor, enterVisitor } from './tales/mural/index.js';
describe('The door that was drawn on a wall', () => {
  it('switches from hearing a request to reporting it and supplying the right response', () => {
    checkReadings(MURAL, mural, [
      ...readings.flat(),
      ...mural.flatMap((b) => [b.response, b.concern]),
    ]);
    expect(new Set(mural.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(mural.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(mural.map((b) => b.response.ar)).size).toBe(24);
    for (const b of mural) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 270]);
      expect(seats[1].role).toBe('Badia');
      const seen = b.questions[2];
      expect(b.pages[0].ar).toContain(seen.answer);
      expect(b.pages[0].ar).not.toContain(seen.choices.find((c) => c.ar !== seen.answer).ar);
      expect(readings[Math.floor((b.number - 1) / 4)]).toContain(b.connect.answer);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(4);
      expect(b.questions[5].answer).toBe(b.response.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: MURAL,
    nights: mural,
    invitation: STAIR_BOOK,
    gate: 'palaceGalleryPassed',
    canAsk: canAskBadia,
    field: 'requests',
    limit: muralLimit,
    action: 'readRequest',
    next: nextVisitor,
    record: enterVisitor,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.concern);
      expect(words).toBe(book.response);
    },
  });
});
