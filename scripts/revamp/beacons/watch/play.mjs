import { firefox } from '../../silent-firefox.mjs';
import { createServer } from 'vite';
import { mkdir } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { key, valid } from '../../../../src/revamp/beacons/straits/logbook.js';
import {
  current,
  lineOf,
  courseFor,
  stageOf,
  card,
  resultOf,
} from '../../../../src/revamp/beacons/watch/service.js';
import { logs } from '../../../../src/revamp/beacons/watch/calls.js';
import { replay, path } from '../../../../src/revamp/beacons/watch/pilot.js';
import { spot } from '../../../../src/revamp/beacons/watch/harbour.js';
const out = '/tmp/gogo-world/watch/play/',
  port = 3198;
await mkdir(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/watch/server',
  logLevel: 'error',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
});
await server.listen();
const browser = await firefox.launch();
const p = await browser.newPage({ viewport: { width: 1366, height: 876 }, hasTouch: true });
const origin = 'http://127.0.0.1:' + port;
p.setDefaultTimeout(7000);
await p.route('**/*', (r) =>
  new URL(r.request().url()).origin === origin && r.request().resourceType() !== 'media'
    ? r.continue()
    : r.abort()
);
const errors = [];
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 170));
});
p.on('pageerror', (e) => errors.push(e.message));
const root = p.getByRole('dialog', { name: 'Lantern Coast', exact: true });
const btn = (name) => root.getByRole('button', { name, exact: typeof name === 'string' }).first();
const tap = (name) => btn(name).tap();
const fit = (width, height) => p.setViewportSize({ width, height });
const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
const line = async () => lineOf(current(await state()));
const waitForBeat = (beat) =>
  p.waitForFunction(
    ([k, n]) => JSON.parse(localStorage.getItem(k)).watch.active.lines.at(-1).spent === n,
    [key, beat]
  );
