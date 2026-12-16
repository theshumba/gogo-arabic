// A local keeper's wall, back streets, chart download and piloted journey.
// Use a private Vite server. No connection to a player's existing profile.
import { firefox } from '../silent-firefox.mjs';
import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import { saveKey, initial, siteFor } from '../../../src/revamp/expedition/routes.js';
import { district, helpPair, orderFor } from '../../../src/revamp/expedition/quarters/local.js';
import { masterTable } from '../../../src/revamp/expedition/quarters/catalogue.js';
import { leg, schedule } from '../../../src/revamp/expedition/routes/legs.js';
import { WORDS } from '../../../src/data/opening/learning.js';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3187';
assert(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-quarters/';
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
  page.setDefaultTimeout(6000);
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
  const info = async () => district(await st());
  const root = page.locator('.ex-atlas');
  const button = (name) => root.getByRole('button', { name }).first();
  const tap = (name) => button(name).tap();
  const word = async (id) =>
    root.locator('.ef-label').filter({ hasText: WORDS[id].ar }).first().tap();
  const image = async (name) => {
    const [a, b] = await page
      .locator('.ex-scroll')
      .evaluate((el) => [el.clientWidth, el.scrollWidth]);
    assert(b <= a + 1, 'Horizontal overflow ' + a + ' ' + b);
    await page.screenshot({ path: out + 'live-' + name + '.png' });
  };
  const ready = () =>
    page.waitForFunction(() => {
      const el = document.querySelector('.ef-country');
      return el?.getContext('2d').getImageData(0, 0, 1, 1).data[3];
    });
  const open = async () => {
    await page.keyboard.press('Escape');
    await page.getByRole('menuitem', { name: 'Expeditions', exact: true }).click();
    await root.waitFor();
    await tap(/^Quarter$/);
    await ready();
  };
  const walk = async (id) => {
    await root.locator('select[aria-label="Walk around the quarter"]').selectOption(String(id));
    await button(/^Interact/).waitFor();
    assert.equal((await info()).here?.id, id);
  };
  const goal = async () => {
    const q = await info();
    if (!q.visible) await walk(q.aim.id);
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
  const start = await info();
  assert.equal(start.data.stage, 0);
  await image('start');
  await page.keyboard.press('ArrowDown');
  assert.equal((await info()).at.y, start.at.y + 1);
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('KeyE');
  await tap(/^Help Amani/);
  await tap(/^Highlight my stop/);
  await root.locator('.eq-direction button.primary').tap();
  assert((await info()).visible);
  await word('salla');
  assert.equal((await info()).data.stage, 2);
  await goal();
  await image('bench');
  for (const id of orderFor(start.world).slice(0, 3)) await word(id);
  assert.equal((await info()).data.stage, 3);
  await goal();
  await tap(/^Show a pair/);
  await page.setViewportSize(phone);
  await root.locator('.eq-puzzle').scrollIntoViewIfNeeded();
  await image('mural-phone');
  for (let j = 0; j < 10; j++) {
    const p = helpPair((await info()).data.pattern);
    if (!p) break;
    for (const k of p) await root.locator('.eq-tesserae button').nth(k).tap();
    if (!j) {
      const keep = await st();
      await tap(/^Back to story$/);
      await root.waitFor({ state: 'hidden' });
      await open();
      assert.deepEqual(await st(), keep);
    }
  }
  await tap(/^Open the garden path/);
  assert.equal((await info()).data.stage, 4);
  await tap(/^Work a shift/);
  await goal();
  await word((await info()).sheet.word);
  assert((await info()).carrying);
  await root.locator('.ef-land').scrollIntoViewIfNeeded();
  await image('care-phone');
  await page.setViewportSize(desktop);
  while ((await info()).stamp) {
    if (!(await info()).visible) await tap(/^Follow the next stamp/);
    await tap(/^Stamp the route card/);
  }
  await goal();
  await word((await info()).weatherOrder[0]);
  assert((await info()).finished);
  await image('delivery');
  await tap(/^Return to the wall/);
  await goal();
  await word('salla');
  assert.equal((await info()).data.stage, 5);
  await tap(/^See the finished wall/);
  await image('reply');
  for (let id = 5; id <= 8; id++) {
    await walk(id);
    const q = await info();
    await word(['adah', 'kharita', 'badhra', 'qumash'][q.here.design]);
  }
  assert.equal((await info()).data.seen, 15);
  await tap(/^Map$/);
  await image('town');
  await tap(/^Logbook$/);
  await root.locator('.eq-album summary').tap();
  await image('album');
  for (const [name, kind] of [
    ['Worlds', 'worlds'],
    ['Biomes', 'biomes'],
    ['Travel', 'routes'],
  ]) {
    const dl = page.waitForEvent('download');
    await tap(new RegExp('^' + name + ' CSV$'));
    const data = await dl;
    assert.equal(fs.readFileSync(await data.path(), 'utf8'), masterTable(kind));
  }
  await tap(/^Travel$/);
  await root.locator('select[aria-label="Cluster"]').selectOption('4');
  await root.getByLabel('Travel by').selectOption('2');
  await tap(/^Meet the keeper on arrival/);
  await tap(/^Pilot this route/);
  await ready();
  await word('safina');
  assert.equal((await st()).pilot.used.length, 0);
  for (let j = 0; j < 8; j++) {
    const before = await st(),
      s = siteFor(before.pilot.dest),
      sheet = schedule(before, s, 2);
    const step = leg(sheet, before.pilot.used);
    const cmd = step.options.find((o) => o.viable).cmd;
    if (j === 0) {
      await page.keyboard.press(['ArrowDown', 'ArrowLeft', 'ArrowUp'][cmd]);
      await tap(/^Undo$/);
      assert.equal((await st()).pilot.used.length, 0);
    }
    await root
      .locator('.eq-steering button')
      .nth(2 - cmd)
      .tap();
    assert.equal((await st()).pilot.used.length, j + 1);
    if (j === 2) {
      await image('passage');
      await tap(/^Logbook$/);
      await tap(/^Travel$/);
      await tap(/^Continue sea vessel/);
      assert.equal((await st()).pilot.used.length, 3);
      await page.setViewportSize(phone);
      await image('passage-phone');
    }
  }
  await page.setViewportSize(desktop);
  await tap(/^Arrive at/);
  assert.equal((await st()).passages[100], 4);
  await tap(/^Quarter$/);
  await ready();
  await image('harbour');
  await tap(/^Back to story/);
  await root.waitFor({ state: 'hidden' });
  await page.evaluate(() =>
    localStorage.setItem('gogo-revamp:settings', JSON.stringify({ reducedMotion: false }))
  );
  await open();
  const at = (await info()).at;
  await page.keyboard.press('ArrowDown');
  await page.waitForFunction(
    ({ key, y }) => JSON.parse(localStorage.getItem(key))?.quarters?.[100]?.spot?.y === y,
    { key: saveKey, y: at.y + 1 }
  );
  await page.evaluate(async () => {
    const { buttonEdges, fieldControls } = await import('/src/revamp/expedition/fieldPad.js');
    const root = document.querySelector('.eq-quarter');
    const edge = buttonEdges(),
      handler = fieldControls(root);
    let time = 0;
    const press = (n) => {
      const pad = (k) => ({
        buttons: Array.from({ length: 16 }, (_, j) => ({ pressed: j === k })),
      });
      edge(pad(-1), (time += 16));
      handler.input(edge(pad(n), (time += 16)));
    };
    press(12);
  });
  await page.waitForFunction(
    ({ key, y }) => JSON.parse(localStorage.getItem(key))?.quarters?.[100]?.spot?.y === y,
    { key: saveKey, y: at.y }
  );
  await tap(/^Back to field$/);
  await root.locator('select[aria-label="Walk to a stop"]').waitFor();
  assert.deepEqual(errors, []);
  console.log(
    'Keeper, wall puzzle, save/reopen, service walk, weather, reply, visitors, three exports, piloted sea crossing, new quarter, keyboard and synthetic controller passed.'
  );
} catch (error) {
  if (page) {
    await page.screenshot({ path: out + 'live-problem.png' }).catch(() => {});
    console.error(
      errors,
      await page
        .locator('.ex-side')
        .first()
        .innerText({ timeout: 700 })
        .catch(() => '')
    );
  }
  throw error;
} finally {
  await browser.close();
}
