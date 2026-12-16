import { it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { WORDS } from '../../../data/opening/learning.js';
import { readHousehold } from '../../household/ledger.js';
import { writeSettings, reloadSettings } from '../../shell/settings.js';
import Town from '../Town.jsx';
import { desk, openPages } from './table.js';

const state = () => readHousehold().town;
const press = (name) => fireEvent.click(screen.getByRole('button', { name }));
const word = (id) => press(new RegExp(WORDS[id].ar));
const mount = () => render(<Town onClose={() => {}} />);
function fake() {
  const data = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
  });
  vi.stubGlobal(
    'Image',
    class {
      async decode() {
        throw Error('No picture available');
      }
    }
  );
  writeSettings({ reducedMotion: true });
  vi.useFakeTimers();
}
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  reloadSettings();
});

it('can return for a family introduction and a permanent lane decision through text alone', () => {
  fake();
  const view = mount();
  press('Sit and talk');
  const d = desk(state());
  press(d.voice.question);
  expect(document.body.textContent).toContain(d.voice.answer);
  press(new RegExp('Meet family'));
  press('Keep a word from this story');
  const buttons = [...document.querySelectorAll('.ts-speaker-cards button')];
  fireEvent.click(buttons.find((b) => !b.textContent.includes(WORDS[d.voice.word].ar)));
  expect(document.body.textContent).toContain('Look for bread');
  press('Show meanings');
  word(d.voice.word);
  const guest = desk(state()).guest;
  expect(guest.lane).not.toBe(d.p.lane);
  press('Open the invitation');
  const [a, b] = d.c.guests,
    [path, other] = d.c.story.paths;
  press(new RegExp('Invite ' + b.name));
  press(new RegExp('Invite ' + a.name));
  word(path.word);
  word(other.word);
  press(other.action);
  expect(desk(state()).c.phase).toBe('tomorrow');
  const old = readHousehold();
  press('Next day');
  expect(readHousehold().farm.day).toBe(old.farm.day + 1);
  expect(openPages(state()).due).toEqual([0]);
  view.unmount();
  mount();
  press('Sit and talk');
  word(d.voice.word);
  expect(desk(state()).n.joined).toBe(1);
  fireEvent.keyDown(window, { key: '3' });
  press('See what changed');
  expect(document.body.textContent).toContain(other.ending);
  press(/Notebook/);
  press(/Lanes · 1/);
  press(new RegExp(d.c.story.title));
  expect(document.body.textContent).toContain(other.ending);
  fireEvent.keyDown(window, { key: '2' });
  press('Sit with ' + guest.name);
  expect(state().id).toBe(guest.id);
  expect(document.body.textContent).toContain(desk(state()).voice.question);
  press('Leave table');
  expect(screen.getByRole('button', { name: 'Spoken today' })).toBeTruthy();
  press('Neighbours');
  fireEvent.change(screen.getByRole('combobox', { name: 'Show' }), {
    target: { value: 'Conversations' },
  });
  expect(screen.getByText('1 of 500')).toBeTruthy();
}, 20000);

it('can put two neighbours on one page, picking up a half-finished book after reloading', () => {
  fake();
  const start = mount();
  const recordWord = () => {
    const d = desk(state());
    press(d.voice.question);
    press(/Meet a neighbour/);
    press('Keep a word from this story');
    word(d.voice.word);
    return d;
  };
  press('Sit and talk');
  const a = recordWord();
  press(/Send a birthday card/);
  expect(state().friends[0].cardMemory).toBe(0);
  press(/Notebook/);
  const query = screen.getByRole('searchbox', { name: 'Search conversations' });
  fireEvent.change(query, { target: { value: 'no matches here' } });
  expect(document.body.textContent).toContain('No match');
  fireEvent.change(query, { target: { value: 'خبز' } });
  expect(document.body.textContent).not.toContain('No match');
  press('Back to table');
  press('Write a shared page');
  press('Next');
  press('Previous');
  press(/Write with /);
  const partner = state().civic.folio.partner;
  start.unmount();
  mount();
  press('Continue the shared page');
  const b = recordWord();
  expect(b.p.id).toBe(partner);
  press('Continue the shared page');
  word(b.voice.word);
  expect(state().civic.folio.mask).toBe(0);
  word(a.voice.word);
  expect(state().civic.folio.mask).toBe(1);
  word(b.voice.word);
  expect(state().civic.folio.mask).toBe(3);
  press(new RegExp(b.p.name + ' first'));
  expect(state().civic.folio).toBeNull();
  expect(state().civic.folios[0]).toEqual({ partner, first: 1, day: 0 });
  press(new RegExp('Read ' + a.p.name));
  expect(document.body.textContent).toContain(a.voice.answer);
  press(/Shared pages · 1/);
  press(/Warm from the oven/);
  press('Back to table');
  press('Leave table');
  press('Neighbours');
}, 20000);
