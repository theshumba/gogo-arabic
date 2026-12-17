import { afterEach, describe, it, expect, vi } from 'vitest';
import { act, render, screen, fireEvent, cleanup } from '@testing-library/react';
import Evenings from './Evenings.jsx';
import { blank, loadLog, logKey } from './log.js';
import {
  firstEpisode,
  WELL,
  CARAVAN,
  SLATE,
  DOORS,
  HOURS,
  DOORSTEP,
  SAFIYA_TENT,
  DAY,
  READERS,
  BASIM_BOOK,
  GATE,
  SALT_BOOK,
  RECEIPTS,
  FIG_BOOK,
  COUNTER,
  HALA_BOOK,
  PLEDGE,
  KILN,
  INN,
  BARTER,
  RIVER,
  STABLE,
  HARVEST,
  MILL,
  FLOWERS,
  FENCE,
  CROSSING,
  NAMES,
  SADDLE,
  COUSIN,
  DRIFTS,
  EMBERS,
  MIST,
  WINTERS,
  GUIDE,
  APPRENTICE,
  PROMISE,
  SOUP,
  HELM,
  SHORE,
  DIVER,
  VOYAGES,
  WITNESS,
  ISLAND,
  MURAL,
  DEPUTY,
  ARBOUR,
  COURTESY,
  TONGUES,
  RESERVED,
  MANUSCRIPT_CUP,
  PEN_BOOK,
  SEAT_BOOK,
  LEMON_BOOK,
  LETTERHEAD_BOOK,
  STAIR_BOOK,
  TIDE_BOOK,
  AMBER_BOOK,
  STORM_BOOK,
  PEARL_BOOK,
  BOTTLE_BOOK,
  ONION_BOOK,
  CLOUD_BOOK,
  GOAT_BOOK,
  ROPE_BOOK,
  PATH_BOOK,
  LAMP_BOOK,
  BOOTS_BOOK,
  ASH_BOOK,
  SAND_BOOK,
  ARWA_BOOK,
  HERDER_BOOK,
  SPOON_BOOK,
  SHORTCUT_BOOK,
  FIELDS_BOOK,
  ANT_BOOK,
  SACK_BOOK,
  HEN_BOOK,
  MEADOW_BOOK,
  SLUICE_BOOK,
  CUSHION_BOOK,
  YARD_BOOK,
  CUP_BOOK,
  PLANK_BOOK,
  LETTERS,
  HANI_BOOK,
  VILLAGE,
  TASNIM_BOOK,
  FARAH_BOOK,
  CARTS,
  DIMA_BOOK,
} from './serialLog.js';
import { well, pilot } from './tales/well/index.js';
import { caravan } from './tales/caravan/index.js';
import { nextMatch, letters } from './tales/caravan/matching.js';
import { village } from './tales/village/index.js';
import { letters as skyLetters } from './tales/letters/index.js';
import { reserved } from './tales/reserved/index.js';
import { tongues } from './tales/tongues/index.js';
import { courtesy } from './tales/courtesy/index.js';
import { arbour } from './tales/arbour/index.js';
import { deputy } from './tales/deputy/index.js';
import { mural } from './tales/mural/index.js';
import { island } from './tales/island/index.js';
import { witness } from './tales/witness/index.js';
import { voyages } from './tales/voyages/index.js';
import { diver } from './tales/diver/index.js';
import { shore } from './tales/shore/index.js';
import { helm } from './tales/helm/index.js';
import { soup } from './tales/soup/index.js';
import { promise } from './tales/promise/index.js';
import { apprentice } from './tales/apprentice/index.js';
import { guide } from './tales/guide/index.js';
import { winters } from './tales/winters/index.js';
import { mist } from './tales/mist/index.js';
import { embers } from './tales/embers/index.js';
import { drifts } from './tales/drifts/index.js';
import { cousin } from './tales/cousin/index.js';
import { saddle } from './tales/saddle/index.js';
import { names } from './tales/names/index.js';
import { crossing } from './tales/crossing/index.js';
import { fence } from './tales/fence/index.js';
import { flowers } from './tales/flowers/index.js';
import { mill } from './tales/mill/index.js';
import { harvest } from './tales/harvest/index.js';
import { stable } from './tales/stable/index.js';
import { river } from './tales/river/index.js';
import { barter } from './tales/barter/index.js';
import { inn } from './tales/inn/index.js';
import { kiln } from './tales/kiln/index.js';
import { pledge } from './tales/pledge/index.js';
import { counter } from './tales/counter/index.js';
import { receipts } from './tales/receipts/index.js';
import { gate } from './tales/gate/index.js';
import { readers } from './tales/readers/index.js';
import { missingDay } from './tales/missingDay/index.js';
import { nextLine as nextDayLine } from './tales/missingDay/timeline.js';
import { carts } from './tales/carts/index.js';
import { plates } from './tales/carts/road.js';
import { doorstep } from './tales/doorstep/index.js';
import { friends, labels } from './tales/doorstep/notes.js';
import { hours } from './tales/hours/index.js';
import { doors, household } from './tales/doors/index.js';
import { slate } from './tales/slate/index.js';
import { nextLine, pages } from './tales/slate/desk.js';
import { canonical } from '../study/text.js';

vi.mock('./art/twilight.js', async (importOriginal) => ({
  ...(await importOriginal()),
  composition: () => ({ seats: [] }),
  scene: () => null,
  paint: () => null,
  castArt: async () => null,
}));
vi.mock('./art/caravan.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/village.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Village' }] }),
  scene: () => null,
}));
vi.mock('./art/letters.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Observatory' }] }),
  scene: () => null,
}));
vi.mock('./art/reserved.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'A chair among the books' }] }),
  scene: () => null,
}));
vi.mock('./art/tongues.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The space between two letters' }] }),
  scene: () => null,
}));
vi.mock('./art/courtesy.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'An invitation to sit' }] }),
  scene: () => null,
}));
vi.mock('./art/arbour.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'A little bridge of lemons' }] }),
  scene: () => null,
}));
vi.mock('./art/deputy.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The bundle in red tape' }] }),
  scene: () => null,
}));
vi.mock('./art/mural.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'A handle that does not turn' }] }),
  scene: () => null,
}));
vi.mock('./art/island.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Four striped planks' }] }),
  scene: () => null,
}));
vi.mock('./art/witness.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'One lamp on the record' }] }),
  scene: () => null,
}));
vi.mock('./art/voyages.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Tickets for eleven' }] }),
  scene: () => null,
}));
vi.mock('./art/diver.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Sandals on the upper step' }] }),
  scene: () => null,
}));
vi.mock('./art/shore.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Two gaps in the pigeonholes' }] }),
  scene: () => null,
}));
vi.mock('./art/helm.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'A wheel between two sails' }] }),
  scene: () => null,
}));
vi.mock('./art/soup.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'A bowl of blue clay' }] }),
  scene: () => null,
}));
vi.mock('./art/promise.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The model in the workshop' }] }),
  scene: () => null,
}));
vi.mock('./art/apprentice.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The tree beside the bench' }] }),
  scene: () => null,
}));
vi.mock('./art/guide.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The sign with two arms' }] }),
  scene: () => null,
}));
vi.mock('./art/winters.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'A place left warm' }] }),
  scene: () => null,
}));
vi.mock('./art/mist.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The stair lost in cloud' }] }),
  scene: () => null,
}));
vi.mock('./art/embers.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The circle of families' }] }),
  scene: () => null,
}));
vi.mock('./art/drifts.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The sand table' }] }),
  scene: () => null,
}));
vi.mock('./art/cousin.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The first and second telling' }] }),
  scene: () => null,
}));
vi.mock('./art/saddle.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Beyond the herd gate' }] }),
  scene: () => null,
}));
vi.mock('./art/names.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The empty place' }] }),
  scene: () => null,
}));
vi.mock('./art/crossing.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The gate of two colours' }] }),
  scene: () => null,
}));
vi.mock('./art/fence.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Salih’s fence' }] }),
  scene: () => null,
}));
vi.mock('./art/flowers.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Rafa’s orchard' }] }),
  scene: () => null,
}));
vi.mock('./art/mill.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Marwan’s mill' }] }),
  scene: () => null,
}));
vi.mock('./art/harvest.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Samah’s kitchen' }] }),
  scene: () => null,
}));
vi.mock('./art/stable.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Dawud’s yard' }] }),
  scene: () => null,
}));
vi.mock('./art/river.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Riverside' }] }),
  scene: () => null,
}));
vi.mock('./art/barter.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Razan’s market' }] }),
  scene: () => null,
}));
vi.mock('./art/inn.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The table' }] }),
  scene: () => null,
}));
vi.mock('./art/kiln.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Salma’s table' }] }),
  scene: () => null,
}));
vi.mock('./art/pledge.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The seal' }] }),
  scene: () => null,
}));
vi.mock('./art/counter.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The key' }] }),
  scene: () => null,
}));
vi.mock('./art/receipts.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The brass balance' }] }),
  scene: () => null,
}));
vi.mock('./art/gate.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'West gate' }] }),
  scene: () => null,
}));
vi.mock('./art/readers.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'Bookshop' }] }),
  scene: () => null,
}));
vi.mock('./art/missingDay.js', () => ({
  composition: () => ({ seats: [], landmarks: [{ name: 'The archive steps' }] }),
  scene: () => null,
}));
vi.mock('./art/carts.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/doorstep.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/hours.js', () => ({
  composition: () => ({ seats: [] }),
  scene: () => null,
  paper: () => null,
}));
vi.mock('./art/doors.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/slate.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/well.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
const status = () => loadLog().series[WELL];
const get = (name) => screen.getByRole('button', { name });
const click = (name) => fireEvent.click(get(name));
const key = (code, shiftKey = false) =>
  fireEvent.keyDown(document.activeElement, { key: code, code, shiftKey });
function fixture(file) {
  const value = blank();
  if (file) value.series = { [WELL]: { ...firstEpisode(), ...file } };
  const data = new Map([[logKey, JSON.stringify(value)]]);
  vi.stubGlobal('localStorage', {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, v) => data.set(key, v),
  });
}
const show = (props) =>
  render(
    <Evenings
      opening={{ facts: { errand: true } }}
      placeId="bedroom"
      onClose={() => {}}
      {...props}
    />
  );
