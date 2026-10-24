// Capture the manuscript book (1, 4 and 8 pages), your journey and the page-earned moment for Stillroom,
// at laptop and phone size, in a muted throwaway Firefox. Saves are set up through the game's own store
// the way play-world.mjs passes trials; the first page is earned for real, by answering Nabil's whole
// challenge with taps, so the still shows the page arriving before his closing line.
// Run with the dev server up:  npx vite --port 3131  then
//   GOGO_BASE_URL=http://127.0.0.1:3131 node scripts/revamp/capture-manuscript.mjs
// Writes docs/stills-revamp-screens-manuscript/png/*.png and things.json.
import { firefox } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS, OASIS_AND_LIBRARY, READY, READY_WITH_PAYLOAD } from './worlds.mjs';

const BASE = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const OUT = path.resolve('docs/stills-revamp-screens-manuscript');
const SIZES = { laptop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });

const screens = {};
const problems = [];
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0', 'media.webspeech.synth.enabled': false, 'media.autoplay.default': 5 } });
const page = await browser.newPage({ viewport: SIZES.laptop });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
await page.clock.install();
await page.goto(`${BASE}/play?skip-title`);
await page.waitForLoadState('networkidle');
await page.waitForTimeout(3000);
await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 30000 });
const WORDS = await page.evaluate(async () => {
  const { WORDS: W } = await import('/src/data/opening/learning.js');
  return Object.fromEntries(Object.entries(W).map(([k, v]) => [k, { ar: v.ar, en: v.en }]));
});
const scene = (fn, arg) => page.evaluate(([f, a]) => new Function('sc', 'a', `return (${f})(sc, a)`)(window.__gogoRevamp.scene(), a), [fn.toString(), arg]);

// Words heard, taught and answered well three hours ago, as a player who learned them would have.
// With `pass`, each trial is then taken and passed through the store (play-world.mjs passTrials).
async function learnAndPass(keys, pass = true) {
  await page.clock.setSystemTime(await page.evaluate(() => Date.now() + 3 * 3600_000));
  await page.waitForTimeout(300);
  return page.evaluate(async ([ks, ready, withPayload, doPass]) => {
    const { store } = window.__gogoRevamp;
    const s = await import('/src/store/slices/openingSlice.js');
    const { NATIVE_TRIALS } = await import('/src/data/oasis/districtTrials.js');
    if (!store.getState().opening.profile) store.dispatch(s.setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(s.setOpeningFact(f));
    const failed = [];
    for (const k of ks) {
      for (const f of ['metKhadija', 'metRashid', 'stop_north', 'stop_east', 'stop_west', 'caravanSurveyed']) store.dispatch(s.setOpeningFact(f));
      for (const a of Object.values(ready)) store.dispatch({ type: `opening/${a}` });
      for (const d of withPayload) store.dispatch(s.rememberCoastalPlayerIntegration(d));
      const T = NATIVE_TRIALS[k], now = Date.now(), t0 = now - 3 * 3600_000;
      for (const id of T.words) {
        const w = store.getState().opening.words[id];
        if (!w?.heardAt) store.dispatch(s.hearOpeningWord({ id, at: t0 }));
        if (!w?.taughtAt) store.dispatch(s.teachOpeningWord({ id, modality: 'read', at: t0, context: 'capture' }));
        const mod = store.getState().opening.words[id]?.primary || 'read';
        store.dispatch(s.answerOpeningWord({ id, modality: mod, correct: true, at: now - 60_000, token: `cm-${k}-${id}-${Math.random()}`, context: 'capture' }));
      }
      if (!doPass) continue;
      store.dispatch(s.leaveOpeningTrial());
      store.dispatch(s.startOpeningTrial({ at: Date.now(), token: `cmt-${k}-${Math.random()}`, calm: true, words: [...T.words], district: k === 'village' ? undefined : k }));
      for (const id of T.words) store.dispatch(s.answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `cma-${k}-${id}-${Math.random()}`, context: 'trial' }));
      if (!store.getState().opening.facts[T.fact]) failed.push(k);
    }
    return failed;
  }, [keys, READY, READY_WITH_PAYLOAD, pass]);
}

async function goTo(placeId) {
  await scene((sc, id) => sc.scene.restart({ placeId: id, position: null, bus: sc.bus }), placeId);
  await page.waitForFunction((t) => window.__gogoRevamp.scene()?.placeId === t && window.__gogoRevamp.scene()?.walker, placeId, { timeout: 15000 });
  await page.waitForTimeout(1200);
}
async function tapPerson(id) {
  const at = await scene((sc, pid) => { const p = sc.people.find((q) => q.id === pid); return p && [p.walker.position.x, p.walker.position.y]; }, id);
  if (!at) { problems.push(`${id} is not here`); return false; }
  await scene((sc, a) => sc.tap(a[0], a[1]), at);
  return page.waitForSelector('.revamp .tb', { timeout: 20000 }).then(() => true, () => false);
}
const boxText = () => page.$eval('.revamp .tb', (el) => el.innerText).catch(() => '');

