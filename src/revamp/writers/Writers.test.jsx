import { it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, cleanup, fireEvent, screen } from '@testing-library/react';
import Writers from './Writers.jsx';
import { eveningSlips } from './memorySlips.js';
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
it('can play either part of the short street play and see only ten selected scenes', () => {
  const id = 'PRO-11',
    book = {
      v: 1,
      work: id,
      mode: 'read',
      cursor: 19,
      files: { [id]: { bound: Array.from({ length: 20 }, () => [0, 1]) } },
    };
  localStorage.setItem(key, JSON.stringify(book));
  render(
    <Writers opening={{ facts: { errand: true, boundManuscript: true } }} onClose={() => {}} />
  );
  tap('Read the finished copy');
  tap('Perform in the square');
  expect(screen.getByLabelText('Choose scene').options).toHaveLength(10);
  tap('Play the caller');
  at('actor', 1);
  expect(screen.getByText(/That line was in the first draft/)).toBeTruthy();
  at('actor', 0);
  tap('Play the porter');
  at('cue', 0);
  at('actor', 1);
  at('cue', 1);
  tap('Back to the reading copy');
  expect(screen.queryByLabelText('Choose scene')).toBeNull();
  expect(read().state).toEqual(book);
});
it('quotes a memory without putting prose in saved progress and warns on close', () => {
  const id = 'PRO-12',
    book = {
      v: 1,
      work: id,
      mode: 'read',
      cursor: 19,
      files: { [id]: { bound: Array.from({ length: 20 }, () => [0, 1]) } },
    };
  localStorage.setItem(key, JSON.stringify(book));
  const close = vi.fn();
  render(
    <Writers
      opening={{ facts: { errand: true, boundManuscript: true, heardMumRoad: true } }}
      onClose={close}
    />
  );
  tap('Read the finished copy');
  fireEvent.click(screen.getByText('Mum’s 48 evenings'));
  fireEvent.change(screen.getByLabelText('Choose a bundle'), { target: { value: '7' } });
  tap('Earlier');
  at('memory', 'MUM-PAL-6');
  expect(screen.getByText('«' + eveningSlips.at(-1).ar + '»', { selector: 'p' })).toBeTruthy();
  expect(read().state).toEqual(book);
  tap('Close');
  expect(close).not.toHaveBeenCalled();
  tap('Stay in the room');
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
it('answers a visitor in the language they used, returns to the same answer and never repeats the visit', () => {
  open();
  tap('Browse');
  at('work', 'STR-OAS-01');
  tap('Meet this visitor');
  tap('Read word by word');
  tap('Next word');
  const p = now().page;
  expect(document.querySelector('.kt-ar[role=status]').textContent).toBe(
    p.witness.ar.split(' ').slice(0, 2).join(' ')
  );
  at('mark', p.proof[0]);
  at('choice', 1);
  expect(document.querySelector('[data-follow] .kt-ar').textContent).toEqual(p.answers[1].ar);
  cleanup();
  open();
  expect(document.querySelector('[data-follow] .kt-ar').textContent).toEqual(p.answers[1].ar);
  tap('Change opening');
  at('choice', 0);
  expect(document.querySelector('[data-follow] .kt-ar').textContent).toEqual(p.answers[0].ar);
  at('choice', 1);
  at('write', 1);
  for (let i = 0; i < now().words.length; i++) at('tile', i);
  tap('Check my line');
  tap('Hand over my note');
  tap('Read our exchange');
  expect(document.querySelectorAll('[data-exchange] .kt-ar')).toHaveLength(4);
  tap('Cover my lines');
  expect(document.querySelectorAll('[data-exchange] .kt-ar')).toHaveLength(2);
  tap('Return to pages');
  expect(screen.queryByText('Rewrite this page')).toBeNull();
});
it('asks about another actual visit, keeps a typed recollection private and follows its source', () => {
  const id = 'STR-MTN-03',
    prior = 'STR-OAS-01';
  const saved = {
    v: 1,
    work: id,
    mode: 'read',
    cursor: 0,
    files: { [id]: { bound: [[0, 0]] }, [prior]: { bound: [[1, 1]] } },
  };
  localStorage.setItem(key, JSON.stringify(saved));
  render(
    <Writers opening={{ facts: { errand: true, boundManuscript: true } }} onClose={() => {}} />
  );
  tap('Read our exchange');
  expect(document.querySelector('[data-revisit]').dataset.revisit).toBe(prior);
  at('memory', 0);
  expect(document.querySelector('[data-recalled]')).toBeNull();
  tap('Write from memory');
  const input = screen.getByLabelText('Write from memory');
  fireEvent.change(input, { target: { value: 'Private practice only' } });
  tap('Check against my page');
  expect(localStorage.getItem(key)).toBe(JSON.stringify(saved));
  expect(document.querySelector('[data-recalled]')).toBeNull();
  tap('Show both lines');
  at('memory', 1);
  tap('Look at that visit');
  expect(now().book.id).toBe(prior);
  expect(now().stage).toBe('read');
});
