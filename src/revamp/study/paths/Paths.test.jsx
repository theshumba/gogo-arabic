import { it, afterEach, expect, vi } from 'vitest';
import { fireEvent, screen, render, cleanup } from '@testing-library/react';
import { visits, compose, testimonyOrder } from './roads.js';
import { readBalcony, keep, fresh, key, row } from './archive.js';
import Paths from './Paths.jsx';

afterEach(() => {
  cleanup();
  localStorage.clear();
});
const button = (name) => screen.getByRole('button', { name });
const click = (name) => fireEvent.click(button(name));
const data = () => readBalcony(fresh()).book;
const current = () => row(data());
const open = (props = {}) =>
  render(
    <Paths
      opening={{ facts: {} }}
      placeId="bedroom"
      onBack={() => {}}
      onClose={() => {}}
      {...props}
    />
  );
function assemble(n, lane) {
  const { parts, tray } = compose(visits[n], lane);
  const used = new Set();
  for (const word of parts) {
    const i = tray.findIndex((a, i) => !used.has(i) && a === word);
    used.add(i);
    fireEvent.click(document.querySelectorAll('.bp-pieces button')[i]);
  }
}
it('lets a brand new reader learn, miss, ask for labels, return, write and practise separately', () => {
  const v = visits[0];
  open();
  expect(document.querySelectorAll('.bp-stops button:enabled')).toHaveLength(1);
  click(/Begin · Meet/);
  click(/Study bread/);
  click('Close the labels');
  const wrong = document.querySelector('.bp-counter button:not([aria-label="Pack bread"])');
  fireEvent.click(wrong);
  click('Show the labels');
  click('Pack bread');
  expect(current()).toEqual([2, 1, 1]);
  cleanup();
  open();
  expect(screen.getByText('Where does it go?')).toBeTruthy();
  click('Deliver On the table.');
  expect(current()[0]).toBe(3);
  assemble(0, 0);
  click('Tie the label');
  expect(screen.getByText(v.returnLine[1])).toBeTruthy();
  const snapshot = localStorage.getItem(key);
  click('Practise again');
  click('Close the labels');
  expect(localStorage.getItem(key)).toEqual(snapshot);
  click('Balcony');
  click(/Witness book/);
  expect(current()[0]).toBe(0);
  expect(data().rows[0]).toEqual([4, 1, 1]);
});
it('compares the witnesses, handles an uncertain report and checks a second claim', () => {
  const v = visits[0],
    onBack = vi.fn();
  open({ preference: { read: 2 }, onBack });
  click(/Begin · Read/);
  expect(screen.getByText('Fatima')).toBeTruthy();
  click('Compare the reports');
  click('Translate the reports');
  const buttons = () => document.querySelectorAll('.bp-reports button');
  fireEvent.click(buttons()[testimonyOrder(v).indexOf(2)]);
  expect(screen.getByRole('status').textContent).toContain(v.lesson);
  fireEvent.click(buttons()[testimonyOrder(v).indexOf(0)]);
  click('Use my keyboard');
  const box = screen.getByRole('textbox');
  fireEvent.change(box, { target: { value: 'خاص' } });
  click('File the report');
  expect(localStorage.getItem(key)).not.toContain('خاص');
  click('Use the pieces');
  assemble(0, 1);
  click('File the report');
  expect(current()).toEqual([3, 1, 3]);
  click('Neither account');
  click('Fatima');
  expect(current()).toEqual([4, 1, 7]);
  expect(screen.getByText('The clerk files your report')).toBeTruthy();
  fireEvent.keyDown(window, { code: 'Escape' });
  expect(onBack).not.toHaveBeenCalled();
  fireEvent.keyDown(window, { code: 'Escape' });
  expect(onBack).toHaveBeenCalledTimes(1);
});
it('only reveals the reply after a real world crossing and lets the traveller return to an earned street', () => {
  const travel = vi.fn(),
    s = fresh();
  for (let i = 0; i < 7; i++) s.rows[i] = [4, 0, 0];
  keep(s);
  open({ opening: { facts: { roadOpen: true } }, onTravel: travel });
  click('Send the little lamp');
  click('Letters from the road');
  expect(screen.getByText('On the road to Ancient Library')).toBeTruthy();
  expect(screen.queryByText(/Ilyas uses it/)).toBeNull();
  cleanup();
  open({
    opening: { facts: { oasisMasterPassed: true, libraryEntrancePassed: true } },
    onTravel: travel,
  });
  click('See the reply in Ancient Library');
  expect(screen.getByText(/Ilyas uses it/)).toBeTruthy();
  click('Visit the street in person');
  expect(travel).toHaveBeenCalledWith({ to: 'library-court' });
});
it('protects a damaged copy instead of silently overwriting a journey', () => {
  localStorage.setItem(key, '?');
  open();
  click(/Begin · Meet/);
  click('Close the labels');
  expect(screen.getByRole('alert').textContent).toContain('cannot be read');
  expect(localStorage.getItem(key)).toBe('?');
});