// Answer a challenge the way a player who knows every word does: the word for the picture, calm mode.
async function answerUntilPage() {
  for (let i = 0; i < 400; i += 1) {
    if (await page.$('.revamp .ms-earned')) return true;
    const choices = await page.$$('.revamp .choice');
    if (!choices.length) {
      if (!(await page.$('.revamp .tb'))) return false;
      await page.keyboard.press('Space'); await page.waitForTimeout(200); continue;
    }
    const texts = (await Promise.all(choices.map((c) => c.innerText()))).map((t) => t.trim());
    const pic = await page.$eval('.revamp .tb-picture', (img) => img.getAttribute('src')).catch(() => null);
    const id = pic?.match(/word-([A-Za-z0-9_]+)\.png/)?.[1];
    let pick = id && WORDS[id] ? texts.findIndex((t) => t === WORDS[id].ar) : -1;
    if (pick < 0 && id && WORDS[id]) pick = texts.findIndex((t) => t.includes(WORDS[id].ar));
    if (pick < 0) pick = texts.findIndex((t) => /no timer/i.test(t));
    if (pick < 0) { problems.push(`could not answer: ${texts.join(' | ')}`); return false; }
    await choices[pick].click();
    await page.waitForTimeout(160);
  }
  return false;
}

async function shoot(file, label, note) {
  for (const [size, viewport] of Object.entries(SIZES)) {
    await page.setViewportSize(viewport);
    await page.waitForTimeout(700);
    const name = `${file}-${size}.png`;
    await page.screenshot({ path: path.join(OUT, 'png', name) });
    screens[name] = { label: `${label} (${size} ${viewport.width}x${viewport.height})`, squarePx: 16, zoom: 1, camera: [0, 0],
      things: [{ name: label, kind: 'screen', x: 0, y: 0, w: 0, h: 0, note }] };
  }
  await page.setViewportSize(SIZES.laptop);
  await page.waitForTimeout(500);
}
async function openPanel(label) {
  await page.keyboard.press('Escape');
  await page.waitForSelector('.revamp [role=menu]', { timeout: 8000 });
  await page.getByRole('menuitem', { name: new RegExp(`^${label}`) }).click();
  await page.waitForTimeout(600);
}
async function closePanel() { await page.keyboard.press('Escape'); await page.waitForTimeout(500); }

// ------------------------------------------------------------------ the first page, earned with taps
const oasis = OASIS_AND_LIBRARY.slice(0, OASIS_AND_LIBRARY.indexOf('oasisMaster'));
let failed = await learnAndPass(oasis);
failed.push(...await learnAndPass(['oasisMaster'], false));
if (failed.length) problems.push(`could not set up: ${failed.join(' ')}`);
await goTo('caravan-road');
if (await tapPerson('nabil')) {
  const asked = await boxText();
  if (!/challenge/i.test(asked)) problems.push(`Nabil did not offer his challenge: ${asked.slice(0, 120)}`);
  if (await answerUntilPage()) {
    await page.waitForTimeout(1400);
    await shoot('page-earned', 'Manuscript page earned: the page arrives before the master\'s closing line', 'Nabil\'s Oasis page, earned by answering his whole challenge with taps; page-turn sound only');
    for (let i = 0; i < 4 && (await page.$('.revamp .ms-earned')); i += 1) { await page.keyboard.press('Space'); await page.waitForTimeout(300); }
    await page.waitForTimeout(1800);
    const closing = await boxText();
    if (!/manuscript page is yours/.test(closing)) problems.push(`after the page Nabil said: ${closing.slice(0, 120)}`);
    else console.log(`after the page, Nabil: ${closing.replace(/\s+/g, ' ').slice(0, 90)}`);
    while (await page.$('.revamp .tb')) { await page.keyboard.press('Space'); await page.waitForTimeout(250); }
  } else problems.push('the page never arrived after Nabil\'s challenge');
}
await page.waitForTimeout(600);
await openPanel('Manuscript');
await shoot('book-1-page', 'Manuscript book with one page', 'the Oasis page earned; the Library slot shows its world because its road is open; the rest say not yet');
await closePanel();

// ------------------------------------------------------------------ four pages, a page read again, your journey
const before = (world) => Object.keys(WORLDS).slice(0, Object.keys(WORLDS).indexOf(world)).flatMap((k) => WORLDS[k].trials);
failed = await learnAndPass([...OASIS_AND_LIBRARY.slice(OASIS_AND_LIBRARY.indexOf('oasisMaster') + 1), ...before('camp')]);
if (failed.length) problems.push(`could not pass: ${failed.join(' ')}`);
await openPanel('Manuscript');
await shoot('book-4-pages', 'Manuscript book with four pages', 'Oasis, Library, Marketplace and Farmland earned; the Camp is open; four quiet slots');
await page.locator('.ms-slot.earned').nth(3).click();
await page.waitForTimeout(500);
await shoot('book-reread', 'An earned page read again from the book', 'the same sheet the player saw arrive, with the road it opens');
await closePanel(); await closePanel();
await openPanel('Your journey');
await shoot('journey', 'Your journey: profile and progress from the save', 'reader profile; words heard and learned, trials, pages and the next step are all counted from the save');
await closePanel();

// ------------------------------------------------------------------ all eight
failed = await learnAndPass(['camp', 'mountain', 'coast', 'palace'].flatMap((k) => WORLDS[k].trials));
if (failed.length) problems.push(`could not pass: ${failed.join(' ')}`);
await openPanel('Manuscript');
await shoot('book-8-pages', 'Manuscript book with all eight pages', 'the whole manuscript; Sakina\'s words at the foot');
await closePanel();

fs.writeFileSync(path.join(OUT, 'things.json'), `${JSON.stringify({ screens }, null, 1)}\n`);
await browser.close();
console.log(Object.keys(screens).join('\n'));
if (problems.length) { console.log(`PROBLEMS:\n${problems.join('\n')}`); process.exit(1); }
