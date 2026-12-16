// One disposable Firefox tab. Set GOGO_CHARACTER_PROOF to a local capture directory.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { commissionFor } from '../../../src/revamp/character/commissions.js';
import {
  view,
  station,
  point,
  ports,
  merchantWord,
  press,
} from '../../../src/revamp/character/quays.js';
import { guide, puzzle } from '../../../src/revamp/character/bench.js';
import { aids } from '../../../src/revamp/character/tailor.js';
import { WORDS } from '../../../src/data/opening/learning.js';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const out = process.env.GOGO_CHARACTER_PROOF || '/tmp/houseproof/character-live';
const key = 'gogo-revamp:character-v1';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 924 }, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(6500);
  await p.addInitScript(() => {
    localStorage.setItem('gogo-revamp:sound-off', '1');
    localStorage.setItem('gogo-revamp:settings', JSON.stringify({ reducedMotion: false }));
    Object.defineProperty(navigator, 'getGamepads', {
      value: () => [window.testController || null],
    });
  });
  const boot = async () => {
    await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  };
  const open = async () => {
    await p.keyboard.press('Escape');
    await p.getByRole('menuitem', { name: 'Wardrobe' }).tap();
    await p.locator('.wc').waitFor();
  };
  const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  const trip = async () => (await state()).work.active;
  const tap = (n) =>
    p
      .getByRole('button', { name: n, exact: typeof n === 'string' })
      .first()
      .tap();
  const select = (name, value) =>
    p.getByRole('combobox', { name }).first().selectOption(String(value));
  const task = () => p.locator('.wc [data-task]').first().tap();
  const shot = async (name) => {
    await p.screenshot({ path: path.join(out, name + '.png') });
    const overflow = await p.locator('.wc').evaluate((n) => n.scrollWidth - n.clientWidth);
    assert.equal(overflow, 0, 'Horizontal overflow at ' + name);
    assert.deepEqual(errors, []);
  };
  const resize = (width, height) => p.setViewportSize({ width, height });
  const until = async (id, field = 'pos') =>
    p.waitForFunction(
      ([k, f, n]) => JSON.parse(localStorage.getItem(k)).work.active?.[f] === n,
      [key, field, id]
    );
  const top = async () =>
    p.locator('.wc').evaluate((n) => {
      n.scrollTop = 0;
    });
  const street = async (target) => {
    const canvas = p.locator('.wc-street');
    const [width, height] = await canvas.evaluate((el) => [el.width / 16, el.height / 16]);
    const camera = view((await trip()).pos, width, height);
    const [x, y] = point(target);
    const rect = await canvas.boundingBox();
    const px = (x + 0.5 - camera.x) / width,
      py = (y + 0.5 - camera.y) / height;
    assert(px > 0 && px < 1 && py > 0 && py < 1);
    await p.touchscreen.tap(rect.x + rect.width * px, rect.y + rect.height * py);
  };
  const answer = async (id) => {
    const word = merchantWord(id);
    const ar = p.locator('.wc-labels').getByText(WORDS[word].ar, { exact: true });
    await ar.tap();
    assert((await trip()).bag.includes(id));
  };
  await boot();
  await open();
  await p.evaluate(() => document.fonts.ready);
  await tap('Try Quay porters workwear');
  await select(/Mobility aids/, aids.indexOf('Wheelchair'));
  await top();
  await shot('atelier');
  await tap('Turn right');
  await shot('side');
  await tap('Aids');
  await tap('Reading light');
  await shot('case');
  await tap(/^Long wear/);
  await tap(/^Fit for /);
  assert.equal((await state()).work.parts[0].path, 2);
  await tap('Wear and greet');
  await p.waitForFunction(
    () => window.__gogoRevamp.scene().player.texture.key === 'wardrobe-walker'
  );
  assert.equal((await state()).fit.support, aids.indexOf('Wheelchair'));
  await open();
  await tap('Harbour');
  await shot('desk');
  await tap('Start commission');
  await p.locator('.wc-street').waitFor();
  await shot('landing');
  await tap(/Greet$/);
  assert.equal((await state()).work.contacts, 1);
  await tap(/Close reply$/);
  const start = station(0).position;
  await p.keyboard.press('ArrowRight');
  await until(start + 1);
  await p.evaluate(() => {
    window.testController = { connected: true, axes: [0, 0], buttons: [] };
  });
  await p.waitForTimeout(160);
  await p.evaluate(() => {
    window.testController.buttons[14] = { pressed: true };
  });
  await p.waitForTimeout(130);
  await p.evaluate(() => {
    window.testController.buttons = [];
  });
  await until(start);
  await street(press(0).position);
  await tap('Arrive now');
  await until(press(0).position);
  await tap('Tools');
  await tap(/^Reading light/);
  assert.equal((await trip()).tools, 1);
  await top();
  await shot('tools');
  await tap('Map');
  await tap('Rest bench');
  await tap('Arrive now');
  await tap('Service the pack');
  assert.equal((await state()).work.parts[0].wear, 0);
  await tap('Pause');
  assert.equal((await trip()).tools, 1);
  await tap('Resume commission');
  await tap('Skip walking animation');
  const job = commissionFor(0);
  await task();
  await until(station(job.needs[0]).position);
  await tap('Show meanings');
  await top();
  await shot('arabic');
  await answer(job.needs[0]);
  await p.reload({ waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  await open();
  await tap('Harbour');
  await tap('Resume commission');
  await tap('Skip walking animation');
  assert.deepEqual((await trip()).bag, [job.needs[0]]);
  await resize(360, 740);
  await task();
  await until(station(job.needs[1]).position);
  await p.waitForTimeout(250);
  await top();
  await shot('labels-mobile');
  await answer(job.needs[1]);
  await task();
  await task();
  await tap('Hint');
  await resize(320, 660);
  await p.waitForTimeout(250);
  await top();
  await shot('bench-small');
  const game = puzzle(0);
  for (const i of guide(game).route) await tap(game.buttons[i]);
  await tap(new RegExp('^' + job.choices[0].label));
  await task();
  await task();
  await top();
  await shot('reply');
  assert.equal((await state()).work.records[0].mask, 1);
  await tap(/^Help Ferry crews/);
  assert.equal((await trip()).id, 20);
  await tap('Pause');
  await tap('Set aside');
  await tap('Return order');
  await resize(1366, 924);
  for (const id of [12, 10, 22, 14, 11]) {
    await select(/Start at a family stall/, id);
    await select(/Time of day/, id % 3);
    await tap('Start commission');
    await tap('Skip walking animation');
    const order = commissionFor(id);
    for (const supply of order.needs) {
      await task();
      await answer(supply);
    }
    await task();
    await task();
    await top();
    await shot('trade-' + id);
    const g = puzzle(id);
    for (const i of guide(g).route) await tap(g.buttons[i]);
    const branch = id % 2;
    await tap(new RegExp('^' + order.choices[branch].label));
    await task();
    await task();
    assert.equal((await state()).work.records[id].mask, 1 << branch);
    await tap('Back to wardrobe');
  }
  await resize(320, 660);
  await tap('Aids');
  await shot('case-small');
  await tap('Outfit');
  await shot('atelier-small');
  const result = await state();
  assert.deepEqual(errors, []);
  console.log('Verified keyboard, touch, simulated pad, reload, repair, seven starts, six orders.');
  console.log(
    ports.filter((n) => result.work.records[n]).map((n) => [n, result.work.records[n].best])
  );
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  await browser.close();
}
