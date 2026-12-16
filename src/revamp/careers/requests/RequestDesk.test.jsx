import { it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, cleanup, fireEvent, screen } from '@testing-library/react';
import Careers from '../Careers.jsx';
import { restore, key } from '../work.js';
import { requestView, wordsOf } from './desk.js';
import { requests } from './list.js';
import { writeSettings, reloadSettings } from '../../shell/settings.js';
vi.mock('../workshopArt.js', () => ({ paintWorkshop: () => {}, workshopSize: [320, 224] }));
vi.mock('../requestArt.js', () => ({
  requestMarker: () => null,
  paintSlip: () => {},
  noteSize: [160, 38],
}));
vi.mock('../rooms.js', () => ({ drawRoom: () => {}, sceneSize: [192, 112] }));
vi.mock('../../../store/store.js', () => ({ store: { dispatch: vi.fn() } }));
beforeEach(() => {
  const d = new Map([['gogo-revamp:sound-off', '1']]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => d.get(k) ?? null,
    setItem: (k, v) => d.set(k, v),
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
const tap = (name) => fireEvent.click(screen.getByRole('button', { name }));
const mount = () => render(<Careers onClose={() => {}} entry="Workshop" />);
const saved = () => restore(localStorage.getItem(key));
const view = () => requestView(saved());
const press = (selector) => fireEvent.click(document.querySelector(selector));
const go = () => fireEvent.keyDown(window, { code: 'KeyE' });
it('keeps a written tile through re-entry and sends the chosen reply to a later visitor', () => {
  mount();
  tap(/Workshop apprentice/);
  tap(/Arabic at work/);
  expect(view().request.id).toBe('WRK-BAK-1');
  press('[data-question="1"]');
  tap(/Prepare at/);
  go();
  tap('Show model');
  press('[data-tile="0"]');
  cleanup();
  mount();
  expect(view().entry.cards).toEqual([0]);
  const phrase = view().branch.write;
  for (let i = 1; i < wordsOf(phrase).length; i++) press('[data-tile="' + i + '"]');
  tap('Fold reply');
  go();
  tap('Send to Salim');
  expect(view().committed).toBe(1);
  expect(document.querySelector('[data-shelf]')?.dataset.shelf).toBe(view().request.id);
  tap('Visit the cook');
  go();
  const before = saved();
  press('[data-recall="0"]');
  expect(saved()).toEqual(before);
  press('[data-recall="1"]');
  expect(view().revisits).toBe(1);
  tap('Back to workshop');
  expect(saved().career).toBe(0);
  expect(screen.getByRole('button', { name: /Start chapter 1/ })).toBeTruthy();
  const savedBooks = saved().books;
  fireEvent.click(screen.getByText('Visit a station · controls'));
  tap(/^Partner/);
  fireEvent.click(screen.getByText('Salim · A softer loaf'));
  const again = document.querySelectorAll('.rq-station .rq-reply');
  fireEvent.click(again[0]);
  expect(screen.getByText('Try the other question.')).toBeTruthy();
  fireEvent.click(again[1]);
  expect(screen.getByText('That’s the question you asked.')).toBeTruthy();
  expect(saved().books).toEqual(savedBooks);
});
it('requires the bookbinder to find the note and lets a typed reply omit vowels', () => {
  mount();
  tap(/Workshop apprentice/);
  tap('All requests');
  fireEvent.change(screen.getByLabelText('Request group'), { target: { value: 'Folded notes' } });
  const r = requests.find((q) => q.id === 'WRK-BIN-1');
  press('[data-brief="' + r.id + '"]');
  expect(screen.queryByText(r.title)).toBeNull();
  go();
  tap('Unfold the note');
  expect(screen.getByText(r.title)).toBeTruthy();
  press('[data-question="0"]');
  tap('Ask something else');
  press('[data-question="1"]');
  tap(/Prepare at/);
  go();
  tap('Type in Arabic');
  const input = screen.getByLabelText('Write in Arabic');
  fireEvent.change(input, { target: { value: 'A private letter' } });
  tap('Fold reply');
  expect(localStorage.getItem(key)).not.toContain('A private letter');
  fireEvent.change(input, {
    target: { value: r.paths[1].write.ar.replace(/[\u064b-\u0652\u0670]/gu, '') },
  });
  tap('Fold reply');
  go();
  tap('Send to Yusuf');
  expect(view().committed).toBe(1);
  expect(document.querySelector('[data-shelf]')?.dataset.shelf).toBe(view().request.id);
  expect(saved().books[r.job].earned).toBe(2);
});
it('opens a council hearing and keeps the first entry without saving the typed evidence', () => {
  mount();
  tap(/Workshop apprentice/);
  tap('All requests');
  fireEvent.change(screen.getByLabelText('Request group'), { target: { value: 'Hearings' } });
  fireEvent.change(screen.getByLabelText('Find a request'), {
    target: { value: 'The blank page' },
  });
  press('[data-brief="PET-PAL-6"]');
  press('[data-question="0"]');
  tap(/Prepare at/);
  go();
  press('[data-stop="2"]');
  go();
  cleanup();
  mount();
  expect(view().entry.progress).toBe(1);
  expect(screen.getByText(/Earlier answers/)).toBeTruthy();
  tap('Write from memory');
  const input = screen.getByLabelText('Enter the Arabic');
  fireEvent.change(input, { target: { value: 'Personal letter to be discarded' } });
  tap('Record entry');
  expect(view().entry.progress).toBe(1);
  expect(localStorage.getItem(key)).not.toContain('Personal letter');
  fireEvent.change(input, { target: { value: 'نسخة من السجل' } });
  tap('Record entry');
  expect(view().entry.progress).toBe(2);
  go();
  press('[data-stop="1"]');
  go();
  expect(view().entry.progress).toBe(3);
  expect(screen.getAllByText(/Read the record/).length).toBeGreaterThan(0);
});
