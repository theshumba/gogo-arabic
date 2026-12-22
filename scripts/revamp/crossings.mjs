// Simulate earlier learning on one disposable save. Actually walk through each gate in Firefox.
import { firefox } from './silent-firefox.mjs';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { WORLDS, OASIS_AND_LIBRARY } from './worlds.mjs';
import { passTrials } from './trial-fixture.mjs';
const worlds = Object.values(WORLDS);
const batches = [
  OASIS_AND_LIBRARY.slice(0, 7),
  OASIS_AND_LIBRARY.slice(7),
  ...worlds.map((w) => w.trials),
];
const gates = [['caravan-road', 'library-court'], ...worlds.map((w) => w.enter)];
const local = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 820 } });
  const errors = [];
  page.on('pageerror', (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  await page.clock.install();
  await page.goto(local + '/play?skip-title');
  const arrive = async (id) => {
    await page.waitForFunction(
      (id) => {
        const s = window.__gogoRevamp?.scene();
        return s?.place?.id === id && s?.walker && !s.leaving;
      },
      id,
      { timeout: 20000 }
    );
    await page.waitForTimeout(430);
  };
  await arrive('bedroom');
  for (const [i, [from, to]] of gates.entries()) {
    const { x, y } = JSON.parse(
      readFileSync('public/revamp/places/' + from + '/place.json')
    ).doors.find((d) => d.to === to);
    const position = { x, y: y ? y - 1 : 1, dir: y ? 'down' : 'up' };
    await page.evaluate(
      ([placeId, position]) =>
        window.__gogoRevamp.scene().scene.restart({ placeId, position }) && null,
      [from, position]
    );
    await arrive(from);
    const canCross = () =>
      page.evaluate((to) => {
        const scene = window.__gogoRevamp.scene();
        scene.applyFacts();
        return [...scene.doors.values()].some((d) => d.to === to);
      }, to);
    assert.equal(await canCross(), false, 'early road ' + to);
    assert.deepEqual(await passTrials(page, batches[i]), []);
    assert.equal(await canCross(), true, 'closed road ' + to);
    await page.keyboard.down(y ? 'ArrowDown' : 'ArrowUp');
    await page.waitForTimeout(190);
    await page.keyboard.up(y ? 'ArrowDown' : 'ArrowUp');
    await arrive(to);
    console.log(from, 'to', to);
  }
  assert.deepEqual(await passTrials(page, batches.at(-1)), []);
  await page.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('basketKnot'));
  });
  const talk = async (id) => {
    await page.evaluate((id) => {
      const s = window.__gogoRevamp.scene(),
        p = s.people.find((q) => q.id === id).walker.position;
      s.tap(p.x, p.y);
    }, id);
    await page.locator('.tb').waitFor({ timeout: 8000 });
  };
  const press = async () => {
    await page.keyboard.press('Space');
    await page.waitForTimeout(210);
  };
  const choose = async (label) => {
    await page.locator('[data-answer="' + label + '"]').click({ timeout: 5000 });
    await page.waitForTimeout(230);
  };
  const snap = async (name) => page.screenshot({ path: '/tmp/gogo-' + name + '.png' });
  await page.evaluate(
    () => window.__gogoRevamp.scene().scene.restart({ placeId: 'manuscript-hall' }) && null
  );
  await arrive('manuscript-hall');
  await talk('sakina');
  for (let i = 0; i < 15 && !(await page.locator('.choice').count()); i++) await press();
  await snap('sakina');
  await choose('khubz');
  const untilChoice = async () => {
    for (let i = 0; i < 22 && !(await page.locator('.choice').count()); i++) await press();
  };
  await untilChoice();
  await choose('agree');
  await untilChoice();
  await choose('finish');
  await untilChoice();
  await choose('farisBasket');
  await untilChoice();
  await choose('home');
  await arrive('downstairs');
  await talk('umm');
  await untilChoice();
  await choose('sea');
  for (let i = 0; i < 15 && (await page.locator('.tb').count()); i++) await press();
  assert(
    await page.evaluate(() => window.__gogoRevamp.store.getState().opening.facts.heardMumRoad)
  );
  await page.keyboard.press('Escape');
  await page.getByRole('menuitem', { name: 'Work', exact: true }).click({ timeout: 5000 });
  await snap('work');
  await page.getByRole('button', { name: /Cook/ }).click();
  await arrive('souk-bakery');
  await talk('suha');
  await choose('job');
  await snap('order');
  await choose('Fish for a meal');
  assert.equal(
    await page.evaluate(() => window.__gogoRevamp.store.getState().opening.work?.cook || 0),
    0
  );
  await choose('Two pieces of bread');
  await page.waitForTimeout(1250);
  await page.reload();
  await arrive('souk-bakery');
  await talk('suha');
  await choose('job');
  await snap('resume');
  await choose('Two separate pieces');
  await choose('4');
  assert.equal(
    await page.evaluate(() => window.__gogoRevamp.store.getState().opening.work.cook),
    3
  );
  console.log('Home after Sakina, wrong order, reload during work and completion with Suha.');
  await page.evaluate(
    () => window.__gogoRevamp.scene().scene.restart({ placeId: 'manuscript-hall' }) && null
  );
  await arrive('manuscript-hall');
  const finish = async () => {
    for (let i = 0; i < 20 && (await page.locator('.tb').count()); i++) await press();
    await page.locator('.tb').waitFor({ state: 'detached' });
  };
  for (const branch of ['knots', 'stay']) {
    await talk('sakina');
    await untilChoice();
    assert.equal(await page.locator('.choice').first().getAttribute('data-answer'), 'stay');
    await choose(branch);
    await finish();
    await arrive('manuscript-hall');
  }
  await page.evaluate(() => {
    const s = window.__gogoRevamp.scene();
    const square = s.looks.find((q) => q.name === 'the manuscript').squares[0];
    s.tap(...square);
  });
  await page.locator('.tb').waitFor();
  for (let i = 0; i < 10 && !(await page.locator('.tb-trip').count()); i++) await press();
  await page.locator('.tb-trip').filter({hasText:'Read your pages'}).click({ timeout: 6000 });
  await page.locator('[data-slot="palace"]').waitFor();
  assert.equal(await page.locator('[data-slot]').count(), 8);
  await snap('second-visit');
  console.log('Mum’s reply, unforced stay and the eight pages from the manuscript stand.');
  assert.deepEqual(errors, []);
  console.log('All eight pages earned with simulated learning.');
} finally {
  await browser.close();
}
