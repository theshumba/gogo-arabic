// Disposable journey through the real menus. Downstream audio output always muted.
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY } from '../worlds.mjs';
import { canonical } from '../../../src/revamp/study/text.js';
import { deskKey, isInquiry } from '../../../src/revamp/inquiry/progress.js';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['127.0.0.1', 'localhost'].includes(new URL(base).hostname));
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-inquiry';
mkdirSync(dir, { recursive: true });
const browser = await firefox.launch();
const errors = [];
try {
  const desk = { width: 1300, height: 900 },
    phone = { width: 390, height: 798 },
    small = { width: 320, height: 680 };
  const p = await browser.newPage({ hasTouch: true, viewport: desk, reducedMotion: 'reduce' });
  await p.clock.install();
  p.setDefaultTimeout(7000);
  p.on('pageerror', (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  p.on('request', (r) => {
    if (r.url().includes('/voices/')) errors.push('Unexpected audio request');
  });
  const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first(),
    tap = (name) => btn(name).tap();
  const log = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), deskKey);
  async function shot(name) {
    await p.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    });
    await p.screenshot({ path: dir + '/' + name + '.png' });
    assert(await p.locator('.iq-desk').evaluate((s) => s.scrollWidth <= s.clientWidth + 1));
  }
  async function begin() {
    await p.goto(base + '/play?skip-title&quiet', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 40000 });
  }
  try {
    await begin();
    assert.deepEqual(await passTrials(p, OASIS_AND_LIBRARY), []);
    // Only the earlier journey is a fixture. Use an ordinary study record for
    // the word with a mark the learner requested help with.
    const prior = await p.evaluate(async () => {
      const { rows } = await import('/src/revamp/study/shelf.js');
      const { blank, record, saveStudy } = await import('/src/revamp/study/progress.js');
      const flag = rows.find((c) => c.source === 'alam');
      saveStudy(record(blank(), 'read', flag, 1, null, Date.now()));
      return localStorage.getItem('gogo-revamp:learning-v1');
    });
    assert(prior);
    await p.locator('.menu-btn').first().tap();
    await p.getByRole('menuitem', { name: 'The inquiry desk' }).tap();
    await p.locator('.iq-desk').waitFor({ timeout: 17000 });
    await shot('table');
    await tap('Look for the pattern');
    await shot('examples');
    const tasks = await p.evaluate(
      async () => (await import('/src/revamp/inquiry/catalogue.js')).index['PAT-001'].tasks
    );
    await tap(/Change examples/);
    await tap('Show meanings');
    await tap(tasks[0].labels[1]);
    assert.equal((await log()).files['PAT-001'].now, 1);
    await tap(tasks[0].labels[0]);
    await p.setViewportSize(phone);
    await shot('phone');
    for (let i = 1; i < tasks.length; i++) {
      const t = tasks[i];
      if (i === 3) {
        await tap('Ask for a clue');
        await begin();
        await p.locator('.iq-desk').waitFor({ timeout: 17000 });
        console.log('resumed', await log());
      }
      if (t.kind === 'post') {
        await tap('Open the note');
        await shot('reply');
        await tap(t.labels[0]);
      } else if (t.kind === 'sort') {
        await p
          .getByText(t.ar, { exact: true })
          .first()
          .waitFor({ timeout: 2500 })
          .catch(async () =>
            assert((await p.locator('.iq-work .kt-ar').first().textContent()) === t.ar)
          );
        await tap(t.labels[t.answer]);
      } else {
        if (t.n === 1) {
          await p.setViewportSize(small);
          await shot('tray');
          for (const w of canonical(t.ar).split(' ')) {
            const word = p.locator('.rr-chip:enabled').filter({ hasText: w }).first();
            await word.tap();
          }
        } else {
          if (t.n === 2) {
            await p.setViewportSize(desk);
            await tap('Type');
          }
          const editor = p.getByRole('textbox', { name: 'Write the line' });
          if (t.n === 2) {
            await editor.fill('نَجْلِسُ');
            await tap('Check the line');
            await p.locator('.rr-mistake').waitFor();
          }
          await editor.fill(t.ar);
          if (t.n === 3) await shot('pen');
        }
        await tap('Check the line');
      }
      assert.equal((await log()).files['PAT-001'].marks.length, i + 1);
    }
    const result = await log();
    assert(isInquiry(result));
    await shot('done');
    await tap(/Try the tricky parts/);
    await tap(tasks[0].labels[0]);
    await p.keyboard.press('Escape');
    assert.deepEqual(await log(), result);
    await tap('Read the class book');
    await p.keyboard.press('Escape');
    await btn('Read again').waitFor();
    const letter = p.locator('[data-letter="PAT-010"]');
    await letter.waitFor();
    await p.setViewportSize(small);
    await shot('corner');
    const search = p.getByRole('searchbox');
    await search.fill('PAT-023');
    assert(!(await letter.count()));
    await search.clear();
    await letter.locator('button').tap();
    assert.equal(await p.evaluate(() => localStorage.getItem('gogo-revamp:learning-v1')), prior);
    await p.setViewportSize(phone);
    const t = await p.evaluate(
      async () => (await import('/src/revamp/inquiry/catalogue.js')).index['PAT-010'].tasks
    );
    await tap(t[0].labels[0]);
    const visible = p.locator('.iq-work .kt-ar').last();
    assert.equal(await visible.textContent(), t[1].cover);
    await shot('covered');
    await tap('Uncover the marks');
    assert.equal(await visible.textContent(), t[1].ar);
    await tap(t[1].labels[t[1].answer]);
    assert.equal((await log()).files['PAT-010'].marks, '02');
    await tap('All patterns');
    assert(!(await letter.count()));
    assert.equal(await p.evaluate(() => localStorage.getItem('gogo-revamp:learning-v1')), prior);
    assert.deepEqual(errors, []);
    console.log('Pattern completed', result.files);
  } catch (e) {
    await p.screenshot({ path: dir + '/failure.png' });
    console.log(
      await p
        .locator('body')
        .innerText()
        .then((s) => s.slice(-330))
    );
    throw e;
  }
} finally {
  await browser.close();
}
