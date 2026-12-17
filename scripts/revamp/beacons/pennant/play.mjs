import { firefox } from '../../silent-firefox.mjs';
import { createServer } from 'vite';
import { mkdir } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { hooks, nextSlip, tally } from '../../../../src/revamp/beacons/pennant/season.js';
import { slips, terms, supper } from '../../../../src/revamp/beacons/pennant/letters.js';
import { lanes } from '../../../../src/revamp/beacons/court.js';
import { runPlan } from './run.mjs';

const out = '/tmp/gogo-world/pennant/play/';
const port = 3198,
  origin = 'http://127.0.0.1:' + port;
await mkdir(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/pennant/server',
  logLevel: 'error',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
});
await server.listen();
const browser = await firefox.launch();
const p = await browser.newPage({ viewport: { width: 1366, height: 834 }, hasTouch: true });
p.setDefaultTimeout(8500);
const errors = [];
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 175));
});
p.on('pageerror', (e) => errors.push(e.message));
const root = p.getByRole('dialog', { name: 'Team arena', exact: true });
const btn = (name) => root.getByRole('button', { name, exact: typeof name === 'string' }).first();
const tap = (name) => btn(name).tap();
const fit = (width, height) => p.setViewportSize({ width, height });
const state = () =>
  p.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:beacons-v1'))?.arena);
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
  if (!(await root.count())) await p.getByRole('button', { name: /^(Team|Resume) arena$/ }).tap();
  await root.waitFor();
  await p.evaluate(() => document.fonts.ready);
}
async function shot(name, focus = null) {
  const [extra, clip] = await root.evaluate(async (el, focus) => {
    if (focus) el.querySelector(focus).scrollIntoView({ block: 'center' });
    else el.scrollTop = 0;
    for (const row of el.querySelectorAll('.sash-line'))
      await Promise.all(row.getAnimations({ subtree: true }).map((a) => a.finished));
    return [
      el.scrollWidth - el.clientWidth,
      Array.from(el.querySelectorAll('.sash button,.sash-line'))
        .filter((b) => b.scrollWidth > b.clientWidth + 3 && b.clientWidth)
        .map((b) => b.innerText),
    ];
  }, focus);
  await p.screenshot({ path: out + name + '.png' });
  assert(extra < 2, name + ' overflow ' + extra);
  assert.deepEqual(clip, [], name + ' clipped buttons ' + clip.join(','));
}
try {
  await enter();
  await shot('lobby');
  await tap('The borrowed sash');
  await shot('first');
  await fit(375, 812);
  await shot('first-phone');
  const count = process.env.GOGO_PENNANT_SHORT ? 3 : 24;
  const label = (j) => root.locator('.sash-choices button').filter({ hasText: j });
  for (const s of slips.slice(0, count)) {
    const i = s.index,
      t = s.target;
    const names = terms[s.rule].map(([n]) => n);
    if (i === 0) {
      await tap('Read in English');
      await shot('help-phone', '.sash-paper');
      await label(names[1]).tap();
      await shot('agreed-phone', '.sash-play');
      await tap('Change terms');
      await label(names[2]).tap();
      await tap(/^Play ·/);
      assert.equal((await state()).active.config.rules.gates, 2);
      await tap('Leave arena');
      await tap('End match');
      assert.equal(nextSlip((await state()).sash), 0);
      await tap('Change terms');
      await label(names[t]).tap();
      await fit(1280, 804);
      await root.locator('.sash-tip summary').tap();
      await shot('tactics');
    } else {
      if (i === 2) await fit(320, 695);
      if (i === 3 || i === 13 || i === 20) await fit(1240, 836);
      if (i === 11 || i === 18) await fit(390, 844);
      if ([1, 2, 4, 6, 10, 11, 14, 18, 23].includes(i)) await shot('letter-' + i);
      await label(names[t]).tap();
    }
    const before = await state();
    assert.equal(before.sash[i].read, i > 0);
    const plan = runPlan(before, i);
    await tap(/^Play ·/);
    const draft = (await state()).active;
    assert.equal(draft.config.pennant, i);
    if (i === 0) await shot('on-field');
    if (i === 1) await shot('open');
    if (i === 2) await shot('five');

    for (const [j, cmd] of plan.steps.entries()) {
      if (cmd.lane != null) {
        if (cmd.rally) await root.getByLabel('Call a teammate').check();
        await btn('Run ' + lanes[cmd.lane].name).click();
      } else if (cmd.skill != null) await p.keyboard.press(String(cmd.skill + 1));
      else await btn('Advance 4 beats').click();
      if (i === 0 && j === 5) {
        const old = (await state()).active;
        await tap('Save and close');
        await enter();
        assert.deepEqual((await state()).active, old);
        await tap('Resume');
      }
    }
    await btn('Watch replay').waitFor();
    const done = await state();
    assert.deepEqual(
      done.results[0].config,
      JSON.parse(JSON.stringify(plan.league.results[0].config))
    );
    assert.deepEqual(done.results[0].orders, plan.league.results[0].orders);
    assert.deepEqual(done.results[0].score, plan.score);
    assert.deepEqual(done.sash[i], plan.league.sash[i]);
    if (i % 3 === 2) console.log('Meet', i + 1, tally(done.sash, i - 2, 3).points, 'of 9');
    if ([0, 2, 11, 23].includes(i)) await shot('win-' + i);
    await tap(i === 23 ? 'Unfold the sash' : 'Next letter');
  }

  if (count === 24) {
    const record = await state();
    assert.equal(hooks(record.sash).won.length, 8);
    assert.equal(hooks(record.sash).cups.length, 4);
    assert.equal(record.ranking, 900);
    assert.equal(tally(record.sash).read, 23);
    await shot('empty-plates');
    await tap('Boat 1');
    assert((await state()).supper.helped);
    for (const [i, [x]] of supper.entries()) {
      if (i === 3) {
        await fit(355, 790);
        await enter();
        await tap('The borrowed sash');
        assert.equal((await state()).supper.shared, 3);
        await shot('supper-phone');
      }
      await tap('Boat ' + (x + 1));
      assert.equal((await state()).supper.shared, i + 1);
    }
    await fit(1320, 835);
    await shot('at-table');
    await tap('Season book');
    await shot('standings');
    await root.locator('.sash-index button').first().tap();
    await tap(/^Play again ·/);
    await tap('Use live play');
    await p.waitForFunction(
      () => JSON.parse(localStorage.getItem('gogo-revamp:beacons-v1')).arena.active.tick >= 3
    );
    await p.keyboard.press('p');
    await btn('Resume').waitFor();
    await tap('Leave arena');
    await tap('End match');
    assert.deepEqual((await state()).sash, record.sash);
    await tap('Teams');
  }
  assert.deepEqual(errors, []);
  console.log(
    'One muted traveller,',
    count,
    'letters, leagues and rematches, save and return, no page errors.'
  );
} catch (e) {
  console.log(errors.slice(0, 3));
  console.log(
    'Screen',
    await root
      .innerText()
      .then((s) => s.slice(0, 250))
      .catch(() => '-')
  );
  await p.screenshot({ path: out + 'stop.png' }).catch(() => {});
  throw e;
} finally {
  await browser.close();
  await server.close();
}
