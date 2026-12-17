import { describe, it, expect } from 'vitest';
import { RESERVED, MANUSCRIPT_CUP, reservedLimit, canAskRashida } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/reserved.js';
import { reserved, readings, nextFinding, enterFinding } from './tales/reserved/index.js';
describe('The empty chair', () => {
  it('tracks a visitor’s request from the inventory through a passive verb to a new way of listening', () => {
    expect(
      canAskRashida({ facts: { boundManuscript: true, royalMasterPassed: true } }, { files: {} })
    ).toBe(false);
    checkReadings(RESERVED, reserved, [
      ...readings.flat(),
      ...reserved.flatMap((b) => [b.response, b.concern]),
    ]);
    expect(
      new Set(reserved.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(reserved.map((b) => b.concern.ar)).size).toBe(24);
    expect(new Set(reserved.map((b) => b.response.ar)).size).toBe(24);
    for (const b of reserved) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 297]);
      expect(seats[1].role).toBe('Rashida');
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
    id: RESERVED,
    nights: reserved,
    invitation: MANUSCRIPT_CUP,
    gate: null,
    canAsk: canAskRashida,
    field: 'findings',
    limit: reservedLimit,
    action: 'identifyTrace',
    next: nextFinding,
    record: enterFinding,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.concern);
      expect(words).toBe(book.response);
    },
  });
});
