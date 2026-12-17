import { describe, it, expect } from 'vitest';
import { SADDLE, HERDER_BOOK, saddleLimit, canAskRafi } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/saddle.js';
import { saddle, shades, verdicts, nextSighting, recordReport } from './tales/saddle/index.js';
describe('Rafi and three reports of a blue camel', () => {
  it('matches colour, noun and number, then tests a claim against its own passage', () => {
    checkReadings(SADDLE, saddle, [
      ...verdicts,
      ...shades.flat(),
      ...saddle.flatMap((b) => [b.joined, b.switched, b.report.line]),
    ]);
    expect(new Set(saddle.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(saddle.map((b) => b.report.line.ar)).size).toBe(24);
    expect(new Set(saddle.map((b) => b.joined.ar)).size).toBe(24);
    for (const verdict of verdicts)
      expect(saddle.filter((b) => b.report.answer === verdict)).toHaveLength(8);
    for (const forms of shades)
      expect(saddle.filter((b) => forms.includes(b.connect.answer))).toHaveLength(6);
    for (const b of saddle) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 144]);
      expect(seats[1].role).toBe('Rafi');
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(new Set(b.connect.choices.map((c) => c.ar)).size).toBe(4);
      expect(b.questions[2].answer).toBe(b.noun.ar);
      expect(b.questions[5].answer).not.toBe(b.connect.answer.ar);
      expect(b.switched.ar).toBe(b.next.ar + ' ' + b.questions[5].answer);
      expect(b.joined.ar).toBe(b.noun.ar + ' ' + b.connect.answer.ar);
      expect(b.report.evidence.every((e) => b.pages.includes(e.line))).toBe(true);
      expect(b.report.reason).toBeTruthy();
      expect(b.questions[8].evidence.slice(-3).map((e) => e.line)).toEqual(b.pages);
    }
    expect(saddle[2].questions[8].evidence[0].line).toBe(saddle[1].pages[1]);
  });
  exerciseBook({
    id: SADDLE,
    nights: saddle,
    invitation: HERDER_BOOK,
    gate: 'campHerdsPassed',
    canAsk: canAskRafi,
    field: 'testimony',
    limit: saddleLimit,
    action: 'fitColour',
    next: nextSighting,
    record: recordReport,
    inspect({ book, evidence, answer, choices }) {
      expect(evidence).toBe(book.report.evidence);
      expect(answer).toBe(book.report.answer);
      expect(new Set(choices)).toEqual(new Set(verdicts));
    },
  });
});
