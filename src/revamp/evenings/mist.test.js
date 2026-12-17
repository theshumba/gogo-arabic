import { describe, it, expect } from 'vitest';
import { MIST, BOOTS_BOOK, mistLimit, canAskAdila } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/mist.js';
import { mist, positions, nextMountainPost, deliverLetter } from './tales/mist/index.js';
describe('Adila’s two villages', () => {
  it('exchanges places using each pair of directions and preserves the words of page one', () => {
    const jobs = mist.map((_, mail) => nextMountainPost({ marks: '0'.repeat(24), mail }));
    checkReadings(MIST, mist, [
      ...positions,
      ...mist.flatMap((b) => [
        b.written.statement,
        b.reverse.statement,
        b.reverse.blank,
        b.note.words,
      ]),
      ...jobs.flatMap((job) => job.choices),
    ]);
    expect(new Set(mist.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(mist.map((b) => b.written.statement.ar)).size).toBe(24);
    expect(new Set(mist.map((b) => b.note.address.ar)).size).toBe(11);
    expect(new Set(mist.map((b) => b.note.words.ar)).size).toBe(24);
    expect(new Set(mist.map((b) => b.connect.answer.ar)).size).toBe(4);
    for (const b of mist) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 210]);
      expect(seats[1].role).toBe('Adila');
      expect(b.pages[0].ar).toContain(b.written.statement.ar);
      expect(b.reverse.blank.ar.replace('…', b.connect.answer.ar)).toBe(b.reverse.statement.ar);
      expect(b.connect.choices).toContain(b.connect.answer);
      const words = b.written.statement.ar.split(' '),
        swapped = b.reverse.statement.ar.split(' ');
      expect(swapped[0]).toBe(words[2].replace(/ِ\.$/u, 'ُ'));
      expect(swapped[2]).toBe(words[0].replace(/ُ$/u, 'ِ.'));
      expect(positions.findIndex((p) => p.ar === words[1]) ^ 1).toBe(
        positions.findIndex((p) => p.ar === swapped[1])
      );
      expect(b.questions[2].answer).toBe(b.written.part.ar);
      expect(b.questions[5].answer).toBe(b.reverse.part.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: MIST,
    nights: mist,
    invitation: BOOTS_BOOK,
    gate: 'mountainArrivalPassed',
    canAsk: canAskAdila,
    field: 'mail',
    limit: mistLimit,
    action: 'swapView',
    next: nextMountainPost,
    record: deliverLetter,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.note.address);
      expect(words).toBe(book.note.words);
    },
  });
});
