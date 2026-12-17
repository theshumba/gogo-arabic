// First errand only. Progress in the field guide goes through the controls.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { labels } from '../../../src/revamp/nature/museum/visitors.js';
import { walk } from '../../../src/revamp/nature/museum/catalogue.js';
import { storageKey, fresh, encounter } from '../../../src/revamp/nature/field.js';
const port = 3191,
  dir = process.env.GOGO_CABINET_PROOF || '/tmp/gogo-cabinet/play';
mkdirSync(dir, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-cabinet/vite',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
let browser;
try {
  await server.listen();
  browser = await firefox.launch();
  const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const errors = [];
  p.setDefaultTimeout(6500);
  p.on('console', (m) => {
    if (m.type() === 'error') console.warn(m.text().slice(0, 800));
  });
  p.on('response', (r) => {
    if (r.status() >= 400) console.warn(r.status(), r.url());
  });
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('request', (req) => {
    if (req.url().includes('/voices/')) errors.push('Unexpected voice');
  });
  const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => btn(name).tap();
  const read = async () =>
    (await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), storageKey)) ?? fresh();
  const fit = async () =>
    assert(await p.locator('.fg-book').evaluate((el) => el.scrollWidth - el.clientWidth < 2));
  const image = async (key) => {
    await p.waitForTimeout(220);
    await fit();
    const wide = await p
      .locator('.mu-hall,.mu-head,.mu-notes,.mu-select, .mu-digits, .mu-frame,.hs-page')
      .evaluateAll((nodes) =>
        nodes.map((n) => [n.className, n.scrollWidth - n.clientWidth]).filter(([, n]) => n > 1)
      );
    assert.deepEqual(wide, [], 'Clipped in ' + key + ' ' + JSON.stringify(wide));
    await p.screenshot({ path: dir + '/' + key + '.png' });
  };
  const enter = async () => {
    await p.goto('http://127.0.0.1:' + port + '/play?quiet&skip-title', { timeout: 60000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
    });
    await p.locator('.menu-btn:visible, .fg-book:visible').first().waitFor();
    if (!(await p.locator('.fg-book').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Field guide', exact: true }).tap();
    }
    await btn('Shore').waitFor();
    await p.evaluate(() => document.fonts.ready);
  };
  try {
    await enter();
    await tap('Museum');
    await tap('Fossils');
    await p.setViewportSize({ width: 1190, height: 917 });
    await image('drawer');
    await tap('Brush square 1');
    await tap('Show possible squares');
    await image('clue');
    await enter();
    if (!(await btn('Brush square 6').count())) {
      await tap('Museum');
      await tap('Fossils');
    }
    await btn('Square 1 · 2 steps').waitFor();
    await btn('Brush square 5').focus();
    await p.keyboard.press('ArrowRight');
    await p.keyboard.press('Enter');
    await p.getByRole('button', { name: 'Ammonite' }).tap();
    await image('turn');
    for (const n of [1, 2, 3, 4]) {
      for (let j = 0; j < 3 && (await read()).reserve.turns?.[0]?.[n - 1] !== 0; j++) {
        await tap('Rotate piece ' + n);
      }
    }
    assert.deepEqual((await read()).reserve.rubbings, [0]);
    await image('stamp');
    await tap('Take to six windows');
    const hall = p.locator('.mu-hall'),
      store = async () => (await read()).reserve.halls?.rooms?.[0];
    await hall.waitFor();
    const moveTo = async (n) => {
      await hall.locator('.mu-frame button').nth(n).tap();
    };
    const confirm = async (k) => {
      const label = hall.locator('.mu-labels button').filter({ hasText: labels[k] }).first();
      await label.waitFor();
      await label.tap();
      assert.equal(typeof (await store()).shown[k], 'number');
    };
    await p.waitForTimeout(1250);
    await image('first');
    await hall.locator('.mu-labels button').filter({ hasNotText: labels[0] }).first().tap();
    assert((await store()).shown.every((i) => i === null));
    await p.getByText(/You picked/).waitFor();
    await tap('Show meaning');
    await image('wrong');
    await tap('Hide meaning');
    await confirm(0);
    for (let i of [1, 2]) {
      await moveTo(i);
      await tap(i === 1 ? 'Take a net to the shore' : 'Observe and release');
      const cast = encounter(await read(), i === 2);
      const calm = p.getByLabel('Calm mode');
      if (await calm.count()) await calm.check();
      await tap(i === 1 ? 'Cast net' : 'Sweep reeds');
      await p.getByRole('slider').fill(String(cast.centre));
      await tap('Lift net');
      await tap('Return to six windows');
      await confirm(i);
      assert.equal((await store()).shown[i], cast.id);
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await moveTo(3);
    await tap('Go to the foraging path');
    await p.getByRole('heading', { name: 'Hedgerow' }).waitFor();
    await tap(/^Gather .*Wild strawberry/i);
    await p.screenshot({ path: dir + '/hedge.png' });
    await tap('Back to six windows');
    await p.waitForTimeout(1200);
    await image('leaf');
    await confirm(3);
    await moveTo(4);
    await tap('Tend the shore garden');
    await tap('Sow 1');
    await tap('Compost');
    await tap('Water beds');
    await tap('Next tide');
    await tap('Harvest');
    assert.equal((await read()).reserve.zones[0].harvest, 1);
    await tap('Return to six windows');
    await confirm(4);
    assert.deepEqual((await store()).shown, [0, 0, 0, 0, 0]);
    await p.waitForTimeout(1000);
    await image('mobile');
    await hall.locator('summary').filter({ hasText: 'Arrange the cases' }).tap();
    await tap('Swap with case 1');
    const own = (await store()).order;
    assert.deepEqual(own, [4, 1, 2, 3, 0]);
    for (let i = 0; i < 2; i++) {
      await tap(i === 0 ? /^Invite · Salma/ : /^Invite · The miller/);
      await tap('Show meaning');
      await tap('One clue');
      await p.waitForTimeout(1750);
      await image('visit' + i);
      let n = 0;
      for (;;) {
        const room = await store(),
          hint = walk(0, i, room.layout);
        if (!hint) break;
        assert(n++ < 5);
        await moveTo(hint.from);
        await tap('Swap with case ' + (hint.to + 1));
        if (i === 0 && n === 1) {
          const before = await store();
          await enter();
          await hall.waitFor();
          assert.deepEqual(await store(), before);
        }
      }
      await tap('Welcome the class');
      assert.deepEqual((await store()).order, own);
      assert.equal((await store()).tickets.length, i + 1);
      await p.setViewportSize({ width: 1280, height: 900 });
    }
    await p.waitForTimeout(1400);
    await image('first-class');
    await tap('Photo');
    await tap('Sunset');
    await image('photograph');
    const download = p.waitForEvent('download');
    await tap('Save museum picture');
    assert.match((await download).suggestedFilename(), /GoGo-The-reed-beds.png/);
    await tap('Keep arranging');
    await p.setViewportSize({ width: 320, height: 672 });
    await image('small');
    await p.getByLabel('Museum window').selectOption('5');
    await image('empty');
    await p.getByLabel('Museum window').selectOption('0');
    await p.setViewportSize({ width: 880, height: 408 });
    await image('landscape');
    assert.deepEqual((await store()).tickets, [0, 1]);
    assert.deepEqual(errors, []);
    console.log(
      'First window, five sources, two visits, wrong label, resuming, swapping and keeping a picture.'
    );
  } catch (e) {
    console.error(errors, (await p.locator('body').innerText()).slice(-900));
    await p.screenshot({ path: dir + '/problem.png' });
    throw e;
  }
} finally {
  await browser?.close();
  await server.close();
}
