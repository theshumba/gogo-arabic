// Complete an earlier case using its real actions on a disposable save, then
// try the two different notes a person can bring down to the port.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { index } from '../../../src/revamp/reading/catalogue.js';
import { restoreLog, act, mainCount } from '../../../src/revamp/reading/log.js';
import { noteFor, correspondence } from '../../../src/revamp/reading/correspondents.js';
const to = process.argv.find((arg) => arg.startsWith('--case='))?.slice(7) || 'hatAgain';
const later = index.get(to);
const study = process.argv.includes('--study');
const dest = process.env.GOGO_SHOTS || '/tmp/gogo-world/road-notes';
mkdirSync(dest, { recursive: true });
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play/';
const browser = await firefox.launch();
const failures = [];
try {
  for (const [size, answer] of [
    [390, 0],
    [1280, 1],
    [320, 1],
  ]) {
    const page = await browser.newPage({
      hasTouch: size < 500,
      viewport: { width: size, height: size === 320 ? 690 : 820 },
    });
    const press = async (l) => (size < 500 ? l.tap() : l.click());
    const btn = (name) =>
      press(page.getByRole('button', { name, exact: typeof name === 'string' }).first());
    const snap = async (tag) => {
      await page.waitForTimeout(550);
      const bounds = await page
        .locator('.rr-sheet')
        .evaluate((q) => [
          q.scrollWidth - q.clientWidth,
          ...Array.from(q.querySelectorAll('.kt-ar')).map((e) => e.scrollWidth - e.clientWidth),
        ]);
      assert(Math.max(...bounds) < 2, 'overflow ' + tag + ' ' + bounds);
      await page.screenshot({ path: dest + '/' + tag + '-' + size + '.png' });
    };
    page.setDefaultTimeout(9600);
    page.on('pageerror', (e) => failures.push(e.message));
    page.on('request', (r) => {
      if (r.url().includes('/voices/')) failures.push(r.url());
    });
    let log = restoreLog();
    const book = index.get(correspondence.get(to).from),
      id = book.id;
    for (let t = 0; t < mainCount(book); t++) {
      const l = book.letters[t];
      for (const i of l.lines.keys()) log = act(log, id, t, 'open', i);
      log = act(log, id, t, 'reply', 0);
      log = act(log, id, t, 'draft');
      log = act(log, id, t, 'send', { mode: 'type', answer: l.report.ar });
      log = act(log, id, t, 'next');
    }
    log = act(log, id, mainCount(book), 'choose', answer);
    const facts = {
      errand: true,
      metMum: true,
      basketKnot: true,
      mountainArrivalReady: true,
      coastalArrivalReady: true,
      palaceArrivalReady: true,
      boundManuscript: true,
    };
    const lead = noteFor(to, log, facts);
    try {
      await page.goto(root + '?quiet&skip-title', {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      });
      await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, {
        timeout: 65000,
      });
      await page.evaluate(
        async ({ log, facts }) => {
          const { restoreJourney } = await import('/src/store/slices/openingSlice.js');
          const { store } = window.__gogoRevamp;
          const o = store.getState().opening;
          store.dispatch(restoreJourney({ ...o, facts: { ...o.facts, ...facts } }));
          localStorage.setItem('gogo-revamp:library-v1', JSON.stringify(log));
        },
        { log, facts }
      );
      await page.keyboard.press('Escape');
      await press(page.getByRole('menuitem', { name: 'The reading room' }));
      await page.getByRole('searchbox', { name: 'Find a case' }).fill(later.title);
      await press(page.locator('[data-file=' + to + ']'));
      await page.locator('.rr-file p').first().waitFor();
      if (study) {
        // Hide the live instance when recreating the earlier brief on the same build.
        await page.locator('.rr-file [data-postscript]').evaluateAll((rows) =>
          rows.forEach((row) => {
            row.style.display = 'none';
          })
        );
        await snap('original');
        await page.evaluate(async (lead) => {
          const { mount } = await import('/scripts/revamp/reading/study.jsx');
          mount(lead);
        }, lead);
      }
      await snap('brief');
      await btn(new RegExp('Read a note from ' + lead.person));
      await btn('Show meanings');
      await page.locator('[data-recall="2"]').scrollIntoViewIfNeeded();
      await snap('note');
      await press(page.locator('[data-recall="2"]'));
      await page.locator('.rr-mistake').waitFor();
      await press(page.locator('[data-recall="' + answer + '"]'));
      await page.getByText(lead.clue, { exact: true }).waitFor();
      await snap('solved');
      assert.deepEqual(
        await page.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:library-v1'))),
        log
      );
      await btn(/Open first/);
      assert.equal(await page.locator('[data-postscript]').count(), study ? 1 : 0);
      if (!study) {
        await page.reload({ waitUntil: 'domcontentloaded' });
        await page.locator('.rr-file').waitFor();
        await page.getByText(later.title).waitFor();
        await btn(/Next note/);
        await page.locator('[data-pick="0"]').waitFor();
      }
      console.log(size, lead.line.en, 'ok');
    } catch (e) {
      await page.screenshot({ path: dest + '/issue.png' });
      console.error(failures);
      throw e;
    } finally {
      await page.close();
    }
  }
  assert.deepEqual(failures, []);
} finally {
  await browser.close();
}
