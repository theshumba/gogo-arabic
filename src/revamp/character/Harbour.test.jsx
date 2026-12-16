import { it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, fireEvent, screen, cleanup } from '@testing-library/react';
import { WORDS } from '../../data/opening/learning.js';
import { writeSettings } from '../shell/settings.js';
import Character from './Character.jsx';
import { key, readCharacter, writeCharacter, defaultCharacter } from './profile.js';
import { merchantWord, station } from './quays.js';
import { puzzle, guide } from './bench.js';
import { commissionFor } from './commissions.js';
import { aids } from './tailor.js';

const tap = (label) => fireEvent.click(screen.getByText(label).closest('button'));
const clickTask = () => fireEvent.click(document.querySelector('[data-task]'));
const trip = () => readCharacter().work.active;
beforeEach(() => {
  writeSettings({ reducedMotion: true });
  localStorage.setItem('gogo-revamp:sound-off', '1');
  writeCharacter(defaultCharacter());
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it('starts at the wardrobe, finds both supplies, solves a packing order and follows the chosen family', () => {
  const close = vi.fn();
  render(<Character onClose={close} />);
  fireEvent.change(screen.getByLabelText(/Mobility aids/), {
    target: { value: aids.indexOf('Wheelchair') },
  });
  tap('Try Quay porters workwear');
  tap('Aids');
  tap('Reading light');
  tap('Try at the harbour');
  tap('Start commission');
  expect(trip().id).toBe(0);
  tap('Greet');
  expect(readCharacter().work.contacts).toBe(1);
  tap('Close reply');
  expect(readCharacter().fit.support).toBe(0);
  tap('Tools');
  tap('Reading light');
  expect(trip().tools).toBe(1);
  const order = commissionFor(0);
  for (const id of order.needs) {
    clickTask();
    expect(trip().pos).toBe(station(id).position);
    const correct = WORDS[merchantWord(id)].ar;
    fireEvent.keyDown(window, { code: 'KeyE' });
    fireEvent.keyDown(document.activeElement, { code: 'ArrowRight' });
    expect(document.activeElement).toBe(document.querySelectorAll('.wc-labels button')[1]);
    expect(trip().pos).toBe(station(id).position);
    const choices = Array.from(document.querySelectorAll('.wc-labels bdi'));
    fireEvent.click(choices.find((node) => node.textContent !== correct));
    expect(trip().bag).not.toContain(id);
    expect(screen.getByRole('status')).toHaveTextContent('Try again');
    tap('Show meanings');
    fireEvent.click(choices.find((node) => node.textContent === correct));
    expect(trip().bag).toContain(id);
  }
  tap('Pause');
  expect(screen.getByText('Resume commission')).toBeTruthy();
  tap('Resume commission');
  clickTask();
  clickTask();
  expect(trip().shelf).toEqual(order.needs);
  tap('Hint');
  const bench = puzzle(0);
  for (const index of guide(bench).route) tap(bench.buttons[index]);
  tap(order.choices[1].label);
  clickTask();
  clickTask();
  expect(trip()).toBeNull();
  expect(readCharacter().work.records[0].mask).toBe(2);
  expect(screen.getByRole('heading', { name: 'Delivery made' })).toBeTruthy();
  tap('Help Harbour pilots');
  expect(trip().id).toBe(7);
  fireEvent.keyDown(window, { code: 'Escape' });
  tap('Wear outfit');
  expect(close).toHaveBeenCalledTimes(1);
  expect(readCharacter().fit.support).toBe(aids.indexOf('Wheelchair'));
  expect(readCharacter().work.parts[0].uses).toBe(1);
});
it('resumes a trip after a full reopen and handles a failed save without granting an order', () => {
  const visit = () => render(<Character onClose={vi.fn()} />);
  const first = visit();
  tap('Harbour');
  tap('Start commission');
  clickTask();
  const before = localStorage.getItem(key);
  first.unmount();
  visit();
  tap('Harbour');
  tap('Resume commission');
  expect(document.querySelectorAll('.wc-labels bdi')).toHaveLength(4);
  const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw Error('quota');
  });
  const correct = WORDS[merchantWord(commissionFor(0).needs[0])].ar;
  fireEvent.click(
    Array.from(document.querySelectorAll('.wc-labels bdi')).find(
      (node) => node.textContent === correct
    )
  );
  expect(screen.getByRole('alert')).toHaveTextContent('could not save');
  expect(localStorage.getItem(key)).toBe(before);
  write.mockRestore();
  tap('Pause');
  tap('Set aside');
  tap('Return order');
  expect(trip()).toBeNull();
  expect(readCharacter().work.records).toEqual({});
});

it('leaves a newer outfit in another tab intact and asks to reopen', () => {
  const close = vi.fn();
  render(<Character onClose={close} />);
  tap('Twilight');
  const elsewhere = { ...defaultCharacter(), enabled: true, origin: 13 };
  expect(writeCharacter(elsewhere)).toBe(true);
  tap('Wear outfit');
  expect(close).not.toHaveBeenCalled();
  expect(screen.getByRole('status')).toHaveTextContent('Another window');
  expect(readCharacter()).toEqual(elsewhere);
});
