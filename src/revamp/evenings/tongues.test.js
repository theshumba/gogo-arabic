import { describe, it, expect } from 'vitest';
import { TONGUES, PEN_BOOK, tonguesLimit, canAskJumana } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/tongues.js';
import { tongues, readings, nextVersion, compareVersion } from './tales/tongues/index.js';
describe('The interpreter', () => {
  it('separates the crew’s and growers’ original intentions from an interpreter’s additions and works out a practical crossing agreement', () => {
    checkReadings(TONGUES, tongues, [
      ...readings.flat(),
      ...tongues.flatMap((b) => [b.response, b.concern]),
    ]);
    expect(
      new Set(tongues.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(tongues.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(tongues.map((b) => b.response.ar)).size).toBe(24);
    for (const b of tongues) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 266]);
      expect(seats[1].role).toBe('Jumana');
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
    id: TONGUES,
    nights: tongues,
    invitation: PEN_BOOK,
    gate: 'palaceCouncilPassed',
    canAsk: canAskJumana,
    field: 'versions',
    limit: tonguesLimit,
    action: 'interpretLine',
    next: nextVersion,
    record: compareVersion,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.concern);
      expect(words).toBe(book.response);
    },
  });
});
