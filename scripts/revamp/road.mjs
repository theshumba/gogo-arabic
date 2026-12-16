// Earlier trials and long walks between districts are seeded. Every question,
// on-foot approach, slip, clue, correction and decision uses the playable game.
import { firefox } from './silent-firefox.mjs';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-world/road';
await mkdir(dir, { recursive: true });
const browser = await firefox.launch();
const problems = [];
try {
  for (const width of [1366, 390, 320]) {
    const phone = width < 500;
    const page = await browser.newPage({
      viewport: { width, height: width === 320 ? 660 : 840 },
      hasTouch: phone,
      reducedMotion: 'reduce',
    });
    page.setDefaultTimeout(16000);
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('request', (r) => {
      if (r.url().includes('/voices/')) problems.push(r.url());
    });
    const sc = (fn, arg) =>
      page.evaluate(
        ([fn, value]) =>
          new Function('s', 'v', 'return (' + fn + ')(s,v)')(window.__gogoRevamp.scene(), value),
        [fn.toString(), arg]
      );
    const facts = () => page.evaluate(() => window.__gogoRevamp.store.getState().opening.facts);
    const arrive = async (place) => {
      if ((await sc((s) => s.place.id)) !== place)
        await sc((s, p) => s.scene.restart({ placeId: p }) && null, place);
      await page.waitForFunction((id) => {
        const s = window.__gogoRevamp.scene();
        return s.place?.id === id && s.walker && !s.leaving && !s.frozen;
      }, place);
      await page.waitForTimeout(380);
    };
    const box = page.locator('.revamp .tb').first();
    const begin = async (place, who) => {
      await arrive(place);
      await sc((s, x) => {
        const p = s.people.find((a) => a.id === x)?.walker?.position;
        const square = s.looks.find((a) => a.name === x)?.squares[0];
        if (!p && !square) throw Error(x + ' is missing');
        s.tap(...(p ? [p.x, p.y] : square));
      }, who);
      await box.waitFor();
    };
    const pic = async (name) => {
      await page.waitForTimeout(850);
      const n = await box.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const buttons = Array.from(el.querySelectorAll('button:not([hidden])')).map((x) =>
          x.getBoundingClientRect()
        );
        return [
          r.top,
          innerHeight - r.bottom,
          el.clientWidth - el.scrollWidth,
          ...buttons.map((b) =>
            Math.min(b.left, innerWidth - b.right, b.top, innerHeight - b.bottom)
          ),
        ];
      });
      await page.screenshot({ path: dir + '/' + name + '-' + width + '.png' });
      assert(
        n.every((v) => v >= -1),
        name + ' ' + width + ' bounds ' + n
      );
    };
    const press = async () => {
      if (phone) await box.tap({ position: { x: 14, y: 22 } });
      else await page.keyboard.press('Space');
      await page.waitForTimeout(120);
    };
    const run = async (...actions) => {
      for (const action of actions) {
        if (action.startsWith('@')) {
          await pic(action.slice(1));
          continue;
        }
        if (action.startsWith('=')) {
          for (let i = 0; i < 24 && !(await box.innerText()).includes(action.slice(1)); i++) {
            assert.equal(await box.locator('.choice').count(), 0, action);
            await press();
          }
          assert((await box.innerText()).includes(action.slice(1)), action);
          continue;
        }
        for (let i = 0; i < 32 && !(await page.locator('.choice').count()); i++) {
          if (!(await box.isVisible())) break;
          await press();
        }
        if (action === 'end') {
          assert.equal(
            await page.locator('.choice').count(),
            0,
            await page.locator('body').innerText()
          );
          await box.waitFor({ state: 'hidden' });
          continue;
        }
        const button = page.locator('[data-answer="' + action + '"]');
        assert.equal(
          await button.count(),
          1,
          action + ' ' + (await page.locator('body').innerText())
        );
        if (phone) await button.tap();
        else await button.click();
        await page.waitForTimeout(175);
      }
    };
    try {
      await page.goto(root + '?skip-title&quiet');
      await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
      await page.evaluate(async (phone) => {
        const { store } = window.__gogoRevamp;
        const { restoreJourney } = await import('/src/store/slices/openingSlice.js');
        const story = store.getState().opening;
        const facts = {
          errand: true,
          metMum: true,
          bread: true,
          basketKnot: true,
          delivered: true,
          cataloguePassed: true,
          mountainMasterPassed: true,
          royalMasterPassed: true,
          ...(phone ? { cup: true, loafShared: true } : { loafLayla: true, sawLoaf: true }),
        };
        store.dispatch(restoreJourney({ ...story, facts }));
        localStorage.setItem(
          'gogo-revamp:journal-v1',
          JSON.stringify({ version: 1, records: { 'MKT-1': { step: 2, pick: phone ? 2 : 1 } } })
        );
      }, phone);
      await begin('catalogue-hall', 'reader-a');
      await run('mark', '@marks', 'sentences', '@grammar', 'camel');
      if (phone) {
        await run('reverse', 'cover', 'camel', 'borrower', 'together', 'end');
      } else {
        await run('visit', 'end');
        await begin('catalogue-hall', 'basil');
        await run('agree', 'end');
        await begin('catalogue-hall', 'reader-a');
        await run('mark', 'camel', 'basil', 'together', 'end');
      }
      await begin('library-court', 'huda');
      await run('end');
      assert((await facts()).camelWaiting);
      await begin('bedroom', 'bookshelf');
      await run('=all along', '@book', 'end');
      assert((await facts()).camelShelf);
      await begin('library-court', 'huda');
      await run('house', '@home', 'mine', 'end');
      assert((await facts()).camelFiled);
      await begin('hani-home', 'lubaba');
      await run(
        'paper',
        phone ? 'Munawar' : 'Rida',
        '@note',
        'fact',
        'unsure',
        '=tucks it under',
        '@cloth',
        'cloth',
        'mother',
        'end'
      );
      assert((await facts()).jarMother);
      await begin('palace-gate', 'faris');
      const first = phone ? 'maa' : 'khubz';
      await run(
        first,
        'questions',
        phone ? 'empty' : 'loaf',
        first,
        '@gate',
        phone ? 'share' : 'chase',
        'end'
      );
      assert((await facts()).toldFaris);
      await begin('palace-scholar-room', 'rashida');
      await run('listen', '=السَّلَّةُ', '@account', 'finish', '@title', 'farisDoor', 'end');
      assert((await facts()).farisDoor);
      console.log(width, 'filed the book, handed over the parcel, told Faris and chose a title');
    } catch (e) {
      await page.screenshot({ path: dir + '/error-' + width + '.png' });
      console.error(width, (await page.locator('body').innerText()).slice(0, 480));
      throw e;
    } finally {
      await page.close();
    }
  }
  assert.deepEqual(problems, []);
} finally {
  await browser.close();
}
