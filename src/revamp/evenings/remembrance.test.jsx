import { afterEach, describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { books } from './catalogue.js';
import { neighbours } from './tales/neighbours.js';
import { blank, fresh, loadLog, logKey } from './log.js';
import Evenings from './Evenings.jsx';

vi.mock('./art/twilight.js', () => ({
  composition: () => ({ seats: [] }),
  scene: () => null,
  paint: () => null,
  castArt: async () => null,
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
function fixture(rows) {
  const log = blank();
  for (const [n, ending] of rows) {
    const id = books[n - 1].id;
    log.files[id] = { ...fresh(), page: 8, turn: 6, ending };
    log.current = id;
  }
  const store = new Map([[logKey, JSON.stringify(log)]]);
  vi.stubGlobal('localStorage', {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
  });
}
describe('a return to a story', () => {
  it('preserves a listener’s choice in both directions after the other half is told', () => {
    fixture([
      [1, 1],
      [13, 0],
    ]);
    const id = books[0].id;
    render(<Evenings entry={id} onClose={() => {}} />);
    const a = neighbours[id],
      b = neighbours[a.sibling];
    expect(screen.getByText(a.news[0].ar)).toBeTruthy();
    expect(screen.queryByText(a.news[0].en)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Meaning' }));
    expect(screen.getByText(a.news[0].en)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Revisit/ }));
    expect(screen.getByText(b.news[1].ar)).toBeTruthy();
    expect(loadLog().current).toBe(a.sibling);
  });
  it('leaves the second story in its location and accepts a first street entry exactly once', () => {
    fixture([[5, 0]]);
    const first = render(<Evenings entry={books[4].id} onClose={() => {}} />);
    expect(screen.getByText(/Find the thread inside/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Next door/ })).toBeNull();
    first.unmount();
    const entry = books[17].id;
    const second = render(<Evenings entry={entry} onClose={() => {}} />);
    expect(loadLog().files[entry]).toEqual(fresh());
    fireEvent.click(screen.getByRole('button', { name: 'Next line' }));
    second.unmount();
    render(<Evenings entry={entry} onClose={() => {}} />);
    expect(loadLog().files[entry].page).toBe(1);
    expect(screen.getByText('Hassan · 2 of 8')).toBeTruthy();
  });
});
