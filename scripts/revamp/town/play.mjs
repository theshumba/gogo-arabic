// A disposable visit to a family lane. No account, uploads or user data.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { WORDS } from '../../../src/data/opening/learning.js';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const out = process.env.GOGO_TOWN_PROOF || '/tmp/gogo-town-dec/play';
const key = 'gogo-revamp:household-v1';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 920 }, hasTouch: true });
  p.setDefaultTimeout(18000);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const change = (name, value) =>
    p.getByRole('combobox', { name }).first().selectOption(String(value));
  const book = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  const state = async () => (await book()).town;
  const shot = async (name) => {
    await p.screenshot({ path: join(out, name + '.png') });
    const diff = await p.locator('.ts-book').evaluate((e) => e.scrollWidth - e.clientWidth);
    assert(diff <= 1, 'Horizontal overflow in ' + name + ' by ' + diff + 'px');
  };
  const canvas = async () =>
    p.waitForFunction(() => {
      const c = document.querySelector('.ts-map');
      return !!c?.getContext('2d').getImageData(1, 1, 1, 1).data[3];
    });
  const arrive = async () => {
    await canvas();
    if (await button('Walk there').count()) await tap('Walk there');
    await p.getByText('You have arrived.', { exact: true }).waitFor();
  };
  const word = (id) => tap(new RegExp(WORDS[id].ar));
  const top = () =>
    p.locator('.ts-book').evaluate((el) => {
      el.scrollTop = 0;
    });
  try {
    await p.goto(root + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
      localStorage.setItem('gogo-revamp:sound-off', '1');
    });
    await p.keyboard.press('Escape');
    await p.getByRole('menuitem', { name: 'Town square', exact: true }).tap();
    await button('Walk this lane').waitFor();
    await p.evaluate(() => document.fonts.ready);
    await shot('visit');
    await tap('Walk this lane');
    await canvas();
    await shot('lane');
    await p.keyboard.press('ArrowUp');
    await p.waitForFunction(
      (k) => JSON.parse(localStorage.getItem(k))?.town?.civic?.last?.pos === 1218,
      key
    );
    await p.keyboard.press('z');
    await p.getByText('You have arrived.', { exact: true }).waitFor();
    await tap('Say hello');
    await tap('Visit and help');
    await tap('Leave a card');
    await tap('Pin neighbour');
    await tap('Suggest seat');
    await shot('request');
    await p.evaluate(async () => {
      const { writeSettings } = await import('/src/revamp/shell/settings.js');
      writeSettings({ reducedMotion: true });
    });
    await tap(/^Find Yusuf/);
    await arrive();
    await tap('Show meanings');
    await shot('slip');
    await word('maqad');
    await p.getByText('Request delivered', { exact: true }).waitFor();
    assert.equal((await state()).friends[0].project.carried, 0);
    await tap('Next day');
    await tap('Post');
    await shot('post');
    await tap('Keep note');
    await tap('Open reply');
    await tap('Read reply together');
    assert.equal((await state()).friends[0].project.finished, 1);
    await tap(/Morning/);
    await tap('Meet at work');
    await arrive();
    await shot('lesson');
    for (const k of ['qamh', 'tahin', 'ajin']) await word(k);
    await p.getByText(/Added to the craft album/).waitFor();
    assert.equal((await state()).civic.lessons[0].teacher, 0);
    await tap('Post');
    await tap('Craft album');
    await shot('album');
    await tap('Visit teacher');
    await tap('Next day');
    await tap(/Morning/);
    await tap(/Noon/);
    await tap('Find their door');
    await arrive();
    await p.locator('canvas[aria-label="Reception room"]').waitFor();
    await shot('reception');
    await word('tamr');
    assert.equal((await state()).friends[0].visits, 1);
    await change('Walk in a different lane', 3);
    await canvas();
    await tap('Whole lane');
    await shot('blue-tile');
    await tap('Close map');
    await change('Walking destination', 'mark0');
    await arrive();
    assert(Object.keys((await state()).civic.words).length >= 2);
    await p.setViewportSize({ width: 390, height: 844 });
    await p.waitForFunction(() => document.querySelector('.ts-map')?.width === 352);
    await top();
    await shot('phone');
    await change('Walk in a different lane', 13);
    await canvas();
    await top();
    await shot('phone-indigo');
    await tap('Post');
    await tap('Street book');
    await shot('phone-book');
    await tap('Birthdays');
    await shot('phone-calendar');
    await tap('Pins');
    await p.getByText('Rana Hassan', { exact: true }).waitFor();
    await tap('Streets');
    await shot('phone-streets');
    await tap('My shop');
    await change('Stock from home', 'crops/Carrot');
    await tap(/Fill tray/);
    const before = await state();
    await p.reload({ waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.getByLabel('Price for Carrot').waitFor();
    await tap(/Take back/);
    assert.deepEqual((await state()).civic, before.civic);
    assert.deepEqual((await state()).friends, before.friends);
    assert.equal((await book()).farm.day, 3);
    await shot('phone-shop');
    assert.deepEqual(errors, []);
    console.log(
      'Passed one household through walks, cards, delayed reply, workshop, invitation, street words, calendar, store and restore.'
    );
  } catch (e) {
    console.error('Browser errors', errors);
    console.error((await p.locator('.ts-book').allTextContents()).join('').slice(0, 500));
    await p.screenshot({ path: join(out, 'interrupted.png') });
    throw e;
  }
} finally {
  await browser.close();
}
