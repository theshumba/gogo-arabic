import { afterEach, expect, it, vi } from 'vitest';
import { render, screen, act, cleanup, fireEvent } from '@testing-library/react';
import { WORDS } from '../../data/opening/learning.js';
import { readHousehold } from '../household/ledger.js';
import { reloadSettings, writeSettings } from '../shell/settings.js';
import Town from './Town.jsx';
import { teaHint, teaGame, swap } from './tea.js';
import { request } from './barter.js';
import { eventFor } from './festival.js';
import { wares, neighbours } from './town.js';
import { roomFor } from './roomGrid.js';

const press = (name) => fireEvent.click(screen.getByRole('button', { name }));
const state = () => readHousehold().town;
const pick = (word) => {
  const button = [...document.querySelectorAll('.ts-sample button')].find(
    (b) => b.querySelector('bdi')?.textContent === WORDS[word].ar
  );
  expect(button, word).toBeTruthy();
  fireEvent.click(button);
};
async function arrive() {
  if (screen.queryByRole('button', { name: 'Walk there' })) press('Walk there');
  for (let i = 0; i < 64 && !screen.queryByText('You have arrived.'); i++)
    await act(async () => vi.advanceTimersByTimeAsync(42));
  expect(screen.getByText('You have arrived.')).toBeTruthy();
}
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  reloadSettings();
});
it('allows a complete day and a return visit through the accessible controls even when local artwork fails to load', async () => {
  const storage = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (k) => storage.get(k) ?? null,
    setItem: (k, v) => storage.set(k, v),
  });
  vi.stubGlobal(
    'Image',
    class {
      async decode() {
        throw Error('offline');
      }
    }
  );
  vi.useFakeTimers();
  writeSettings({ reducedMotion: true });
  const ui = render(<Town onClose={() => {}} />);
  press('Step inside');
  press('Walk to Rana Hassan');
  press('Say hello');
  press('Walk to Supplies');
  press('Keep this clue');
  press('Walk to Bread board');
  press('Round · 2');
  press('Ring · 5');
  press('Keep on display');
  press('Walk to Visitor’s table');
  const visitor = neighbours[roomFor(state()).caller];
  pick(wares[visitor.like]);
  press(/^Pack the tray/);
  const game = teaGame(state());
  let board = game.start;
  for (let n = 0; n < 3 && teaHint(game, board); n++) {
    const pair = teaHint(game, board);
    for (const i of pair) fireEvent.click(document.querySelectorAll('.ts-tray button')[i]);
    board = swap(board, ...pair);
  }
  press('Keep the tea story');
  expect(state().civic.tableBook[0].guest).toBe(visitor.id);
  press('Leave room');
  press('Market');
  press('Neighbour orders');
  const q = request(state());
  press('Deliver to ' + q.person.name);
  await arrive();
  press('Show labels');
  for (const id of q.items) pick(wares[id]);
  press(/^Swap ·/);
  expect(state().civic.receipts[0].goods).toBe(q.offer);
  press('Fair');
  press('Street calendar');
  press('Visit Acacia Lane · Morning');
  await arrive();
  pick(eventFor(0).word);
  press('Follow the trail');
  for (let n = 0; n < 3; n++) {
    press(/^Walk to /);
    press('Follow clue');
  }
  expect(state().civic.trails[0].step).toBe(3);
  press('Leave room');
  press('Next day');
  ui.unmount();
  render(<Town entry="Post" onClose={() => {}} />);
  press(/Workroom replies/);
  press('Visit for reply');
  press('Walk to Letter box');
  press(/^Collect /);
  expect(state().friends[0].studio.read).toBe(1);
  await act(async () => vi.advanceTimersByTimeAsync(1));
}, 20000);
