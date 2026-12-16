// Muted isolated playthrough in a disposable Firefox context only.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { correspondenceKey } from '../../../src/revamp/letters/correspondence.js';
import { writers, incoming, spell, meanings } from '../../../src/revamp/letters/threads.js';

const port = 3198;
const root = 'http://127.0.0.1:' + port;
const folder = process.env.GOGO_MAIL_PLAY || '/tmp/gogo-letters-dec/play';
mkdirSync(folder, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-letters-dec/test-vite',
  server: { port, strictPort: true, host: '127.0.0.1', hmr: false },
  logLevel: 'error',
});
const wide = { width: 1360, height: 930 },
  phone = { width: 390, height: 844 },
  small = { width: 320, height: 690 };
let browser;
try {
  await server.listen();
  browser = await firefox.launch();
  const p = await browser.newPage({ viewport: wide, hasTouch: true });
  p.setDefaultTimeout(6200);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.addInitScript(() => {
    localStorage.setItem('gogo-revamp:sound-off', '1');
    localStorage.setItem(
      'gogo-revamp:settings',
      JSON.stringify({ reducedMotion: true, largeText: true })
    );
    window.demoPad = {
      connected: true,
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', { value: () => [window.demoPad] });
  });
  const pad = async (i) => {
    for (const held of [true, false]) {
      await p.evaluate(
        ([idx, v]) => {
          window.demoPad.buttons[idx].pressed = v;
        },
        [i, held]
      );
      await p.waitForTimeout(145);
    }
  };
  const tap = (name) =>
    p
      .getByRole('button', { name, exact: typeof name === 'string' })
      .first()
      .tap();
  const status = () =>
    p.evaluate((key) => JSON.parse(localStorage.getItem(key)), correspondenceKey);
  const shot = async (name) => {
    const frame = p.locator('.post-frame:visible');
    await frame.evaluate((el) => {
      el.scrollTop = 0;
    });
    await p.evaluate(() => document.fonts.ready);
    const overflow = await frame.evaluate((el) => el.scrollWidth - el.clientWidth);
    await p.screenshot({ path: join(folder, name + '.png') });
    assert(overflow <= 1, name + ' overflow ' + overflow);
    assert.deepEqual(errors, []);
  };
  const boot = async () => {
    await p.goto(root + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { restoreJourney } = await import('/src/store/slices/openingSlice.js');
      const { letters } = await import('/src/revamp/letters/post.js');
      const { store } = window.__gogoRevamp;
      const opening = store.getState().opening;
      const facts = { ...opening.facts, metMum: true, errand: true };
      for (const l of letters) facts[l.fact] = true;
      store.dispatch(restoreJourney({ ...opening, facts }));
      localStorage.setItem('gogo-revamp:post-v1', JSON.stringify({ [letters[0].id]: 1 }));
    });
    await p.waitForTimeout(820);
    await p.keyboard.press('Escape');
    await p.getByRole('menuitem', { name: 'Letters', exact: true }).tap();
    await p.locator('.ink-door').waitFor();
  };
  const first = writers[0].stories[0];
  const trail = [];
  const reply = async (pick, typed = false, rehearsal = false, story = first, path = trail) => {
    const line = incoming(story, path);
    const response = story.turns[path.length].options[pick];
    await tap(line.en);
    await tap(response.en);
    if (typed) {
      await tap('Type Arabic');
      const input = p.getByRole('textbox');
      await input.fill('private-not-saved');
      await tap('Check writing');
      assert(!JSON.stringify(await status()).includes('private-not-saved'));
      await input.fill(spell(response.ar));
    } else {
      for (const w of response.ar.split(' '))
        await p.locator('[data-tile]:enabled').filter({ hasText: w }).first().tap();
    }
    await tap(rehearsal ? 'See practice reply' : 'Send reply');
    path.push(pick);
    assert.equal(
      (await p.locator('.ink-page .ink-ar').first().innerText()).trim(),
      incoming(story, path).ar
    );
    if (!rehearsal) assert.deepEqual((await status()).threads[story.id], path);
  };
  try {
    await boot();
    const old = () => p.evaluate(() => localStorage.getItem('gogo-revamp:post-v1'));
    const initial = await old();
    await shot('01-original');
    await tap('Long letters');
    await shot('02-sorting');
    await p.keyboard.press('Enter');
    await p.locator('.ink-ask').waitFor();
    await tap('Word by word');
    await tap('Pause');
    await tap('Next word');
    assert(await p.locator('.ink-mark').count());
    await tap('Stop');
    await tap('Find a word · Grammar');
    await tap(first.target);
    await p.getByText(first.reason, { exact: false }).waitFor();
    await shot('03-margin');
    await tap('Fold note');
    await tap(meanings(first, []).find((s) => s !== incoming(first, []).en));
    await tap('English caption');
    await tap(incoming(first, []).en);
    await tap(first.turns[0].options[0].en);
    await tap('Next word');
    await shot('04-composition');
    await tap('Other reply');
    await tap('Practise from here');
    await reply(1, false, true, first, []);
    await tap('End practice');
    assert.equal(await status(), null);
    await reply(0);
    await p.setViewportSize(phone);
    await shot('05-next');
    await reply(1, true);
    await p.setViewportSize(small);
    await tap('Earlier letters');
    await shot('06-history');
    await pad(1);
    await p.locator('.ink-ask').waitFor();
    await reply(1);
    await reply(0);
    await shot('07-small');
    const extra = p.locator('.ink-extra');
    await extra.getByRole('button', { name: 'Word by word', exact: true }).tap();
    await extra.getByRole('button', { name: 'Pause', exact: true }).tap();
    await extra.locator('.ink-mark').waitFor();
    await extra.getByRole('button', { name: 'Next word', exact: true }).tap();
    const mark = await extra.locator('.ink-mark').boundingBox();
    const stop = extra.getByRole('button', { name: 'Stop', exact: true });
    const bottom = await stop.boundingBox();
    assert(
      mark.y >= 0 && mark.y + mark.height < bottom.y && bottom.y + bottom.height <= small.height
    );
    await p.screenshot({ path: join(folder, '07-reading.png') });
    await stop.tap();
    await p.setViewportSize(wide);
    await shot('08-enclosure');
    await tap('Try another path');
    await reply(1, true, true, first, []);
    await tap('End practice');
    assert.deepEqual((await status()).threads[first.id], trail);
    await tap('All letters');
    await tap('Short letters');
    assert.equal(await old(), initial);
    await tap('Close');
    await boot();
    await tap('Long letters');
    const latest = writers.filter((w) => w.stories.length).at(-1);
    await tap(latest.name);
    await shot('09-latest');
    const last = latest.stories.at(-1);
    await p.locator('.ink-pile button').last().tap();
    await reply(1, true, false, last, []);
    await shot('10-newer');
    assert.deepEqual((await status()).threads[first.id], trail);
    console.log('Letters played with no page errors. Saved choices', await status());
  } catch (e) {
    await p.screenshot({ path: join(folder, 'failure.png') });
    console.log((await p.locator('body').innerText()).slice(0, 400), errors);
    throw e;
  }
} finally {
  try {
    await browser?.close();
  } finally {
    await server.close();
  }
}
