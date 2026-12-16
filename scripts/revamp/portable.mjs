// Firefox on two disposable devices. Only game-generated files in memory.
import { firefox } from './silent-firefox.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3141/play';
const errors = [];
async function device(phone) {
  const p = await browser.newPage({
    viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 800 },
    hasTouch: phone,
  });
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(12000);
  await p.goto(root);
  const button = (name) => p.getByRole('button', { name }).first();
  const act = async (name) => (phone ? button(name).tap() : button(name).click());
  await act('Skip');
  return { p, act };
}
try {
  const { p, act } = await device(false);
  await act(/New game/i);
  await act(/Begin/);
  await p.waitForFunction(() => localStorage.getItem('gogo-revamp:place'));
  await p.waitForTimeout(450);
  await p.evaluate(async () => {
    if (window.__gogoRevamp) {
      const { store } = window.__gogoRevamp;
      const a = await import('/src/store/slices/openingSlice.js');
      for (const f of ['metMum', 'errand', 'basketKnot', 'promisedLoaf'])
        store.dispatch(a.setOpeningFact(f));
    }
    localStorage.setItem('gogo-revamp:post-v1', '{"village":0}');
    localStorage.setItem('unrelated-device-entry', 'should not be copied');
  });
  await p.keyboard.press('Escape');
  await p.getByRole('menuitem', { name: /Settings/ }).click();
  await act('Journey copies');
  await act('Copy here');
  await p.getByText(/is on the shelf/).waitFor();
  const wait = p.waitForEvent('download');
  await act('Download');
  const file = readFileSync(await (await wait).path());
  assert(!file.toString().includes('should not be copied'));
  await p.screenshot({ path: '/tmp/gogo-save-copy.png' });
  const { p: q, act: tap } = await device(true);
  await tap('Settings');
  await tap('Journey copies');
  const open = (buffer) =>
    q
      .locator('input[type=file]')
      .setInputFiles({ name: 'GoGo.json', mimeType: 'application/json', buffer });
  await open(Buffer.from('{"game":"other"}'));
  await q
    .getByRole('status')
    .getByText(/incomplete|another game/)
    .or(q.getByText(/incomplete|another game/))
    .first()
    .waitFor();
  await open(file);
  await q.screenshot({ path: '/tmp/gogo-save-preview.png' });
  await tap('Use this journey');
  await tap(/Continue/);
  await q.waitForFunction(() => document.querySelector('.revamp-stage canvas'));
  await q.waitForTimeout(800);
  assert.equal(
    await q.evaluate(() => localStorage.getItem('gogo-revamp:post-v1')),
    '{"village":0}'
  );
  await q.reload();
  await tap('Skip');
  if (root.includes('127.0.0.1')) await q.getByText(/set a loaf/).waitFor();
  await tap('Settings');
  await tap('Journey copies');
  await open(file);
  await tap('Use this journey');
  await tap('Settings');
  await tap('Journey copies');
  await q.getByText('Before the last restore').waitFor();
  await q.screenshot({ path: '/tmp/gogo-save-phone.png' });
  assert.deepEqual(errors, []);
  console.log(
    'Local shelf, damaged import, download, second-device restore, reload, earlier copy and phone passed.'
  );
} finally {
  if (errors.length) console.error(errors);
  await browser.close();
}
