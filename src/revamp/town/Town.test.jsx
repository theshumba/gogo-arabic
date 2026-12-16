import { afterEach, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { WORDS } from '../../data/opening/learning.js';
import { readHousehold } from '../household/ledger.js';
import { writeSettings, reloadSettings } from '../shell/settings.js';
import Town from './Town.jsx';

const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const state = () => readHousehold().town;
async function arrive() {
  if (screen.queryByRole('button', { name: 'Walk there' })) click('Walk there');
  for (let n = 0; n < 110 && !screen.queryByText('You have arrived.'); n++)
    await act(async () => vi.advanceTimersByTimeAsync(40));
  expect(screen.queryByText('You have arrived.')).toBeTruthy();
}
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  reloadSettings();
});

it('can complete a personal errand and a workshop conversation without the map images', async () => {
  const store = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
  });
  vi.stubGlobal(
    'Image',
    class {
      async decode() {
        throw Error('No image');
      }
    }
  );
  vi.useFakeTimers();
  writeSettings({ reducedMotion: true });
  const mount = (entry) => render(<Town entry={entry} onClose={() => {}} />);
  const ui = mount();
  click('Say hello');
  click('Pin neighbour');
  click('Leave a card');
  click('Suggest seat');
  click(/^Find Yusuf/);
  await arrive();
  click(new RegExp(WORDS.maqad.ar));
  expect(state().friends[0].project.carried).toBe(0);
  click('Next day');
  ui.unmount();
  mount('Post');
  click('Keep note');
  click('Open reply');
  click('Read reply together');
  click(/Morning/);
  click('Meet at work');
  await arrive();
  for (const id of ['qamh', 'tahin', 'ajin']) click(new RegExp(WORDS[id].ar));
  expect(state().civic.lessons[0]).toEqual({ teacher: 0, day: 1 });
  click('Post');
  click('Craft album');
  click('Visit teacher');
  click('Next day');
  click(/Morning/);
  click(/Noon/);
  click('Find their door');
  await arrive();
  click(new RegExp(WORDS.tamr.ar));
  expect(state().friends[0].visits).toBe(1);
  click('Post');
  click('Families');
  expect(screen.queryByText('The end of the bench')).toBeTruthy();
  click('Find the keepsake');
  await arrive();
  expect(state().civic.words.maqad).toBeTruthy();
  expect(state().civic.pins).toEqual([0]);
}, 20000);
