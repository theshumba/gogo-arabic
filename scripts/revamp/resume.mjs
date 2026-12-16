import { firefox } from 'playwright';
import assert from 'node:assert/strict';
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(12000);
  await page.goto('http://127.0.0.1:3131/play?skip-title');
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
} finally {
  await browser.close();
}
