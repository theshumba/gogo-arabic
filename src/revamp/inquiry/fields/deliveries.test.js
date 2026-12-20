import { it, expect } from 'vitest';
import { checkHarakat, checkMechanical } from '../../../../scripts/revamp/check-arabic.mjs';
import { thursdays, dayAt, checkDay, fromMarket } from './deliveries.js';
import { paintPockets } from './contract.js';

it('accepts either copy of the same receipt exactly once, including a shuffled return visit', () => {
  const expected = [['0100'], ['1001', '0101'], ['0110'], ['1001'], ['0010', '0001'], ['1011']];
  expect(thursdays).toHaveLength(expected.length);
  for (let cycle = 0; cycle < 9; cycle++) {
    const positions = [0, 0, 0];
    for (const [k, base] of thursdays.entries()) {
      const day = dayAt(cycle * thursdays.length + k);
      positions[day.answers.indexOf(base.findings[0])]++;
      expect(new Set(day.slips)).toEqual(new Set(base.slips));
      expect(checkDay(day, [-1, 0, 0, 0]).at).toBe(0);
      for (let mask = 0; mask < 16; mask++) {
        const pattern = mask.toString(2).padStart(4, '0');
        const values = day.slips.map((p) => Number(pattern[base.slips.indexOf(p)]));
        const retry = checkDay(day, values);
        expect(!retry, base.title + ' ' + pattern).toBe(expected[k].includes(pattern));
        if (retry) {
          expect(retry.note.length).toBeGreaterThan(12);
          expect(day.slips[retry.at]).toBeTruthy();
        }
      }
    }
    expect(positions).toEqual([2, 2, 2]);
  }
});
it('uses the salt decision only when the player made it', () => {
  const question = (pick) => ({ records: { 'MKT-2': { step: 1, pick } } });
  expect(fromMarket(question(0))).toContain('asking Naim');
  expect(fromMarket(question(1))).toContain('four sacks');
  expect(fromMarket({ records: { 'MKT-2': { step: 0 } } })).toBe(fromMarket({ locked: true }));
});
it('gives every pocket a text equivalent and a distinct mark, with vowelled classroom lines', () => {
  const lines = thursdays.flatMap((day) => [day.question, ...day.slips, ...day.findings]);
  expect(lines).toHaveLength(48);
  const arabic = lines.map(({ ar }, id) => ({ text: ar, id }));
  expect([...Object.values(checkHarakat(arabic)).flat(), ...checkMechanical(arabic)]).toEqual([]);
  for (let i = 0; i < 4; i++) {
    const pictures = new Set();
    for (const value of [-1, 0, 1]) {
      const readings = [-1, -1, -1, -1];
      readings[i] = value;
      const art = new Uint32Array(240 * 88),
        labels = [];
      paintPockets(
        (x, y, w, h, c) => {
          if (!c || x < 0 || x + w > 240 || y < 0 || y + h > 88) throw Error('Outside the book');
          for (let j = y; j < y + h; j++)
            art.fill(parseInt(c.slice(1), 16), j * 240 + x, j * 240 + x + w);
        },
        readings,
        i,
        (l) => labels.push(l)
      );
      expect(art.includes(0)).toBe(false);
      expect(labels.filter((l) => l.label.startsWith('Current'))).toHaveLength(1);
      expect(labels.find((l) => l.label.startsWith('Current')).label).toContain(
        ['To read', 'Set aside', 'Recorded'][value + 1]
      );
      pictures.add(art.reduce((sum, n) => Math.imul(sum ^ n, 17), 0));
    }
    expect(pictures.size).toBe(3);
  }
});
