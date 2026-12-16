// An earned errand is the only story setup. The player takes all subsequent
// actions through the page, including leaving a draft and using Continue.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world/reading';
await mkdir(out, { recursive: true });
const browser = await firefox.launch();
const issues = [];
try {
  for (const w of [1366, 390, 320]) {
    const phone = w < 500;
    const page = await browser.newPage({
      hasTouch: phone,
      viewport: { width: w, height: w === 320 ? 660 : 840 },
    });
    page.setDefaultTimeout(11500);
    page.on('pageerror', (e) => issues.push(e.message));
    const heard = [];
    page.on('request', (r) => {
      if (r.url().includes('/voices/v4/')) heard.push(r.url());
    });
    const press = async (l) => (phone ? l.first().tap() : l.first().click());
    const click = (n) => press(page.getByRole('button', { name: n, exact: typeof n === 'string' }));
    const saved = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:library-v1')));
    const snap = async (name) => {
      await page.waitForTimeout(680);
      const sizes = await page
        .locator('.rr-sheet')
        .evaluate((el) => [
          el.scrollWidth - el.clientWidth,
          el.getBoundingClientRect().bottom - innerHeight,
        ]);
      assert(
        sizes.every((n) => n <= 1),
        name + ' ' + w + ' ' + sizes
      );
      await page.screenshot({ path: out + '/' + name + '-' + w + '.png' });
    };
    try {
      await page.goto(root + '?quiet&skip-title');
      await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
      await page.evaluate(async () => {
        const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
        const { store } = window.__gogoRevamp;
        for (const k of ['metMum', 'errand', 'basketKnot']) store.dispatch(setOpeningFact(k));
      });
      await page.keyboard.press('Escape');
      await press(page.getByRole('menuitem', { name: 'The reading room' }));
      await snap('shelf');
      await press(page.locator('[data-file=ladder]'));
      await snap('case');
      await click(/Open first/);
      await click(/Next note/);
      await click(/Next note/);
      const ratios = await page.locator('.rr-answers .kt-ar').evaluateAll((lines) => {
        const lum = (c) =>
          c
            .match(/[0-9]+/g)
            .slice(0, 3)
            .map((n) => Number(n) / 255)
            .map((t) => (t <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)))
            .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
        return lines.map((el) => {
          const a = lum(getComputedStyle(el).color);
          const b = lum(getComputedStyle(el.closest('button')).backgroundColor);
          return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        });
      });
      console.log(
        w,
        'answer contrast',
        ratios.map((n) => n.toFixed(2))
      );
      assert(ratios.length === 3 && ratios.every((n) => n >= 4.5));
      await snap('notes');
      await press(page.locator('[data-pick="1"]'));
      await click('Show meanings');
      await press(page.locator('[data-pick="0"]'));
      await click('Word tray');
      await snap('tray');
      await click('Type');
      const box = page.getByRole('textbox', { name: 'Your message' });
      await box.fill('السُّلَّمُ');
      await click('Deliver message');
      await page.getByText(/differs from/).waitFor();
      await click('See example');
      await snap('compare');
      assert(!JSON.stringify(await saved()).includes('السُّلَّمُ'));
      await page.goto(root + '?quiet');
      await click('Skip');
      await click(/Continue/i);
      await page.getByText('Write to Omar').waitFor();
      await click('Type');
      await box.focus();
      await page.keyboard.insertText('حمل');
      await page.keyboard.press('Space');
      await page.keyboard.insertText('رجلان السلم إلى السوق');
      assert.equal(await box.inputValue(), 'حمل رجلان السلم إلى السوق');
      await page.keyboard.press('ArrowLeft');
      assert.equal(await box.evaluate((el) => document.activeElement === el), true);
      await click('Deliver message');
      await page.getByText('Delivered to Omar').waitFor();
      await snap('message');
      await click('Next message');
      await click(/Open first/);
      assert.equal((await saved()).files.ladder.turn, 1);
      assert.equal(await page.evaluate(() => localStorage.getItem('gogo-revamp:sound-off')), null);
      assert.deepEqual(heard, []);
      await click('All papers');
      await click('My record');
      await snap('record');
      console.log(w, 'left mid-composition, reopened, delivered, preserved normal sound setting');
    } catch (e) {
      await page.screenshot({ path: out + '/error-' + w + '.png' });
      throw e;
    } finally {
      await page.close();
    }
  }
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
