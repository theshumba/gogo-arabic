import { describe, it, expect } from 'vitest';
import { splitFirstLetter } from '../shell/letters.js';
import { wordStatus } from '../shell/WordBook.jsx';

describe('word moment', () => {
  it('lights the first letter together with its harakat and names it', () => {
    expect(splitFirstLetter('كِتَابٌ')).toEqual({ first: 'كِ', rest: 'تَابٌ', name: 'kāf' });
    expect(splitFirstLetter('نَخْلَةٌ').name).toBe('nūn');
  });
});

describe('word book', () => {
  it('keeps heard and learned apart', () => {
    expect(wordStatus(undefined)).toBe(null);
    expect(wordStatus({ heardAt: 1, modalities: {} })).toBe('heard');
    expect(wordStatus({ heardAt: 1, taughtAt: 2, modalities: {} })).toBe('heard');
    expect(wordStatus({ heardAt: 1, taughtAt: 2, modalities: { listen: { card: {} } } })).toBe('learned');
  });
});
