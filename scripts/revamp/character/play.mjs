// Run against the local dev preview. No external services or real user data.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const out = process.env.GOGO_CHARACTER_PROOF || '/tmp/gogo-wardrobe-dec/play';
const key = 'gogo-revamp:character-v1';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 920 }, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(20000);
  await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  const shot = async (n) => {
    await p.screenshot({ path: path.join(out, n + '.png') });
    const width = await p.locator('.wc').evaluate((e) => e.scrollWidth - e.clientWidth);
    assert.equal(width, 0, 'Horizontal overflow in ' + n);
  };
  const tap = (n) =>
    p
      .getByRole('button', { name: n, exact: typeof n === 'string' })
      .first()
      .tap();
  const change = (n, v) => p.getByRole('combobox', { name: n }).first().selectOption(String(v));
  const open = async () => {
    await p.keyboard.press('Escape');
    await p.getByRole('menuitem', { name: 'Wardrobe' }).tap();
    await p.locator('.wc').waitFor();
  };
  const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  const costume = async (name) => {
    await p.locator('.wc').waitFor({ state: 'hidden' });
    await p.waitForFunction(
      (name) => window.__gogoRevamp.scene().player.texture.key === name,
      name
    );
    const scene = await p.evaluate(() => {
      const s = window.__gogoRevamp.scene();
      return {
        frame: s.player.frame.name,
        npcs: s.people.map((person) => person.sprite.texture.key),
      };
    });
    assert(scene.npcs.every((n) => n === 'cast'));
    return scene;
  };
  await open();
  await p.evaluate(() => document.fonts.ready);
  await shot('outfit');
  await tap('Twilight');
  await change(/Baggage/, 2);
  await tap('Colours');
  await tap('Mulberry');
  await shot('colour');
  await tap('Fit');
  await p.getByRole('slider', { name: 'Height' }).press('ArrowLeft');
  await change(/Greeting/, 2);
  await shot('fit');
  await tap('Origins');
  await change('Community', 19);
  await tap('Aids');
  await change(/Headband/, 4);
  await change(/Setting/, 2);
  await tap(/^Arms/);
  await change('Wrist', 8);
  await shot('gear');
  await tap('Rail');
  await tap('Save set 2');
  await shot('rail');
  assert.equal((await state()).enabled, false);
  await tap('Wear and greet');
  console.log('Applied custom look', await costume('wardrobe-walker'));
  const first = await state();
  assert.equal(first.fit.height, 1);
  assert.equal(first.fit.body, 6);
  assert.equal(first.fit.gesture, 2);
  assert.equal(first.origin, 19);
  assert.equal(first.kit[1], 8);
  await p.screenshot({ path: path.join(out, 'world.png') });
  await p.keyboard.press('ArrowLeft');
  await p.setViewportSize({ width: 390, height: 844 });
  await open();
  await shot('small-outfit');
  await tap('Colours');
  await shot('small-colours');
  await tap('Fit');
  await shot('small-fit');
  await tap('Origins');
  await shot('small-origins');
  await tap('Aids');
  await shot('small-aids');
  await tap('Deliveries');
  await change('Customer', 8);
  await tap('Start delivery');
  await shot('small-delivery');
  await tap(/Hint|Free hint/);
  for (let i = 0; i < 3; i++) {
    await tap(/Guide me/);
    await tap('Pick up');
    if (await p.getByText('Return to the centre mat', { exact: true }).count()) {
      await tap(/Guide me/);
      await tap('Deliver order');
    }
  }
  await p.getByText('Delivered', { exact: true }).waitFor();
  await shot('small-result');
  assert((await state()).scores[8] > 0);
  console.log('Completed delivery', (await state()).scores[8]);
  await tap('Back to wardrobe');
  await tap('Rail');
  await shot('small-rail');
  await tap('Return to starter look');
  console.log('Restored starter', await costume('cast'));
  assert.equal((await state()).enabled, false);
  await open();
  await tap('Lagoon');
  await tap('Close');
  await tap('Discard changes');
  await costume('cast');
  assert.equal((await state()).fit.body, 6);
  assert.deepEqual(errors, []);
  console.log('Wardrobe and delivery complete');
} finally {
  await browser.close();
}