async function enter() {
  await p.goto(origin + '/play/?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 65000,
  });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 65000 });
  await p.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('errand'));
  });
  await p.locator('.menu-btn:visible,.relay:visible').first().waitFor();
  if (!(await p.locator('.relay').count())) {
    await p.locator('.menu-btn').tap();
    await p.getByRole('menuitem', { name: 'Beacon trials', exact: true }).tap();
  }
  if (!(await root.count()))
    await p.getByRole('button', { name: 'Lantern Coast', exact: true }).click();
  await root.waitFor();
  await p.evaluate(() => document.fonts.ready);
}
async function shot(name, focus = null) {
  const [extra, clip] = await root.evaluate(async (el, f) => {
    if (f) el.querySelector(f).scrollIntoView({ block: 'center' });
    else el.scrollTop = 0;
    for (const row of el.querySelectorAll('.hw-words')) {
      if (row.getClientRects().length === 0 || row.closest('details:not([open])')) continue;
      for (const animation of row.getAnimations({ subtree: true })) animation.finish();
    }
    return [
      el.scrollWidth - el.clientWidth,
      Array.from(el.querySelectorAll('button,.hw-words,.hw-play,.hw-paper'))
        .filter((c) => c.clientWidth && c.scrollWidth > c.clientWidth + 3)
        .map((c) => c.innerText.slice(0, 45)),
    ];
  }, focus);
  await p.screenshot({ path: out + name + '.png' });
  assert(extra < 2, name + ' overflow ' + extra);
  assert.deepEqual(clip, [], name + ' clipped ' + clip.join(', '));
  assert(valid(await state()), name + ' should reload');
}
const codes = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'KeyE'];
async function directions(text) {
  for (const c of text) await p.keyboard.press(codes[+c]);
}
async function cross(col, j, choose, photo = false) {
  let s = await state();
  assert.equal(stageOf(current(s)), j);
  assert.equal(current(s).col, col);
  let q = await line();
  if (photo && q.dialog === 'letter') await shot('call-' + col + '-' + j);
  if (q.dialog === 'letter') await tap('Take the controls');
  s = await state();
  const b = courseFor(s),
    g = replay(b, (await line()).tape);
  const seq = path(b, g);
  assert(seq);
  let picked = g.picked,
    changes = 0;
  for (const c of seq) {
    await directions(c);
    changes++;
    if (c === '4' && !picked) {
      const check = await line();
      if (check.dialog === 'met') {
        if (photo) await shot('passenger-' + col + '-' + j);
        await tap('Head for the arch');
        picked = true;
      }
    }
    if (photo && changes === 5) await shot('route-' + col + '-' + j);
  }
  const done = await line();
  assert.equal(done.dialog, 'finish', 'End ' + col + '/' + j + ' ' + JSON.stringify(done));
  if (photo) await shot('parcel-' + col + '-' + j);
  if (j < 2) await tap(choose === 1 ? /A strong rope/ : /A windscreen/);
  else {
    const result = resultOf(await state());
    await tap('Sign the watch book');
    await btn(/^Start rescue/).waitFor();
    assert(!current(await state()));
    assert.equal((await state()).watch.history[0].total, result.total);
    console.log(
      'route',
      col,
      'beats',
      result.total,
      'rival',
      result.other,
      'first calls',
      result.tally
    );
  }
}
async function tryOwnLine() {
  const s = await state(),
    b = courseFor(s);
  const k = b.posts.find((n, i) => i !== b.target);
  const canvas = root.locator('.hw-painted');
  const [x, y] = spot(k);
  const box = await canvas.boundingBox();
  await canvas.tap({
    position: { x: Math.round((x * box.width) / 400), y: Math.round((y * box.height) / 240) },
  });
  await tap('Follow line');
  await btn('Live play').waitFor({ timeout: 23000 });
  await tap(/post · Board/);
  await btn('Try another post').waitFor();
  const missed = await state();
  assert.equal(missed.watch.answers[card(current(missed))], 0);
  await shot('another-post');
  await tap('Try another post');
}
try {
  await p.addInitScript(() => {
    window.fixtureController = {
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', {
      configurable: true,
      value: () => [window.fixtureController],
    });
  });
  await enter();
  await tap('Join Brass Ferries');
  await tap('Watch');
  await shot('watch-board');
  await fit(320, 692);
  await shot('board-small');
  await fit(1366, 876);
  await tap(/^Start rescue/);
  await shot('air-call');
  await tap('Take the controls');
  await tap('East');
  await waitForBeat(1);
  await p.evaluate(() => {
    window.fixtureController.buttons[13].pressed = true;
  });
  await waitForBeat(2);
  await p.evaluate(() => {
    window.fixtureController.buttons[13].pressed = false;
  });
  await p.keyboard.press('KeyZ');
  assert.equal((await line()).tape, '0');
  await tap('Live play');
  await waitForBeat(3);
  await tap('Pause');
  const pause = await state();
  await tap('Save and leave');
  await enter();
  assert.deepEqual(await state(), pause);
  await tryOwnLine();
  await cross(0, 0, 1, true);
  await fit(390, 844);
  await shot('sea-phone');
  await tap('Help with the flags');
  await shot('key-phone', '.hw-guide');
  await tap('Take the controls');
  await tap('Ask pilot');
  await shot('trace-phone', '.hw-play');
  await tap('One step');
  await fit(1366, 876);
  await cross(0, 1, 2, true);
  await cross(0, 2, 0, true);
  await shot('filed');
  await tap('Council');
  await root.getByRole('checkbox', { name: 'Enter district competition' }).check();
  await tap('Watch');
  await tap('The copper mirror');
  await tap('Sailing boat');
  await root.locator('summary').filter({ hasText: 'Optional club race' }).tap();
  await tap(/^Race /);
  await fit(320, 690);
  await shot('opponent-small');
  await tap('Leave competition · Keep helping');
  assert.equal(current(await state()).opponent, -1);
  await tap('End this trip early');
  await tap('Call for relief');
  assert.equal((await state()).week, 1);
  await fit(1366, 876);
  await tap('Council');
  await root.getByRole('checkbox', { name: 'Enter district competition' }).check();
  await tap('Watch');
  for (let col = 1; col < 6; col++) {
    await tap(logs[col].title);
    if (col === 1) {
      await tap('Sailing boat');
      await root.locator('summary').filter({ hasText: 'Optional club race' }).tap();
      await tap(/^Race /);
    } else await tap(/^Start rescue/);
    for (let j = 0; j < 3; j++) await cross(col, j, 1 + ((j + col) % 2), col === 1);
    if (col === 1) {
      const s = await state();
      assert.equal(s.areas[7].owner, s.club);
      assert.equal(s.watch.history[0].won, 1);
      await shot('race-won');
    }
  }
  await shot('six-home');
  const end = await state();
  assert.equal(end.week, 6);
  assert.equal(end.watch.records.filter(Boolean).length, 6);
  assert(end.areas.every((a) => a.peace === 2));
  assert(valid(end));
  await root.locator('summary').filter({ hasText: 'What the neighbours remember' }).tap();
  await shot('end', '.hw-office~details:not(.hw-notice)[open]');
  const local = root.locator('.hw-notice').first();
  await local.locator('summary').tap();
  await local.getByText('Show English key').tap();
  await shot('visit', '.hw-notice[open]');
  await local
    .getByRole('button')
    .filter({ hasText: /a pillow/ })
    .tap();
  assert.equal((await state()).watch.after[17], 6);
  await tap('Map');
  await root.getByLabel('Go to a district').selectOption('17');
  await root.locator('.hw-notice summary').filter({ hasText: 'Delivered' }).tap();
  await shot('home', '.hw-notice[open]');
  await tap('Watch');
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await fit(375, 812);
  await tap(/^Start rescue/);
  await tap('Take the controls');
  await p.keyboard.press('KeyH');
  await tap('Follow line');
  await btn('Head for the arch').waitFor({ timeout: 22000 });
  await shot('reduced-phone', '.hw-paper');
  assert.deepEqual(errors, []);
  console.log(
    'All six crossings signed. First readings, keyboard, touch, controller, decline, return, race, reduced motion, six flags of peace.'
  );
} catch (e) {
  console.log('Browser errors', errors.slice(0, 4));
  console.log(
    'At',
    await root
      .innerText({ timeout: 1000 })
      .then((t) => t.slice(0, 650))
      .catch(() => '?')
  );
  await p.screenshot({ path: out + 'error.png' }).catch(() => {});
  throw e;
} finally {
  await browser.close();
  await server.close();
}
