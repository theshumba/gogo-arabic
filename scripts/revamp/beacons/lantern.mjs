import { firefox } from '../silent-firefox.mjs';
import { strict as assert } from 'node:assert';
import fs from 'node:fs/promises';
import { letters } from '../../../src/revamp/beacons/straits/letters.js';
import { radio } from '../../../src/revamp/beacons/straits/briefing.js';
import { key, valid } from '../../../src/revamp/beacons/straits/logbook.js';

// A single disposable profile, no remote host, media requests or real saves.
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131',
  origin = new URL(base).origin;
assert(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(base).hostname));
const out = '/tmp/gogo-straits/';
await fs.mkdir(out, { recursive: true });
const browser = await firefox.launch();
let page;
const failures = [];
try {
  const wide = { width: 1280, height: 940 },
    phone = { width: 360, height: 812 };
  page = await browser.newPage({ viewport: wide, hasTouch: true, reducedMotion: 'reduce' });
  page.setDefaultTimeout(7000);
  await page.route('**/*', (r) =>
    new URL(r.request().url()).origin === origin && r.request().resourceType() !== 'media'
      ? r.continue()
      : r.abort()
  );
  await page.addInitScript(() => {
    localStorage.setItem('gogo-revamp:sound-off', '1');
    window.fixtureController = {
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', {
      configurable: true,
      value: () => [window.fixtureController],
    });
  });
  page.on('pageerror', (e) => failures.push(e.message));
  const coast = page.getByRole('dialog', { name: 'Lantern Coast', exact: true });
  const btn = (name) =>
    coast.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => btn(name).tap();
  const state = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  const trial = () => page.evaluate(() => localStorage.getItem('gogo-revamp:beacons-v1'));
  const drawn = () =>
    page.waitForFunction(
      () => document.querySelector('.lc-course')?.getContext('2d').getImageData(0, 0, 1, 1).data[3]
    );
  const check = async (name) => {
    await coast.evaluate((e) => {
      e.scrollTop = 0;
    });
    const [scroll, width] = await coast.evaluate((e) => [e.scrollWidth, e.clientWidth]);
    assert(scroll <= width + 1, name + ' overflows ' + scroll + ' / ' + width);
    const s = await state();
    if (s) assert(valid(s), name + ' should restore exactly');
    await page.screenshot({ path: out + 'play-' + name + '.png' });
  };
  const route = async () => {
    await page.getByRole('button', { name: 'Lantern Coast', exact: true }).click();
    await coast.waitFor();
  };
  const signal = async () => {
    await tap('Signal ready');
    const q = radio((await state()).active);
    await coast.locator('summary').filter({ hasText: 'See each word' }).tap();
    await check('radio');
    await tap(q.options[q.correct]);
    await coast
      .getByText(/Call verified/)
      .first()
      .waitFor();
    await tap('Back to route');
  };
  const finish = async () => {
    await coast.focus();
    let g = (await state()).active;
    for (let round = 0; round < 40 && !g.finished; round++) {
      for (let i = 0; i < 4; i++) await page.keyboard.press('KeyG');
      const now = (await state()).active;
      assert(now.tick > g.tick, 'Keyboard guide stalled at ' + g.tick);
      g = now;
    }
    await btn('Sign the result').waitFor();
    return g;
  };
  await page.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
  await page.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('errand'));
  });
  await page.keyboard.press('Escape');
  await page.getByRole('menuitem', { name: 'Beacon trials', exact: true }).click();
  await route();
  const original = await trial();
  await check('clubs');
  await coast.getByRole('checkbox', { name: 'Enter district competition' }).check();
  await tap('Join Brass Ferries');
  await check('map');
  await tap('Crew');
  await coast.getByRole('searchbox').fill('Courier');
  await coast.getByLabel('Seat 1').selectOption({ index: 1 });
  await tap('5 a side');
  await check('crew');
  await tap('Map');
  await tap(/^Recover three packs/);
  await drawn();
  await check('sail');
  await signal();
  await page.keyboard.press('KeyD');
  const before = (await state()).active;
  assert.equal(before.tick, 1);
  assert.equal(before.accurate, 1);
  await page.evaluate(() => {
    window.fixtureController.buttons[12].pressed = true;
  });
  await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).active.tick === 2, key);
  await page.evaluate(() => {
    window.fixtureController.buttons[12].pressed = false;
  });
  await tap('Crew orders');
  await check('orders');
  await tap('Back to route');
  await tap('Save and leave');
  await route();
  await drawn();
  assert.equal((await state()).active.tick, 2);
  await page.setViewportSize(phone);
  await check('phone');
  await tap('Move east');
  assert.equal((await state()).active.tick, 3);
  await tap(/^Post 1/);
  await coast.getByLabel('Controls').selectOption('1');
  await coast.getByLabel('Tempo').selectOption('2');
  await tap('Start clock');
  await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).active.tick >= 12, key);
  await tap('Pause clock');
  await signal();
  await check('touch');
  await page.setViewportSize(wide);
  await coast.getByLabel('Controls').selectOption('0');
  const completed = await finish();
  assert.equal(completed.winner, 0);
  await check('finish');
  await tap(/^Ask for a travel pass/);
  await tap('Sign the result');
  assert.equal((await state()).travel, 1);
  await tap(/^Build day/);
  await drawn();
  const built = await finish();
  assert.equal(built.winner, 0);
  await tap('Sign the result');
  assert.equal((await state()).areas[6].level, 1);
  await coast.getByLabel('Go to a district').selectOption('0');
  await tap(/^District relay/);
  await drawn();
  await check('field');
  await tap('Crew orders');
  await coast.getByLabel('Assignment for this captain').selectOption('4');
  await tap('Back to route');
  assert.equal((await state()).active.crew[0].duty, 4);
  await tap('Course guide');
  await check('guide');
  await tap('Back to route');
  await page.keyboard.press('Digit1');
  assert((await state()).active.crew[0].cd[0] > 0);
  await finish();
  await tap('Sign the result');
  await coast.getByLabel('Go to a district').selectOption('15');
  await tap('Invite a duel');
  await tap('Accept the one-to-one race');
  await drawn();
  await check('air');
  await coast.locator('summary').filter({ hasText: 'Closed lane' }).tap();
  await tap('Use lane and owe a repair');
  await finish();
  await tap('Sign the result');
  assert.equal((await state()).debt, 15);
  await tap('Run repair duty');
  await finish();
  await tap('Sign the result');
  assert.equal((await state()).debt, null);
  await tap('Journal');
  await check('journal');
  await tap('Council');
  await page.setViewportSize(phone);
  await check('phone-council');
  await tap('Map');
  await check('phone-map');
  await tap('Cup');
  await tap('Enter the cup');
  await page.setViewportSize(wide);
  await check('draw');
  await tap('Play quarter-final');
  await drawn();
  await finish();
  await tap('Sign the result');
  await check('bracket');
  assert((await state()).cup.rounds.length > 0);
  await tap('Map');
  for (const [k, id] of [0, 6, 12].entries()) {
    await coast.getByLabel('Go to a district').selectOption(String(id));
    await tap(/^Recover three packs/);
    await drawn();
    if (k === 2) await page.setViewportSize(phone);
    await check('route-' + id);
    await page.keyboard.press('KeyC');
    await btn('Ride without a delivery').waitFor();
    await check('desk-' + id);
    const choice = k % 2;
    await tap('Deliver to post ' + (letters[id].choices[choice].post + 1));
    let g = (await state()).active;
    assert.equal(g.trip.choice, choice);
    await coast.focus();
    for (let i = 0; i < 44 && !g.trip?.boarded && !g.finished; i++) {
      await page.keyboard.press('KeyP');
      g = (await state()).active;
    }
    assert.equal(g.trip.boarded, true);
    const snapshot = g.tick;
    await tap('Save and leave');
    await route();
    await drawn();
    assert.equal((await state()).active.tick, snapshot);
    const done = await finish();
    assert.equal(done.delivered, choice);
    assert.equal(done.winner, 0);
    await check('letter-' + id);
    await tap('Sign the result');
    assert.equal((await state()).local[id], choice);
  }
  await page.setViewportSize(wide);
  await tap('Journal');
  await coast.locator('summary').filter({ hasText: 'The first ferry' }).tap();
  await coast
    .locator('summary')
    .filter({ hasText: 'The first ferry' })
    .evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await page.screenshot({ path: out + 'play-charter.png' });
  await tap('Map');
  await coast.getByLabel('Go to a district').selectOption('2');
  await tap(/^Recover three packs/);
  await drawn();
  await coast.getByLabel('Controls').selectOption('2');
  await coast.getByLabel('Tempo').selectOption('2');
  await tap('Start clock');
  await btn('Sign the result').waitFor({ timeout: 30000 });
  assert.equal((await state()).active.winner, 0);
  await tap('Sign the result');
  await tap('Beacon trials');
  assert.equal(await trial(), original);
  assert.deepEqual(failures, []);
  console.log(
    'Silent solo coast passed. Saved return, touch, live weather, controller, Arabic radio, five crew, works, relay, duel, repairs, cup, three resident dispatches, signed route charter, live crew guide, previous trial save. ' +
      out
  );
} catch (error) {
  if (page) {
    console.error(failures);
    console.error(
      (
        await page
          .locator('.relay-card')
          .innerText({ timeout: 1200 })
          .catch(() => '')
      ).slice(0, 960)
    );
    await page.screenshot({ path: out + 'play-issue.png' }).catch(() => {});
  }
  throw error;
} finally {
  await browser.close();
}
