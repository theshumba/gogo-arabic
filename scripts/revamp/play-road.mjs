// Play the end of the opening in a muted, throwaway Firefox: pass the trial, watch the village
// change, walk through the north gate, talk to Omar at the stones and try the road beyond.
// Run with the dev server up:  npx vite --port 3131  then  node scripts/revamp/play-road.mjs
// Screens go to docs/stills-revamp/png/play-road-*.png.
import { firefox } from './silent-firefox.mjs';
import path from 'node:path';

const BASE = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const OUT = path.resolve(process.env.GOGO_SHOTS || 'docs/stills-revamp/png');
const problems = [];
const shot = (page, name) => page.screenshot({ path: path.join(OUT, `play-road-${name}.png`) });
const wait = (page, ms) => page.waitForTimeout(ms);

const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0', 'media.webspeech.synth.enabled': false, 'media.autoplay.default': 5 } });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
await page.goto(`${BASE}/play?skip-title`);
// The dev server may reload the page once while it prepares modules: let it settle first.
await page.waitForLoadState('networkidle');
await wait(page, 4000);
await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 20000 });

// Pass the Oasis trial through the same store the game uses.
const passed = await page.evaluate(async () => {
  // The game's own store (a module imported here could be a second copy after a live reload).
  const { store } = window.__gogoRevamp;
  const s = await import('/src/store/slices/openingSlice.js');
  const { DISTRICT } = await import('/src/data/opening/learning.js');
  const now = Date.now(), t0 = now - 3600_000;
  store.dispatch(s.setOpeningProfile('beginner'));
  for (const f of ['errand', 'bread', 'delivered']) store.dispatch(s.setOpeningFact(f));
  for (const id of DISTRICT.words) {
    store.dispatch(s.hearOpeningWord({ id, at: t0 }));
    store.dispatch(s.teachOpeningWord({ id, modality: 'listen', at: t0, context: 'play' }));
    store.dispatch(s.answerOpeningWord({ id, modality: 'listen', correct: true, at: t0 + 60_000, token: `p-${id}`, context: 'play' }));
  }
  store.dispatch(s.startOpeningTrial({ at: now, token: 'play-trial', calm: true, words: [...DISTRICT.words] }));
  for (const id of DISTRICT.words) store.dispatch(s.answerOpeningTrial({ id, correct: true, assisted: false, at: now + 1000, token: `pt-${id}`, context: 'trial' }));
  return store.getState().opening.facts.roadOpen === true;
});
if (!passed) problems.push('the trial did not open the road');

// Into the village, just below the north gate.
await page.evaluate(() => { const sc = window.__gogoRevamp.scene(); sc.scene.restart({ placeId: 'village-corner', position: { x: 16, y: 2, dir: 'up' }, bus: sc.bus }); });
await page.waitForFunction(() => window.__gogoRevamp.scene()?.placeId === 'village-corner' && window.__gogoRevamp.scene()?.walker, null, { timeout: 10000 });
await wait(page, 2600);
const village = await page.evaluate(() => {
  const sc = window.__gogoRevamp.scene();
  return { omar: sc.people.some((p) => p.id === 'omar'), gateOpen: !sc.solid.has('16,0'), doors: [...sc.doors.values()].map((d) => d.to) };
});
if (village.omar) problems.push('Omar is still in the village after the trial');
if (!village.gateOpen) problems.push('the north gate is still solid');
if (!village.doors.includes('north-road')) problems.push('no door to the road north');
await shot(page, '1-village-gate-open');

// Walk up through the gate.
for (let i = 0; i < 3; i += 1) { await page.keyboard.down('ArrowUp'); await wait(page, 200); await page.keyboard.up('ArrowUp'); await wait(page, 350); }
await page.waitForFunction(() => window.__gogoRevamp.scene()?.placeId === 'north-road' && window.__gogoRevamp.scene()?.walker, null, { timeout: 8000 })
  .catch(() => problems.push('walking up through the gate did not reach the road north'));
await wait(page, 2600);
await shot(page, '2-arriving');

// Tap Omar: walk to him, face him and talk.
await page.evaluate(() => window.__gogoRevamp.scene().tap(17, 7));
await page.waitForSelector('.revamp .tb', { timeout: 20000 }).catch(() => problems.push('tapping Omar did not start a conversation'));
await wait(page, 1500);
await shot(page, '3-omar');
for (let i = 0; i < 30 && await page.$('.revamp .tb, .revamp .choices'); i += 1) {
  const choice = await page.$('.revamp .choice');
  if (choice) await choice.click(); else await page.keyboard.press('Space');
  await wait(page, 700);
}
const metOmar = await page.evaluate(async () => window.__gogoRevamp.store.getState().opening.facts.metOmarOnRoad);
if (!metOmar) problems.push("Omar's welcome did not finish");

const talkThrough = async () => {
  for (let i = 0; i < 30 && await page.$('.revamp .tb, .revamp .choices'); i += 1) {
    const choice = await page.$('.revamp .choice');
    if (choice) await choice.click(); else await page.keyboard.press('Space');
    await wait(page, 700);
  }
};
const facts = () => page.evaluate(async () => window.__gogoRevamp.store.getState().opening.facts);

// The dropped bag: look at it, then give it back to Hassan at the rest stop.
await page.evaluate(() => window.__gogoRevamp.scene().tap(11, 19));
await page.waitForSelector('.revamp .tb', { timeout: 25000 }).catch(() => problems.push('the dropped bag said nothing'));
await wait(page, 1000);
await shot(page, '4a-bag');
await talkThrough();
await wait(page, 600);
if (!(await facts()).foundBag) problems.push('picking up the bag did not count');
if (await page.evaluate(() => window.__gogoRevamp.scene().looks.some((l) => l.name === 'dropped bag'))) problems.push('the bag is still on the road');
await page.evaluate(() => window.__gogoRevamp.scene().tap(5, 18));
await page.waitForSelector('.revamp .tb', { timeout: 25000 }).catch(() => problems.push('Hassan did not answer'));
await wait(page, 1000);
await shot(page, '4b-hassan');
await talkThrough();
if (!(await facts()).returnedBag) problems.push('giving the bag back did not count');

// Walk on through the stones to where the road leaves.
await page.evaluate(() => window.__gogoRevamp.scene().tap(12, 0));
await page.waitForSelector('.revamp .tb', { timeout: 25000 }).catch(() => problems.push('the road beyond the stones gave no message'));
await wait(page, 1200);
await shot(page, '5-road-beyond');
const text = await page.$eval('.revamp .tb', (el) => el.textContent).catch(() => '');
if (!/palm groves/.test(text)) problems.push(`unexpected message beyond the stones: ${text.slice(0, 120)}`);

// The same spot on a phone held upright.
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
await phone.goto(`${BASE}/play?skip-title`);
await phone.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 20000 });
await phone.evaluate(() => { const sc = window.__gogoRevamp.scene(); sc.scene.restart({ placeId: 'north-road', position: { x: 13, y: 9, dir: 'up' }, bus: sc.bus }); });
await phone.waitForTimeout(3000);
await phone.screenshot({ path: path.join(OUT, 'play-road-6-phone.png') });

await browser.close();
console.log(problems.length ? `PROBLEMS:\n${problems.join('\n')}` : 'road north plays through: trial, open gate, Omar, the way on');
process.exit(problems.length ? 1 : 0);
