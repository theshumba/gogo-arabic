// Give a throwaway reader their eight pages. The game handles the entire book
// interaction and the actual farm and kitchen menus after that.
import { firefox } from './silent-firefox.mjs';
import { notes } from '../../src/revamp/folio/clues.js';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world/folio/open';
await mkdir(out, { recursive: true });
const issues = [];
const browser = await firefox.launch();
try {
  for (const w of process.env.WIDTH ? [Number(process.env.WIDTH)] : [1366, 390, 320, 900]) {
    const phone = w < 500;
    const page = await browser.newPage({
      hasTouch: phone,
      viewport: { width: w, height: w === 320 ? 630 : w === 900 ? 600 : 820 },
      reducedMotion: 'reduce',
    });
    page.setDefaultTimeout(9500);
    page.on('pageerror', (e) => issues.push(e.message));
    page.on('request', (r) => {
      if (r.url().includes('/voices/v4/')) issues.push('sound ' + r.url());
    });
    const tap = (l) => (phone ? l.first().tap() : l.first().click());
    const hit = (name) => tap(page.getByRole('button', { name, exact: typeof name === 'string' }));
    const picture = async (name, area = '.ms-sheet') => {
      await page.waitForTimeout(185);
      await page.screenshot({ path: out + '/' + name + '-' + w + '.png' });
      const box = await page
        .locator(area)
        .first()
        .evaluate((el) => [
          el.scrollWidth - el.clientWidth,
          el.getBoundingClientRect().bottom - innerHeight,
          -el.getBoundingClientRect().top,
        ]);
      assert(
        box.every((n) => n <= 1),
        w + ' ' + name + ' overflow ' + box
      );
    };
    try {
      await page.goto(root + '?quiet&skip-title');
      await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
      await page.evaluate(async (phone) => {
        const { restoreJourney } = await import('/src/store/slices/openingSlice.js');
        const { MANUSCRIPT_PAGES } = await import('/src/revamp/story/manuscript.js');
        const { store } = window.__gogoRevamp;
        const facts = Object.fromEntries(
          [
            'metMum',
            'bread',
            'delivered',
            'errand',
            'basketKnot',
            'farisDated',
            'farisRecited',
            'farisDoor',
            'toldFaris',
            'camelProved',
            'camelFiled',
            'jarStory',
            'jarViaRida',
            'then_jarStory',
            phone ? 'cup' : 'loafLayla',
            ...MANUSCRIPT_PAGES.map((p) => p.fact),
          ].map((k) => [k, true])
        );
        store.dispatch(restoreJourney({ ...store.getState().opening, facts }));
      }, phone);
      await page.keyboard.press('Escape');
      await tap(page.getByRole('menuitem', { name: 'Manuscript' }));
      await picture('book');
      if (phone) await tap(page.locator('[data-slot=oasis]'));
      else await page.keyboard.press('Enter');
      await page.locator('.ms-passage').waitFor();
      if (!phone) await page.keyboard.press('Enter');
      else await hit('Next line');
      assert.match(await page.locator('.ms-passage').innerText(), /السَّلَّةُ/);
      await hit('Meanings');
      await picture('read');
      await hit('Find a detail');
      await tap(page.locator('.ms-choice').filter({ hasText: notes.oasis.others[0][0] }));
      assert.match(await page.locator('.ms-answer').innerText(), /Look once more/);
      await tap(page.locator('.ms-choice').filter({ hasText: notes.oasis.right[0] }));
      await picture('detail');
      assert.match(await page.locator('.ms-answer').innerText(), /right/);
      await hit('Read the whole page');
      const story = await page.locator('.ms-passage').innerText();
      assert(story.includes('water for Mum') === phone, story);
      await picture('full');
      for (const id of Object.keys(notes).slice(1)) {
        await hit(/^Next ·/);
        await page.getByRole('article', { name: notes[id].caption }).waitFor();
        if (id === 'palace') {
          await hit('Meanings');
          await page.getByText('The first door').waitFor();
          await hit('Read the whole page');
          const story = await page.locator('.ms-passage').innerText();
          assert(story.includes('half of the cloth') && !story.includes('the book was late'));
          await picture('last-long');
          await hit('One line at a time');
        }
        await picture(id);
      }
      await page.keyboard.press('Escape');
      await page.locator('.ms-grid').waitFor();
      assert.equal(await page.locator(':focus').getAttribute('data-slot'), 'palace');
      await page.keyboard.press('Escape');
      await page.locator('.ms-sheet').waitFor({ state: 'hidden' });
      console.log(
        w,
        'read and turned eight pages, corrected a detail and returned to the right leaf'
      );
      if (w === 390 || w === 1366) {
        await page.waitForTimeout(320);
        await page.keyboard.press('Escape');
        await tap(page.getByRole('menuitem', { name: 'Homestead' }));
        await hit(/^Plot .*Empty/);
        await page.getByRole('searchbox', { name: 'Search crops and buildings' }).fill('Packman');
        await hit(/^Packman broccoli/);
        await page.getByRole('progressbar', { name: 'Growth' }).waitFor();
        await picture('broccoli', '[role=dialog]');
        await hit('Kitchen');
        const dish = page.getByRole('searchbox', { name: 'Find a dish or ingredient' });
        for (const title of ['Date cooler', 'Wheat loaf']) {
          await dish.fill(title);
          await page.locator('.hs-recipes strong').filter({ hasText: title }).first().waitFor();
          assert.equal(await page.locator('.hs-recipes strong').first().innerText(), title);
        }
        await picture('exact', '[role=dialog]');
        console.log(w, 'planted a new selection and found exact recipes');
      }
    } catch (e) {
      await page.screenshot({ path: out + '/error-' + w + '.png' });
      console.error((await page.locator('body').innerText()).slice(0, 500));
      throw e;
    } finally {
      await page.close();
    }
  }
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
