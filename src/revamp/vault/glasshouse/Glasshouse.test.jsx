import { it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, cleanup, act, fireEvent, screen } from '@testing-library/react';
import Cistern from '../Cistern.jsx';
import { key, initial } from '../engine.js';
import { openLog } from './log.js';
import { advice } from './guide.js';
import { writeSettings, reloadSettings } from '../../shell/settings.js';
vi.mock('../draw.js', () => ({ paint() {} }));
vi.mock('./Roof.jsx', () => ({
  Roof: ({ aim }) => <button onClick={() => aim?.(17)}>Bell</button>,
}));
vi.mock('../../../store/store.js', () => ({ store: { dispatch: vi.fn() } }));

const saved = () => JSON.parse(localStorage.getItem(key));
const report = () => openLog(saved().glasshouse);
const run = () => report().active?.run;
const button = (name) => screen.getByRole('button', { name, exact: true });
const click = (name) => fireEvent.click(button(name));
const press = (code) => fireEvent.keyDown(window, { code });
const change = (name, n) =>
  fireEvent.change(screen.getByRole('combobox', { name }), { target: { value: String(n) } });
const start = (open = false) => {
  render(<Cistern onClose={() => {}} sound={{ shot: vi.fn() }} />);
  if (open) click('Glasshouse');
};
beforeEach(() => {
  const data = new Map([
    [key, JSON.stringify({ ...initial(), bests: { first: 29 } })],
    ['gogo-revamp:sound-off', '1'],
  ]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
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

it('reopens in live play without losing the Arabic reading break, and suspends on a change of focus', () => {
  vi.useFakeTimers();
  start(true);
  change('Pace', 1);
  click('Enter the glasshouse');
  click('Heat');
  click('Light');
  expect(run().pending).toEqual([]);
  expect(button('Ready to ring')).toBeTruthy();
  const n = run().turns;
  act(() => vi.advanceTimersByTime(2500));
  expect(run().turns).toBe(n);
  click('Read in English');
  expect(run().english).toBe(true);
  expect(run().help).toBe(false);
  click('Ready to ring');
  act(() => vi.advanceTimersByTime(520));
  expect(run().turns).toBe(n + 1);
  fireEvent.blur(window);
  act(() => vi.advanceTimersByTime(1050));
  expect(run().turns).toBe(n + 1);
  cleanup();
  start();
  expect(button('Resume')).toBeTruthy();
  click('Resume');
  press('KeyP');
  click('Save and leave');
  expect(button('Resume glasshouse')).toBeTruthy();
  expect(saved().bests.first).toBe(29);
});
it('planning and changing aim are free until a plan is played, and pending steps survive a return', () => {
  vi.useFakeTimers();
  start(true);
  change('Pace', 2);
  click('Enter the glasshouse');
  press('Digit2');
  press('KeyZ');
  expect(saved().glasshouse.queue).toEqual(['tap']);
  click('Undo');
  expect(saved().glasshouse.queue).toEqual([]);
  click('Light');
  click('Right');
  expect(run().turns).toBe(0);
  cleanup();
  start();
  click('Resume');
  expect(saved().glasshouse.queue).toEqual(['tap', 'right']);
  press('KeyF');
  act(() => vi.advanceTimersByTime(70));
  expect(run().turns).toBe(1);
  expect(run().pending.length).toBe(0);
  expect(saved().glasshouse.queue).toEqual([]);
  click('Aim with arrows');
  const n = run().aim;
  click('Right');
  expect(run().aim).toBe(n + 1);
  click('Lock');
  expect(run().lock).toBe(true);
});
it('finishes a tool trial via player controls, pays the existing workshop once and keeps score through another run', () => {
  start(true);
  click('Change tool or message');
  change('Tool', 10);
  click('Enter the glasshouse');
  const strokes = {
    tap: 'KeyZ',
    press: 'KeyX',
    guard: 'KeyC',
    rest: 'KeyR',
    right: 'ArrowRight',
    down: 'ArrowDown',
    left: 'ArrowLeft',
    up: 'ArrowUp',
  };
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 50 && !run().done; j++) {
      const { cmd } = advice(run());
      if (cmd.startsWith('aim@')) {
        const aim = Number(cmd.split('@')[1]);
        for (let n = 0; n < 4 && aim !== run().aim; n++) press('KeyQ');
      } else if (cmd.startsWith('sleeve@')) press('Digit' + (Number(cmd.split('@')[1]) + 1));
      else press(strokes[cmd]);
    }
    expect(run().done).toBe('restored');
    expect(saved().ops.bolts).toBe(2);
    if (i === 0) click('Try again');
  }
  click('Next room');
  expect(report().config.garden).toBe(1);
  click('Cisterns');
  click('Crew operations');
  expect(saved().ops.bolts).toBe(2);
});
it('starts at the right street invitation and returns to the same job after closing', () => {
  render(<Cistern entry="glass-13" onClose={() => {}} sound={{ shot: vi.fn() }} />);
  expect(screen.getByRole('combobox', { name: 'Room' }).value).toBe('13');
  click('Enter the glasshouse');
  expect(run().garden).toBe(13);
  cleanup();
  render(<Cistern entry="glass-0" onClose={() => {}} sound={{ shot: vi.fn() }} />);
  expect(button('Resume')).toBeTruthy();
  expect(run().garden).toBe(13);
});
