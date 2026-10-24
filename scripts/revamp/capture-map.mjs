// Stills of the Map and Bag screens, in a muted throwaway Firefox, at laptop and phone size.
// Saves are set through the game's own store (dev only, window.__gogoRevamp): trials are passed the way
// play-world.mjs passes them, then the player is put down in the place the still is about.
// Run with the dev server up:  npx vite --port 3153 --strictPort  then
//   GOGO_BASE_URL=http://localhost:3153 node scripts/revamp/capture-map.mjs
// Writes docs/stills-revamp-screens-map/png/*.png and things.json.
import { firefox } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS, OASIS_AND_LIBRARY } from './worlds.mjs';

const BASE = process.env.GOGO_BASE_URL || 'http://localhost:3153';
const OUT = path.resolve('docs/stills-revamp-screens-map');
fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });
const SIZES = { laptop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
const screens = {};
const problems = [];

const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0', 'media.webspeech.synth.enabled': false, 'media.autoplay.default': 5 } });
const page = await browser.newPage({ viewport: SIZES.laptop });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
await page.clock.install();
await page.goto(`${BASE}/play?skip-title`);
await page.waitForLoadState('networkidle');
await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 30000 });
await page.waitForTimeout(1500);

const facts = (...ids) => page.evaluate(async (list) => {
  const { store } = window.__gogoRevamp;
  const s = await import('/src/store/slices/openingSlice.js');
  if (!store.getState().opening.profile) store.dispatch(s.setOpeningProfile('reader'));
  for (const f of list) store.dispatch(s.setOpeningFact(f));
  return list.filter((f) => !store.getState().opening.facts[f]);
}, ids);

// Pass trials the way a player who learned every word would (same steps as play-world.mjs).
async function passTrials(keys) {
  await page.clock.setSystemTime(await page.evaluate(() => Date.now() + 3 * 3600_000));
  await page.waitForTimeout(200);
  const failed = await page.evaluate(async (ks) => {
    const { store } = window.__gogoRevamp;
    const s = await import('/src/store/slices/openingSlice.js');
    const { NATIVE_TRIALS } = await import('/src/data/oasis/districtTrials.js');
    const ready = ['rememberLibraryEntrance', 'rememberBinders', 'rememberCatalogue', 'rememberScriptSchool', 'rememberObservatory', 'rememberArchives',
      'rememberMarketArrival', 'rememberProvisions', 'rememberMakers', 'rememberExchange', 'rememberEvening', 'rememberCouncil',
      'rememberFarmVillage', 'rememberCanal', 'rememberOrchard', 'rememberAnimalCare', 'rememberFarmWorkshops', 'rememberHarvest',
      'rememberBedouinWelcome', 'rememberBedouinHerds', 'rememberBedouinWeavers', 'rememberBedouinStories', 'rememberBedouinStars', 'rememberBedouinDeparture',
      'rememberMountainArrival', 'rememberMountainHealer', 'rememberMountainHearth', 'rememberMountainWeather', 'rememberMountainShelter', 'rememberMountainPass',
      'rememberCoastalArrival', 'rememberCoastalBoatyard'];
    const withPayload = ['coastalTravel', 'coastalIslets', 'coastalDeliveries', 'coastalVoyage', 'palaceArrival', 'palaceChancery', 'palaceGallery', 'palaceGardens', 'palaceCouncil', 'palaceAudience'];
    if (!store.getState().opening.profile) store.dispatch(s.setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(s.setOpeningFact(f));
    const out = [];
    for (const k of ks) {
      for (const f of ['metKhadija', 'metRashid', 'stop_north', 'stop_east', 'stop_west', 'caravanSurveyed']) store.dispatch(s.setOpeningFact(f));
      for (const a of ready) store.dispatch({ type: `opening/${a}` });
      for (const d of withPayload) store.dispatch(s.rememberCoastalPlayerIntegration(d));
      const T = NATIVE_TRIALS[k], now = Date.now(), t0 = now - 3 * 3600_000;
      for (const id of T.words) {
        const w = store.getState().opening.words[id];
        if (!w?.heardAt) store.dispatch(s.hearOpeningWord({ id, at: t0 }));
        if (!w?.taughtAt) store.dispatch(s.teachOpeningWord({ id, modality: 'read', at: t0, context: 'play' }));
        const mod = store.getState().opening.words[id]?.primary || 'read';
        store.dispatch(s.answerOpeningWord({ id, modality: mod, correct: true, at: now - 60_000, token: `cm-${k}-${id}-${Math.random()}`, context: 'play' }));
      }
      store.dispatch(s.leaveOpeningTrial());
      store.dispatch(s.startOpeningTrial({ at: Date.now(), token: `cmt-${k}-${Math.random()}`, calm: true, words: [...T.words], district: k === 'village' ? undefined : k }));
      for (const id of T.words) store.dispatch(s.answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `cma-${k}-${id}-${Math.random()}`, context: 'trial' }));
      store.dispatch(s.leaveOpeningTrial());
      if (!store.getState().opening.facts[T.fact]) out.push(k);
    }
    return out;
  }, keys);
  if (failed.length) problems.push(`could not pass: ${failed.join(' ')}`);
}

