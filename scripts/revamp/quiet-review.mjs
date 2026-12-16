// Verify the player can change from listening to reading without gaining listening credit.
import { firefox } from 'playwright';
import assert from 'node:assert/strict';
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(10000);
  await page.goto('http://127.0.0.1:3131/play?skip-title');
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const { store } = window.__gogoRevamp;
    const { hearOpeningWord, teachOpeningWord } = await import('/src/store/slices/openingSlice.js');
    for (const id of ['mawdi', 'ghurub', 'taqwim']) {
      const at = Date.now() - (id === 'mawdi' ? 300000 : 120000);
      store.dispatch(hearOpeningWord({ id, at }));
      store.dispatch(teachOpeningWord({ id, at, modality: 'listen', context: 'coast' }));
    }
  });
  await page.keyboard.press('Escape');
  await page.getByRole('menuitem', { name: /Review/ }).click();
  await page
    .getByText(/Recording unavailable/)
    .first()
    .waitFor();
  const ar = await page.locator('.tb-note bdi').innerText();
  const key = await page.evaluate(async (ar) => {
    const { WORDS } = await import('/src/data/opening/learning.js');
    return ['mawdi', 'taqwim'].find((id) => WORDS[id].ar === ar);
  }, ar);
  assert(key);
  await page.screenshot({ path: '/tmp/gogo-missing-prompt.png' });
  await page.locator('[data-answer="' + key + '"]').click();
  await page.waitForTimeout(300);
  const w = await page.evaluate(
    (id) => window.__gogoRevamp.store.getState().opening.words[id],
    key
  );
  assert.equal(w.primary, 'read');
  assert.equal(w.modalities.listen.independent, 0);
  assert.equal(w.modalities.read.independent, 1);
  const src = await page.evaluate(async () => {
    const { playWord } = await import('/src/revamp/shell/sound.js');
    const { WORDS } = await import('/src/data/opening/learning.js');
    const Audio = window.Audio;
    let file = null;
    window.Audio = class extends Audio {
      constructor(...args) {
        super(...args);
        this.addEventListener('playing', () => (file = this.currentSrc));
      }
    };
    const ok = await playWord('ghurub', WORDS.ghurub.ar);
    return ok && file;
  });
  assert.match(src, /mountain-pass-ghurub\.wav/);
  assert.deepEqual(errors, []);
  console.log(
    'Missing clip and image, separate reading credit and district voice playback passed.'
  );
} finally {
  await browser.close();
}
