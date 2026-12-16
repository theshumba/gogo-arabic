import { it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, cleanup, fireEvent, screen } from '@testing-library/react';
import Careers from './Careers.jsx';
import { book, restore, key } from './work.js';
import { service } from './service.js';
import { writeSettings, reloadSettings } from '../shell/settings.js';
import { WORDS } from '../../data/opening/learning.js';
import { describe } from './boards.js';

vi.mock('./workshopArt.js', () => ({ paintWorkshop: () => {}, workshopSize: [320, 224] }));
vi.mock('./rooms.js', () => ({ drawRoom: () => {}, sceneSize: [192, 112] }));
vi.mock('../../store/store.js', () => ({ store: { dispatch: vi.fn() } }));
beforeEach(() => {
  const db = new Map([['gogo-revamp:sound-off', '1']]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => db.get(k) ?? null,
    setItem: (k, v) => db.set(k, v),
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
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const go = () => fireEvent.keyDown(window, { code: 'KeyE' });
const read = () => restore(localStorage.getItem(key));
const current = () => {
  const s = read();
  return service(s, book(s));
};
const mount = () => render(<Careers onClose={() => {}} entry="Workshop" />);
function answer(d) {
  const id = d.label.answer;
  click(
    d.step.word === 1
      ? WORDS[id].en
      : id
          .split('/')
          .map((w) => WORDS[w].ar)
          .join(' / ')
  );
}
function begin() {
  mount();
  click(/Workshop apprentice/);
  click(/Start chapter 1/);
  go();
  answer(current());
  go();
}
it('walks to a real bench, resumes mid-card, signs the two labels and pays both trays once', () => {
  begin();
  click(/Hint ·/);
  const hint = current().desk.playing.hint;
  const element = document.querySelector('[data-place="' + hint + '"]');
  expect(element.dataset.marked).toBe('true');
  fireEvent.click(element);
  cleanup();
  mount();
  expect(current().desk.log.actions).toEqual([hint]);
  click(/Undo/);
  expect(current().desk.log.actions).toEqual([]);
  for (let i = 0; i < 10 && current().desk; i++) {
    const d = current().desk;
    const n = d.playing.hint;
    expect(document.querySelector('[data-place="' + n + '"]').getAttribute('aria-label')).toContain(
      describe(d.card.kind, n)
    );
    fireEvent.click(document.querySelector('[data-place="' + n + '"]'));
  }
  go();
  answer(current());
  go();
  answer(current());
  go();
  click('Sign and deliver');
  expect(current().r.complete).toBe(1);
  expect(read().books[1].earned).toBe(1);
  click(/Back to the order book/);
  go();
  click('Two players · pass device');
  click(/Start chapter 2/);
  go();
  answer(current());
  go();
  for (let i = 0; i < 10 && current().desk; i++)
    fireEvent.click(document.querySelector('[data-place="' + current().desk.playing.hint + '"]'));
  go();
  click(/Ready · Miller/);
  answer(current());
  expect(current().step.partner).toBe(true);
  expect(current().step.kind).toBe('bench');
});
it('supports the old trade selector and a free single-specialism refund', () => {
  begin();
  click('Orders');
  const right = WORDS.khubz;
  const option = screen.getByText(right.ar);
  fireEvent.click(option.closest('button'));
  click(/Skills \(/);
  click('Train Endurance');
  expect(book(read()).ranks[0]).toBe(1);
  click('Refund all baker skills');
  click('Refund Flatbreads only');
  expect(book(read()).ranks[0]).toBe(0);
  click('Workshop');
  fireEvent.change(screen.getByLabelText('Choose a trade'), { target: { value: '41' } });
  expect(screen.getByText('A third box of cups')).toBeTruthy();
  click('Packing');
  expect(screen.getByText('The parcel that rattled')).toBeTruthy();
});
