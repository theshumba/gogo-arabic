// Use a fresh local save. Earlier trials are fixtures. The board, invitation,
// first rule, slip decisions, typed answers and returns use the game's controls.
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY } from '../worlds.mjs';
import { lessons } from '../../../src/revamp/inquiry/catalogue.js';
import { deskKey, isInquiry } from '../../../src/revamp/inquiry/progress.js';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const args = process.argv.slice(2);
const selected = lessons.filter((l) => !args.length || args.includes(l.id));
assert(selected.length);
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(root).hostname));
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-inquiry';
mkdirSync(dir, { recursive: true });
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 828 } });
  const errors = [];
  p.setDefaultTimeout(8500);
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('request', (r) => {
    if (r.url().includes('/voices/')) errors.push('voice in quiet mode');
  });
  await p.clock.install();
  await p.addInitScript(() => {
    localStorage.setItem(
      'gogo-revamp:settings',
      JSON.stringify({ reducedMotion: true, largeText: true })
    );
    window.pad = {
      connected: true,
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', { value: () => [window.pad] });
  });
  const press = async (id) => {
    // A newly opened menu deliberately ignores buttons held on entry.
    // Allow at least one full neutral frame before, during and after input.
    const frames = () =>
      p.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)))
          )
      );
    await frames();
    for (const state of [true, false]) {
      await p.evaluate(
        ([i, on]) => {
          window.pad.buttons[i].pressed = on;
        },
        [id, state]
      );
      await frames();
    }
  };
  const shot = async (name) => p.screenshot({ path: dir + '/' + name + '.png' });
  const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  try {
    await p.goto(root + '/play?quiet&skip-title', { timeout: 60000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    assert.deepEqual(await passTrials(p, OASIS_AND_LIBRARY), []);
    await p.waitForFunction(() => !window.__gogoRevamp.scene().frozen);
    await p.evaluate(() => {
      window.__gogoRevamp.scene().scene.restart({ placeId: 'script-court' });
    });
    await p.waitForFunction(() => {
      const s = window.__gogoRevamp.scene();
      return s?.place?.id === 'script-court' && s.walker && !s.leaving && !s.frozen;
    });
    await p.waitForTimeout(500);
    await p.evaluate(() => {
      const s = window.__gogoRevamp.scene();
      s.tap(...s.looks.find((o) => o.name === 'lesson board').squares[0]);
    });
    await p.locator('.tb').waitFor({ timeout: 35000 });
    for (let i = 0; i < 6 && !(await p.locator('.tb-trip').count()); i++) {
      await p.keyboard.press('Space');
      await p.waitForTimeout(200);
    }
    const invite = p.locator('.tb-trip');
    await invite.waitFor();
    await shot('invitation');
    assert.match(await invite.innerText(), /Tasnim/);
    await invite.tap();
    const panel = p.locator('.iq-desk');
    await panel.waitFor();
    await btn('All patterns').waitFor();
    await press(1);
    await p.getByRole('searchbox').waitFor();
    console.log('Real lesson board, controller return.');
    for (const l of selected) {
      await p.getByRole('searchbox').fill(l.id);
      await p.locator('[data-pattern="' + l.id + '"] button').tap();
      await panel.locator('h2').waitFor();
      const manual = selected[0] === l;
      for (const [i, t] of l.tasks.entries()) {
        if (t.kind === 'post') await btn('Open the note').tap();
        if (l.id === 'PAT-120' && t.kind !== 'ink') {
          const view = panel.locator('.iq-task .kt-ar').first();
          const letters = await view.innerText();
          assert.doesNotMatch(letters, /[\u064b-\u0652\u0670]/u);
          if (t.cover) assert.equal(letters, t.cover);
          assert(await btn('Uncover the marks').isVisible());
          if (t.kind === 'post') await shot('bare-note');
        }
        if (t.kind === 'ink') {
          if (t.n === 1 && (await btn('Type').getAttribute('aria-pressed')) !== 'true')
            await btn('Type').tap();
          const text = p.locator('.iq-work textarea');
          await text.fill(t.ar);
          if (manual) await text.press('Control+Enter');
          else await btn('Check the line').click();
        } else {
          if (t.kind === 'sort' && t.n === 2 && ['PAT-047', 'PAT-048'].includes(l.id)) {
            const icons = p.locator('.iq-picture');
            assert.equal(await icons.count(), t.labels.length);
            const rendered = await icons.evaluateAll((cs) => cs.map((c) => c.toDataURL()));
            assert.equal(new Set(rendered).size, t.labels.length);
            await p.locator('.rr-answers').scrollIntoViewIfNeeded();
            await shot(l.id + '-choices');
          }
          const option = btn(t.labels[t.answer]);
          if (manual && i === 0) {
            await option.focus();
            await press(0);
          } else if (manual && i === 1) {
            await option.focus();
            await p.keyboard.press('Enter');
          } else await option.click();
        }
        const good = await p.evaluate(
          ([key, id, n]) => {
            const panel = document.querySelector('.iq-desk');
            const file = JSON.parse(localStorage.getItem(key))?.files[id];
            return file?.marks.length === n && panel.scrollWidth <= panel.clientWidth + 1;
          },
          [deskKey, l.id, i + 1]
        );
        assert(good, l.id + ' ' + t.kind + ' ' + i);
      }
      const board =
        l.id === 'PAT-080'
          ? 'Read the harbour board'
          : l.id === 'PAT-089'
            ? 'Read the six questions'
            : 'See your sorted slips';
      await btn(board).tap();
      const count = l.id === 'PAT-080' ? 5 : l.id === 'PAT-089' ? 6 : l.sort.length;
      assert.equal(await p.locator('[data-filed]').count(), count);
      if (count < l.sort.length) {
        await p.locator('.iq-sorted').scrollIntoViewIfNeeded();
        await shot(l.id + '-sorted');
      }
      assert(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
      await btn('All patterns').tap();
      console.log(l.id, l.tasks.length);
    }
    const log = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), deskKey);
    assert(isInquiry(log));
    for (const l of selected) assert.equal(log.files[l.id].marks, '0'.repeat(l.tasks.length));
    await shot('all-solved');
    if (selected.some((l) => l.id === 'PAT-120')) {
      await p.getByRole('searchbox').fill('PAT-120');
      await p.locator('[data-pattern="PAT-120"] button').tap();
      await btn('Try it all again').tap();
      const final = selected.find((l) => l.id === 'PAT-120');
      for (const [n, t] of final.tasks.entries()) {
        if (t.kind === 'post') await btn('Open the note').tap();
        if (t.kind === 'ink') {
          if (n === 9 && (await btn('Type').getAttribute('aria-pressed')) !== 'true')
            await btn('Type').tap();
          await p.locator('.iq-work textarea').fill(t.ar);
          await btn('Check the line').tap();
        } else {
          await btn('Uncover the marks').tap();
          const marked = await panel.locator('.iq-task .kt-ar').first().innerText();
          assert.match(marked, /[\u064b-\u0652\u0670]/u);
          if (t.ar) assert.equal(marked, t.ar);
          if (t.kind === 'post') await shot('restored-note');
          await btn(t.labels[t.answer]).tap();
        }
      }
      await btn('Try it all again').waitFor();
      assert.deepEqual(await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), deskKey), log);
    }
    assert.deepEqual(errors, []);
  } catch (e) {
    await shot('walk-failure');
    console.log(errors, (await p.locator('body').innerText()).slice(-400));
    throw e;
  }
} finally {
  await browser.close();
}
