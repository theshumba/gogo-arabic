import { firefox } from '../silent-firefox.mjs';
import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import { saveKey, initial } from '../../../src/revamp/expedition/routes.js';
import { survey } from '../../../src/revamp/expedition/ranges/log.js';
import { seal, report, toolNames } from '../../../src/revamp/expedition/ranges/observations.js';
import { notice } from '../../../src/revamp/expedition/ranges/season.js';
import { model, playback, hint } from '../../../src/revamp/expedition/ranges/works.js';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3187';
assert(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-ranges/';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
let page;
const errors = [];
try {
  page = await browser.newPage({
    viewport: { width: 1280, height: 902 },
    hasTouch: true,
    reducedMotion: 'reduce',
    acceptDownloads: true,
  });
  page.setDefaultTimeout(5500);
  await page.addInitScript(() => localStorage.setItem('gogo-revamp:sound-off', '1'));
  await page.route('**/*', (r) =>
    new URL(r.request().url()).origin === new URL(host).origin &&
    r.request().resourceType() !== 'media'
      ? r.continue()
      : r.abort()
  );
  page.on('pageerror', (e) => errors.push(e.message));
  const st = async () =>
    (await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), saveKey)) || initial();
  const info = async () => survey(await st());
  const image = async (name) => {
    const [a, b] = await page
      .locator('.ex-scroll')
      .evaluate((el) => [el.clientWidth, el.scrollWidth]);
    assert(b <= a + 1, 'Overflow ' + a + ' ' + b);
    await page.screenshot({ path: out + 'live-' + name + '.png' });
  };
  const root = page.locator('.ex-atlas');
  const card = root.locator('.erx .ef-card');
  const tap = (name) =>
    root
      .getByRole('button', { name, exact: typeof name === 'string' })
      .first()
      .tap();
  const arrived = async () => {
    await root
      .locator('.erx')
      .getByRole('button', { name: /^Interact/ })
      .waitFor();
  };
  const ready = () =>
    page.waitForFunction(() => {
      const el = document.querySelector('.erx .ef-country');
      return el?.getContext('2d').getImageData(0, 0, 1, 1).data[3];
    });
  const next = async () => {
    await card
      .getByRole('button', { name: /^Walk to / })
      .first()
      .tap();
    await arrived();
  };
  const stop = async (tag) => {
    await next();
    const q = await info();
    assert.equal(q.here, tag);
    assert.equal(q.r.at, q.land.pins[tag]);
  };
  const mark = async () => {
    const q = await info(),
      t = q.clue[q.goal];
    await card.locator('[data-marker="' + t.answer + '"]').tap();
    await arrived();
  };
  const dig = async () => {
    const { clue, r } = await info();
    await card.locator('[data-cut="' + clue.D.answer + '"]').tap();
    await arrived();
    await tap(toolNames[clue.D.tool]);
    assert.equal((await info()).r.depth, r.depth + 1);
  };
  const open = async () => {
    await page.keyboard.press('Escape');
    await page.getByRole('menuitem', { name: 'Expeditions', exact: true }).click();
    await root.waitFor();
    await tap('Field');
  };
  const desktop = { width: 1280, height: 902 },
    phone = { width: 360, height: 800 };
  await page.goto(host + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
  await page.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('errand'));
  });
  await open();
  await tap('Beyond the outpost');
  await ready();
  await image('entry');
  const first = await info();
  assert.equal(first.here, 'O');
  await page.keyboard.press('ArrowDown');
  await arrived();
  assert.equal((await info()).r.at, first.r.at + 60);
  await page.keyboard.press('KeyW');
  await arrived();
  assert.equal((await info()).r.at, first.r.at);
  await page.keyboard.press('KeyE');
  await page.keyboard.press('Enter');
  await arrived();
  const after = await info();
  assert.equal(after.here, 'L');
  await card.locator('summary').first().tap();
  await image('marks');
  await mark();
  await mark();
  await stop('C');
  await tap('Guide me');
  await image('terrace');
  const m = model(first.land, first.r.day);
  for (let n = 0; n < 40; n++) {
    const { r } = await info();
    if (r.work) break;
    const at = hint(m, playback(m, r.orders).state);
    await card.locator('[data-cell="' + at + '"]').tap();
    await arrived();
    if (n === 0) {
      await tap('Undo');
      assert.equal((await info()).r.orders, '');
    }
  }
  await stop('D');
  await page.setViewportSize(phone);
  await dig();
  await card.scrollIntoViewIfNeeded();
  await image('cut-phone');
  await tap('Back to story');
  await root.waitFor({ state: 'hidden' });
  await open();
  await ready();
  const reloaded = await info();
  assert.equal(reloaded.r.depth, 1);
  assert.equal(reloaded.here, 'D');
  await dig();
  await image('find-phone');
  await stop('U');
  await mark();
  await mark();
  await stop('V');
  for (let k = 0; k < 2; k++) {
    const { land, r } = await info();
    await card.locator('[data-seal="' + seal(land, r).answer + '"]').tap();
  }
  await card.scrollIntoViewIfNeeded();
  await image('restoration-phone');
  await tap(/Shelter the seedlings/);
  await stop('O');
  await tap('Rest a day');
  await stop('L');
  await tap('Inspect the work');
  await page.setViewportSize(desktop);
  await root.locator('.erx').scrollIntoViewIfNeeded();
  await image('recovery');
  await stop('D');
  await dig();
  await stop('O');
  await card.locator('[data-seal="' + report((await info()).r).answer + '"]').tap();
  assert((await info()).r.cared);
  await stop('L');
  const today = async () => {
    const { land, r, weather } = await info();
    return notice(land, r, weather);
  };
  await tap((await today()).side ? 'East bed' : 'West bed');
  await arrived();
  for (let i = 0; i < 2; i++) {
    const job = await today();
    await tap(job.labels[job.answer]);
  }
  assert((await today()).done);
  await image('season');
  await tap('Return to the field');
  await tap('Logbook');
  await root.locator('.erx-book summary').tap();
  await image('logbook');
  await tap('Open Field');
  await tap('Resume beyond the outpost');
  await ready();
  assert((await info()).r.cared);
  assert.equal((await info()).here, 'L');
  await tap('Back to story');
  await root.waitFor({ state: 'hidden' });
  await page.evaluate(() =>
    localStorage.setItem('gogo-revamp:settings', JSON.stringify({ reducedMotion: false }))
  );
  await open();
  await ready();
  const from = (await info()).r.at;
  await page.evaluate(async () => {
    const { buttonEdges, fieldControls } = await import('/src/revamp/expedition/fieldPad.js');
    const field = document.querySelector('.erx');
    const edges = buttonEdges(),
      handler = fieldControls(field);
    const pad = (k) => ({ buttons: Array.from({ length: 16 }, (_, j) => ({ pressed: j === k })) });
    edges(pad(-1), 0);
    handler.input(edges(pad(13), 16));
  });
  await page.waitForFunction(
    ({ key, spot }) => {
      const save = JSON.parse(localStorage.getItem(key));
      return save.ranges?.[save.site].at === spot;
    },
    { key: saveKey, spot: from + 60 }
  );
  await image('gamepad');
  assert.deepEqual(errors, []);
  console.log(
    'Restored and filed three layers, collected one seasonal stitch. Keyboard, phone and resumed visit passed.'
  );
} catch (e) {
  console.error(errors);
  if (page && !page.isClosed()) {
    console.error(
      (
        await page
          .locator('.ex-atlas')
          .innerText({ timeout: 1000 })
          .catch(() => '')
      ).slice(0, 1300)
    );
    await page.screenshot({ path: out + 'range-retry.png' }).catch(() => {});
  }
  throw e;
} finally {
  await browser.close();
  console.log('Closed silent Firefox.');
}
