import { describe, it, expect } from 'vitest';
import { SOUP, CLOUD_BOOK, soupLimit, canAskHarun } from './serialLog.js';
import { checkReadings } from './seriesChecks.js';
import { exerciseBook } from './deskChecks.js';
import { composition } from './art/soup.js';
import { soup, plates, nextBowl, serveGuest } from './tales/soup/index.js';
describe('Harun and the accounts of a long snow', () => {
  it('keeps the serving counts in the story and the ledger in agreement', () => {
    checkReadings(SOUP, soup, [
      ...plates,
      ...soup.flatMap((b) => [b.need, ...b.amounts, b.gift, b.voice]),
    ]);
    expect(new Set(soup.map((b) => composition(b.number, false, 9).landmarks[0].name)).size).toBe(
      6
    );
    expect(new Set(soup.map((b) => b.gift.ar)).size).toBe(24);
    expect(new Set(soup.map((b) => b.voice.ar)).size).toBe(24);
    expect(soup.filter((b) => b.left)).toHaveLength(12);
    expect(soup.map((b) => b.total)).toEqual([
      3, 4, 2, 7, 3, 8, 4, 6, 3, 7, 3, 7, 5, 6, 3, 7, 6, 6, 5, 8, 4, 6, 5, 2,
    ]);
    for (const b of soup) {
      const { seats } = composition(b.number, false, 9);
      expect(seats.map((s) => s.row)).toEqual([9, 187]);
      expect(seats[1].role).toBe('Harun');
      const scene = b.questions[2];
      expect(b.pages[0].ar).toContain(scene.answer);
      expect(b.pages[0].ar).not.toContain(scene.choices.find((c) => c.ar !== scene.answer).ar);
      let page = b.pages[1].ar;
      for (const n of b.amounts) {
        expect(page).toContain(n.ar);
        page = page.slice(page.indexOf(n.ar) + n.ar.length);
      }
      expect(b.connect.answer).toBe(plates[b.total - 1]);
      expect(b.connect.choices).toContain(b.connect.answer);
      expect(b.questions[8].evidence.map((e) => e.line)).toEqual(b.pages);
    }
  });
  exerciseBook({
    id: SOUP,
    nights: soup,
    invitation: CLOUD_BOOK,
    gate: null,
    canAsk: canAskHarun,
    field: 'bowls',
    limit: soupLimit,
    action: 'fillBowl',
    next: nextBowl,
    record: serveGuest,
    inspect({ book, answer, words, choices }) {
      expect(choices).toHaveLength(4);
      expect(answer).toBe(book.gift);
      expect(words).toBe(book.voice);
    },
  });
});
