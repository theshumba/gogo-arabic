// New Firefox profiles. Exercise settings, four independent skills, a failed request and resumption.
import { firefox } from './silent-firefox.mjs';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch({
  firefoxUserPrefs: {
    'media.volume_scale': '0.0',
    'media.navigator.streams.fake': true,
    'media.navigator.permission.disabled': true,
  },
});
const errors = [];
try {
  for (const phone of [false, true]) {
    const p = await browser.newPage({
      viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 800 },
      hasTouch: phone,
    });
    p.setDefaultTimeout(15000);
    p.on('pageerror', (e) => errors.push(e.message));
    const tap = async (l) => (phone ? l.first().tap() : l.first().click());
    const btn = async (name) =>
      tap(p.getByRole('button', { name, exact: typeof name === 'string' }));
    const capture = async (id) => {
      await p.waitForTimeout(350);
      await p.screenshot({ path: out + '/desk-' + id + (phone ? '-phone' : '-wide') + '.png' });
    };
    const save = () =>
      p.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:learning-v1')));
    const open = async () => {
      await p.keyboard.press('Escape');
      await tap(p.getByRole('menuitem', { name: 'The long table' }));
      await p.getByText('This morning', { exact: true }).waitFor();
    };
    const fits = async () =>
      assert(
        await p.evaluate(() =>
          [...document.querySelectorAll('.study-sheet')].every(
            (el) => el.scrollWidth <= el.clientWidth + 2
          )
        )
      );
    try {
      await p.goto(root);
      await btn(/Skip/);
      await btn(/New game/i);
      await capture('begin');
      await btn('My Arabic');
      await p.getByLabel('Reading', { exact: true }).selectOption('2');
      await p.getByLabel('Listening', { exact: true }).selectOption('0');
      await p.getByLabel('My starting point').selectOption('3');
      await p.getByLabel('My book').selectOption('1');
      await p.getByLabel('Last chapter I reached').fill('7');
      await p.getByLabel('New words in the story').selectOption('listen');
      await capture('help');
      await fits();
      await btn('Use these choices');
      await btn(/Begin/);
      await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
      assert.deepEqual(
        await p.evaluate(() => [
          window.__gogoRevamp.store.getState().opening.profile,
          JSON.parse(localStorage.getItem('gogo-revamp:placement-v1')).chapter,
        ]),
        ['reader', 7]
      );
      await open();
      await capture('open');
      await fits();
      await btn(/^Reading/);
      await btn('bread');
      await p.getByText(/Matched without help/).waitFor();
      await btn('Keep this page');
      await btn('Put away');
      await btn(/^Listening/);
      await btn('Listen');
      await btn('bread');
      await p.getByText(/Matched without help/).waitFor();
      let progress = await save();
      assert(
        Object.values(progress.samples).some((v) => v[1] > 0),
        'no sampled voice'
      );
      await btn('Put away');
      await btn(/^Writing/);
      await fits();
      for (const c of 'خبز') await btn(c);
      await capture('keys');
      await btn('Compare');
      await p.getByText(/vowel marks/).waitFor();
      await btn('Put away');
      await btn(/^Speaking/);
      if (!phone) {
        await btn('Record my reply');
        await p.getByText('Stop recording').waitFor();
        await p.waitForTimeout(480);
        await btn('Stop recording');
        await p.locator('.own-voice audio').waitFor();
      }
      await btn('I tried aloud');
      await p.getByText(/Self-reported speaking practice/).waitFor();
      assert.equal(await p.locator('audio').count(), 0);
      await btn('Put away');
      await btn('My pages');
      await capture('progress');
      await fits();
      assert.equal(Object.keys((await save()).seen).length, 4);
      await btn('Shelves');
      await p.getByLabel('Collection').selectOption('Camp');
      await p.getByLabel('Book', { exact: true }).selectOption('bedouin_departure');
      await capture('shelf');
      await fits();
      await btn('Try a sample');
      await btn('Try reading');
      await p.locator('.study-answers button').first().click();
      await btn('Next');
      await p.reload();
      await btn(/Skip/);
      await btn(/Continue/);
      await btn('Carry on');
      assert.equal((await save()).attempt.history.length, 1);
      await btn('Put away');
      await btn('Back to game');
      await p.route('**/assets/voices/v4/**', (r) => r.abort());
      await open();
      await btn('Shelves');
      await p.getByLabel('Collection').selectOption('Oasis');
      await p.getByLabel('Book', { exact: true }).selectOption('greetings');
      await btn('This morning');
      await btn(/^Listening/);
      await btn('Listen');
      await p.getByText(/Recording unavailable/).waitFor();
      await capture('missing');
      await p.locator('.study-answers button').first().click();
      await btn('Put away');
      await btn('Back to game');
      console.log(
        phone ? 'Touch' : 'Desktop',
        'starting point, reading, listening, keyboard, self-report, sample reload and missing take passed.'
      );
    } catch (e) {
      console.error((await p.locator('body').innerText()).slice(-1200));
      await capture('error');
      throw e;
    } finally {
      await p.close();
    }
  }
  assert.deepEqual(errors, []);
} finally {
  if (errors.length) console.log(errors);
  await browser.close();
}
