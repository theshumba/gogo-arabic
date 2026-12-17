import { describe, it, expect } from 'vitest';
import { DEPUTY, LETTERHEAD_BOOK, deputyLimit, canAskWafiq } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/deputy.js';
import { deputy, readings, nextRuling, noteRuling } from './tales/deputy/index.js';
describe('Mistaken for somebody important', () => {
  it('distinguishes decisions from questions, postponements and refusals, including the conditional offer', () => {
    checkReadings(DEPUTY, deputy, [
      ...readings.flat(),
      ...deputy.flatMap((b) => [b.response, b.concern]),
    ]);
    expect(new Set(deputy.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(deputy.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(deputy.map((b) => b.response.ar)).size).toBe(24);
    for (const b of deputy) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 269]);
      expect(seats[1].role).toBe('Wafiq');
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
    id: DEPUTY,
    nights: deputy,
    invitation: LETTERHEAD_BOOK,
    gate: 'palaceChanceryPassed',
    canAsk: canAskWafiq,
    field: 'rulings',
    limit: deputyLimit,
    action: 'hearOpinion',
    next: nextRuling,
    record: noteRuling,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.concern);
      expect(words).toBe(book.response);
    },
  });
});