describe('the folded notebook', () => {
  it('keeps the first invitation open and restores the longer edition without moving the short reading', async () => {
    fixture();
    const section = vi.fn();
    const first = show({ onSection: section });
    expect(screen.queryByRole('button', { name: /^The well with two owners/ })).toBeNull();
    click('Sit with Jaddah');
    click('Stories');
    click(/^The well with two owners/);
    expect(section).toHaveBeenLastCalledWith(WELL);
    await act(async () => vi.dynamicImportSettled());
    expect(document.activeElement).toBe(get('Start night 1'));
    key('Enter');
    click('Next page');
    click('Read the extended first night');
    click('Chapters');
    click(/^3 · The wall/);
    const at = pilot.chapters[2].start;
    expect(status()).toMatchObject({ step: 1, long: at });
    first.unmount();
    show({ entry: WELL, onSection: section });
    click(/^Extended first night · Passage/);
    expect(screen.queryByText(pilot.paragraphs[at].en)).toBeNull();
    click('Meaning');
    expect(screen.getByText(pilot.paragraphs[at].en)).toBeTruthy();
    click('Word by word');
    click('Next word');
    expect(document.querySelector('mark').textContent).toBe(pilot.paragraphs[at].ar.split(' ')[1]);
    click('Return to the first night');
    expect(screen.getByText(well[0].pages[1].en)).toBeTruthy();
    click('Next page');
    click('Where were we?');
    const q = well[0].questions[0];
    click(new RegExp(q.choices.find((c) => c.ar !== q.answer).ar));
    expect(status().corrections).toBe(1);
    expect(screen.getByText(q.hint)).toBeTruthy();
    click('Jaddah’s words');
    click('In the extended reading');
    expect(screen.getByText(pilot.paragraphs[7].en)).toBeTruthy();
    expect(status().long).toBe(at);
    click('Type instead');
    const input = screen.getByRole('textbox');
    expect(document.activeElement).toBe(input);
    fireEvent.change(input, { target: { value: canonical(q.answer, false) } });
    key('Enter');
    expect(status()).toMatchObject({ step: 4 });
    expect(localStorage.getItem(logKey)).not.toContain(q.answer);
    click('Choose instead');
    get('Your nights').focus();
    key('Tab', true);
    expect(document.activeElement).toBe(get('Notebook line'));
    key('Escape');
    key('Escape');
    expect(section).toHaveBeenLastCalledWith(undefined);
    expect(get('Continue · Read 1 of 8')).toBeTruthy();
  });
  it('unfolds a partly assembled recap and remembers the chosen object on the following night', async () => {
    fixture({ marks: '00011', step: 12, summary: 3 });
    const first = show({ entry: WELL });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 6/);
    const recap = well[5].recap;
    click(recap[4].ar);
    expect(status()).toMatchObject({ corrections: 1, summary: 3 });
    click('Look back at the story');
    expect(screen.getByText(well[3].pages[2].ar)).toBeTruthy();
    click('Type instead');
    const input = screen.getByRole('textbox');
    expect(input.tagName).toBe('TEXTAREA');
    fireEvent.change(input, { target: { value: canonical(recap[3].ar, false) } });
    key('Enter');
    click('Choose instead');
    click(recap[4].ar);
    click(well[5].keepsakes[1].ar);
    expect(status()).toMatchObject({ marks: '000111', step: 0, summary: 0 });
    first.unmount();
    show({ entry: WELL });
    click('Start night 7');
    expect(screen.getByText(well[5].keepsakes[1].after)).toBeTruthy();
    click('Your nights');
    click(/^6 · /);
    click('Summary');
    expect(screen.getByText(recap[0].ar)).toBeTruthy();
    click('Replies');
    expect(screen.getByText(well[5].questions[8].answer)).toBeTruthy();
  });
  it('permits an ending to be read again without recording a second night', async () => {
    fixture({ marks: '1'.repeat(23), step: 12, summary: 5, long: 50 });
    show({ entry: WELL });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 24/);
    click(well[23].keepsakes[0].ar);
    click('All 24 nights');
    click('Return to the last night');
    expect(screen.getByText(well[23].keepsakes[0].after)).toBeTruthy();
    click('Back to the tale');
    click(/^Extended first night/);
    click('Last passage');
    click('Close the chapter');
    click('Return to the tale');
    expect(status().marks).toBe('1'.repeat(23) + '0');
    expect(get('Return to the last night')).toBeTruthy();
  });

  it('makes Rashid’s ledger reveal exactly one passenger after a completed return slip', async () => {
    fixture({ long: 13 });
    const first = show({ opening: { facts: { errand: true, metRashid: true } } });
    click(/^The caravan that went home/);
    await act(async () => vi.dynamicImportSettled());
    expect(screen.queryByRole('button', { name: /^Extended first night/ })).toBeNull();
    click('Check the ledger');
    click('Returning · 0');
    expect(screen.getByText('Nobody has set out for home yet.')).toBeTruthy();
    click('Close the ledger');
    click('Start night 1');
    click('Next page');
    click('Next page');
    click('Where were we?');
    for (const q of caravan[0].questions.slice(0, 5)) click(q.answer);
    expect(screen.getByText(caravan[0].passenger.reason.ar)).toBeTruthy();
    first.unmount();
    show({ entry: CARAVAN });
    click(/^Continue night 1/);
    click(caravan[0].questions[5].answer);
    click('Check the ledger');
    click('Returning · 1');
    click('Inspect ' + caravan[0].passenger.name.ar);
    expect(screen.getByText(caravan[0].passenger.cargo.ar)).toBeTruthy();
    expect(screen.queryByText(caravan[1].passenger.cargo.ar)).toBeNull();
    click('Put the ledger away');
    click('Your nights');
    click('Stories');
    click(/^The well with two owners/);
    await act(async () => vi.dynamicImportSettled());
    expect(get(/^Extended first night · Passage 14/)).toBeTruthy();
    expect(loadLog().series[CARAVAN].step).toBe(9);
  });
  it('persists a partly sorted bundle and awards the first letter only when all six are matched', async () => {
    fixture({ long: 20 });
    const initial = loadLog();
    initial.series[CARAVAN] = { ...firstEpisode(), marks: '001011' };
    localStorage.setItem(logKey, JSON.stringify(initial));
    const first = show({ entry: CARAVAN });
    await act(async () => vi.dynamicImportSettled());
    click(/^Baggage table/);
    const file = () => loadLog().series[CARAVAN];
    const pack = () => nextMatch(file());
    click(pack().choices.find((c) => c.ar !== pack().target.ar).ar);
    expect(screen.getByRole('status').textContent).toContain('different bundle');
    click(pack().target.ar);
    expect(file().packed).toBe(1);
    first.unmount();
    show({ entry: CARAVAN });
    click(/^Baggage table/);
    for (let i = 1; i < 12; i++) {
      expect(screen.queryByText(letters[0].ar)).toBeNull();
      click(pack().target.ar);
    }
    expect(file().packed).toBe(12);
    expect(screen.getByText(letters[0].ar)).toBeTruthy();
    expect(screen.queryByText(letters[1].ar)).toBeNull();
    click('Back to the journey');
    click('Read letters from home');
    expect(screen.getByText(letters[0].ar)).toBeTruthy();
    expect(status().long).toBe(20);
  });

  it('captures the first price guess before showing the answer, even with previous pages and a restore', async () => {
    fixture({ long: 20 });
    const first = show({ opening: { facts: { errand: true, roadOpen: true } } });
    click(/^The boy who sold questions/);
    await act(async () => vi.dynamicImportSettled());
    click('How the boy sets his prices');
    expect(screen.queryByText(slate[0].why.ar)).toBeNull();
    click('Close the price book');
    click('Start night 1');
    click('Next page');
    expect(screen.getByRole('group', { name: 'Your prediction' })).toBeTruthy();
    expect(screen.queryByText(slate[0].why.ar)).toBeNull();
    click('Previous');
    click('Next page');
    click(/^Test /);
    expect(screen.getByText(slate[0].why.ar)).toBeTruthy();
    click('Previous');
    expect(screen.queryByRole('group', { name: 'Your prediction' })).toBeNull();
    first.unmount();
    show({ entry: SLATE });
    click(/^Price book · 0 of 1 matched/);
    expect(screen.getByText(slate[0].sale.ar)).toBeTruthy();
    expect(screen.queryByText(slate[1].sale.ar)).toBeNull();
    click(/^Continue night 1/);
    expect(screen.getByText('In the story')).toBeTruthy();
    expect(loadLog().series[SLATE]).toMatchObject({ quotes: '3', step: 2 });
    click('Where were we?');
    for (const q of slate[0].questions) click(q.answer);
    click(slate[0].keepsakes[1].ar);
    expect(screen.getByText(slate[0].keepsakes[1].after)).toBeTruthy();
    expect(status().long).toBe(20);
  });
  it('returns to a half-written line, then delivers a letter for six genuine questions', async () => {
    fixture({ long: 22 });
    const initial = loadLog();
    initial.series[SLATE] = { ...firstEpisode(), marks: '100110', quotes: '123310' };
    localStorage.setItem(logKey, JSON.stringify(initial));
    const first = show({ entry: SLATE });
    await act(async () => vi.dynamicImportSettled());
    const next = () => nextLine(loadLog().series[SLATE]);
    click(/^Writing desk/);
    click('The question you chose');
    expect(screen.getByText(next().book.visitor.model.ar)).toBeTruthy();
    click(next().choices.find((s) => s.ar !== next().answer).ar);
    expect(screen.getByRole('status').textContent).toContain('piece');
    click(next().answer);
    first.unmount();
    show({ entry: SLATE });
    click(/^Writing desk/);
    expect(next().unit).toBe(1);
    for (let j = 1; j < 18; j++) {
      expect(screen.queryByText(pages[0].ar)).toBeNull();
      click(next().answer);
    }
    expect(screen.getByText(pages[0].ar)).toBeTruthy();
    expect(screen.queryByText(pages[1].ar)).toBeNull();
    click('Back to the stall');
    click('Letters at your desk');
    expect(screen.getByText(pages[0].ar)).toBeTruthy();
    expect(status().long).toBe(22);
  });

  it('keeps the door count in text and records only the chosen lead on return', async () => {
    fixture({ long: 20 });
    const first = show({ opening: { facts: { errand: true, grovesPassed: true } } });
    click(/^The seven doors/);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    expect(screen.getByText(household[0].stud.ar)).toBeTruthy();
    expect(screen.getByText(/One brass stud/)).toBeTruthy();
    click('Next page');
    click(doors[0].traces[1].ar);
    expect(screen.getByText(doors[0].traces[1].after)).toBeTruthy();
    click('Previous');
    expect(screen.queryByRole('group', { name: 'Investigate' })).toBeNull();
    first.unmount();
    show({ entry: DOORS });
    click(/^Husna’s notebook/);
    expect(screen.getByText(doors[0].traces[1].after)).toBeTruthy();
    expect(screen.queryByText(doors[0].traces[0].after)).toBeNull();
    click(/^Continue night 1/);
    click('Where were we?');
    for (const q of doors[0].questions) click(q.answer);
    click(doors[0].keepsakes[1].ar);
    expect(loadLog().series[DOORS]).toMatchObject({ traces: '1', marks: '1', step: 0 });
    expect(status().long).toBe(20);
  });

  it('restores the spare clock without moving the village clock or disclosing the next appointment', async () => {
    fixture({ long: 20 });
    const first = show({ opening: { facts: { errand: true, gaveWater: true } } });
    click(/^The man who was always on time/);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    expect(screen.getByText(/Village time 6:00/)).toBeTruthy();
    click('Next page');
    click('Check the time');
    expect(screen.getByRole('status').textContent).toMatch(/Too late/);
    click('Back 5 min');
    expect(screen.getByText(/Your paper clock · 6:10/)).toBeTruthy();
    expect(loadLog().series[HOURS]).toMatchObject({ hand: 2, corrections: 1 });
    first.unmount();
    show({ entry: HOURS });
    click(/^Continue night 1/);
    expect(screen.getByText(/Your paper clock · 6:10/)).toBeTruthy();
    expect(screen.getByText(/Village time 6:00/)).toBeTruthy();
    click('Back 5 min');
    click('Back 5 min');
    click('Check the time');
    expect(screen.getByText(/Your appointment · 6:00/)).toBeTruthy();
    click('Where were we?');
    expect(screen.getByText(/Village time 6:05/)).toBeTruthy();
    for (const q of hours[0].questions) click(q.answer);
    click(hours[0].keepsakes[1].ar);
    click('Your nights');
    click(/^Paper clock/);
    expect(screen.queryByText(hours[1].appointment.ar)).toBeNull();
    expect(status().long).toBe(20);
  });
});

