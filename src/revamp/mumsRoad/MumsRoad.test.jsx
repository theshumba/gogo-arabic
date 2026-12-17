import { tests as extras } from './pieces.js';
import { rehearsal } from '../../../scripts/revamp/mumsRoad/rounds.mjs';
import { it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { writeSettings, reloadSettings } from '../shell/settings.js';
import { wordsAt } from './witness.js';
import { accounts } from './accounts/index.js';
import { key, ids, occasions } from './archive.js';
import { read, sitting } from './road.js';
import { stories } from './stories.js';
import { script, plainWords } from './script.js';
import { quoted } from './page.js';
import { games } from './games.js';
import MumsRoad from './MumsRoad.jsx';

vi.mock('./Table.jsx', () => ({ Table: () => null }));
vi.mock('../../store/store.js', () => ({ store: { dispatch: vi.fn() } }));
const tap = (name) => fireEvent.click(screen.getByRole('button', { name }));
const at = (field, n) =>
  fireEvent.click(document.querySelector('[data-' + field + '="' + n + '"]'));
const now = () => sitting(read().state);
const book = stories[0];
const press = (element, value) => fireEvent.change(element, { target: { value } });
const plain = (ar) => ar.replace(/[\u064b-\u0652\u0670]/gu, '');
const opening = { facts: { boundManuscript: true, heardMumRoad: true } };
function open(props = {}) {
  return render(<MumsRoad opening={opening} onClose={() => {}} {...props} />);
}
beforeEach(() => {
  const data = new Map([['gogo-revamp:sound-off', '1']]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
  });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  writeSettings({ reducedMotion: true });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  reloadSettings();
});
it('keeps the kitchen closed until Mum has begun her story', () => {
  const onClose = vi.fn();
  open({ opening: { facts: { boundManuscript: true } }, onClose });
  expect(screen.queryByText(book.title)).toBeNull();
  tap('Back to game');
  expect(onClose).toHaveBeenCalledOnce();
});
it('uses the requested ID, offers both ways of asking and returns through her shelf after reload', () => {
  const onSection = vi.fn();
  open({ entry: ids[0], onSection });
  expect(onSection).toHaveBeenCalledWith(ids[0]);
  tap('Show meaning');
  expect(screen.getByText(book.body[0][2])).toBeTruthy();
  tap('Word help');
  tap('Next word');
  expect(document.querySelector('mark').textContent).toBe(book.body[0][1].split(' ')[0]);
  tap('Word help');
  tap('Build replies in Arabic');
  at('say', 0);
  const list = plainWords(book.body[0][3][0]);
  for (let i = 0; i < list.length; i++) at('ask-word', i);
  tap('Give Mum the question');
  expect(now().answers).toEqual([0]);
  tap('Ask another way');
  at('say', 1);
  tap('Type instead');
  const input = screen.getByLabelText('Question for Mum');
  press(input, 'a private question');
  tap('Give Mum the question');
  expect(localStorage.getItem(key)).not.toContain('private');
  expect(now().answers).toEqual([0]);
  press(input, plain(book.body[0][4][0]));
  tap('Give Mum the question');
  at('turn', 0);
  expect(now().answers).toEqual([1]);
  cleanup();
  open();
  expect(now().at).toBe(1);
  at('spot', 2);
  at('memory', ids[0]);
  tap('Find three words');
  tap('A clue');
  const name = [...document.querySelectorAll('.mr-term')].find((el) =>
    el.textContent.includes('خَدِيجَةَ')
  );
  fireEvent.click(name);
  expect(screen.getByText(/Found · Khadija/)).toBeTruthy();
  at('say', 2);
  tap('A new line for my notebook');
  at('line', 0);
  const row = plainWords(script(book, 0)[0]);
  for (let i = 0; i < row.length; i++) at('tile', i);
  tap('Keep this line');
  expect(now().written).toBe(1);
  tap('Back to my notebook');
  tap('Back to Mum');
  tap('One back');
  expect(document.querySelector('[data-reply="1"]')).toBeTruthy();
  tap('Return to where I was');
  expect(now().at).toBe(2);
});
it('keeps one evening, lets you play its hand game and offers a private copy on exit', () => {
  const onClose = vi.fn();
  open({ onClose });
  for (let i = 0; i < 12; i++) {
    at('say', i % 3);
    at('turn', i);
  }
  expect(now().at).toBe(12);
  tap(book.aim[0]);
  at('match', 1);
  expect(screen.getByText(book.board[0][4])).toBeTruthy();
  for (let j = 0; j < book.board.length; j++) at('match', j);
  tap('My notebook');
  at('line', 2);
  tap('Type in Arabic');
  const input = screen.getByLabelText('Notebook line');
  press(input, plain(script(book, 2)[0]));
  tap('Keep this line');
  expect(now().written).toBe(4);
  tap('Back to my notebook');
  tap('My own words');
  press(screen.getByRole('textbox'), 'these words stay only here');
  tap('Close');
  expect(onClose).not.toHaveBeenCalled();
  expect(localStorage.getItem(key)).not.toContain('only here');
  tap('Stay in the kitchen');
  tap('Close');
  tap('Leave without keeping private work here');
  expect(onClose).toHaveBeenCalledOnce();
});
it('gives the reader a way to defer, asks for their own question and keeps no text', () => {
  const entry = 'MUM-CST-4';
  open({ entry });
  const question = 'Mum, would you like to tell me about your first time by the sea?';
  expect(document.querySelector('[data-telling]')).toBeNull();
  tap('Leave the letter for later');
  expect(read().state.records[entry]).toBeUndefined();
  at('memory', entry);
  const input = screen.getByLabelText('My question about the sea');
  press(input, 'Mum, tell me.');
  tap('Read it back');
  expect(screen.getByRole('status').textContent).toContain('coast');
  press(input, question);
  tap('Read it back');
  expect(screen.getByText(question)).toBeTruthy();
  expect(document.querySelector('[data-telling]')).toBeNull();
  tap('Change my question');
  expect(screen.getByLabelText('My question about the sea').value).toBe(question);
  tap('Read it back');
  tap('Ask gently and give her time');
  expect(document.querySelector('[data-telling]')).toBeTruthy();
  expect(read().state.records[entry].answers).toEqual([]);
  expect(localStorage.getItem(key)).not.toContain(question);
  cleanup();
  open({ entry });
  expect(document.querySelector('[data-telling]')).toBeTruthy();
  for (let i = 0; i < 12; i++) {
    at('say', 0);
    if (i === 11) expect(screen.getByText('In the kitchen')).toBeTruthy();
    at('turn', i);
  }
  expect(localStorage.getItem(key)).not.toContain(question);
});
it('lets a reader compose the question from Arabic, undo a phrase and accept', () => {
  const entry = 'MUM-CST-4';
  open({ entry });
  tap('Build with Arabic phrases');
  at('kind-word', '0-1');
  at('kind-word', '1-2');
  tap('Undo part');
  at('kind-word', '1-0');
  at('kind-word', '2-0');
  at('kind-word', '3-2');
  tap('Read it back');
  tap('Ask gently and give her time');
  expect(document.querySelector('[data-telling]')).toBeTruthy();
  expect(read().state.records[entry].answers).toEqual([]);
});
it.each(Object.keys(games))(
  'replays %s at the table with a second activity and no save changes',
  (id) => {
    const game = games[id];
    const w = stories.find((story) => story.id === id);
    const state = {
      v: 1,
      active: id,
      records: { [id]: { at: 12, answers: Array(12).fill(1), written: 1 } },
    };
    localStorage.setItem(key, JSON.stringify(state));
    open({ entry: id });
    if (['thread', 'count', 'calls', 'loom', 'trace', 'shore'].includes(game.kind))
      vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => null);
    tap(game.title);
    const sequence = rehearsal(game);
    if (sequence) {
      if (game.kind === 'thread') {
        at('step', 1);
        at('send', 0);
        tap('Keep the good stitches');
      }
      if (game.kind === 'relay') {
        at('hand', (game.rounds[0][1] + 1) % game.hands.length);
        at('route', 0);
      }
      at('send', 0);
      expect(screen.getByRole('status')).toBeTruthy();
      for (const [k, v] of sequence) at(k, v);
      if (game.kind === 'loom') {
        tap('Design my own strip');
        at('day', 4);
        at('weave', '0-3');
        at('weave', '1-1');
        expect(screen.getByText('Day 5 · Green · Steps')).toBeTruthy();
        tap('Compare with Mum’s strip');
        tap('Return to my strip');
        tap('Undo edit');
        tap('Undo edit');
        expect(screen.getByText('Day 5 · Blue · Knot')).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Undo edit' }).disabled).toBe(true);
      }
      if (game.kind === 'shore') {
        at('shore-mark', 1);
        at('shore-mark', 0);
        expect(screen.getByText('When the tide goes out · 2 of 2')).toBeTruthy();
      }
      tap('Play again');
      for (const [k, v] of sequence) at(k, v);
    } else if (game.kind === 'echo') {
      for (const [, row] of game.rounds) {
        for (const i of row) at('echo', (i + 1) % game.pieces.length);
        tap('Give my turn');
        tap('Keep the start');
        for (const i of row) at('echo', i);
        tap('Give my turn');
      }
    } else if (game.kind === 'letter') {
      for (const source of w.board) {
        tap('Type instead');
        press(screen.getByLabelText('Line for Mum'), plain(source[2]));
        tap('Place these words');
      }
    } else {
      tap(game.challenge);
      expect(screen.getByRole('status')).toBeTruthy();
      for (const [k, v] of game.target.entries()) at('set-piece', k + '-' + v);
      tap(game.challenge);
    }
    expect(screen.getByText('Play again')).toBeTruthy();
    tap('Back to Mum');
    expect(read().state).toEqual(state);
  }
);
it('keeps a newer or malformed save intact and shows a warning', () => {
  localStorage.setItem(key, '{"v":2}');
  open();
  expect(screen.getByRole('alert')).toBeTruthy();
  at('say', 0);
  at('turn', 0);
  expect(localStorage.getItem(key)).toBe('{"v":2}');
});
it('takes a witness exchange from a finished evening and returns through the shelf with every mark kept', () => {
  const w = accounts[0],
    active = occasions[w.id];
  const s = {
    v: 1,
    active,
    records: { [active]: { at: 12, answers: Array(12).fill(2), written: 2 } },
  };
  localStorage.setItem(key, JSON.stringify(s));
  open();
  tap(/What the others remember/);
  for (const [k, row] of w.body.entries()) {
    if (k === 0) {
      tap('Build a question');
      at('witness-question', 1);
      for (let i = 0; i < plainWords(row[4][0]).length; i++) at('ask-word', i);
      tap('Ask this question');
      tap('Ask again');
    }
    at('witness-question', 0);
    const [a, b] = wordsAt(w, k);
    at('evidence', a);
    at('evidence', a);
    tap('Give these words');
    expect(screen.getByText(/Keep the first word/)).toBeTruthy();
    tap('Show the first word');
    at('evidence', b);
    tap('Give these words');
    if (k === 1) {
      cleanup();
      open();
      at('spot', 2);
      tap('What the others remember');
      at('account', w.id);
    }
    at('weigh', 1);
    expect(screen.getByText(row[7][2])).toBeTruthy();
    at('weigh', 0);
    tap('Type instead');
    const input = screen.getByLabelText('Line for Mum');
    press(input, 'not for the save');
    tap('Place these words');
    expect(localStorage.getItem(key)).not.toContain('not for');
    press(input, plain(row[6][0]));
    tap('Place these words');
  }
  expect(read().state.witnesses[w.id]).toEqual([6, 6, 6, 6]);
  expect(screen.getByText('Download accounts (.txt)')).toBeTruthy();
  at('revisit', 2);
  tap('Ask another way');
  at('witness-question', 1);
  tap('Close exchange');
  expect(read().state.witnesses[w.id]).toEqual([6, 6, 7, 6]);
  tap('Back to Mum');
  expect(read().state.records).toEqual(s.records);
});
it.each(accounts.filter((w) => extras[w.id]).map((w) => [w.id, w]))(
  'lets the reader play the table puzzle for %s without losing the record',
  (id, w) => {
    const active = occasions[id];
    const s = {
      v: 1,
      active,
      records: { [active]: { at: 12, answers: Array(12).fill(2), written: 2 } },
      witnesses: { [id]: [6, 6, 6, 7] },
    };
    localStorage.setItem(key, JSON.stringify(s));
    open();
    tap(/What the others remember/);
    const t = extras[w.id];
    if (t.kind === 'workshop')
      vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => null);
    tap(t.title);
    if (t.kind === 'workshop') {
      for (const [k, v] of rehearsal(t.game)) at(k, v);
    } else if (t.kind === 'fold') {
      tap('Unfold Mum’s line');
      tap('Add Jaddah’s line');
      expect(screen.getByText(/keeps the last fold/)).toBeTruthy();
    } else if (t.kind === 'order') {
      at('compare-pick', 1);
      expect(screen.getByRole('status').textContent).toBe(t.rows[0][2]);
      t.rows.forEach((_, k) => at('compare-pick', k));
    } else if (t.kind === 'match') {
      for (const row of t.rows) {
        at('compare-pick', (row[2] + 1) % t.answers.length);
        expect(screen.getByRole('status').textContent).toBe(row[3]);
        at('compare-pick', row[2]);
      }
    } else if (t.kind === 'count') {
      at('compare-pick', 4);
      tap('Check both columns');
      expect(screen.getByRole('status').textContent).toBe(t.rows[4][4]);
      for (const k of [4, 1, 2, 3]) at('compare-pick', k);
      tap('Check both columns');
    }
    tap('Try again');
    expect(read().state).toEqual(s);
  }
);
it('offers the eighth page from the shelf and the final evening, binding the selected quotes and changing hands on return', () => {
  const s = {
    v: 1,
    active: ids[47],
    records: Object.fromEntries(
      ids.map((id) => [id, { at: 12, written: 0, answers: Array(12).fill(2) }])
    ),
  };
  localStorage.setItem(key, JSON.stringify(s));
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => null);
  open();
  tap('Make Mum’s eighth page');
  tap('Read the moment again');
  expect(screen.getByText('You let Mum speak.')).toBeTruthy();
  tap('Word help');
  tap('Back to this line');
  tap('Copy this line in my hand');
  tap('Type instead');
  press(screen.getByLabelText('Line for Mum'), plain(quoted(0, 1).pair[0]));
  tap('Place these words');
  expect(screen.getByText('Copied · try again')).toBeTruthy();
  at('hand', 1);
  tap('Next line');
  tap('Previous place');
  tap('Palace');
  at('world', 3);
  tap('Previous line');
  tap('Read all eight lines');
  expect(read().state).toEqual(s);
  tap('Add Mum’s wheat and keep this page');
  const first = read().state;
  expect(first.hand).toBe(1);
  expect(first.leaves[0]).toBe(2);
  expect(first.leaves[3]).toBe(5);
  expect(screen.getByText('Download the page (.txt)')).toBeTruthy();
  cleanup();
  open();
  at('spot', 2);
  tap('Mum’s eighth page');
  at('quote', 5);
  tap('Next line');
  tap('Return to the saved page');
  expect(read().state).toEqual(first);
  at('quote', 5);
  at('hand', 0);
  tap('Add Mum’s wheat and keep this page');
  expect(read().state).toEqual({ ...first, hand: 0 });
  tap('Back to Mum');
  expect(screen.getByText('The evening is on your shelf.')).toBeTruthy();
});
