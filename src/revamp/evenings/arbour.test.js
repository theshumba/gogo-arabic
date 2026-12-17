import { describe, it, expect } from 'vitest';
import { ARBOUR, LEMON_BOOK, arbourLimit, canAskNaima } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/arbour.js';
import { arbour, readings, nextPlot, plantPlot } from './tales/arbour/index.js';
describe('The garden with a plan', () => {
  it('moves from directions and intervals to telling the plant beds from the vowel marks they draw', () => {
    checkReadings(ARBOUR, arbour, [
      ...readings.flat(),
      ...arbour.flatMap((b) => [b.response, b.concern]),
    ]);
    expect(new Set(arbour.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(arbour.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(arbour.map((b) => b.response.ar)).size).toBe(24);
    for (const b of arbour) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 278]);
      expect(seats[1].role).toBe('Naima');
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
    id: ARBOUR,
    nights: arbour,
    invitation: LEMON_BOOK,
    gate: 'palaceGardensPassed',
    canAsk: canAskNaima,
    field: 'plots',
    limit: arbourLimit,
    action: 'locatePlot',
    next: nextPlot,
    record: plantPlot,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.concern);
      expect(words).toBe(book.response);
    },
  });
});
