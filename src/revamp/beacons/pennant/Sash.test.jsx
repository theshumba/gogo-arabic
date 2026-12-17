import { it, expect, vi, afterEach, beforeEach } from 'vitest';
import { useState } from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { newLeague, readLeague } from '../scoreboard.js';
import { letterAction, share, setTable } from './season.js';
import { terms, supper, slips } from './letters.js';
import Sash from './Sash.jsx';
vi.mock('./wharf.js', () => ({ viewport: [320, 168], paintWharf() {} }));
vi.mock('../courtArt.js', () => ({ loadArt: async () => ({ people: {} }) }));
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => ({}));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const pick = (name) => fireEvent.click(screen.getByText(name).closest('button'));
function Desk({ session, write, play }) {
  const [current, set] = useState(session);
  function change(l) {
    write(l);
    set(l);
  }
  return <Sash league={current} change={change} play={play} />;
}
function completed() {
  let l = newLeague();
  for (const s of slips) {
    l = letterAction(l, s.index, s.target);
    const row = l.sash[s.index];
    row.last = row.best = {
      gold: 4,
      blue: 1,
      signal: 3,
      captain: 8,
      visitor: 12,
      level: 1,
      rival: 1,
      agreement: s.target,
    };
  }
  return readLeague(l);
}
it('offers a correction before a different agreement and keeps that agreement when revisiting the desk', () => {
  let state = newLeague();
  const play = vi.fn();
  const go = () =>
    render(<Desk session={readLeague(state)} write={(v) => (state = v)} play={play} />);
  go();
  click('Season book');
  expect(screen.getAllByRole('button', { name: /Sealed/ })).toHaveLength(23);
  click('Next letter');
  click('Read in English');
  pick(terms.gates[1][0]);
  expect(state.sash[0]).toMatchObject({ guess: 1, choice: 0, read: false });
  click('Change terms');
  pick(terms.gates[2][0]);
  expect(state.sash[0]).toMatchObject({ guess: 1, choice: 2, read: false });
  cleanup();
  go();
  expect(screen.getByText(/Agreed · Block two/)).toBeTruthy();
  click('Play · 3 vs 3');
  expect(play).toHaveBeenCalledWith(0);
});
it('sets the last table in the order of the Arabic, keeps a missed instruction and opens the first meeting again', () => {
  let s = completed();
  const next = () => render(<Desk session={readLeague(s)} write={(v) => (s = v)} play={vi.fn()} />);
  next();
  click('Boat 2');
  expect(s.supper).toEqual({ shared: 0, helped: true });
  click('Read in English');
  for (const [i, [slot]] of supper.entries()) {
    click('Boat ' + (slot + 1));
    expect(s.supper.shared).toBe(i + 1);
    expect(share(s, slot)).toBe(s);
    if (i === 1) {
      cleanup();
      next();
    }
  }
  expect(screen.getByText(/We ate from one loaf/)).toBeTruthy();
  expect(screen.getByText(/72 \/ 72 points/)).toBeTruthy();
  click('See each meeting');
  click('Unfold the sash');
  click('Season book');
  fireEvent.click(screen.getAllByRole('button', { name: /3 vs 3/ })[0]);
  expect(screen.getByRole('button', { name: 'Play again · 3 vs 3' })).toBeTruthy();
});
it('requires all eight clubs before supper and preserves previous results on malformed supper data', () => {
  const start = newLeague();
  expect(share(start, 4)).toBe(start);
  expect(setTable({ shared: 6, helped: true }, {})).toEqual({ shared: 0, helped: false });
  const l = completed();
  for (const data of [null, { shared: 7 }, { shared: 1.5 }, { shared: -1 }]) {
    const r = readLeague({ ...l, supper: data });
    expect(r.supper).toEqual({ shared: 0, helped: false });
    expect(r.sash).toEqual(l.sash);
  }
  for (const [x] of supper) Object.assign(l, share(l, x));
  expect(l.supper).toEqual({ shared: 6, helped: false });
});
