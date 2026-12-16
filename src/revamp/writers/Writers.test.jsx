import { it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, cleanup, fireEvent, screen } from '@testing-library/react';
import Writers from './Writers.jsx';
import { read, view, key } from './studio.js';
import { writeSettings, reloadSettings } from '../shell/settings.js';
vi.mock('./Room.jsx', () => ({ Room: () => null }));
vi.mock('../../store/store.js', () => ({ store: { dispatch: vi.fn() } }));
beforeEach(() => {
  const m = new Map([['gogo-revamp:sound-off', '1']]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => m.set(k, v),
  });
  vi.stubGlobal('Image', class {});
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  writeSettings({ reducedMotion: true });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  reloadSettings();
});
function open(close = () => {}) {
  render(<Writers opening={{ facts: { errand: true } }} onClose={close} />);
}
const tap = (name) => fireEvent.click(screen.getByRole('button', { name }));
const at = (field, n) =>
  fireEvent.click(document.querySelector('[data-' + field + '="' + n + '"]'));
const now = () => view(read().state);
it('composes the first page, keeps progress on reload and offers a copy before closing', () => {
  const close = vi.fn();
  open(close);
  tap('Open the first page');
  at('mark', 0);
  expect(now().stage).toBe('source');
  at('mark', now().page.proof[0]);
  at('choice', 1);
  at('choice', 0);
  at('write', 0);
  at('tile', 0);
  cleanup();
  open(close);
  expect(now().draft.tiles).toEqual([0]);
  const { words } = now();
  for (let i = 1; i < words.length; i++) at('tile', i);
  tap('Check my line');
  tap('Add my own words');
  const input = screen.getByLabelText('Personal paragraph');
  fireEvent.change(input, { target: { value: 'Private line at the window' } });
  tap('Keep this page');
  expect(now().stage).toBe('read');
  expect(localStorage.getItem(key)).not.toContain('Private line');
  tap('Close');
  expect(close).not.toHaveBeenCalled();
  tap('Stay in the room');
  tap('Write the next page');
  expect(now().i).toBe(1);
});
it('hides the meaning for a stranger, then reveals the help on request', () => {
  open();
  tap('Browse');
  at('work', 'STR-OAS-01');
  tap('Meet this visitor');
  const w = now().page.witness;
  expect(screen.queryByText(w.en)).toBeNull();
  tap('Help with Arabic');
  expect(screen.getByText(w.en)).toBeTruthy();
});
it('recasts the second actor using the player’s own rehearsal through a whole final scene', () => {
  const id = 'PLA-1';
  localStorage.setItem(
    key,
    JSON.stringify({
      v: 1,
      work: id,
      mode: 'read',
      cursor: 19,
      files: { [id]: { bound: Array.from({ length: 20 }, (_, i) => [i % 2, 1 - (i % 2)]) } },
    })
  );
  open();
  tap('Perform my play');
  tap('Take the second part');
  at('cue', 0);
  at('actor', 0);
  expect(screen.getByText(/That line was in the first draft/)).toBeTruthy();
  tap('Ask the prompter');
  at('cue', 1);
  fireEvent.change(screen.getByLabelText('Choose scene'), { target: { value: '19' } });
  at('cue', 38);
  at('actor', 0);
  expect(screen.getByText(/All 20 scenes performed/)).toBeTruthy();
  expect(now().i).toBe(19);
  tap('Return to pages');
  expect(screen.queryByText(/All 20 scenes performed/)).toBeNull();
});
it('retains the first editorial choice midway through cutting the draft by one third', () => {
  const id = 'PRO-01';
  localStorage.setItem(
    key,
    JSON.stringify({
      v: 1,
      work: id,
      mode: 'read',
      cursor: 11,
      files: { [id]: { bound: Array.from({ length: 12 }, () => [1, 0]) } },
    })
  );
  open();
  tap('Next step');
  at('mark', now().page.proof[0]);
  expect(now().stage).toBe('sort');
  at('set', 0);
  expect(now().draft.proof).toBe(1);
  at('set', 2);
  cleanup();
  open();
  expect(now().stage).toBe('sort');
  expect(now().draft.proof).toBe(2);
  at('set', 0);
  expect(now().stage).toBe('choose');
});
