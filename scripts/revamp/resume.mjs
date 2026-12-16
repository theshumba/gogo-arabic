import { firefox } from './silent-firefox.mjs';
import assert from 'node:assert/strict';
const local = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(12000);
  await page.goto(local + '/play?skip-title');
  const arrived = () => page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
  await arrived();
  const ids = await page.evaluate(async () => {
    const { store } = window.__gogoRevamp;
    const s = await import('/src/store/slices/openingSlice.js');
    const { DISTRICT } = await import('/src/data/opening/learning.js');
    const words = [...DISTRICT.words],
      at = Date.now() - 7200000;
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(s.setOpeningFact(f));
    for (const id of words) {
      store.dispatch(s.hearOpeningWord({ id, at }));
      store.dispatch(s.teachOpeningWord({ id, at, modality: 'read', context: 'village' }));
      store.dispatch(
        s.answerOpeningWord({
          id,
          at: Date.now() - 60000,
          modality: 'read',
          correct: true,
          token: id,
        })
      );
    }
    store.dispatch(s.startOpeningTrial({ at: Date.now(), words, token: 'trial', calm: true }));
    for (const id of words.slice(0, 3))
      store.dispatch(
        s.answerOpeningTrial({
          id,
          at: Date.now(),
          correct: true,
          assisted: false,
          token: 'trial-' + id,
        })
      );
    return words;
  });
  await page.waitForTimeout(1300);
  await page.reload();
  await arrived();
  await page
    .getByText(/4 \/ 16/)
    .first()
    .waitFor();
  await page.locator('[data-answer="resume"]').click();
  for (const id of ids.slice(3)) {
    const answer = page.locator('[data-answer="' + id + '"]');
    await answer.click();
    await page.waitForTimeout(160);
  }
  const result = await page.evaluate(() => window.__gogoRevamp.store.getState().opening);
  assert.equal(result.trial.status, 'passed');
  assert(result.facts.roadOpen);
  console.log('Reload at 4 of 16. Completed the remaining 13 decisions. Road open.');
  await page.keyboard.press('Space');
  await page.waitForTimeout(200);
  await page.keyboard.press('Space');
  await page.waitForTimeout(400);
  const place = async (id) => {
    await page.waitForFunction(
      (id) => {
        const sc = window.__gogoRevamp.scene();
        return sc?.place?.id === id && sc?.walker && !sc.leaving;
      },
      id,
      { timeout: 20000 }
    );
    await page.waitForTimeout(600);
  };
  const photo = async (name) => page.screenshot({ path: '/tmp/gogo-' + name + '.png' });
  const tap = (x, y) => page.evaluate(([x, y]) => window.__gogoRevamp.scene().tap(x, y), [x, y]);
  await page.evaluate(
    () =>
      window.__gogoRevamp
        .scene()
        .scene.restart({ placeId: 'village-corner', position: { x: 16, y: 1, dir: 'up' } }) && null
  );
  await place('village-corner');
  await tap(16, 0);
  await place('north-road');
  await photo('tracks');
  await tap(13, 0);
  await place('palm-groves');
  await photo('orchard');
  await tap(27, 11);
  await page.waitForFunction(() => window.__gogoRevamp.scene().walker.position.y === 11, null, {
    timeout: 20000,
  });
  await page.waitForTimeout(600);
  await photo('yard');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(550);
  await photo('yard-phone');
  await tap(22, 5);
  await place('omar-hut');
  console.log('Through the village gate and standing stones, over the bridge, into Omar’s hut.');
} finally {
  await browser.close();
}