describe('the tucked note', () => {
  it('opens the invitation on the tent and keeps the reader’s own place', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const first = show({ entry: SAFIYA_TENT, onSection: section });
    click('Next line');
    click('Ask Safiya · Dates on the doorstep');
    expect(section).toHaveBeenLastCalledWith(DOORSTEP);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    expect(loadLog().series[DOORSTEP].step).toBe(1);
    click('Your nights');
    click('Safiya’s tent');
    expect(section).toHaveBeenLastCalledWith(SAFIYA_TENT);
    expect(loadLog().files[SAFIYA_TENT].page).toBe(1);
    click('Stories');
    click(/^Dates on the doorstep/);
    click(/^Continue night 1/);
    click('Meaning');
    expect(screen.getByText(doorstep[0].pages[1].en)).toBeTruthy();
    first.unmount();
    expect(status().long).toBe(21);
  });
  it('opens only heard pages, allows uncertainty and persists it before completing the night', async () => {
    fixture({ long: 21 });
    localStorage.setItem(
      logKey,
      JSON.stringify({
        ...loadLog(),
        series: { [DOORSTEP]: { ...firstEpisode(), marks: '110', step: 1 } },
      })
    );
    const first = show({ entry: DOORSTEP });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 4/);
    expect(screen.queryByText(doorstep[3].pages[2].ar)).toBeNull();
    click('Reopen a clue');
    expect(screen.queryByText('Page 3')).toBeNull();
    click('Page 1');
    expect(screen.getByText(doorstep[3].pages[0].ar)).toBeTruthy();
    click(friends[4].ar);
    expect(loadLog().series[DOORSTEP]).toMatchObject({ guesses: '4', step: 2 });
    first.unmount();
    show({ entry: DOORSTEP });
    click(/^Continue night 4/);
    expect(screen.getByText(friends[4].ar)).toBeTruthy();
    expect(screen.queryByText(doorstep[23].pages[0].ar)).toBeNull();
    click('Where were we?');
    for (const q of doorstep[3].questions) click(q.answer);
    click(doorstep[3].keepsakes[0].ar);
    click(/^Sort Safiya/);
    click('Open night 1 · Page 3');
    expect(screen.getByText(doorstep[0].pages[2].ar)).toBeTruthy();
    click(labels[2].ar);
    expect(screen.getByRole('status').textContent).toBe(doorstep[0].slip.note);
    click(labels[0].ar);
    expect(loadLog().series[DOORSTEP]).toMatchObject({ sorted: 1 });
  });
});

