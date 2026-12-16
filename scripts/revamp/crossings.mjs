// Simulate earlier learning on one disposable save. Actually walk through each gate in Firefox.
import { firefox } from 'playwright';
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
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 820 } });
  const errors = [];
  page.on('pageerror', (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  await page.clock.install();
  await page.goto('http://127.0.0.1:3131/play?skip-title');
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
  assert.deepEqual(errors, []);
  console.log('All eight pages earned with simulated learning.');
} finally {
  await browser.close();
}
