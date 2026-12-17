import { describe, it, expect } from 'vitest';
import { PROMISE, GOAT_BOOK, promiseLimit, canAskImad } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/promise.js';
import { promise, nextPledge, keepWord } from './tales/promise/index.js';
describe('Imad and the first promise', () => {
  it('distinguishes the two directions of every promise using the original words', () => {
    checkReadings(
      PROMISE,
      promise,
      promise.flatMap((b) => [b.giver, b.recipient, b.words, b.pledge, b.reverse])
    );
    expect(
      new Set(promise.map((b) => composition(b.number, false, 9).landmarks[0].name)).size
    ).toBe(6);
    expect(new Set(promise.map((b) => b.words.ar)).size).toBe(24);
    expect(new Set(promise.map((b) => b.pledge.ar)).size).toBe(23);
    for (const b of promise) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 200]);
      expect(seats[1].role).toBe('Imad');
      const scene = b.questions[2];
      expect(b.pages[0].ar).toContain(scene.answer);
      expect(b.pages[0].ar).not.toContain(scene.choices.find((c) => c.ar !== scene.answer).ar);
      expect(b.pages[1].ar).toContain(b.pledge.ar);
      expect(b.pages[1].ar).not.toContain(b.reverse.ar);
      expect(b.connect.answer).toBe(b.giver);
      expect(b.connect.choices).toContain(b.recipient);
      expect(b.pledge.ar.split(' ')[1]).toBe(b.giver.ar);
      expect(b.reverse.ar.split(' ')[1]).toBe(b.recipient.ar);
      expect(b.questions[5].answer).toBe(b.pledge.ar);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: PROMISE,
    nights: promise,
    invitation: GOAT_BOOK,
    gate: 'mountainPassPassed',
    canAsk: canAskImad,
    field: 'bridges',
    limit: promiseLimit,
    action: 'findGiver',
    next: nextPledge,
    record: keepWord,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.pledge);
      expect(words).toBe(book.words);
    },
  });
});
