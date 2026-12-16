import { it, expect, vi, afterEach, beforeEach } from 'vitest';
import { fireEvent, screen, render, cleanup, act } from '@testing-library/react';
import Cistern from '../Cistern.jsx';
import { key } from '../engine.js';
import { guide } from './journey.js';
import { deck } from './floor.js';
import { message } from './calls.js';
import { sailPlan } from './ferry.js';
import { writeSettings, reloadSettings } from '../../shell/settings.js';
vi.mock('../draw.js', () => ({ paint: () => {} }));
vi.mock('../../../store/store.js', () => ({ store: { dispatch: vi.fn() } }));
const button = (name) => screen.getByRole('button', { name });
const click = (name) => fireEvent.click(button(name));
const keydown = (code) => fireEvent.keyDown(window, { code });
const state = () => JSON.parse(localStorage.getItem(key)).ops.underways;
const run = () => state().active;
const mount = () => render(<Cistern onClose={() => {}} />);
const press = {
  up: 'ArrowUp',
  left: 'KeyA',
  right: 'ArrowRight',
  down: 'KeyS',
  tap: 'KeyZ',
  press: 'KeyX',
  rest: 'KeyR',
  guard: 'KeyC',
  crew0: 'Digit1',
  crew1: 'Digit2',
  crew2: 'Digit3',
  crew3: 'Digit4',
};
function watch() {
  mount();
  click('Crew operations');
  click('Underways');
}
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
it('can walk from the intact gate, act on a letter, save mid-crossing, and leave a new bridge', () => {
  watch();
  click('Enter the underways');
  click('Hint');
  const p = deck(run());
  const walk = () => {
    for (let i = 0; i < 350; i++) {
      const r = run();
      if (r.between || r.done) return;
      const a = guide(r).action;
      keydown(press[a]);
      if (run().record === r.record) throw Error('Stopped at ' + a);
    }
    throw Error('Lost on deck');
  };
  vi.useFakeTimers();
  click('Blue letter');
  for (let i = 0; i < 60 && run().pos !== p.desk; i++) act(() => vi.advanceTimersByTime(270));
  expect(run().pos).toBe(p.desk);
  click('Read');
  keydown('Digit' + (message(run()).answer + 1));
  expect(run().aided).toBe(true);
  vi.useRealTimers();
  walk();
  click('Launch rescue ferry');
  for (let i = 0; i < 60 && run().ferry.load === null; i++) keydown(press[sailPlan(run()).action]);
  const ferry = run();
  expect(ferry.ferry.load).not.toBe(null);
  cleanup();
  mount();
  click('Resume crew');
  expect(run()).toEqual(ferry);
  click('Resume');
  for (let i = 0; i < 100 && !run().ferry.done; i++) keydown(press[sailPlan(run()).action]);
  click('Return to dry land');
  click('Enter First fill');
  walk();
  click('Enter The bakers’ share');
  walk();
  expect(run().done).toBe('Restored');
  click(/Lay a new bridge/);
  click('Back to underways');
  expect(state().family[0]).toBe(2);
  click('Cisterns');
  expect(button('Enter the cistern')).toBeDefined();
}, 18000);
it('pauses a timed repair on blur and allows orderly retreat', () => {
  vi.useFakeTimers();
  watch();
  fireEvent.click(screen.getByLabelText('Only advance on my actions'));
  click('Enter the underways');
  act(() => vi.advanceTimersByTime(1005));
  expect(run().turn).toBe(1);
  fireEvent.blur(window);
  act(() => vi.advanceTimersByTime(4000));
  expect(run().turn).toBe(1);
  click('Back to planning');
  click('Leave this journey');
  expect(state().active).toBeNull();
});
