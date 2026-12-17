// A real case, with no made-up reading result and no change to a player's library.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { mkdir } from 'node:fs/promises';
import { folded, trayOf } from '../../../src/revamp/study/slips/paper.js';
import { ladder } from '../../../src/revamp/reading/cases/ladder.js';
const out = '/tmp/gogo-world/reading-lamp/';
await mkdir(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: out + 'vite',
  server: { host: '127.0.0.1', port: 3198, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch(),
  errors = [];
const p = await browser.newPage({ hasTouch: true, viewport: { width: 1370, height: 870 } });
p.setDefaultTimeout(6000);
const origin = 'http://127.0.0.1:3198';
await p.route('**/*', (r) =>
  new URL(r.request().url()).origin === origin && r.request().resourceType() !== 'media'
    ? r.continue()
    : r.abort()
);
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 220));
});
const guide = p.locator('dialog.sl-lamp[open]');
const click = (n) =>
  p
    .getByRole('button', { name: n, exact: typeof n === 'string' })
    .first()
    .tap();
const act = (n) => guide.getByRole('button', { name: n, exact: true }).first().tap();
async function shot(key) {
  const metrics = await guide.evaluate((el) => {
    for (const a of el.getAnimations({ subtree: true })) a.finish();
    const r = el.getBoundingClientRect();
    return [
      el.scrollWidth - el.clientWidth,
      r.right - window.innerWidth,
      r.bottom - window.innerHeight,
      -r.left,
      -r.top,
    ];
  });
  await p.screenshot({ path: out + key + '.png' });
  assert.ok(
    metrics.every((n) => n < 2),
    key + ' overflow ' + metrics
  );
}
try {
  await p.goto(origin + '/play/?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
  await p.evaluate(async () => {
    const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
  });
  await p.locator('.menu-btn').tap();
  await p.getByRole('menuitem', { name: 'The reading room' }).tap();
  await p.locator('[data-file=ladder]').tap();
  await click(/Open first/);
  await click('Read in steps');
  await guide.waitFor();
  await p.evaluate(() => document.fonts.ready);
  await shot('letters');
  await act('Whole meaning');
  await act('Short lines');
  await guide.locator('.sl-words button').nth(3).tap();
  await shot('meaning');
  await p.keyboard.press('Escape');
  await guide.waitFor({ state: 'hidden' });
  assert.equal(await p.locator('.rr-sheet').count(), 1);
  await p.setViewportSize({ width: 320, height: 658 });
  await click('Read in steps');
  await shot('narrow');
  await act('From memory');
  await act('Cover my line');
  const plan = trayOf(folded(ladder.letters[0].lines[0])[0]);
  await guide
    .locator('.sl-tray button')
    .nth(plan.tray.findIndex((n) => n !== plan.slots[0]))
    .tap();
  await shot('wrong');
  await act('Take one back');
  const ids = plan.tray.slice();
  for (const word of plan.slots) {
    const i = ids.indexOf(word);
    ids[i] = null;
    await guide.locator('.sl-tray button').nth(i).tap();
  }
  await guide.getByText(/back in their places/).waitFor();
  await shot('done');
  await act('Back to my place');
  await click(/Next note/);
  await click('Read in steps');
  await guide.locator('.sl-top button').first().press('ArrowRight');
  await p.keyboard.press('Enter');
  assert.equal(
    await guide
      .getByRole('button', { name: 'Short lines', exact: true })
      .getAttribute('aria-pressed'),
    'true'
  );
  await p.keyboard.press('Escape');
  await click(/Next note/);
  assert.ok((await p.locator('.rr-answers [data-pick]').count()) > 1);
  assert.deepEqual(errors, []);
  console.log('The ladder, desktop and touch, repair and return, all three approaches');
} catch (e) {
  console.log(errors, (await p.locator('body').innerText()).slice(-400));
  await p.screenshot({ path: out + 'failed.png' });
  throw e;
} finally {
  await browser.close();
  await server.close();
}
