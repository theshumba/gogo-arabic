import { it, expect } from 'vitest';
import { markPart, traceMarks, traceReady, touchPlank, words } from './plank.js';
it('keeps off-board taps off the plank and follows each model to its ending', () => {
  for (const word of [0, 1]) {
    let marks = traceMarks(word);
    expect(traceReady(marks)).toBe(false);
    expect(touchPlank(word, marks, 2, 2)).toBe(marks);
    expect(markPart(marks, 0)[0].every(Boolean)).toBe(true);
    expect(marks[0].some(Boolean)).toBe(false);
    for (const [i, { points }] of words[word].entries()) {
      for (const [x, y] of points) {
        if (marks[i].every(Boolean)) break;
        marks = touchPlank(word, marks, x, y);
      }
      expect(marks[i].every(Boolean)).toBe(true);
      expect(
        marks
          .slice(i + 1)
          .flat()
          .some(Boolean)
      ).toBe(false);
    }
    expect(traceReady(marks)).toBe(true);
    expect(touchPlank(word, marks, 2, 2)).toBe(marks);
  }
});
it('can rub out and replace just the opening letter', () => {
  expect(words[0].slice(3)).toEqual(words[1].slice(2));
});
