// One disposable, silent Firefox visit. The opening fact only opens the
// pause menu. Every task, catch, rescue and household entry happens in play.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { WORDS } from '../../../src/data/opening/learning.js';
import { storageKey, fresh, encounter, conditions } from '../../../src/revamp/nature/field.js';
import { carePattern, zone } from '../../../src/revamp/nature/wildlife.js';
import {
  current,
  station,
  closeWord,
  options,
  won,
} from '../../../src/revamp/nature/keeperJobs.js';
import { yards, start, width, xy } from '../../../src/revamp/nature/yards.js';
import { request } from '../../../src/revamp/nature/rooms.js';

const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const out = process.env.GOGO_YARD_PROOF || '/tmp/gogo-keeper-dec/play';
const ledger = 'gogo-revamp:household-v1';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const wide = { width: 1440, height: 940 },
    phone = { width: 390, height: 844 };
  const p = await browser.newPage({ viewport: wide, hasTouch: true });
  p.setDefaultTimeout(7500);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const change = (name, v) =>
    p.getByRole('combobox', { name, exact: true }).first().selectOption(String(v));
  const read = (k) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), k);
  const household = () => read(ledger);
  const town = async () => (await household())?.town;
  const state = async () => (await read(storageKey)) ?? fresh();
  const run = async () => current(await town());
  const word = (k) => tap(new RegExp(WORDS[k].ar));
  const top = () =>
    p.locator('.fg-book').evaluate((e) => {
      e.scrollTop = 0;
    });
  const screen = async (key, scroll = true) => {
    if (scroll) await top();
    const diff = await p.locator('.fg-book').evaluate((el) => el.scrollWidth - el.clientWidth);
    assert(diff <= 1, key + ' has horizontal overflow of ' + diff + 'px');
    await p.screenshot({ path: join(out, key + '.png') });
  };
  const canvas = async () =>
    p.waitForFunction(() => {
      const c = document.querySelector('canvas.y-map');
      return !!c?.getContext('2d').getImageData(1, 1, 1, 1).data[3];
    });
  async function open() {
    await p.goto(root + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
      localStorage.setItem('gogo-revamp:sound-off', '1');
    });
    // A restored game can reopen the active panel automatically.
    await p.locator('.menu-btn:visible, .fg-book:visible').first().waitFor();
    if (!(await p.locator('.fg-book').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Field guide', exact: true }).tap();
    }
    await button('Yard').waitFor();
    await p.evaluate(() => document.fonts.ready);
  }
  async function move(r) {
    const target = station(r).station;
    await change('Keeper stop', target);
    await tap('Go to stop');
    await button(new RegExp(WORDS[station(r).word].ar)).waitFor();
  }
  async function finish(shot) {
    for (let i = 0; i < 12; i++) {
      const r = await run(),
        task = station(r);
      if (!task) break;
      await move(r);
      if (!i && shot) {
        await canvas();
        await screen(shot);
      }
      await word(task.word);
      assert.equal((await run()).index, r.index + 1);
    }
    await p.getByText('Sign the ledger', { exact: true }).waitFor();
    await canvas();
    if (shot) await screen(shot + '-room');
    await word(closeWord(await run()));
    assert.equal(await run(), null);
  }
  async function desk(id) {
    const { answers } = request(await state(), id, (await town()).day);
    for (const index of answers) await p.locator('.y-shelves button').nth(index).tap();
    assert.equal((await state()).reserve.rooms[id].index, 3);
  }
  async function aim() {
    const round = encounter(await state());
    await tap('Cast net');
    const slider = p.getByRole('slider');
    await slider.fill(String(round.centre));
    await tap('Lift net');
    assert.equal((await state()).guide[round.id].last.score, 100);
  }
  try {
    await open();
    await tap('Yard');
    await canvas();
    await screen('01-nursery');
    await tap('Start shift');
    const coins = (await household()).coins;
    await tap('Show where');
    await p.keyboard.press('ArrowUp');
    await p.waitForFunction(
      ({ key, position }) =>
        JSON.parse(localStorage.getItem(key))?.town?.keepers?.active?.pos === position,
      { key: ledger, position: start - width }
    );
    await tap('Walking');
    const [x, y] = xy(yards.duck.spots.food.pos);
    const map = p.locator('canvas.y-map');
    const frame = await map.boundingBox();
    await p.touchscreen.tap(
      frame.x + ((x + 0.5) * frame.width) / 24,
      frame.y + ((y - 0.5) * frame.height) / 14
    );
    await button(new RegExp(WORDS.salla.ar)).waitFor();
    await screen('02-basket');
    await word(options(await run()).find((k) => k !== 'salla'));
    assert.equal((await run()).misses, 1);
    await word('salla');
    await tap('Trials');
    assert.equal((await run()).index, 1);
    await p.evaluate(async () => {
      const { writeSettings } = await import('/src/revamp/shell/settings.js');
      writeSettings({ reducedMotion: true });
    });
    await finish('03-care');
    assert.equal((await household()).farm.coins, coins + 3);
    assert.equal((await state()).care[0].bond, 1);
    await tap('Yard');
    await tap('Inside');
    await canvas();
    await screen('04-desk');
    await desk('duck');
    await tap('Outside');
    await tap('Field trials');
    await tap('Enter Footpath');
    await finish('05-race');
    assert(won(await town(), 'duck', 0));
    await tap('Yard');
    await tap('Badges and workshop');
    await tap('Build · 5 coins');
    assert.equal((await household()).farm.coins, coins - 2);
    await tap('Close record');
    await tap('Next day');
    await tap('Start Spring 2');
    await tap('Paddock');
    for (const label of [
      'Bring feed',
      'Fill bathing pool',
      'Line nests',
      'Mend the fence',
      'Next care day',
    ])
      await tap(label);
    assert.equal((await town()).day, 2);
    assert.equal((await state()).pastures[0].day, 1);
    await tap('Trails');
    await tap('Go to sign');
    await p.getByText(/Track 2 of 3/).waitFor();
    await tap('Track frog');
    for (const label of ['Go to rock', 'Go to well', 'Go to flowers', 'Tell the keeper'])
      await tap(label);
    await tap('Sanctuary');
    await tap(WORDS[conditions(await state()).weather].en);
    await tap('Trails');
    await tap('Ready for release');
    await tap('Clear the water’s edge');
    await tap('Remember the order');
    for (const k of carePattern('frog', 0)) await word(k);
    assert.equal((await state()).reserve.book.frog.rescued, true);
    await tap('Visit the hide');
    await tap('Start watch');
    await finish('06-watch');
    await tap('Inside');
    await canvas();
    await screen('07-hide');
    await desk('frog');
    await tap('Fish');
    await p.getByLabel('Find species').fill('Esox lucius');
    await tap('Follow');
    assert.equal((await state()).target, 300);
    await change('Tackle', 4);
    await aim();
    await tap('Museum');
    await p.getByText('Esox lucius', { exact: true }).waitFor();
    await screen('08-museum');
    await tap('Shore');
    await p
      .getByText(/Survey log/)
      .first()
      .tap();
    if (zone(await state()).pressure) await tap('Clear litter');
    await tap('Plan Lily shelf');
    await aim();
    await p
      .getByText(/Survey log/)
      .first()
      .tap();
    if (zone(await state()).pressure) await tap('Clear litter');
    await tap('Plan Lily shelf');
    await aim();
    await p
      .getByText(/Survey log/)
      .first()
      .tap();
    assert.equal((await state()).reserve.surveys[0].tides.length, 2);
    assert.equal((await state()).reserve.surveys[0].protected, true);
    await p
      .getByText(/Survey log/)
      .first()
      .scrollIntoViewIfNeeded();
    await screen('09-survey', false);
    await tap('Yard');
    await p.setViewportSize(phone);
    await change('Keeper assignment', 'horse');
    await canvas();
    await screen('10-mobile');
    await tap('Start shift');
    await tap('Show where');
    await canvas();
    await screen('11-mobile-assist');
    await move(await run());
    await word(station(await run()).word);
    await open();
    await tap('Yard');
    assert.equal((await run()).index, 1);
    await finish('12-mobile-continue');
    await tap('Inside');
    await canvas();
    await screen('13-mobile-supplies');
    await desk('horse');
    await tap('Outside');
    await tap('Trials');
    await screen('14-mobile-trial');
    await p.setViewportSize(wide);
    await tap('Yard');
    await change('Keeper assignment', 'camel');
    await tap('Change light');
    await canvas();
    await screen('15-caravan');
    assert(won(await town(), 'duck', 0));
    assert.equal((await state()).guide[300].last.score, 100);
    assert.deepEqual(errors, []);
    console.log(
      'Silent Firefox · keeper shifts, rescue and return watch, trial, household rewards, paddock, surveys, aquarium and phone resume passed.'
    );
  } catch (e) {
    console.log('Page errors', errors);
    console.log(
      'Last visible panel',
      await p
        .locator('.fg-book')
        .first()
        .innerText({ timeout: 800 })
        .catch(() => 'No panel')
    );
    await p.screenshot({ path: join(out, 'failure.png') });
    throw e;
  }
} finally {
  await browser.close();
}
