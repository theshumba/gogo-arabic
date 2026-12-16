import { it, expect, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, within, act } from '@testing-library/react';
import { WORDS } from '../../data/opening/learning.js';
import { readHousehold } from '../household/ledger.js';
import { writeSettings, reloadSettings } from '../shell/settings.js';
import { current, station, closeWord, trialPace } from './keeperJobs.js';
import { request } from './rooms.js';
import { loadField } from './field.js';
import Reserve from './Reserve.jsx';

const button = (name) => screen.getByRole('button', { name });
const tap = (name) => fireEvent.click(button(name));
const change = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const t = () => readHousehold().town;
const run = () => current(t());
const card = (id) => tap(new RegExp(WORDS[id].ar));
async function mount(entry) {
  let panel;
  await act(async () => {
    panel = render(<Reserve onClose={() => {}} entry={entry} />);
  });
  return panel;
}
function atStop() {
  const task = station(run());
  change('Keeper stop', task.station);
  tap('Go to stop');
  card(task.word);
}
async function sign() {
  for (let k = 0; k < 16 && station(run()); k++) atStop();
  const before = run();
  expect(screen.getByText('Sign the ledger')).toBeTruthy();
  await act(async () => card(closeWord(before)));
  return before;
}
function mock() {
  const slots = new Map([['gogo-revamp:sound-off', '1']]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => slots.get(k) ?? null,
    setItem: (k, v) => slots.set(k, v),
  });
  vi.stubGlobal(
    'Image',
    class {
      async decode() {
        throw Error('No image here');
      }
    }
  );
  writeSettings({ reducedMotion: true });
}
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  reloadSettings();
});
it('restores an interrupted route, works at the keeper’s desk and races a local rival without images', async () => {
  mock();
  const panel = await mount('yard');
  const coins = t().coins;
  tap('Start shift');
  tap('Show where');
  atStop();
  expect(run().index).toBe(1);
  panel.unmount();
  await mount('yard');
  expect(run().index).toBe(1);
  await sign();
  expect(t().coins).toBe(coins + 3);
  expect(loadField().care[0].bond).toBe(1);
  tap('Inside');
  tap('Show meanings');
  const shelf = screen.getByRole('dialog');
  for (const i of request(loadField(), 'duck', 0).answers) {
    const bins = within(shelf.querySelector('.y-shelves')).getAllByRole('button');
    fireEvent.click(bins[i]);
  }
  expect(loadField().care[0].bond).toBe(2);
  expect(loadField().reserve.rooms.duck.visits).toBe(1);
  tap('Outside');
  tap('Next day');
  tap('Start Spring 2');
  expect(t().day).toBe(1);
  expect(readHousehold().farm.day).toBe(2);
  tap('Field trials');
  tap('Enter Footpath');
  const result = await sign();
  expect(trialPace(result).margin).toBeGreaterThan(0);
  expect(t().keepers.scores.duck[0].used).toBe(result.steps);
  expect(t().coins).toBe(coins + 3);
  tap('Keeper’s yard');
  tap('Badges and workshop');
  tap('Build · 5 coins');
  expect(readHousehold().farm.coins).toBe(coins - 2);
}, 15000);
it('searches the new species, fits a rig, lands a trophy and finds it in the aquarium', async () => {
  mock();
  await mount('index');
  change('Find species', 'Esox lucius');
  tap('Follow');
  expect(loadField().target).toBe(300);
  change('Tackle', 4);
  tap('Cast net');
  const aim = screen.getByRole('slider').parentElement.textContent.match(/Aim for (\d+)/);
  fireEvent.change(screen.getByRole('slider'), { target: { value: aim[1] } });
  tap('Lift net');
  expect(loadField().guide[300].last.score).toBe(100);
  tap('Museum');
  expect(screen.getByText('Esox lucius')).toBeTruthy();
  tap('Shore');
  fireEvent.click(screen.getByText(/Survey log/));
  tap('Plan Lily shelf');
  expect(loadField().reserve.rig).toBe(1);
  tap('Clear litter');
  expect(loadField().reserve.zones[0].pressure).toBe(0);
}, 15000);
it('records a wild return watch only after the report, keeps the visitor outside and preserves the survey station', async () => {
  mock();
  await mount('yard');
  change('Keeper assignment', 'frog');
  expect(screen.queryByRole('button', { name: 'Start watch' })).toBeNull();
  tap('Follow frog tracks');
  for (const label of ['Go to rock', 'Go to well', 'Go to flowers', 'Tell the keeper']) tap(label);
  expect(button('Ready for release').disabled).toBe(true);
  tap('Sanctuary');
  tap('sun');
  tap('Trails');
  tap('Ready for release');
  tap('Clear the water’s edge');
  const words = Array.from(
    document.querySelectorAll('.fg-practice li bdi'),
    (el) => el.textContent
  );
  expect(words).toHaveLength(3);
  tap('Remember the order');
  for (const ar of words) tap(new RegExp(ar));
  tap('Visit the hide');
  tap('Start watch');
  await sign();
  expect(t().keepers.service.frog.count).toBe(1);
  tap('Inside');
  expect(screen.getByText('The reed screens')).toBeTruthy();
  const before = loadField();
  for (const i of request(before, 'frog', 0).answers)
    fireEvent.click(document.querySelectorAll('.y-shelves button')[i]);
  expect(loadField().tended[0]).toBe(2);
  expect(loadField().site).toBe(before.site);
  expect(loadField().reserve.helpers.frog).toBeUndefined();
}, 15000);
