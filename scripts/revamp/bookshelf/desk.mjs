// The local development server and a fresh, silent save.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { bookshelfKey } from '../../../src/revamp/bookshelf/progress.js';
import { titleById, openVolume } from '../../../src/revamp/bookshelf/volumes.js';

const book = await openVolume(titleById.get('SHE-7-17'));
const folder = process.env.GOGO_SHELF_PROOF || '/tmp/gogo-shelf-dec/desk';
mkdirSync(folder, { recursive: true });
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 780 }, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(9000);
  await p.addInitScript(
    ({ k, id, count }) => {
      localStorage.setItem('gogo-revamp:sound-off', '1');
      localStorage.setItem(
        'gogo-revamp:settings',
        JSON.stringify({ reducedMotion: true, largeText: true })
      );
      localStorage.setItem(k, JSON.stringify({ last: id, marks: { [id]: [count, 1, 0, 0] } }));
    },
    { k: bookshelfKey, id: book.id, count: book.pages.length }
  );
  await p.goto((process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131') + '/play/?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 45000,
  });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 65000 });
  await p.evaluate(async () => {
    const { restoreJourney } = await import('/src/store/slices/openingSlice.js');
    const { store } = window.__gogoRevamp,
      o = store.getState().opening;
    store.dispatch(
      restoreJourney({
        ...o,
        facts: {
          ...o.facts,
          errand: true,
          metMum: true,
          boundManuscript: true,
          heardMumRoad: true,
          roadOpen: true,
        },
      })
    );
  });
  const panel = p.locator('.ls-frame');
  const button = (name) => panel.getByRole('button', { name, exact: true }).first();
  const shot = async (name) => {
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: join(folder, name + '.png') });
    assert(await panel.evaluate((f) => f.scrollWidth <= f.clientWidth + 1));
  };
  await p.getByRole('button', { name: 'Menu', exact: true }).tap();
  await p.getByRole('menuitem', { name: 'The long shelf', exact: true }).tap();
  await button('All books').tap();
  await panel.getByRole('searchbox').fill(book.title);
  await panel.locator('.ls-grid button').first().tap();
  await button('Put page nine under the lamp').tap();
  await button('Window').tap();
  await button('Tilt the book').tap();
  const down = async () => {
    await panel.evaluate((f) => {
      f.scrollTop = f.scrollHeight;
    });
    await p.waitForTimeout(120);
  };
  await down();
  if (process.env.GOGO_DESK_CSS) {
    await shot('before');
    await p.addStyleTag({ content: readFileSync(process.env.GOGO_DESK_CSS, 'utf8') });
  }
  for (const [width, height] of [
    [1280, 780],
    [768, 680],
    [1920, 1080],
    [320, 680],
  ]) {
    await p.setViewportSize({ width, height });
    await down();
    await shot('desk-' + width);
    if (width > 740)
      assert(
        await panel.evaluate((f) => {
          const art = f.querySelector('aside canvas').getBoundingClientRect();
          const bar = f.querySelector('header').getBoundingClientRect();
          return (
            art.top >= bar.bottom - 1 &&
            art.bottom <= f.getBoundingClientRect().bottom &&
            bar.top > 0
          );
        }),
        'book and header stay within the screen at ' + width
      );
  }
  await p.setViewportSize({ width: 1280, height: 780 });
  await button('Read again').tap();
  await button('Word help').tap();
  await down();
  await shot('terms');
  const last = panel.locator('aside .ls-bank p').last();
  assert(
    await last.evaluate(
      (el) =>
        el.getBoundingClientRect().bottom <= el.closest('.ls-frame').getBoundingClientRect().bottom
    )
  );
  await button('Word help').tap();
  await button('Read continuously').tap();
  await down();
  await shot('continuous');
  await button('Close').tap();
  await panel.waitFor({ state: 'hidden' });
  assert.deepEqual(errors, []);
  console.log('Desk, glossary and continuous reading fit. Close returns to the room.');
} finally {
  await browser.close();
}
