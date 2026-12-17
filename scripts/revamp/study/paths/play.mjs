// Exercise the shipped controls with a disposable opening state. The trial
// fixture only opens roads, it never writes a delivery, a report or a reply.
import { firefox } from '../../silent-firefox.mjs';
import { passTrials } from '../../trial-fixture.mjs';
import { WORLDS, OASIS_AND_LIBRARY } from '../../worlds.mjs';
import { mkdir } from 'node:fs/promises';
import { createServer } from 'vite';
import {
  visits,
  pictureOrder,
  addressOrder,
  testimonyOrder,
  sourceOrder,
  compose,
} from '../../../../src/revamp/study/paths/roads.js';
import { key, isBalcony, row } from '../../../../src/revamp/study/paths/archive.js';
import { post } from '../../../../src/revamp/study/paths/mail.js';
import assert from 'node:assert/strict';
const out = '/tmp/gogo-world/tworoutes/walk/';
const full = !process.argv.includes('--short');
const origin = 'http://127.0.0.1:3184';
await mkdir(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: out + 'vite',
  server: { host: '127.0.0.1', port: 3184, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch();
const desktop = { width: 1330, height: 875 },
  phone = { width: 320, height: 645 },
  landscape = { width: 822, height: 392 };
const p = await browser.newPage({
  viewport: desktop,
  hasTouch: true,
  reducedMotion: 'no-preference',
});
p.setDefaultTimeout(7000);
await p.route('**/*', (route) =>
  new URL(route.request().url()).origin === origin && route.request().resourceType() !== 'media'
    ? route.continue()
    : route.abort()
);
const errors = [];
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 240));
});
p.on('pageerror', (e) => errors.push(e.message));
const board = p.locator('.bp-sheet');
const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
const tap = (name) => btn(name).tap();
const log = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
const actual = async () => row(await log());
const enter = async () => {
  await p.goto(origin + '/play/?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 75000,
  });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
};
const begin = async () => {
  await p.locator('.menu-btn').first().tap();
  await p.getByRole('menuitem', { name: 'The long table', exact: true }).tap();
  await p.locator('.bp-invite').waitFor({ timeout: 40000 });
  await p.locator('.bp-invite').tap();
  await board.waitFor();
};
const shot = async (name) => {
  await p.evaluate(() => document.fonts.ready);
  await board.evaluate((el) => {
    for (const a of el.getAnimations({ subtree: true })) a.finish();
  });
  const metrics = await board.evaluate((el) => {
    const r = el.getBoundingClientRect(),
      canvas = el.querySelector('canvas');
    const sizes = [
      -r.top,
      -r.left,
      r.right - innerWidth,
      r.bottom - innerHeight,
      el.scrollWidth - el.clientWidth,
    ];
    const palette = canvas
      ? new Set(new Uint32Array(canvas.getContext('2d').getImageData(0, 0, 240, 116).data.buffer))
          .size
      : 0;
    return { sizes, palette };
  });
  await p.screenshot({ path: out + name + '.png' });
  assert.ok(
    metrics.sizes.every((n) => n < 2),
    name + ' overflow ' + metrics.sizes
  );
  assert.ok(metrics.palette > 25 || name === 'slip', name + ' missing art ' + metrics.palette);
};
async function pieces(v, lane) {
  const { parts, tray } = compose(v, lane);
  const used = new Set();
  for (const x of parts) {
    const i = tray.findIndex((t, i) => x === t && !used.has(i));
    used.add(i);
    await p.locator('.bp-pieces button').nth(i).tap();
  }
}
async function firstParcel() {
  await tap(/Parcel rounds/);
  await shot('open');
  assert.equal(await p.locator('.bp-stops button:enabled').count(), 1);
  await tap(/Begin · Meet/);
  await shot('meet');
  await tap('Read in steps');
  await p.locator('dialog[open]').waitFor();
  await shot('slip');
  await p.keyboard.press('Escape');
  await p.locator('dialog[open]').waitFor({ state: 'detached' });
  await tap('Close the labels');
  const v = visits[0],
    n = pictureOrder(v, 1).indexOf(v.word);
  await p
    .locator('.bp-counter button')
    .nth((n + 1) % 3)
    .tap();
  await shot('wrong');
  await tap('Show the labels');
  await p.locator('.bp-counter button').nth(n).tap();
  assert.deepEqual(await actual(), [2, 1, 1]);
  await p.setViewportSize(phone);
  await shot('put');
  await enter();
  await board.waitFor({ timeout: 30000 });
  assert.equal(await btn('Deliver On the table.').count(), 1);
  await tap('Deliver On the table.');
  await pieces(v, 0);
  await tap('Undo');
  await p.locator('.bp-pieces button:enabled').first().tap();
  await shot('label');
  await tap('Tie the label');
  assert.deepEqual(await actual(), [4, 1, 1]);
  await tap('Practise again');
  await tap('Close the labels');
  assert.deepEqual(await actual(), [4, 1, 1]);
  await tap('Balcony');
  await tap(/Witness book/);
  await shot('small');
  const firstChoice = await btn(/Begin · Read/).boundingBox();
  assert.ok(firstChoice.y + firstChoice.height < phone.height, 'first choice below first screen');
  await p.setViewportSize(desktop);
  await tap(/Begin · Read/);
  await shot('voices');
  await p.keyboard.press('Enter');
  await p.locator('.bp-reports button').first().waitFor();
  await p.locator('.bp-reports button').nth(testimonyOrder(v).indexOf(1)).tap();
  await tap('Read both accounts again');
  await shot('dispute');
  await p.setViewportSize(landscape);
  await p.locator('.bp-reports button').nth(testimonyOrder(v).indexOf(0)).tap();
  await shot('short');
  const title = await p.locator('.bp-writing h3').boundingBox();
  assert.ok(title.y + title.height < landscape.height, 'assignment off screen in landscape');
  await p.keyboard.press('Enter');
  assert.equal(await p.locator('.bp-pieces button:disabled').count(), 1);
  assert.equal(await p.locator('.bp-pieces button:enabled:focus').count(), 1);
  await tap('Undo');
  await tap('Use my keyboard');
  const t = p.locator('textarea');
  await t.fill('عِبَارَةٌ خَاصَّةٌ');
  await tap('File the report');
  assert(!JSON.stringify(await log()).includes('خَاص'));
  await t.fill(v.report[0]);
  await tap('File the report');
  await p.setViewportSize(desktop);
  await shot('source');
  await tap('Neither account');
  await tap('Fatima');
  assert.deepEqual(await actual(), [4, 0, 7]);
  await tap('Back to the balcony');
  await tap('Back to game');
  console.log(
    'Bedroom, quiet word, private label, help, cold return, evidence, mistake and practice passed.'
  );
}
async function allStops() {
  assert.deepEqual(
    await passTrials(p, [
      ...OASIS_AND_LIBRARY,
      ...['market', 'farm', 'camp', 'mountain', 'coast', 'palace'].flatMap((k) => WORLDS[k].trials),
    ]),
    []
  );
  await p.evaluate(async () => {
    const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(setOpeningFact('boundManuscript'));
  });
  await begin();
  for (const lane of [0, 1]) {
    await tap(lane ? /Witness book/ : /Parcel rounds/);
    for (const v of visits.slice(1)) {
      if (v.i === 0) await p.locator('select[aria-label=World]').selectOption('' + v.w);
      else await p.locator('.bp-stops button').nth(v.i).tap();
      await tap(/^Begin ·/);
      if (!lane) {
        await tap('Close the labels');
        if (!v.i) await shot('parcel-' + v.w);
        await p.locator('.bp-counter button').nth(pictureOrder(v, 1).indexOf(v.word)).tap();
        await p.locator('.bp-counter button').nth(addressOrder(v).indexOf(v.destination)).tap();
        await pieces(v, lane);
        await tap('Tie the label');
      } else {
        if (!v.i) await shot('witness-' + v.w);
        await tap('Compare the reports');
        await p.locator('.bp-reports button').nth(testimonyOrder(v).indexOf(0)).tap();
        await pieces(v, lane);
        await tap('File the report');
        await p.locator('.bp-sources button').nth(sourceOrder(v).indexOf(v.proof)).tap();
      }
      assert.deepEqual(await actual(), [4, 0, 0], v.title);
      await tap('Back to the balcony');
      if (v.i === 6) {
        if (!v.w) await shot('send-' + lane);
        await tap(post[lane][v.w][(v.w + lane) % 2][0]);
        if (v.w === 7) await shot('home-' + lane);
        console.log(v.world.en, lane, (await log()).mail[8 * lane + v.w]);
      }
    }
    await tap('Letters from the road');
    assert.equal(await p.locator('.bp-mail .bp-letter').count(), 8);
    await tap('Fold letters');
  }
  const saved = await log();
  assert(isBalcony(saved));
  assert.equal(Object.keys(saved.rows).length, 112);
  assert.equal(Object.keys(saved.mail).length, 16);
  await tap('Visit the street in person');
  await p.waitForFunction(() => window.__gogoRevamp.scene()?.place?.id === 'audience-court', null, {
    timeout: 22000,
  });
  console.log('112 visits, 16 letters, earned return to the Palace court.');
}
try {
  await p.clock.install();
  await enter();
  await begin();
  await firstParcel();
  if (full) await allStops();
  assert.deepEqual(errors, []);
} catch (e) {
  await p.screenshot({ path: out + 'failure.png' }).catch(() => {});
  console.error((await p.locator('body').innerText()).slice(0, 560), errors.slice(-4));
  throw e;
} finally {
  await browser.close();
  await server.close();
}
