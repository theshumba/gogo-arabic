import { it, expect } from 'vitest';
import { nearShore, onShore } from './shore.js';
import { aboutTheSea, inviteLine, invitation } from './invitation.js';
it('recognises a place at the water’s edge even on a narrow phone', () => {
  expect(nearShore(2, 2)).toBe(-1);
  for (const [i, [u, v]] of onShore.slice(0, 6).entries()) {
    for (const x of [-15, 0, 15])
      for (const y of [-15, 0, 15]) {
        expect(nearShore(u + x, v + y)).toBe(i);
      }
  }
});
it('makes each carving a large separate tap target when looking for the marks', () => {
  for (const x of [1, 60]) for (const y of [83, 144]) expect(nearShore(x, y, true)).toBe(6);
  for (const x of [77, 144]) for (const y of [94, 155]) expect(nearShore(x, y, true)).toBe(7);
  expect(nearShore(24, 114)).toBe(-1);
});
it('keeps each combination about the sea and allows a question with or without the vowels', () => {
  for (let a = 0; a < 3; a++)
    for (let b = 0; b < 3; b++)
      for (let c = 0; c < 3; c++)
        for (let d = 0; d < 4; d++) {
          const words = inviteLine([a, b, c, d], 0);
          expect(aboutTheSea(words)).toBe(true);
          expect(invitation.parts.flat().map((row) => row[0])).not.toContain(words);
        }
  expect(aboutTheSea('sea?')).toBe(false);
  expect(aboutTheSea('I wanted to ask you about the market.')).toBe(false);
  expect(aboutTheSea('May I ask you about the sea, Mum?')).toBe(true);
  expect(aboutTheSea('أمي، هل لك أن تحدثيني عن البحر؟')).toBe(true);
});
