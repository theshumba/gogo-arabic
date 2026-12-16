import { expect, it } from 'vitest';
import { initial, neighbours, nextDay } from '../town.js';
import { greet, sendLine, cardWord, mailDue, thankYou, readMail } from '../society.js';
import { returnLine } from './returns.js';
import { voice } from './voices.js';
import { ask, respond, remember } from './table.js';
it('recalls 500 distinct personal details by birthday post at no extra cost', () => {
  expect(new Set(neighbours.map(returnLine)).size).toBe(500);
  for (const p of neighbours) {
    const { id, birthday } = p;
    const s = { ...initial(), day: birthday, id };
    const word = voice(p).word;
    expect(cardWord(s, id)).toBeNull();
    expect(sendLine(s, id, word)).toBe(s);
    const n = remember(respond(ask(s), 1), word);
    expect(cardWord(n, id)).toBe(word);
    expect(sendLine(n, id, 'wrong')).toBe(n);
    const later = nextDay(n);
    expect(sendLine(later, id, word)).toBe(later);
    for (const v of [n, greet(n, id, 0), greet(n, id, 1)]) {
      const card = sendLine(v, id, word);
      expect(card.friends[id].points).toBe(3);
      expect(card.coins).toBe(n.coins);
      expect(sendLine(card, id, word)).toBe(card);
      expect(mailDue(card, id)).toBe(false);
      const due = nextDay(card);
      expect(mailDue(due, id)).toBe(true);
      expect(thankYou(due, id)).toContain(returnLine(p));
      expect(mailDue(readMail(due, id), id)).toBe(false);
      expect(thankYou(greet({ ...due, day: birthday + 28 }, id, 0), id)).not.toContain(
        returnLine(p)
      );
    }
  }
});
