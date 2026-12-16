import { it, expect, vi, afterEach, beforeEach } from 'vitest';
import { fireEvent, screen, render, cleanup, act } from '@testing-library/react';
import Cistern from './Cistern.jsx';
import { key } from './engine.js';
import { guidance, location } from './fieldRules.js';
import { walkStep } from './service.js';
import { model } from './coach.js';
import { solution } from './fieldRules.js';
import { seal } from './inspections.js';
import { calendar } from '../town/festival.js';
import { bookKey, readHousehold } from '../household/ledger.js';
import { neighbours } from '../town/town.js';
import { writeSettings, reloadSettings } from '../shell/settings.js';

vi.mock('./draw.js', () => ({ paint: () => {} }));
vi.mock('../../store/store.js', () => ({ store: { dispatch: vi.fn() } }));
const button = (name) => screen.getByRole('button', { name });
const click = (name) => fireEvent.click(button(name));
const press = (code) => fireEvent.keyDown(window, { code });
const change = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const office = () => JSON.parse(localStorage.getItem(key)).ops;
const active = () => office().headworks.active;
const mount = () => render(<Cistern onClose={() => {}} />);
beforeEach(() => {
  const slots = new Map([['gogo-revamp:sound-off', '1']]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => slots.get(k) ?? null,
    setItem: (k, v) => slots.set(k, v),
  });
  vi.stubGlobal('Image', class {});
  writeSettings({ reducedMotion: true });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  reloadSettings();
});
function enter() {
  mount();
  click('Headworks');
}
const codes = {
  tap: 'KeyZ',
  press: 'KeyX',
  rest: 'KeyR',
  guard: 'KeyC',
  up: 'ArrowUp',
  right: 'KeyD',
  down: 'ArrowDown',
  left: 'KeyA',
  crew0: 'Digit1',
  crew3: 'Digit4',
  ticket0: 'Digit1',
  ticket1: 'Digit2',
  ticket2: 'Digit3',
};
function solve(stop = (r) => r.done) {
  for (let i = 0; i < 400; i++) {
    const r = active();
    if (stop(r)) return;
    const a = guidance(r).action;
    const command = a === 'walk' ? walkStep(r) : a;
    if (!codes[command]) throw Error('Unhandled ' + command);
    press(codes[command]);
    if (active().record === r.record) throw Error('Rejected ' + command + ' on ' + r.record);
  }
  throw Error('Could not finish the repair.');
}
it('leaves the original cistern entry and existing office accessible', () => {
  enter();
  click('Cisterns');
  expect(button('Enter the cistern')).toBeDefined();
  click('Crew operations');
  expect(button('Start operation')).toBeDefined();
}, 10000);
it('moves on the keyboard, restores tickets across reloads and plays back saved stages without awarding twice', () => {
  enter();
  click('Begin repair');
  expect(active().phase).toBe(0);
  press('ArrowUp');
  expect(active().pos).toBe(location(active()).pos);
  expect(screen.getByText('Match the target using Tap and Press.')).toBeTruthy();
  press('KeyQ');
  expect(active().focus).toBe(0);
  press('KeyP');
  const a = active();
  press('KeyR');
  expect(active()).toEqual(a);
  click('Resume');
  solve((r) => r.phase === 2);
  press('KeyI');
  solve((r) => r.monitor === 'reading');
  const b = active();
  expect(screen.getByText('Inspection desk')).toBeTruthy();
  cleanup();
  mount();
  click('Resume crew');
  expect(active()).toEqual(b);
  click('Resume');
  press('Digit' + (seal(b).index + 1));
  expect(active().monitor).toBe('sample');
  solve();
  expect(active().receipt.stamp).toBe(2);
  click('Take two extra bolts');
  const bolts = office().bolts;
  click('Return to board');
  click('Archive');
  click('Watch replay 1');
  click(/3 · Set the main governor/);
  click('Next step');
  expect(button('Back to archive')).toBeTruthy();
  expect(office().bolts).toBe(bolts);
});
it('pauses live work on blur and stops between rooms', () => {
  vi.useFakeTimers();
  enter();
  click('Begin repair');
  press('KeyE');
  act(() => vi.advanceTimersByTime(45));
  expect(active().pos).toBe(location(active()).pos);
  press('KeyH');
  expect(active().hints).toBe(1);
  click('Leave deck');
  click('Leave job');
  fireEvent.click(screen.getByRole('checkbox', { name: 'Calm turns' }));
  click('Begin repair');
  act(() => vi.advanceTimersByTime(620));
  expect(active().record).toBe('_');
  fireEvent.blur(window);
  act(() => vi.advanceTimersByTime(1200));
  expect(active().record).toBe('_');
  click('Resume');
  solve((r) => r.phase === 1);
  expect(button('Resume')).toBeTruthy();
});
it('offers both district work orders, a full crew, deployment and a rival replay before a heat', () => {
  enter();
  click('District watch');
  click(/^Public well/);
  click('Send 10 people');
  expect(active().config.event).toEqual({ region: 0, index: 0, side: 1 });
  click('Leave deck');
  click('Leave job');
  click('Repairs');
  change('Crew size', '40');
  click('Begin repair');
  click(/^3 · Surveyors/);
  expect(active().calls).toBe(1);
  expect(active().jobs[2]).toBeLessThan(100);
  click('Leave deck');
  click('Leave job');
  click('Championships');
  fireEvent.click(screen.getAllByRole('button', { name: /^Watch / })[0]);
  click('Next step');
  click('Back to standings');
  click('Start heat 1');
  solve();
  expect(office().headworks.leagues[0].round).toBe(1);
  fireEvent.click(screen.getAllByRole('button', { name: /^Watch / })[0]);
  click('Next step');
  click('Back to standings');
  click('Return to board');
  expect(button('Start heat 2')).toBeTruthy();
});

it('links a fair to Town without changing the household or its purse', () => {
  const home = readHousehold();
  const host = calendar[0].host;
  home.town.friends[host] = { points: 3 };
  home.town.civic = { festival: { 0: 0 } };
  const old = JSON.stringify(home);
  localStorage.setItem(bookKey, old);
  enter();
  click('Fair route');
  click('Help ' + neighbours[host].name);
  expect(active().config.fair).toEqual({ week: 0, day: 0, side: 0, friend: true, host: true });
  expect(active().rebuilt.bonus).toMatchObject({ charge: 15, rail: 1 });
  solve();
  expect(active().receipt.short).toBe(true);
  click('Return to board');
  expect(office().headworks.weeks[0][0].beats).toBeGreaterThan(0);
  expect(localStorage.getItem(bookKey)).toBe(old);
});

it('lets me study a movement, compare both handles and return to a paused live deck', () => {
  enter();
  click('Bench');
  const card = office().headworks.school.bench;
  const before = model(card);
  expect(before.minimum).toBe(1);
  press('KeyH');
  press(solution(before)[0] === 'tap' ? 'KeyZ' : 'KeyX');
  expect(office().headworks.school.topics[0].credit).toBe(1);
  click('Next setting');
  change('Study an instrument', '8');
  click('View repair plan');
  click('Begin repair');
  expect(active().config.machine).toBe(8);
  press('KeyK');
  expect(screen.getByText('Compare handles')).toBeTruthy();
  click('Explain the next move');
  expect(active().hints).toBe(1);
  click('Return to deck');
  expect(active().beats).toBe(0);
});
