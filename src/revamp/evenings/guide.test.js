import { describe, it, expect } from 'vitest';
import { GUIDE, PATH_BOOK, guideLimit, canAskMariam } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/guide.js';
import { guide, openings, nextGuide, guideSomeone } from './tales/guide/index.js';
describe('Mariam and the last guide', () => {
  it('restores each of six question starters directly from the conversation', () => {
    checkReadings(GUIDE, guide, [
      ...openings,
      ...guide.flatMap((b) => [b.response, b.question, b.blank]),
    ]);
    expect(new Set(guide.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(guide.map((b) => b.question.ar)).size).toBe(24);
    expect(new Set(guide.map((b) => b.response.ar)).size).toBe(24);
    expect(new Set(guide.map((b) => b.connect.answer.ar)).size).toBe(6);
    for (const b of guide) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 207]);
      expect(seats[1].role).toBe('Mariam');
      const seen = b.questions[2];
      expect(b.pages[0].ar).toContain(seen.answer);
      expect(b.pages[0].ar).not.toContain(seen.choices.find((c) => c.ar !== seen.answer).ar);
      expect(b.pages[1].ar).toContain(b.question.ar);
      expect(b.blank.ar.replace('…', b.connect.answer.ar)).toBe(b.question.ar);
      expect(b.blank.en.replace('…', b.connect.answer.en)).toBe(b.question.en);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.questions[5].answer).toBe(b.response.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: GUIDE,
    nights: guide,
    invitation: PATH_BOOK,
    gate: 'mountainPassPassed',
    canAsk: canAskMariam,
    field: 'guidance',
    limit: guideLimit,
    action: 'askGuide',
    next: nextGuide,
    record: guideSomeone,
    inspect({ book, answer, words, choices }) {
      expect(new Set(choices.map((q) => q.ar.split(' ')[0])).size).toBe(4);
      expect(answer).toBe(book.question);
      expect(words).toBe(book.response);
    },
  });
});