async function standIn(placeId) {
  await page.evaluate((id) => { const sc = window.__gogoRevamp.scene(); sc.scene.restart({ placeId: id, position: null, bus: sc.bus }); }, placeId);
  await page.waitForFunction((id) => window.__gogoRevamp.scene()?.placeId === id && window.__gogoRevamp.scene()?.walker, placeId, { timeout: 15000 });
  await page.waitForTimeout(2600);
}

async function open(label) {
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  const item = page.getByRole('menuitem', { name: new RegExp(`^${label}`) });
  if (!(await item.count())) { problems.push(`no "${label}" in the menu`); await page.keyboard.press('Escape'); return false; }
  await item.click();
  await page.waitForTimeout(700);
  return true;
}

async function close() { await page.keyboard.press('Escape'); await page.waitForTimeout(400); }

async function shot(file, label, note) {
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, 'png', file) });
  screens[file] = { label, squarePx: 16, zoom: 1, camera: [0, 0], things: [{ name: label, kind: 'screen', x: 0, y: 0, w: 0, h: 0, note }] };
  console.log(file);
}

// One screen at both sizes: open it, shoot, resize, reopen, shoot.
async function both(name, label, note, menu, then) {
  for (const [size, viewport] of Object.entries(SIZES)) {
    await page.setViewportSize(viewport);
    await page.waitForTimeout(600);
    if (!(await open(menu))) continue;
    if (then) await then(size);
    await shot(`${name}-${size}.png`, `${label} (${size})`, note);
    await close();
  }
  await page.setViewportSize(SIZES.laptop);
  await page.waitForTimeout(400);
}

const oasis = OASIS_AND_LIBRARY.slice(0, 7), library = OASIS_AND_LIBRARY.slice(7);

// 1. The bag with one thing in it: the bread for Mum.
const missing = await facts('errand', 'bread');
if (missing.length) problems.push(`bread facts not set: ${missing}`);
await standIn('bakery');
await both('bag-01-one-thing', 'Bag with one thing: the bread for Mum', 'opens from the menu once the story first hands over something to carry', 'Bag');

// 2. The map early: the Oasis finished, the Library just reached.
await passTrials(oasis);
await standIn('library-court');
await both('map-01-library-reached', 'Map, early: the Ancient Library just reached', 'the Oasis drawn and all six districts ticked; the Library carries the pin; the six later worlds are quiet shapes', 'Map');

// 3. The bag with three things: the three catalogue copies.
await passTrials(library.slice(0, 2));
const copies = await facts('metDima', 'copy_a', 'copy_b', 'copy_c');
if (copies.length) problems.push(`catalogue facts not set: ${copies}`);
await standIn('catalogue-hall');
await both('bag-02-three-things', 'Bag with three things: the catalogue copies for three readers', 'each with its Arabic word and who it is for', 'Bag');

// 4. The map midway: in the Farmland, two districts done; then the Library's district list.
await passTrials([...library.slice(2), ...WORLDS.market.trials, 'farmVillage', 'canal']);
await standIn('sorting-yard');
await both('map-02-farmland', 'Map, midway: standing in the Farmland orchard', 'four worlds drawn, the Farm Square and Canal Junction ticked, the orchard marked here', 'Map');
await both('map-03-district-list', "Map: the Ancient Library's districts, all finished", 'choosing a reached world shows its six districts and its master scholar', 'Map',
  async () => { await page.getByRole('button', { name: /Ancient Library: show its districts/ }).click(); await page.waitForTimeout(400); });

// 5. The map at the end: in the Royal Palace.
await passTrials([...WORLDS.farm.trials.slice(2), ...WORLDS.camp.trials, ...WORLDS.mountain.trials, ...WORLDS.coast.trials, 'palace_arrival', 'palace_chancery']);
await standIn('gallery-court');
await both('map-04-palace', 'Map, late: standing in the Royal Palace', 'all eight worlds drawn and named; the road from the Oasis to the Palace complete', 'Map');

fs.writeFileSync(path.join(OUT, 'things.json'), JSON.stringify({ screens }, null, 1));
await browser.close();
if (problems.length) { console.log('PROBLEMS\n' + problems.join('\n')); process.exitCode = 1; }