describe('the library on the road', () => {
  it('keeps later shelves out of a new Oasis and returns to the opening invitation', async () => {
    fixture({ long: 19 });
    const section = vi.fn();
    const initial = show({ entry: CARTS });
    expect(screen.queryByText(/Meet Dima/)).toBeNull();
    expect(screen.queryByText(/The library that moved house/)).toBeNull();
    initial.unmount();
    show({ entry: DIMA_BOOK, placeId: 'catalogue-hall', onSection: section });
    click('Ask Dima · The library that moved house');
    expect(section).toHaveBeenLastCalledWith(CARTS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click('Deliver here');
    expect(screen.getByRole('status').textContent).toContain('back');
    click('1 towards back');
    expect(loadLog().series[CARTS]).toMatchObject({ step: 1, cart: 3, corrections: 1 });
    click('Your nights');
    click('The blue one');
    expect(section).toHaveBeenLastCalledWith(DIMA_BOOK);
    click('Stories');
    expect(screen.queryByText(/Dates on the doorstep/)).toBeNull();
    click(/^The library that moved house/);
    click(/^Continue night 1/);
    click('Deliver here');
    expect(loadLog().series[CARTS].step).toBe(2);
    expect(screen.getByText(plates[2].ar)).toBeTruthy();
    click('Where were we?');
    for (const q of carts[0].questions) click(q.answer);
    click(carts[0].keepsakes[0].ar);
    expect(loadLog().series[CARTS].marks).toBe('0');
    expect(status().long).toBe(19);
  });
  it('restores a cart without requiring the local world visit to be replayed', async () => {
    fixture({ long: 8 });
    const old = loadLog();
    localStorage.setItem(
      logKey,
      JSON.stringify({
        ...old,
        series: { ...old.series, [CARTS]: { ...firstEpisode(), cart: 38, step: 1 } },
      })
    );
    show({ entry: CARTS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    expect(screen.getByText(plates[37].ar)).toBeTruthy();
    click('Your nights');
    click('Stories');
    expect(get(/^The library that moved house/)).toBeTruthy();
    click('Choose a story');
    click(/^Oasis ·/);
    expect(screen.queryByText(/The library that moved house/)).toBeNull();
    expect(get(/^The well with two owners/)).toBeTruthy();
  });
});
describe('the first Library record', () => {
  it('returns to Farah’s stairs and preserves the learner’s progress through side work', async () => {
    fixture({ long: 19 });
    const section = vi.fn();
    const initial = show({ entry: DAY });
    expect(screen.queryByText(/The missing day/)).toBeNull();
    initial.unmount();
    const application = show({ entry: FARAH_BOOK, placeId: 'archive-gate', onSection: section });
    click('Next line');
    click('Ask Farah · The missing day');
    expect(section).toHaveBeenLastCalledWith(DAY);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click(/^Day 13 /);
    expect(screen.getByRole('status').textContent).toContain('too early');
    click('Show the time phrase');
    expect(screen.getByText(/Tomorrow means day 14/)).toBeTruthy();
    click('Your nights');
    click('Why Farah counts the stairs');
    expect(section).toHaveBeenLastCalledWith(FARAH_BOOK);
    expect(loadLog().files[FARAH_BOOK].page).toBe(1);
    click('Stories');
    click(/^The missing day/);
    click(/^Continue night 1/);
    click(/^Day 14 /);
    click('Where were we?');
    const b = missingDay[0];
    for (const q of b.questions) click(q.answer);
    click(b.keepsakes[0].ar);
    expect(loadLog().series[DAY]).toMatchObject({ marks: '0', corrections: 1 });
    application.unmount();
    const old = loadLog();
    localStorage.setItem(
      logKey,
      JSON.stringify({
        ...old,
        series: { ...old.series, [DAY]: { ...old.series[DAY], marks: '0101', lined: 3 } },
      })
    );
    show({ entry: DAY });
    await act(async () => vi.dynamicImportSettled());
    click(/^Order Huda/);
    const { events } = nextDayLine(loadLog().series[DAY]);
    click(events[4].ar);
    expect(screen.getByRole('status').textContent).toContain('Leave it out');
    click('Check that line');
    expect(screen.getByText(events[4].source.ar)).toBeTruthy();
    click(events[3].ar);
    expect(loadLog().series[DAY].lined).toBe(4);
    click(/^Huda’s pages/);
    click('Back to Farah');
    expect(status().long).toBe(19);
  });
});
describe('the Script School dictionary', () => {
  it('keeps both meanings, the preferred one first, from a visit to the board', async () => {
    fixture({ long: 35 });
    const section = vi.fn();
    const app = show({ entry: TASNIM_BOOK, placeId: 'vowel-room', onSection: section });
    click('Next line');
    click('Ask Tasnim · A dictionary of my village');
    expect(section).toHaveBeenLastCalledWith(VILLAGE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const [a, b] = village[0].senses;
    click(b.ar);
    expect(loadLog().series[VILLAGE]).toMatchObject({ step: 2, senses: '1' });
    expect(screen.getByText(a.example.ar)).toBeTruthy();
    click('Your nights');
    click('What one dot cost');
    expect(section).toHaveBeenLastCalledWith(TASNIM_BOOK);
    expect(loadLog().files[TASNIM_BOOK].page).toBe(1);
    app.unmount();
    const old = loadLog();
    localStorage.setItem(
      logKey,
      JSON.stringify({
        ...old,
        series: { ...old.series, [VILLAGE]: { ...firstEpisode(), marks: '0110', senses: '1010' } },
      })
    );
    show({ entry: VILLAGE });
    await act(async () => vi.dynamicImportSettled());
    click(/^My dictionary/);
    click(village[0].word.ar);
    expect(screen.getByText(b.example.ar)).toBeTruthy();
    click('Close dictionary');
    click(/^File your words/);
    click(/Gap 2/);
    expect(screen.getByRole('status').textContent).toContain('too late');
    click('Letter numbers');
    click(/Gap 1/);
    expect(loadLog().series[VILLAGE].filed).toBe(1);
    click('Back to Tasnim');
    expect(status().long).toBe(35);
  });
});
describe('an observatory letter', () => {
  it('lets the first piece of a note travel through the map invitation and back', async () => {
    fixture({ long: 23 });
    const section = vi.fn();
    const app = show({ entry: HANI_BOOK, placeId: 'observatory-roof', onSection: section });
    click('Next line');
    click("Ask Hani · The astronomer's neighbour");
    expect(section).toHaveBeenLastCalledWith(LETTERS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const b = skyLetters[0];
    click(b.strips[1]);
    expect(screen.getByRole('status').textContent).toContain('later');
    click('Whole note');
    expect(screen.getByText(b.note.ar)).toBeTruthy();
    click(b.strips[0]);
    expect(loadLog().series[LETTERS].joined).toBe(true);
    click('Your nights');
    click('The mistake that became a road');
    expect(section).toHaveBeenLastCalledWith(HANI_BOOK);
    expect(loadLog().files[HANI_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: LETTERS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(b.strips[1]);
    expect(loadLog().series[LETTERS].joined).toBeUndefined();
    click('Where were we?');
    for (const q of b.questions) click(q.answer);
    click(b.keepsakes[1].ar);
    click('Your nights');
    click(/^Correspondence/);
    expect(screen.getByText(b.heading.ar)).toBeTruthy();
    expect(status().long).toBe(23);
  });
});
describe('The empty chair', () => {
  it('returns to the invitation between the two pages, with the wrong finding corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: MANUSCRIPT_CUP, placeId: 'audience-court', onSection: section });
    click('Next line');
    click('Ask Rashida · The empty chair');
    expect(section).toHaveBeenLastCalledWith(RESERVED);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = reserved[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[RESERVED].corrections).toBe(1);
    click('Your nights');
    click('A cup in the manuscript room');
    expect(section).toHaveBeenLastCalledWith(MANUSCRIPT_CUP);
    expect(loadLog().files[MANUSCRIPT_CUP].page).toBe(1);
    app.unmount();
    show({ entry: RESERVED });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[RESERVED].step).toBe(2);
    click('Where were we?');
    for (const q of reserved[0].questions) click(q.answer);
    click(reserved[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[RESERVED]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The interpreter', () => {
  it('returns to the invitation between the two pages, with the wrong reading corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: PEN_BOOK, placeId: 'palace-gate', onSection: section });
    click('Next line');
    click('Ask Jumana · The interpreter');
    expect(section).toHaveBeenLastCalledWith(TONGUES);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = tongues[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[TONGUES].corrections).toBe(1);
    click('Your nights');
    click('How Raif chooses a pen');
    expect(section).toHaveBeenLastCalledWith(PEN_BOOK);
    expect(loadLog().files[PEN_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: TONGUES });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[TONGUES].step).toBe(2);
    click('Where were we?');
    for (const q of tongues[0].questions) click(q.answer);
    click(tongues[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[TONGUES]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('Two old friends and a chair', () => {
  it('returns to the invitation between the two pages, with the wrong exchange corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: SEAT_BOOK, placeId: 'palace-gate', onSection: section });
    click('Next line');
    click('Ask Hilal · Two old friends and a chair');
    expect(section).toHaveBeenLastCalledWith(COURTESY);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = courtesy[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[COURTESY].corrections).toBe(1);
    click('Your nights');
    click('The seat that Rafid will not take');
    expect(section).toHaveBeenLastCalledWith(SEAT_BOOK);
    expect(loadLog().files[SEAT_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: COURTESY });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[COURTESY].step).toBe(2);
    click('Where were we?');
    for (const q of courtesy[0].questions) click(q.answer);
    click(courtesy[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[COURTESY]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The garden with a plan', () => {
  it('returns to the invitation between the two pages, with the wrong reading corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: LEMON_BOOK, placeId: 'palace-gate', onSection: section });
    click('Next line');
    click('Ask Naima · The garden with a plan');
    expect(section).toHaveBeenLastCalledWith(ARBOUR);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = arbour[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[ARBOUR].corrections).toBe(1);
    click('Your nights');
    click('Too many lemons');
    expect(section).toHaveBeenLastCalledWith(LEMON_BOOK);
    expect(loadLog().files[LEMON_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: ARBOUR });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[ARBOUR].step).toBe(2);
    click('Where were we?');
    for (const q of arbour[0].questions) click(q.answer);
    click(arbour[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[ARBOUR]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('Mistaken for somebody important', () => {
  it('returns to the invitation between the two pages, with the wrong ruling corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: LETTERHEAD_BOOK, placeId: 'palace-gate', onSection: section });
    click('Next line');
    click('Ask Wafiq · Mistaken for somebody important');
    expect(section).toHaveBeenLastCalledWith(DEPUTY);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = deputy[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[DEPUTY].corrections).toBe(1);
    click('Your nights');
    click('The longest letter in the building');
    expect(section).toHaveBeenLastCalledWith(LETTERHEAD_BOOK);
    expect(loadLog().files[LETTERHEAD_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: DEPUTY });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[DEPUTY].step).toBe(2);
    click('Where were we?');
    for (const q of deputy[0].questions) click(q.answer);
    click(deputy[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[DEPUTY]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The door that was drawn on a wall', () => {
  it('returns to the invitation between the two pages, with the wrong request corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: STAIR_BOOK, placeId: 'palace-gate', onSection: section });
    click('Next line');
    click('Ask Badia · The door that was drawn on a wall');
    expect(section).toHaveBeenLastCalledWith(MURAL);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = mural[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[MURAL].corrections).toBe(1);
    click('Your nights');
    click('The stair that is not needed');
    expect(section).toHaveBeenLastCalledWith(STAIR_BOOK);
    expect(loadLog().files[STAIR_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: MURAL });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[MURAL].step).toBe(2);
    click('Where were we?');
    for (const q of mural[0].questions) click(q.answer);
    click(mural[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[MURAL]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The island of lost property', () => {
  it('returns to the invitation between the two pages, with the wrong claim corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: TIDE_BOOK, placeId: 'delivery-quay', onSection: section });
    click('Next line');
    click('Ask Mays · The island of lost property');
    expect(section).toHaveBeenLastCalledWith(ISLAND);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = island[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[ISLAND].corrections).toBe(1);
    click('Your nights');
    click('The highest tide of the year');
    expect(section).toHaveBeenLastCalledWith(TIDE_BOOK);
    expect(loadLog().files[TIDE_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: ISLAND });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[ISLAND].step).toBe(2);
    click('Where were we?');
    for (const q of island[0].questions) click(q.answer);
    click(island[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[ISLAND]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('Who moved the lamp?', () => {
  it('returns to the invitation between the two pages, with the wrong claim corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: AMBER_BOOK, placeId: 'harbour-quay', onSection: section });
    click('Next line');
    click('Ask Luay · Who moved the lamp?');
    expect(section).toHaveBeenLastCalledWith(WITNESS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = witness[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[WITNESS].corrections).toBe(1);
    click('Your nights');
    click('The night of the green lamp');
    expect(section).toHaveBeenLastCalledWith(AMBER_BOOK);
    expect(loadLog().files[AMBER_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: WITNESS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[WITNESS].step).toBe(2);
    click('Where were we?');
    for (const q of witness[0].questions) click(q.answer);
    click(witness[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[WITNESS]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The eleven voyages of Zaki', () => {
  it('returns to the invitation between the two pages, with the wrong contradiction corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: STORM_BOOK, placeId: 'harbour-quay', onSection: section });
    click('Next line');
    click('Ask Zaki · The eleven voyages of Zaki');
    expect(section).toHaveBeenLastCalledWith(VOYAGES);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = voyages[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[VOYAGES].corrections).toBe(1);
    click('Your nights');
    click('Zaki in the great storm');
    expect(section).toHaveBeenLastCalledWith(STORM_BOOK);
    expect(loadLog().files[STORM_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: VOYAGES });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[VOYAGES].step).toBe(2);
    click('Where were we?');
    for (const q of voyages[0].questions) click(q.answer);
    click(voyages[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[VOYAGES]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe("The diver's notebook", () => {
  it('returns to the invitation between the two pages, with the wrong heading corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: PEARL_BOOK, placeId: 'harbour-quay', onSection: section });
    click('Next line');
    click("Ask Salwa · The diver's notebook");
    expect(section).toHaveBeenLastCalledWith(DIVER);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = diver[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[DIVER].corrections).toBe(1);
    click('Your nights');
    click('The pearl that was a button');
    expect(section).toHaveBeenLastCalledWith(PEARL_BOOK);
    expect(loadLog().files[PEARL_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: DIVER });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[DIVER].step).toBe(2);
    click('Where were we?');
    for (const q of diver[0].questions) click(q.answer);
    click(diver[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[DIVER]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('Letters from the far shore', () => {
  it('returns to the invitation between the two pages, with the wrong year corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: BOTTLE_BOOK, placeId: 'harbour-quay', onSection: section });
    click('Next line');
    click('Ask Nisrin · Letters from the far shore');
    expect(section).toHaveBeenLastCalledWith(SHORE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = shore[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[SHORE].corrections).toBe(1);
    click('Your nights');
    click('A letter in a bottle');
    expect(section).toHaveBeenLastCalledWith(BOTTLE_BOOK);
    expect(loadLog().files[BOTTLE_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: SHORE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[SHORE].step).toBe(2);
    click('Where were we?');
    for (const q of shore[0].questions) click(q.answer);
    click(shore[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[SHORE]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The ship with no captain', () => {
  it('returns to the invitation between the two pages, with the wrong trade corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: ONION_BOOK, placeId: 'harbour-quay', onSection: section });
    click('Next line');
    click('Ask Captain Safiya · The ship with no captain');
    expect(section).toHaveBeenLastCalledWith(HELM);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = helm[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[HELM].corrections).toBe(1);
    click('Your nights');
    click('The captain who steered by smell');
    expect(section).toHaveBeenLastCalledWith(ONION_BOOK);
    expect(loadLog().files[ONION_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: HELM });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[HELM].step).toBe(2);
    click('Where were we?');
    for (const q of helm[0].questions) click(q.answer);
    click(helm[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[HELM]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The soup house', () => {
  it('returns to the invitation between the two pages, with the wrong serving corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: CLOUD_BOOK, placeId: 'hearth-kitchen', onSection: section });
    click('Next line');
    click('Ask Harun · The soup house');
    expect(section).toHaveBeenLastCalledWith(SOUP);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = soup[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[SOUP].corrections).toBe(1);
    click('Your nights');
    click('A cloud in the kitchen');
    expect(section).toHaveBeenLastCalledWith(CLOUD_BOOK);
    expect(loadLog().files[CLOUD_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: SOUP });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[SOUP].step).toBe(2);
    click('Where were we?');
    for (const q of soup[0].questions) click(q.answer);
    click(soup[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[SOUP]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The bridge that was promised', () => {
  it('returns to the invitation between the two pages, with the wrong name corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: GOAT_BOOK, placeId: 'mountain-arrival', onSection: section });
    click('Next line');
    click('Ask Imad · The bridge that was promised');
    expect(section).toHaveBeenLastCalledWith(PROMISE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = promise[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[PROMISE].corrections).toBe(1);
    click('Your nights');
    click('The visitor who was afraid of goats');
    expect(section).toHaveBeenLastCalledWith(GOAT_BOOK);
    expect(loadLog().files[GOAT_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: PROMISE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[PROMISE].step).toBe(2);
    click('Where were we?');
    for (const q of promise[0].questions) click(q.answer);
    click(promise[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[PROMISE]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The apprentice who listened', () => {
  it('returns to the invitation between the two pages, with the wrong request corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: ROPE_BOOK, placeId: 'mountain-arrival', onSection: section });
    click('Next line');
    click('Ask Anwar · The apprentice who listened');
    expect(section).toHaveBeenLastCalledWith(APPRENTICE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = apprentice[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[APPRENTICE].corrections).toBe(1);
    click('Your nights');
    click('A rope as long as a story');
    expect(section).toHaveBeenLastCalledWith(ROPE_BOOK);
    expect(loadLog().files[ROPE_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: APPRENTICE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[APPRENTICE].step).toBe(2);
    click('Where were we?');
    for (const q of apprentice[0].questions) click(q.answer);
    click(apprentice[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[APPRENTICE]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The last guide', () => {
  it('returns to the invitation between the two pages, with the wrong question corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: PATH_BOOK, placeId: 'mountain-arrival', onSection: section });
    click('Next line');
    click('Ask Mariam · The last guide');
    expect(section).toHaveBeenLastCalledWith(GUIDE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = guide[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[GUIDE].corrections).toBe(1);
    click('Your nights');
    click('A path that moved');
    expect(section).toHaveBeenLastCalledWith(PATH_BOOK);
    expect(loadLog().files[PATH_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: GUIDE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[GUIDE].step).toBe(2);
    click('Where were we?');
    for (const q of guide[0].questions) click(q.answer);
    click(guide[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[GUIDE]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('Three winters', () => {
  it('returns to the invitation between the two pages, with the wrong assumption corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: LAMP_BOOK, placeId: 'mountain-arrival', onSection: section });
    click('Next line');
    click('Ask Hana · Three winters');
    expect(section).toHaveBeenLastCalledWith(WINTERS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = winters[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[WINTERS].corrections).toBe(1);
    click('Your nights');
    click('Who lights the first lamp?');
    expect(section).toHaveBeenLastCalledWith(LAMP_BOOK);
    expect(loadLog().files[LAMP_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: WINTERS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[WINTERS].step).toBe(2);
    click('Where were we?');
    for (const q of winters[0].questions) click(q.answer);
    click(winters[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[WINTERS]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The village above the cloud', () => {
  it('returns to the invitation between the two pages, with the wrong viewpoint corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: BOOTS_BOOK, placeId: 'mountain-arrival', onSection: section });
    click('Next line');
    click('Ask Adila · The village above the cloud');
    expect(section).toHaveBeenLastCalledWith(MIST);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = mist[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[MIST].corrections).toBe(1);
    click('Your nights');
    click('Two friends and one pair of boots');
    expect(section).toHaveBeenLastCalledWith(BOOTS_BOOK);
    expect(loadLog().files[BOOTS_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: MIST });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[MIST].step).toBe(2);
    click('Where were we?');
    for (const q of mist[0].questions) click(q.answer);
    click(mist[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[MIST]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The fire that was never put out', () => {
  it('returns to the invitation between the two pages, with the wrong ending corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: ASH_BOOK, placeId: 'council-tent', onSection: section });
    click('Next line');
    click('Ask Khalida · The fire that was never put out');
    expect(section).toHaveBeenLastCalledWith(EMBERS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = embers[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[EMBERS].corrections).toBe(1);
    click('Your nights');
    click('Ashes');
    expect(section).toHaveBeenLastCalledWith(ASH_BOOK);
    expect(loadLog().files[ASH_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: EMBERS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[EMBERS].step).toBe(2);
    click('Where were we?');
    for (const q of embers[0].questions) click(q.answer);
    click(embers[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[EMBERS]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The map in the sand', () => {
  it('returns to the invitation between the two pages, with the wrong mark corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: SAND_BOOK, placeId: 'camp-arrival', onSection: section });
    click('Next line');
    click('Ask Mahdi · The map in the sand');
    expect(section).toHaveBeenLastCalledWith(DRIFTS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = drifts[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[DRIFTS].corrections).toBe(1);
    click('Your nights');
    click('The well in the story');
    expect(section).toHaveBeenLastCalledWith(SAND_BOOK);
    expect(loadLog().files[SAND_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: DRIFTS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[DRIFTS].step).toBe(2);
    click('Where were we?');
    for (const q of drifts[0].questions) click(q.answer);
    click(drifts[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[DRIFTS]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe("Yusra's cousin and the wolf", () => {
  it('returns to the invitation between the two pages, with the wrong change corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: ARWA_BOOK, placeId: 'camp-arrival', onSection: section });
    click('Next line');
    click("Ask Yusra · Yusra's cousin and the wolf");
    expect(section).toHaveBeenLastCalledWith(COUSIN);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = cousin[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[COUSIN].corrections).toBe(1);
    click('Your nights');
    click('What Arwa actually saw');
    expect(section).toHaveBeenLastCalledWith(ARWA_BOOK);
    expect(loadLog().files[ARWA_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: COUSIN });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[COUSIN].step).toBe(2);
    click('Where were we?');
    for (const q of cousin[0].questions) click(q.answer);
    click(cousin[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[COUSIN]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The blue camel', () => {
  it('returns to the invitation between the two pages, with the wrong colour corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: HERDER_BOOK, placeId: 'camp-arrival', onSection: section });
    click('Next line');
    click('Ask Rafi · The blue camel');
    expect(section).toHaveBeenLastCalledWith(SADDLE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = saddle[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[SADDLE].corrections).toBe(1);
    click('Your nights');
    click('The herder who could count to four');
    expect(section).toHaveBeenLastCalledWith(HERDER_BOOK);
    expect(loadLog().files[HERDER_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: SADDLE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[SADDLE].step).toBe(2);
    click('Where were we?');
    for (const q of saddle[0].questions) click(q.answer);
    click(saddle[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[SADDLE]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The guest with no name', () => {
  it('returns to the invitation between the two pages, with the wrong name corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: SPOON_BOOK, placeId: 'camp-arrival', onSection: section });
    click('Next line');
    click('Ask Nahla · The guest with no name');
    expect(section).toHaveBeenLastCalledWith(NAMES);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = names[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[NAMES].corrections).toBe(1);
    click('Your nights');
    click('The guest who took the spoon');
    expect(section).toHaveBeenLastCalledWith(SPOON_BOOK);
    expect(loadLog().files[SPOON_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: NAMES });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[NAMES].step).toBe(2);
    click('Where were we?');
    for (const q of names[0].questions) click(q.answer);
    click(names[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[NAMES]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The long way to the sea', () => {
  it('returns to the invitation between the two pages, with the wrong greeting corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: SHORTCUT_BOOK, placeId: 'camp-arrival', onSection: section });
    click('Next line');
    click('Ask Murad · The long way to the sea');
    expect(section).toHaveBeenLastCalledWith(CROSSING);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = crossing[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[CROSSING].corrections).toBe(1);
    click('Your nights');
    click('A journey of one day that took a year');
    expect(section).toHaveBeenLastCalledWith(SHORTCUT_BOOK);
    expect(loadLog().files[SHORTCUT_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: CROSSING });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[CROSSING].step).toBe(2);
    click('Where were we?');
    for (const q of crossing[0].questions) click(q.answer);
    click(crossing[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[CROSSING]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The fence', () => {
  it('returns to the unploughed field between the two pages, with the wrong exchange corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: FIELDS_BOOK, placeId: 'farm-square', onSection: section });
    click('Next line');
    click('Ask Salih · The fence');
    expect(section).toHaveBeenLastCalledWith(FENCE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = fence[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[FENCE].corrections).toBe(1);
    click('Your nights');
    click('The field that nobody ploughs');
    expect(section).toHaveBeenLastCalledWith(FIELDS_BOOK);
    expect(loadLog().files[FIELDS_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: FENCE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[FENCE].step).toBe(2);
    click('Where were we?');
    for (const q of fence[0].questions) click(q.answer);
    click(fence[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[FENCE]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The girl who talked to bees', () => {
  it('returns to the ant story between the two pages, with the wrong pronoun corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: ANT_BOOK, placeId: 'farm-square', onSection: section });
    click('Next line');
    click('Ask Rafa · The girl who talked to bees');
    expect(section).toHaveBeenLastCalledWith(FLOWERS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = flowers[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[FLOWERS].corrections).toBe(1);
    click('Your nights');
    click('The weather, according to ants');
    expect(section).toHaveBeenLastCalledWith(ANT_BOOK);
    expect(loadLog().files[ANT_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: FLOWERS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[FLOWERS].step).toBe(2);
    click('Where were we?');
    for (const q of flowers[0].questions) click(q.answer);
    click(flowers[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[FLOWERS]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe("The miller's silence", () => {
  it('returns to the grain store between the two pages, with the wrong turn corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: SACK_BOOK, placeId: 'workshop-court', onSection: section });
    click('Next line');
    click("Ask Marwan · The miller's silence");
    expect(section).toHaveBeenLastCalledWith(MILL);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = mill[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[MILL].corrections).toBe(1);
    click('Your nights');
    click('A noise in the grain store');
    expect(section).toHaveBeenLastCalledWith(SACK_BOOK);
    expect(loadLog().files[SACK_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: MILL });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[MILL].step).toBe(2);
    click('Where were we?');
    for (const q of mill[0].questions) click(q.answer);
    click(mill[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[MILL]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('Seven bad harvests', () => {
  it('returns to the hen between the two pages, with the wrong connector corrected on return', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: HEN_BOOK, placeId: 'farm-kitchen', onSection: section });
    click('Next line');
    click('Ask Samah · Seven bad harvests');
    expect(section).toHaveBeenLastCalledWith(HARVEST);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    const { connect } = harvest[0];
    click(connect.choices.find((c) => c !== connect.answer).ar);
    expect(loadLog().series[HARVEST].corrections).toBe(1);
    click('Your nights');
    click('Three ways to catch a hen');
    expect(section).toHaveBeenLastCalledWith(HEN_BOOK);
    expect(loadLog().files[HEN_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: HARVEST });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(connect.answer.ar);
    expect(loadLog().series[HARVEST].step).toBe(2);
    click('Where were we?');
    for (const q of harvest[0].questions) click(q.answer);
    click(harvest[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[HARVEST]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The donkey who inherited a farm', () => {
  it('returns to Sumayya between the polite request and the offer', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: MEADOW_BOOK, placeId: 'keepers-yard', onSection: section });
    click('Next line');
    click('Ask Dawud · The donkey who inherited a farm');
    expect(section).toHaveBeenLastCalledWith(STABLE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click(stable[0].pick.choices.find((c) => c !== stable[0].pick.answer).ar);
    expect(loadLog().series[STABLE].corrections).toBe(1);
    click(stable[0].pick.answer.ar);
    expect(loadLog().series[STABLE].asked).toBe(true);
    expect(document.activeElement).toBe(get(stable[0].offer.choices[0].ar));
    click('Your nights');
    click('Sheep in the wrong meadow');
    expect(section).toHaveBeenLastCalledWith(MEADOW_BOOK);
    expect(loadLog().files[MEADOW_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: STABLE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(stable[0].offer.answer.ar);
    expect(loadLog().series[STABLE]).not.toHaveProperty('asked');
    click('Where were we?');
    for (const q of stable[0].questions) click(q.answer);
    click(stable[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[STABLE]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The year the river moved', () => {
  it('returns to Lubna between Shafi’s direction and Hanan’s turn', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: SLUICE_BOOK, placeId: 'sluice-house', onSection: section });
    click('Next line');
    click('Ask Shafi and Hanan · The year the river moved');
    expect(section).toHaveBeenLastCalledWith(RIVER);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click(river[0].front.choices.find((c) => c !== river[0].front.answer).ar);
    expect(loadLog().series[RIVER].corrections).toBe(1);
    click(river[0].front.answer.ar);
    expect(loadLog().series[RIVER].pivot).toBe(true);
    expect(document.activeElement).toBe(get(river[0].back.choices[0].ar));
    click('Your nights');
    click('The night the sluice stuck');
    expect(section).toHaveBeenLastCalledWith(SLUICE_BOOK);
    expect(loadLog().files[SLUICE_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: RIVER });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(river[0].back.answer.ar);
    expect(loadLog().series[RIVER]).not.toHaveProperty('pivot');
    click('Where were we?');
    for (const q of river[0].questions) click(q.answer);
    click(river[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[RIVER]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The night market', () => {
  it('saves Razan’s slip on its second side and returns to the cushion', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: CUSHION_BOOK, placeId: 'story-room', onSection: section });
    click('Next line');
    click('Ask Razan · The night market');
    expect(section).toHaveBeenLastCalledWith(BARTER);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click(barter[0].stall.offer.ar);
    expect(loadLog().series[BARTER].corrections).toBe(1);
    click(barter[0].front.answer.ar);
    expect(loadLog().series[BARTER].flipped).toBe(true);
    expect(document.activeElement).toBe(get(barter[0].back.choices[0].ar));
    click('Your nights');
    click('The cushion by the wall');
    expect(section).toHaveBeenLastCalledWith(CUSHION_BOOK);
    expect(loadLog().files[CUSHION_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: BARTER });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(barter[0].back.answer.ar);
    expect(loadLog().series[BARTER]).not.toHaveProperty('flipped');
    click('Where were we?');
    for (const q of barter[0].questions) click(q.answer);
    click(barter[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[BARTER]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The inn at the crossroads', () => {
  it('keeps the middle place free on return and returns to Suhayl’s yard', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: YARD_BOOK, placeId: 'market-arrival', onSection: section });
    click('Next line');
    click('Ask Usama · The inn at the crossroads');
    expect(section).toHaveBeenLastCalledWith(INN);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    expect(get('Place 3, held for the house').disabled).toBe(true);
    expect(get('Serve here').disabled).toBe(true);
    click('Place 4');
    click('Serve here');
    expect(loadLog().series[INN].corrections).toBe(1);
    click('Place 1');
    expect(loadLog().series[INN].plate).toBe(1);
    click('Your nights');
    click('The yard when it is empty');
    expect(section).toHaveBeenLastCalledWith(YARD_BOOK);
    expect(loadLog().files[YARD_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: INN });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    expect(document.activeElement).toBe(get('Place 1'));
    click('Serve here');
    expect(loadLog().series[INN]).not.toHaveProperty('plate');
    click('Where were we?');
    for (const q of inn[0].questions) click(q.answer);
    click(inn[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[INN]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe("The potter's three daughters", () => {
  it('leaves Maysun on the same line while one sister passes her words to another', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: CUP_BOOK, placeId: 'coffee-room', onSection: section });
    click('Next line');
    click("Ask Salma · The potter's three daughters");
    expect(section).toHaveBeenLastCalledWith(KILN);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click(kiln[0].names.find((p) => p !== kiln[0].actor).ar);
    expect(loadLog().series[KILN].corrections).toBe(1);
    click(kiln[0].actor.ar);
    expect(loadLog().series[KILN].turned).toBe(true);
    expect(document.activeElement).toBe(get(kiln[0].forms[0].ar));
    click('Your nights');
    click('The same cup every year');
    expect(section).toHaveBeenLastCalledWith(CUP_BOOK);
    expect(loadLog().files[CUP_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: KILN });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(kiln[0].pass.result.ar);
    expect(loadLog().series[KILN]).not.toHaveProperty('turned');
    click('Where were we?');
    for (const q of kiln[0].questions) click(q.answer);
    click(kiln[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[KILN]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The weight of a word', () => {
  it('previews a phrase before choosing it, remembers zero and returns to Adnan’s plank', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: PLANK_BOOK, placeId: 'contract-room', onSection: section });
    click('Next line');
    click('Ask Tahir · The weight of a word');
    expect(section).toHaveBeenLastCalledWith(PLEDGE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click(pledge[0].pieces[1].ar);
    click('Seal this copy');
    expect(loadLog().series[PLEDGE].corrections).toBe(1);
    click(pledge[0].word);
    expect(loadLog().series[PLEDGE].stamp).toBe(0);
    click('Your nights');
    click('A bargain that both sides lost');
    expect(section).toHaveBeenLastCalledWith(PLANK_BOOK);
    expect(loadLog().files[PLANK_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: PLEDGE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click('Seal this copy');
    expect(loadLog().series[PLEDGE]).not.toHaveProperty('stamp');
    click('Where were we?');
    for (const q of pledge[0].questions) click(q.answer);
    click(pledge[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[PLEDGE]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('Forty days a shopkeeper', () => {
  it('serves Hala and keeps the short story on the same line', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: HALA_BOOK, placeId: 'grocer', onSection: section });
    click('Next line');
    click('Ask Bashir · Forty days a shopkeeper');
    expect(section).toHaveBeenLastCalledWith(COUNTER);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click(/^1 · On shelf/);
    click(/^3 · On shelf/);
    click('Hand over the basket');
    expect(loadLog().series[COUNTER].corrections).toBe(1);
    click(/^3 · In basket/);
    expect(loadLog().series[COUNTER].basket).toBe('0');
    click('Your nights');
    click('Thirty years at one counter');
    expect(section).toHaveBeenLastCalledWith(HALA_BOOK);
    expect(loadLog().files[HALA_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: COUNTER });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click(/^2 · On shelf/);
    click('Hand over the basket');
    expect(loadLog().series[COUNTER]).not.toHaveProperty('basket');
    click('Where were we?');
    for (const q of counter[0].questions) click(q.answer);
    click(counter[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[COUNTER]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('The honest thief', () => {
  it('keeps the earlier payment separate, remembers undelivered coins and returns to the fig', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: FIG_BOOK, placeId: 'council-court', onSection: section });
    click('Next line');
    click('Ask Sabir · The honest thief');
    expect(section).toHaveBeenLastCalledWith(RECEIPTS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click('3');
    click('Pay 3 and return 0');
    expect(loadLog().series[RECEIPTS].corrections).toBe(1);
    click('2');
    expect(loadLog().series[RECEIPTS].share).toBe(2);
    click('Your nights');
    click('A debt of one fig');
    expect(section).toHaveBeenLastCalledWith(FIG_BOOK);
    expect(loadLog().files[FIG_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: RECEIPTS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click('Pay 2 and return 1');
    expect(loadLog().series[RECEIPTS]).not.toHaveProperty('share');
    click('Where were we?');
    for (const q of receipts[0].questions) click(q.answer);
    click(receipts[0].keepsakes[0].ar);
    click('Start night 2');
    expect(loadLog().series[RECEIPTS]).toMatchObject({ step: 0, marks: '0' });
    expect(status().long).toBe(21);
  });
});
describe('two accounts of the caravan', () => {
  it('restores the pebbles and leaves the salt story open', async () => {
    fixture({ long: 21 });
    const section = vi.fn();
    const app = show({ entry: SALT_BOOK, placeId: 'library-welcome', onSection: section });
    click('Next line');
    click('Ask Latif · The argument with the camels in it');
    expect(section).toHaveBeenLastCalledWith(GATE);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click('Add 5');
    click('Remove 1');
    expect(loadLog().series[GATE].tray).toBe(4);
    click('Your nights');
    click('A question nobody could look up');
    expect(section).toHaveBeenLastCalledWith(SALT_BOOK);
    expect(loadLog().files[SALT_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: GATE });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click('Record 4');
    expect(loadLog().series[GATE].corrections).toBe(1);
    click('Remove 1');
    click('Record 3');
    click('Where were we?');
    for (const q of gate[0].questions) click(q.answer);
    click(gate[0].keepsakes[0].ar);
    click('Start night 2');
    click('Next page');
    click('Unknown');
    expect(loadLog().series[GATE]).toMatchObject({ step: 2, marks: '0' });
    expect(status().long).toBe(21);
  });
});

describe('the bookkeeper’s private index', () => {
  it('preserves a marked page through a return to the bookstall', async () => {
    fixture({ long: 18 });
    const section = vi.fn();
    const app = show({ entry: BASIM_BOOK, placeId: 'bookstall', onSection: section });
    click('Next line');
    click('Ask Basim · The book that its readers wrote');
    expect(section).toHaveBeenLastCalledWith(READERS);
    await act(async () => vi.dynamicImportSettled());
    click('Start night 1');
    click('Next page');
    click('Mark for another look');
    expect(loadLog().series[READERS].dots).toBe('1');
    click('Your nights');
    click("The bookseller's confession");
    expect(section).toHaveBeenLastCalledWith(BASIM_BOOK);
    expect(loadLog().files[BASIM_BOOK].page).toBe(1);
    app.unmount();
    show({ entry: READERS });
    await act(async () => vi.dynamicImportSettled());
    click(/^Continue night 1/);
    click('Where were we?');
    const b = readers[0];
    for (const q of b.questions) click(q.answer);
    click(b.keepsakes[1].ar);
    click('Your nights');
    click(/^Warda’s sheet/);
    expect(screen.getByText(b.rating.ar)).toBeTruthy();
    expect(screen.queryByText(readers[1].topic.ar)).toBeNull();
    expect(status().long).toBe(18);
  });
});
