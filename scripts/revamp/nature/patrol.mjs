// First errand only. Progress in the field guide goes through the controls.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { list, progress, safePath } from '../../../src/revamp/nature/rangers/patrol.js';
import { covers, stops } from '../../../src/revamp/nature/rangers/spans.js';
import { aid, carePattern, cueWords, wildlife, zone } from '../../../src/revamp/nature/wildlife.js';
import { notes } from '../../../src/revamp/nature/rangers/notes.js';
import { storageKey, fresh } from '../../../src/revamp/nature/field.js';
const port = 3194,
  dir = process.env.GOGO_RANGER_PROOF || '/tmp/gogo-rangers/play';
mkdirSync(dir, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-rangers/vite',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
let browser;
try {
  await server.listen();
  browser = await firefox.launch();
  const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const errors = [];
  p.setDefaultTimeout(12000);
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
    await p.waitForTimeout(1150);
    await fit();
    const wide = await p
      .locator(
        '.rp,.rp-stage,.rp-water,.rp-copy,.rp-line,.rp-words,.rp-stops,.rp-shifts,.rp-passage'
      )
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
    await tap('Sanctuary');
    await tap('Ranger station');
    const status = async () => progress(await read());
    const pick = (i, picture) =>
      p.locator('[data-' + (picture ? 'pier' : 'stop') + '="' + i + '"]').tap();
    const report = (i) => p.locator('[data-word="' + i + '"]').tap();
    const file = (id) => p.getByLabel('Ranger file').selectOption(id);
    const top = async () => p.locator('.rp-heading').scrollIntoViewIfNeeded();
    const range = process.env.GOGO_ALL_SHORES ? list : list.slice(0, 2);
    for (const id of range) {
      const a = notes[id],
        first = id === 'duck',
        wild = id === 'frog';
      if (!first) await file(id);
      assert.equal((await status()).id, id);
      if (first) {
        await image('front');
        await tap('Show meaning');
        await pick(1, true);
        await p.getByText(/nothing new here/).waitFor();
        await tap('One clue');
        await image('wrong');
        await p.setViewportSize({ width: 1240, height: 928 });
      }
      if (wild) await image('patrol');
      await pick(a.signs[0][0], true);
      if (first) {
        await top();
        await image('bank');
        const initial = await status();
        await enter();
        await btn('Back to sanctuary').waitFor();
        assert.deepEqual(await status(), initial);
        await btn('Show meaning').focus();
        await p.keyboard.press('Enter');
      }
      await pick(a.signs[1][0], false);
      if (first || wild) {
        await report((a.answer + 1) % 3);
        await p.getByText(/beyond the two/).waitFor();
        await tap('Show meaning');
        await image(wild ? 'statement' : 'word');
      }
      await report(a.answer);
      if (first) {
        await tap('Send plan');
        await p.getByText(/route still crosses/).waitFor();
        await tap('Show meaning');
        await top();
        await image('draft');
      }
      const rec = (await status()).rec;
      for (let i of stops(safePath(a))) if (!covers(rec.bits, i)) await pick(i, i % 2 === 0);
      if (first) await image('new');
      await tap('Send plan');
      assert.equal((await status()).step, 4);
      if (first) await image('before');
      while (!(await status()).visit[2].done) await tap('Plant reeds');
      if ((await status()).visit[3]?.done === false) {
        await tap('Grow flowers');
        const count = (await read()).site;
        const z = zone(await read());
        for (let i = 0; i < 2; i++)
          if (!z.plots[i]) {
            await p.getByLabel('Seed').selectOption(String(i));
            await tap('Sow ' + (i + 1));
          }
        for (let i = 0; i < 2; i++) {
          if (await btn('Water beds').isEnabled()) await tap('Water beds');
          await tap('Next tide');
        }
        await tap('Back to ranger station');
        assert.equal((await read()).site, count);
      }
      await tap('Follow the ' + id + ' trail');
      for (const stop of wildlife[id].route) await tap('Go to ' + stop);
      if (wildlife[id].report) {
        await tap('Tell the keeper');
        await tap('Ready for release');
      }
      await tap(aid[wildlife[id].invite][0]);
      await tap('Remember the order');
      for (const word of carePattern(id, 0)) {
        const el = p.locator('.fg-practice .fg-choices button').nth(cueWords.indexOf(word));
        await el.tap();
      }
      await p.getByText(wildlife[id].name + ' · Recorded').waitFor();
      await tap('Back to ranger station');
      await tap(/^Guide the visitors/);
      assert.equal((await status()).step, 5);
      if (first) await image('first-walk');
      await tap('Wait one tide');
      if (wild) await tap(/^Water the garden/);
      assert.equal((await status()).later, true);
      await top();
      await image(id);
      console.log(id, (await status()).path);
      if (first) await p.setViewportSize({ width: 1130, height: 830 });
    }
    await p.setViewportSize({ width: 320, height: 698 });
    await file('frog');
    await image('pocket');
    await p.getByText(/The keeper’s book ·/).tap();
    await p.locator('.rp-passage').first().scrollIntoViewIfNeeded();
    await image('register');
    await p.setViewportSize({ width: 860, height: 390 });
    await tap('Read duck report');
    await image('landscape');
    await tap('Back to sanctuary');
    await tap('Ranger station');
    assert.equal((await status()).id, 'duck');
    assert.equal((await status()).done, range.length);
    assert.deepEqual(errors, []);
    console.log('Returned to the station · ' + range.length + ' crossings.');
  } catch (e) {
    console.error(errors, (await p.locator('body').innerText()).slice(-1100));
    await p.screenshot({ path: dir + '/problem.png' });
    throw e;
  }
} finally {
  await browser?.close();
  await server.close();
}
