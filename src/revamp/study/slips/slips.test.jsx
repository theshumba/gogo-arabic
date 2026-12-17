import { expect, it, vi, afterEach } from 'vitest';
import { render, fireEvent, cleanup, screen } from '@testing-library/react';
import { beads, folded, trayOf, compare } from './paper.js';
import { wordSenses, gloss } from './words.js';
import Slip from './Slip.jsx';
import { canonical } from '../text.js';
import { readStart, saveStart, freshStart } from '../starting.js';
afterEach(() => {
  cleanup();
  localStorage.clear();
});
const tap = (name) => fireEvent.click(screen.getByRole('button', { name }));
it('keeps the vowels that separate a camel from a sentence, the ending and the doubled letter', () => {
  expect(gloss('الْجَمَلُ.').en).toBe('the camel');
  expect(gloss('الْجُمَلُ').en).toBe('the sentences');
  expect(gloss('مَنْ').en).not.toEqual(gloss('مِنْ').en);
  expect(gloss('الجمل')).toBeNull();
  expect(gloss('لَا مَنْ')).toBeNull();
  expect(beads('أُمِّي،')[1].marks).toHaveLength(2);
  expect(beads('مَدْرَسَةٌ').at(-1).name).toBe('tā marbūṭa');
  expect(beads('مُؤْمِنٌ')[1].name).toBe('hamza on wāw');
  expect(wordSenses.size).toBeGreaterThan(200);
  for (const [word, sense] of wordSenses) {
    expect(gloss(word).en).toBe(sense);
    expect(
      beads(word)
        .map((b) => b.glyph)
        .join('')
    ).toBe(word);
  }
});
it('folds at punctuation or six words without swallowing the last fragment', () => {
  for (const s of [
    'كَيْفَ أَنْتَ؟ بَيْتِي هُنَا.',
    'هُوَ هُنَا هُوَ هُنَا هُوَ هُنَا هُوَ هُنَا هُوَ.',
    '« هُنَا، » ثُمَّ هُنَاكَ.',
    'أَنْتَ، وَأَنْتِ.',
  ]) {
    const blocks = folded(s);
    expect(blocks.flat().join(' ')).toBe(s);
    for (const block of blocks) expect(block.length).toBeLessThanOrEqual(6);
  }
  expect(folded('only English')).toEqual([]);
});
it('offers exactly the right words once each and gives a distinct mark hint', () => {
  const q = trayOf(['مَنْ', 'مِنْ', 'مَنْ']);
  expect(q.tray).not.toEqual(q.slots);
  expect(compare([canonical('مِنْ')], q)).toEqual({ wrong: 0, sameBase: true });
  expect(compare(q.slots, q).complete).toBe(true);
  expect(trayOf(['تَكَلَّمَ']).letters).toBe(true);
  expect(trayOf(['مَ', 'مَ'])).toBeNull();
  expect(trayOf(['فِي']).slots).toEqual(['فِ', 'ي']);
});
it('respects the independent reading preference. A switch never grades or changes a saved profile', () => {
  const used = vi.fn();
  saveStart({ ...freshStart(), read: 2, listen: 0 });
  const before = readStart();
  const row = { ar: 'فِي الْبَيْتِ.', en: 'In the house.' };
  const view = render(<Slip row={row} onHelp={used} />);
  expect(used).not.toHaveBeenCalled();
  tap('Read in steps');
  expect(used).toHaveBeenCalledTimes(1);
  tap('Cover my line');
  const tray = document.querySelectorAll('.sl-tray button');
  fireEvent.click(tray[0]);
  expect(screen.getByText(/Check word/)).toBeTruthy();
  tap('Take one back');
  fireEvent.click(tray[1]);
  fireEvent.click(tray[0]);
  expect(screen.getByText(/back in their places/)).toBeTruthy();
  tap('Short lines');
  tap('Whole meaning');
  expect(screen.getByText(/In the house/)).toBeTruthy();
  view.rerender(<Slip ar="مِنَ الْبَيْتِ." />);
  expect(document.querySelector('.sl-lamp')).toBeNull();
  expect(readStart()).toEqual(before);
});
it('does not offer a hidden or missing note', () => {
  render(<Slip row={null} />);
  expect(document.querySelector('button')).toBeNull();
});
