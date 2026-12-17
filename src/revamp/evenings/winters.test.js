import { describe, it, expect } from 'vitest';
import { WINTERS, LAMP_BOOK, wintersLimit, canAskHana } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/winters.js';
import {
  winters,
  nextWinter,
  pairWinter,
  readingsByDay,
  categories,
  days,
  tellers,
} from './tales/winters/index.js';
describe('Three winters at the same table', () => {
  it('keeps three accounts of the same eight days distinct and opens each as the reader reaches it', () => {
    const log = (n) => ({ marks: '0'.repeat(n) });
    checkReadings(WINTERS, winters, [
      ...categories,
      ...winters.flatMap((b) => [b.seen, b.supposed]),
    ]);
    expect(
      new Set(winters.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(winters.map((b) => b.supposed.ar)).size).toBe(24);
    expect(readingsByDay(log(0)).flat()).toEqual([]);
    expect(readingsByDay(log(9)).map((d) => d.length)).toEqual([2, 1, 1, 1, 1, 1, 1, 1]);
    for (const [idx, group] of readingsByDay(log(24)).entries()) {
      expect(group.map((b) => b.day)).toEqual([days[idx], days[idx], days[idx]]);
      expect(group.map((b) => b.teller)).toEqual(tellers);
      expect(new Set(group.flatMap((b) => b.pages.map((p) => p.ar))).size).toBe(9);
    }
    expect(winters.filter((b) => b.connect.answer === categories[0])).toHaveLength(12);
    for (const b of winters) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, [176, 188, 191][tellers.indexOf(b.teller)]]);
      expect(seats[1].role).toBe(b.teller);
      for (const c of b.questions[2].choices)
        expect(b.pages[0].ar.includes(c.ar)).toBe(c.ar === b.questions[2].answer);
      for (const c of categories) expect(b.pages[1].ar).toContain(c.ar);
      expect(b.connect.answer).toBe(categories[b.statement === b.seen ? 0 : 1]);
      expect(b.questions[5].answer).toBe(b.statement === b.seen ? b.supposed.ar : b.seen.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: WINTERS,
    nights: winters,
    invitation: LAMP_BOOK,
    gate: 'mountainHearthPassed',
    canAsk: canAskHana,
    field: 'seasons',
    limit: wintersLimit,
    action: 'readEvidence',
    next: nextWinter,
    record: pairWinter,
    inspect({ book, answer, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.seen);
      for (const c of choices) expect(winters.find((b) => b.seen === c).teller).toBe(book.teller);
    },
  });
});
