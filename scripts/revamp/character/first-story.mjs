import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { key } from '../../../src/revamp/character/profile.js';
import { createServer } from 'vite';
const port = 3189;
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/terrace-first',
  server: { port, host: '127.0.0.1', strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch();
const p = await browser.newPage({
  viewport: { width: 1390, height: 920 },
  hasTouch: true,
  reducedMotion: 'reduce',
});
const errors = [];
p.on('pageerror', (e) => {
  console.log(e.message);
  errors.push(e.message);
});
p.setDefaultTimeout(8000);
const button = (name) => p.getByRole('button', { name }).first();
const tap = (name) => button(name).tap();
const shot = async (id) => {
  await p.screenshot({ path: '/tmp/gogo-world/balcony/' + id + '.png' });
};
try {
  await p.goto('http://127.0.0.1:' + port + '/play/?quiet');
  await tap('Skip');
  await tap(/New game/i);
  await button('Begin').waitFor();
  await p.waitForTimeout(400);
  await shot('starter');
  await tap('My story');
  await tap('Try family clothes');
  await tap('I fetched a rope.');
  await shot('family');
  await p.setViewportSize({ width: 390, height: 844 });
  await shot('little');
  await p.getByLabel('Family', { exact: true }).selectOption('12');
  await tap('I opened the book.');
  await p.locator('.wc').evaluate((el) => (el.scrollTop = 0));
  await shot('arch');
  await tap(/^Fit$/);
  await p.getByLabel('Greeting', { exact: true }).selectOption('14');
  await p.getByLabel('Voice for my replies', { exact: true }).selectOption('1');
  await p.setViewportSize({ width: 320, height: 650 });
  await shot('fit-small');
  await tap('Keep story');
  await shot('ready');
  const bounds = await button('Begin').boundingBox();
  assert(bounds.y >= 0 && bounds.y + bounds.height <= 650 && bounds.x + bounds.width <= 320);
  assert.equal(
    await p.locator('.create-night').evaluate((el) => el.scrollWidth - el.clientWidth),
    0
  );
  await p.getByRole('radio').first().focus();
  assert.equal(await button('My story').getAttribute('aria-pressed'), 'true');
  await button('Begin').focus();
  assert.equal(await p.evaluate((k) => localStorage.getItem(k), key), null);
  await tap('Begin');
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
  const profile = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  assert.equal(profile.reader, 1);
  assert.equal(profile.fit.gesture, 14);
  assert.equal(profile.origin, 12);
  assert.equal(profile.history[12], '1');
  assert.equal(
    await p.evaluate(() => window.__gogoRevamp.scene().player.texture.key),
    'wardrobe-walker'
  );
  await shot('home');
  assert.deepEqual(errors, []);
  console.log('New character reached home with both memories');
} catch (e) {
  await shot('error');
  console.log((await p.locator('body').innerText()).slice(0, 380));
  throw e;
} finally {
  await browser.close();
  await server.close();
}
