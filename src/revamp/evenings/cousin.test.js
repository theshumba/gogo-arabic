import { describe, it, expect } from 'vitest';
import { COUSIN, ARWA_BOOK, cousinLimit, canAskYusra } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/cousin.js';
import { cousin, changes, nextPairing, keepBoth } from './tales/cousin/index.js';
describe('Two notebooks for Yusra', () => {
  it('keeps both tellings and the common ground for each night, with page references', () => {
    checkReadings(COUSIN, cousin, [
      ...changes,
      ...cousin.flatMap((b) => [b.old, b.fresh, b.shared]),
    ]);
    expect(new Set(cousin.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(cousin.flatMap((b) => [b.old.ar, b.fresh.ar, b.shared.ar])).size).toBe(72);
    expect(new Set(cousin.map((b) => b.connect.answer))).toEqual(new Set(changes));
    for (const b of cousin) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 156]);
      expect(seats[1].role).toBe('Yusra');
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(3);
      expect(b.questions[2].answer).toBe(b.old.ar);
      expect(b.questions[5].answer).toBe(b.fresh.ar);
      expect(b.questions[2].evidence[0].line).toBe(b.pages[0]);
      expect(b.questions[5].evidence[0].line).toBe(b.pages[1]);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
      expect(b.reason).toBeTruthy();
    }
  });
  exerciseBook({
    id: COUSIN,
    nights: cousin,
    invitation: ARWA_BOOK,
    gate: 'campStoriesPassed',
    canAsk: canAskYusra,
    field: 'versions',
    limit: cousinLimit,
    action: 'findChange',
    next: nextPairing,
    record: keepBoth,
    inspect({ book, answer, choices }) {
      expect(answer).toBe(book.shared);
      expect(new Set(choices)).toEqual(new Set([book.old, book.fresh, book.shared]));
    },
  });
});
