// One disposable muted profile. No production save or outside requests.
import { firefox } from '../silent-firefox.mjs';
import { strict as assert } from 'node:assert';
import fs from 'node:fs/promises';
import { routeCall } from '../../../src/revamp/beacons/grounds/phrases.js';
import { resume } from '../../../src/revamp/beacons/scoreboard.js';
const origin = new URL(process.env.GOGO_BASE_URL || 'http://127.0.0.1:3187').origin;
assert(['localhost', '127.0.0.1'].includes(new URL(origin).hostname));
const out = '/tmp/gogo-pitches/';
await fs.mkdir(out, { recursive: true });
const browser = await firefox.launch();
const errors = [];
let page;
try {
  page = await browser.newPage({
    viewport: { width: 1360, height: 970 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  await page.addInitScript(() => localStorage.setItem('gogo-revamp:sound-off', '1'));
  page.setDefaultTimeout(8000);
  await page.route('**/*', (r) =>
    new URL(r.request().url()).origin === origin && r.request().resourceType() !== 'media'
      ? r.continue()
      : r.abort()
  );
  page.on('pageerror', (err) => errors.push(String(err)));
  const state = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:beacons-v1'))?.arena);
  const root = page.getByRole('dialog', { name: 'Team arena', exact: true });
  const btn = (name) => root.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => btn(name).tap();
  const summary = (name) => root.locator('summary').filter({ hasText: name }).first().tap();
  const enter = async () => {
    await page.keyboard.press('Escape');
    await page.getByRole('menuitem', { name: 'Beacon trials', exact: true }).click();
    await page.getByRole('button', { name: /^(Team|Resume) arena$/ }).click();
    await root.waitFor();
  };
  const painted = () =>
    page.waitForFunction(
      () => document.querySelector('.ba-pitch')?.getContext('2d').getImageData(0, 0, 1, 1).data[3]
    );
  const shot = async (name) => {
    const [a, b] = await root.evaluate((e) => {
      e.scrollTop = 0;
      return [e.scrollWidth, e.clientWidth];
    });
    await page.screenshot({ path: out + 'play-' + name + '.png' });
    assert(a <= b + 1, name + ' width ' + a + '/' + b);
  };
  await page.goto(origin + '/play?skip-title');
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
  await page.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('errand'));
  });
  await enter();
  await tap(/^Away fixtures/);
  await painted();
  await tap(/^Round 3 ·/);
  await root.getByLabel('Calm turns').check();
  await tap('North');
  await shot('desk');
  await tap('Start away fixture');
  await painted();
  const start = (await state()).active;
  assert.equal(start.config.away, 1);
  assert.equal(start.config.course, 62);
  await shot('opening');
  await tap('Plan a run');
  await painted();
  await root.getByLabel('2 · Via').selectOption({ index: 1 });
  await tap('North');
  await shot('plan');
  await tap('Start this run');
  assert((await state()).active.orders['0'].after);
  await page.keyboard.press('ArrowRight');
  await tap('Advance 4 beats');
  const saved = (await state()).active;
  await tap('Save and close');
  await root.waitFor({ state: 'hidden' });
  await enter();
  assert.deepEqual((await state()).active, saved);
  await tap('Resume');
  await page.setViewportSize({ width: 360, height: 800 });
  await painted();
  await shot('phone');
  for (let i = saved.tick; i < 30; i += 4) await btn('Advance 4 beats').click();
  const at = (await state()).active;
  assert.equal(at.tick, 30);
  const signal = routeCall(at);
  if (resume(at).people[0].decoded !== 1) {
    await tap(/^Signal desk/);
    await shot('call');
    await tap(signal.choices[signal.token]);
  } else await tap(/^Signal desk/);
  await tap('Run this route');
  const order = (await state()).active;
  assert(Object.values(order.orders).some((o) => o.routeRun));
  await tap('Plan a run');
  await painted();
  await shot('phone-plan');
  await tap('Back to pitch');
  await page.setViewportSize({ width: 1360, height: 970 });
  await tap('Use live play');
  await page.keyboard.down('KeyD');
  await page.waitForFunction(
    (t) => JSON.parse(localStorage.getItem('gogo-revamp:beacons-v1')).arena.active.tick > t + 4,
    order.tick
  );
  await page.keyboard.up('KeyD');
  await tap('Use calm turns');
  const t = (await state()).active.tick;
  for (let i = t; i < 180; i += 4) await btn('Advance 4 beats').click();
  await btn('Watch replay').waitFor();
  await shot('result');
  const done = await state();
  assert.equal(done.passport[62].games, 1);
  assert.equal(done.week, 0);
  await tap('Rematch');
  assert.equal((await state()).active.config.response, done.passport[62].pace);
  await tap('Leave arena');
  await tap('End match');
  await painted();
  await shot('rematch');
  await tap('Teams');
  await tap('Ranked');
  await root.getByLabel('Calm turns').check();
  await tap('Start arena');
  await painted();
  await page.keyboard.press('Digit2');
  await tap('Run North');
  const startTick = (await state()).active.tick;
  for (let i = startTick; i < 180; i += 4) await btn('Advance 4 beats').click();
  await tap('Scout the table');
  await summary('Scout the other clubs');
  await shot('table');
  await tap('Scout match 1');
  await painted();
  await tap('Next moment');
  await tap('Trace route');
  await shot('scout');
  await tap('Back to standings');
  assert.equal((await state()).week, 1);
  assert.equal((await state()).table[0].matches.length, 2);
  await tap('Teams');
  await tap(/^Away fixtures/);
  await page.setViewportSize({ width: 360, height: 800 });
  await painted();
  await shot('phone-desk');
  assert.deepEqual(errors, []);
  console.log(
    'Passed away match, planning, old save resume, touch, key, Arabic signal, live play, rematch, ranked fixture and scouting replay. ' +
      out
  );
} catch (e) {
  console.error(errors);
  if (page) {
    console.error(
      (
        await page
          .locator('.relay-card')
          .innerText({ timeout: 1000 })
          .catch(() => '')
      ).slice(0, 950)
    );
    await page.screenshot({ path: out + 'tour-issue.png' }).catch(() => {});
  }
  throw e;
} finally {
  await browser.close();
}
