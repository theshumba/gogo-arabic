import { describe, it, expect } from 'vitest';
import { APPRENTICE, ROPE_BOOK, apprenticeLimit, canAskAnwar } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/apprentice.js';
import { apprentice, nextListener, helpVisitor } from './tales/apprentice/index.js';
describe('Listening with Hisham and Anwar', () => {
  it('keeps both halves of every request and their correct order on the page', () => {
    checkReadings(
      APPRENTICE,
      apprentice,
      apprentice.flatMap((b) => [b.want, b.decline, b.action, ...b.connect.choices])
    );
    expect(
      new Set(apprentice.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(apprentice.map((b) => b.want.ar)).size).toBe(24);
    expect(new Set(apprentice.map((b) => b.action.ar)).size).toBe(24);
    expect(new Set(apprentice.map((b) => b.asks)).size).toBe(2);
    for (const b of apprentice) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 181]);
      expect(seats[1].role).toBe('Anwar');
      expect(b.pages[0].ar).toContain(b.early.ar);
      expect(b.pages[0].ar.indexOf(b.early.ar)).toBeLessThan(b.pages[0].ar.indexOf(b.late.ar));
      expect(b.pages[1].ar.replaceAll('لَا أُرِيدُ', '')).toContain(b.want.ar.slice(0, -1));
      expect(b.pages[1].ar).toContain(b.decline.ar.slice(0, -1));
      expect((b.asks ? b.want : b.decline).ar.endsWith(b.connect.answer.ar + '.')).toBe(true);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.questions[5].answer).toBe((b.asks ? b.decline : b.want).ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: APPRENTICE,
    nights: apprentice,
    invitation: ROPE_BOOK,
    gate: 'mountainHearthPassed',
    canAsk: canAskAnwar,
    field: 'gestures',
    limit: apprenticeLimit,
    action: 'hearVisitor',
    next: nextListener,
    record: helpVisitor,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.action);
      expect(words).toBe(book.want);
    },
  });
});
