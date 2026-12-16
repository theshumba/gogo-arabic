// Single disposable Firefox tab. All game progress below belongs to that tab.
import { firefox } from '../silent-firefox.mjs';
import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import { saveKey } from '../../../src/revamp/expedition/routes.js';
import { traces } from '../../../src/revamp/expedition/editions/trails.js';
import { pinned } from '../../../src/revamp/expedition/editions/book.js';
import { country } from '../../../src/revamp/expedition/country.js';
import { lanes } from '../../../src/revamp/expedition/rounds/lane.js';
import { siteFor } from '../../../src/revamp/expedition/routes.js';
import { outlook } from '../../../src/revamp/expedition/rounds/day.js';
import { explore } from '../../../src/revamp/expedition/inside/visit.js';
import { pointerHint, emblem, label, tint } from '../../../src/revamp/expedition/inside/puzzles.js';
import { WORDS } from '../../../src/data/opening/learning.js';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-depth/';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
const errors = [];
let page;
try {
  page = await browser.newPage({
    viewport: { width: 1280, height: 868 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(7500);
  await page.addInitScript(() => {
    localStorage.setItem('gogo-revamp:sound-off', '1');
  });
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === new URL(host).origin &&
    route.request().resourceType() !== 'media'
      ? route.continue()
      : route.abort()
  );
  page.on('pageerror', (e) => errors.push(e.message));
  const st = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key)), saveKey);
  const root = page.locator('.ex-atlas');
  const btn = (name) => root.getByRole('button', { name }).first();
  const click = (name) => btn(name).tap();
  const image = async (name) => {
    const [a, b] = await page
      .locator('.ex-scroll')
      .evaluate((el) => [el.clientWidth, el.scrollWidth]);
    assert(b <= a + 1, 'Overflow ' + a + ' ' + b);
    await page.screenshot({ path: out + 'try-' + name + '.png' });
  };
  const ready = async () => {
    await root.locator('.ef-country').first().waitFor();
    await page.waitForFunction(
      () => document.querySelector('.ef-country')?.getContext('2d').getImageData(0, 0, 1, 1).data[3]
    );
  };
  const open = async () => {
    await page.keyboard.press('Escape');
    await page.getByRole('menuitem', { name: 'Expeditions', exact: true }).click();
    await root.waitFor();
    await click(/^Field$/);
    await ready();
  };
  const choose = async (id) => root.locator('select[aria-label="Walk inside"]').selectOption(id);
  const cross = async (id, n) => {
    await choose(id);
    await btn(/^Step through$/).waitFor();
    await page.keyboard.press('KeyE');
    await ready();
    assert.equal((await st()).below.room, n);
  };
  const tag = async () => {
    await choose('mark');
    await click(/^Take a rubbing/);
  };
  const touch = async (id) => {
    const { board } = explore(await st());
    const o = board.get(id),
      box = await root.locator('canvas.ef-country').boundingBox();
    const x = box.x + ((o.x + o.w / 2) * box.width) / 22;
    const y = box.y + ((o.y + o.h / 2) * box.height) / 13;
    await page.touchscreen.tap(x, y);
  };
  const letters = async (ids) => {
    for (const id of ids)
      await root.locator('.ed-kit button').filter({ hasText: WORDS[id].ar }).first().tap();
  };
  await page.goto(host + '/play?skip-title');
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
  await page.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('errand'));
  });
  assert.equal(await st(), null);
  await open();
  await image('outpost');
  await click(/^Enter Press office$/);
  await ready();
  await page.keyboard.press('ArrowLeft');
  assert.equal((await st()).below.x, 9);
  await touch('counter');
  await click(/^Take delivery slip$/);
  await image('slip');
  const index = explore(await st()).data.shipment.request;
  await choose('parcel' + index);
  await click(new RegExp('^Send ' + (index + 1)));
  await tag();
  await cross('right', 1);
  await image('cart');
  await choose('wagon');
  await click(/^Find a good push$/);
  for (let i = 0; i < 20 && !explore(await st()).data.moved; i++) {
    if (await btn(/^Stand behind/).count()) await click(/^Stand behind/);
    await click(/^Push (east|west|north|south)$/);
  }
  assert(explore(await st()).data.moved);
  await tag();
  await cross('right', 2);
  await click(/^Back to story/);
  await root.waitFor({ state: 'hidden' });
  await page.setViewportSize({ width: 390, height: 844 });
  await open();
  assert.equal((await st()).below.room, 2);
  await image('lookout-phone');
  for (let i = 0; i < 12; i++) {
    const { data } = explore(await st());
    if (data.aligned) break;
    const n = pointerHint(data);
    await choose('wheel' + n);
    await click('Turn pointer ' + (n + 1));
  }
  assert(explore(await st()).data.aligned);
  await tag();
  await cross('right', 3);
  const first = explore(await st()).data.first;
  for (const id of [first, first === 'west' ? 'east' : 'west']) {
    await choose(id);
    await click(/^Lift the (east|west) sluice/);
  }
  await image('two-bridges');
  await choose('release');
  await click(/^Open the centre gate$/);
  await cross('right', 4);
  await page.setViewportSize({ width: 1280, height: 868 });
  await image('vault');
  for (const id of explore(await st()).data.sealOrder) {
    await choose('seal' + id);
    await click(new RegExp('Press.*' + label(tint(id)) + '.*' + emblem(id), 'i'));
  }
  await choose('case');
  await click(/^Road crew/);
  await cross('passage', 5);
  await choose('map');
  await image('plate');
  for (let i = 0; i < 10; i++) {
    const { data } = explore(await st());
    if (data.folio.solved) break;
    await click(new RegExp('^Peg ' + (data.folio.hint + 1) + ' '));
  }
  await click(/^Landings/);
  assert.equal(explore(await st()).data.pinned, 1);
  await page.keyboard.press('Escape');
  await ready();
  assert.equal((await st()).below, null);
  await click(/^Rest a day/);
  await root.locator('select[aria-label="Walk to a stop"]').selectOption('4');
  await click(/^Enter Seed archive/);
  await ready();
  await choose('case');
  await image('return');
  await click(/^Collect a spare/);
  assert.equal(explore(await st()).data.returned, true);
  await click(/^Back to field$/);
  await click(/^Neighbourhood$/);
  await click(/^Go to Almanac porch/);
  await root.locator('.ed-kit').waitFor();
  await image('weather');
  await letters(outlook(await st()).kit);
  await click(/^Pack two/);
  await click(/^Go to Orchard walk/);
  await root.locator('.ed-path').waitFor();
  await image('route');
  for (let i = 0; i < 20; i++) {
    const { tool } = outlook(await st());
    if (tool.solved) break;
    await click(new RegExp('^Square ' + (tool.hint() + 1) + ' '));
  }
  await click(/^Sign the record/);
  await click(/^Go to Fruit exchange/);
  await click(/^Support the habitat/);
  await click(/^Go to School oven/);
  await root.locator('.ed-kit').waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  await image('kitchen-phone');
  await letters(outlook(await st()).ingredients);
  await click(/^Share the meal/);
  assert.equal(outlook(await st()).total, 1);
  assert.equal(outlook(await st()).goal, null);
  await page.setViewportSize({ width: 1280, height: 868 });
  await click(/^Postcards$/);
  const routes = traces(lanes(country(siteFor((await st()).site))));
  const walked = () => btn(/^Interact/).waitFor();
  for (const [i, t] of routes.entries()) {
    if (await btn(/^Begin at/).count()) await click(/^Begin at/);
    await walked();
    if (await btn(/^Show reading help/).count()) await click(/^Show reading help/);
    for (let j = 0; j < 5 && (await btn(/^Follow this line/).count()); j++) {
      await click(/^Follow this line/);
      await walked();
    }
    await root.locator('.eb-trail .ef-option').first().waitFor();
    if (!i) await image('reading');
    await root
      .locator('.eb-trail .ef-option')
      .nth(t.choices.findIndex((o) => o.k === 0))
      .tap();
  }
  await click(/^Walk to the press/);
  await click(/Linen/);
  assert.equal(pinned(await st()).bonus, 'label');
  await image('album');
  await click(/^Back to story/);
  await root.waitFor({ state: 'hidden' });
  await page.evaluate(() =>
    localStorage.setItem('gogo-revamp:settings', JSON.stringify({ reducedMotion: false }))
  );
  await open();
  await root.locator('select[aria-label="Walk to a stop"]').selectOption('0');
  await click(/^Enter Press office$/);
  await ready();
  const home = (await st()).below;
  await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(({ key, x }) => JSON.parse(localStorage.getItem(key)).below.x === x, {
    key: saveKey,
    x: home.x - 1,
  });
  await choose('counter');
  await walked();
  await image('motion');
  // Exercise the controller using a synthetic standard pad in this disposable tab.
  await page.evaluate(async () => {
    const { buttonEdges, fieldControls } = await import('/src/revamp/expedition/fieldPad.js');
    const root = document.querySelector('.er-rooms');
    const edge = buttonEdges(),
      handler = fieldControls(root);
    let time = 0;
    window.testPad = (n) => {
      const pressed = (k) => ({
        buttons: Array.from({ length: 16 }, (_, j) => ({ pressed: k === j })),
      });
      edge(pressed(-1), (time += 16));
      handler.input(edge(pressed(n), (time += 16)));
    };
    window.testPad(3);
  });
  assert.equal(await page.evaluate(() => document.activeElement.tagName), 'SELECT');
  await page.evaluate(() => window.testPad(15));
  assert.equal(await page.evaluate(() => document.activeElement.value), 'exit');
  await page.evaluate(() => window.testPad(0));
  await btn(/^Step outside/).waitFor();
  await page.evaluate(() => window.testPad(0));
  await ready();
  assert.equal((await st()).below, null);
  assert.deepEqual(errors, []);
  console.log(
    'Six rooms, four jobs, archive, map, reply, meal, two trails, print and animated walk completed in silent disposable Firefox.'
  );
} catch (e) {
  if (page) {
    await page.screenshot({ path: out + 'try-issue.png' }).catch(() => {});
    console.error(
      errors,
      await page
        .locator('.ef-world')
        .innerText({ timeout: 500 })
        .catch(() => 'Panel not available')
    );
  }
  throw e;
} finally {
  await browser.close();
}
