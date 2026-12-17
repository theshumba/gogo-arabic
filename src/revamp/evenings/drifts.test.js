import { describe, it, expect } from 'vitest';
import { DRIFTS, SAND_BOOK, driftsLimit, canAskMahdi } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/drifts.js';
import { drifts, placeWords, instructions, nextTrail, traceTrail } from './tales/drifts/index.js';
describe('The map on Mahdi’s tray', () => {
  it('restores all three positions, keeps the original order and teaches both ways round', () => {
    const tasks = drifts.map((_, routes) => nextTrail({ marks: '0'.repeat(24), routes }));
    checkReadings(DRIFTS, drifts, [
      ...placeWords,
      ...instructions,
      ...drifts.flatMap((b) => [b.original, b.blown]),
      ...tasks.flatMap((task) => task.choices),
    ]);
    expect(new Set(drifts.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(drifts.map((b) => b.original.ar)).size).toBe(24);
    expect(tasks.filter((t) => t.back)).toHaveLength(12);
    expect(new Set(drifts.map((b) => b.at)).size).toBe(3);
    for (const b of drifts) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 163]);
      expect(seats[1].role).toBe('Mahdi');
      expect(b.pages[0].ar).toContain(b.original.ar);
      expect(b.blown.ar.replace('…', b.connect.answer.ar)).toBe(b.original.ar);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(3);
      expect(b.questions[2].answer).not.toBe(b.connect.answer.ar);
      expect(b.questions[5].answer).toBe(placeWords[b.at].ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: DRIFTS,
    nights: drifts,
    invitation: SAND_BOOK,
    gate: 'campStarsPassed',
    canAsk: canAskMahdi,
    field: 'routes',
    limit: driftsLimit,
    action: 'restoreMark',
    next: nextTrail,
    record: traceTrail,
    inspect({ book, answer, back, choices }) {
      const words = book.marks.map((m) => m.ar);
      expect(answer.ar.split(' ثُمَّ ')).toEqual(back ? [...words].reverse() : words);
      for (const path of choices) expect(new Set(path.ar.split(' ثُمَّ '))).toEqual(new Set(words));
    },
  });
});
