// Play one later world the way a player does, with taps and choices only, in a muted throwaway Firefox.
// Everything before the world is passed through the game's own store (the opening play-through covers
// those), then: walk in from the last world, do every errand by tapping people and things and walking
// through doors, pass each trial, take the master's challenge, then visit every place in the world and
// tap every person and every thing to look at. Anything that cannot be reached or says nothing is a problem.
// Run with the dev server up:  npx vite --port 3131  then  node scripts/revamp/play-world.mjs mountain
import { firefox } from 'playwright';
import path from 'node:path';
import { WORLDS, OASIS_AND_LIBRARY, READY, READY_WITH_PAYLOAD } from './worlds.mjs';

const BASE = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const OUT = path.resolve('docs/stills-revamp/png');
const name = process.argv[2];
const world = WORLDS[name];
if (!world?.errands) { console.log(`usage: node scripts/revamp/play-world.mjs <${Object.keys(WORLDS).filter((k) => WORLDS[k].errands).join('|')}>`); process.exit(2); }
const order = Object.keys(WORLDS);
const before = [...OASIS_AND_LIBRARY, ...order.slice(0, order.indexOf(name)).flatMap((k) => WORLDS[k].trials)];

const problems = [], notes = [];
let retries = 0;
const log = (...a) => console.log(...a);
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0', 'media.webspeech.synth.enabled': false, 'media.autoplay.default': 5 } });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
await page.clock.install();
await page.goto(`${BASE}/play?skip-title`);
await page.waitForLoadState('networkidle');
await page.waitForTimeout(4000);
await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 30000 });

const scene = (fn, arg) => page.evaluate(([f, a]) => new Function('sc', 'a', `return (${f})(sc, a)`)(window.__gogoRevamp.scene(), a), [fn.toString(), arg]);
const state = () => page.evaluate(() => window.__gogoRevamp.store.getState().opening);
const placeId = () => scene((sc) => sc.placeId);
const WORDS = await page.evaluate(async () => {
  const { WORDS: W } = await import('/src/data/opening/learning.js');
  return Object.fromEntries(Object.entries(W).map(([k, v]) => [k, { ar: v.ar, en: v.en }]));
});

// Pass trials the way a player who learned every word would: heard, taught, answered, then the trial.
async function passTrials(keys) {
  await page.clock.setSystemTime(await page.evaluate(() => Date.now() + 3 * 3600_000));
  await page.waitForTimeout(300);
  return page.evaluate(async ([ks, ready, withPayload]) => {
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
        if (!w?.taughtAt) store.dispatch(s.teachOpeningWord({ id, modality: 'read', at: t0, context: 'play' }));
        const mod = store.getState().opening.words[id]?.primary || 'read';
        store.dispatch(s.answerOpeningWord({ id, modality: mod, correct: true, at: now - 60_000, token: `pw-${k}-${id}-${Math.random()}`, context: 'play' }));
      }
      store.dispatch(s.leaveOpeningTrial());
      store.dispatch(s.startOpeningTrial({ at: Date.now(), token: `pwt-${k}-${Math.random()}`, calm: true, words: [...T.words], district: k === 'village' ? undefined : k }));
      for (const id of T.words) store.dispatch(s.answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `pwa-${k}-${id}-${Math.random()}`, context: 'trial' }));
      if (!store.getState().opening.facts[T.fact]) failed.push(k);
    }
    return failed;
  }, [keys, READY, READY_WITH_PAYLOAD]);
}

// Answer whatever the text box asks: the right word for a picture, or try each reply until it moves on.
async function answer() {
  const tried = {};
  for (let i = 0; i < 700; i += 1) {
    const welcome = await page.$('.revamp .welcome .btn');
    if (welcome) { await welcome.click(); await page.waitForTimeout(300); continue; }
    if (!(await page.$('.revamp .tb'))) return;
    const choices = await page.$$('.revamp .choice');
    if (!choices.length) { await page.keyboard.press('Space'); await page.waitForTimeout(240); continue; }
    const texts = await Promise.all(choices.map((c) => c.innerText()));
    const pic = await page.$eval('.revamp .tb-picture', (img) => img.getAttribute('src')).catch(() => null);
    const id = pic?.match(/word-([A-Za-z0-9_]+)\.png/)?.[1];
    let pick = id && WORDS[id] ? texts.findIndex((t) => t.includes(WORDS[id].ar) || t.trim() === WORDS[id].en) : -1;
    if (pick < 0) pick = texts.findIndex((t) => /no timer/i.test(t));
    if (pick < 0) {
      // A reply: a wrong one is answered and the same question comes back, so try the next option each time it does.
      const asked = await page.$eval('.revamp .tb', (el) => el.innerText).catch(() => '');
      pick = (tried[asked] = (tried[asked] ?? -1) + 1) % choices.length;
    }
    await choices[pick].click();
    await page.waitForTimeout(350);
  }
  problems.push(`a conversation never ended in ${await placeId()}`);
}

async function tapAndAnswer(x, y, what) {
  await scene((sc, a) => sc.tap(a[0], a[1]), [x, y]);
  let opened = await page.waitForSelector('.revamp .tb', { timeout: 12000 }).then(() => true, () => false);
  if (!opened) { retries += 1; await scene((sc, a) => sc.tap(a[0], a[1]), [x, y]); opened = await page.waitForSelector('.revamp .tb', { timeout: 25000 }).then(() => true, () => false); }
  if (!opened) {
    const st = await scene((sc) => JSON.stringify({ pos: sc.walker.position, frozen: sc.frozen, place: sc.placeId }));
    problems.push(`nothing happened at ${what} (${x},${y}) ${st}`); return '';
  }
  await page.waitForTimeout(1800);
  const first = await page.$eval('.revamp .tb', (el) => el.innerText).catch(() => '');
  await answer();
  await page.waitForTimeout(350);
  return first;
}
async function talk(id) {
  // People who wander may have moved by the time the player arrives: a player just taps them again.
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const at = await scene((sc, pid) => { const p = sc.people.find((q) => q.id === pid); return p && [p.walker.position.x, p.walker.position.y]; }, id);
    if (!at) { problems.push(`${id} is not in ${await placeId()}`); return ''; }
    if (attempt === 4) return tapAndAnswer(at[0], at[1], id);
    await scene((sc, a) => sc.tap(a[0], a[1]), at);
    if (await page.waitForSelector('.revamp .tb', { timeout: 9000 }).then(() => true, () => false)) {
      await page.waitForTimeout(1800);
      const first = await page.$eval('.revamp .tb', (el) => el.innerText).catch(() => '');
      await answer();
      await page.waitForTimeout(350);
      return first;
    }
    retries += 1;
  }
  return '';
}
async function look(thing) {
  const sq = await scene((sc, n) => {
    const l = sc.looks.find((q) => q.name === n);
    if (!l) return null;
    const own = l.squares.filter(([x, y]) => sc.looks.find((q) => q.squares.some(([a, b]) => a === x && b === y)) === l);
    const near = ([x, y]) => l.walkable || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !sc.blocked(x + dx, y + dy, 'player') && !sc.doors.has(`${x + dx},${y + dy}`));
    return own.find(near) || own[0] || l.squares[0];
  }, thing);
  if (!sq) { problems.push(`nothing called ${thing} to look at in ${await placeId()}`); return ''; }
  return tapAndAnswer(sq[0], sq[1], thing);
}

// Doors between places, read from the places themselves; the route is the fewest doors.
const placeCache = {};
const placeJson = async (id) => (placeCache[id] ??= await page.evaluate(async (p) => (await fetch(`/revamp/places/${p}/place.json`)).json(), id));
async function route(from, to) {
  const seen = new Map([[from, null]]), queue = [from];
  while (queue.length) {
    const at = queue.shift();
    if (at === to) break;
    for (const d of (await placeJson(at)).doors) if (!seen.has(d.to) && (await page.evaluate((p) => window.__gogoRevamp.scene().registry.get('places')?.includes(p), d.to))) { seen.set(d.to, at); queue.push(d.to); }
  }
  if (!seen.has(to)) return null;
  const path = [];
  for (let p = to; p !== from; p = seen.get(p)) path.unshift(p);
  return path;
}
async function step(to) {
  const d = await scene((sc, t) => { const door = [...sc.doors.values()].find((q) => q.to === t); return door && [door.x, door.y]; }, to);
  if (!d) { problems.push(`no open way to ${to} from ${await placeId()}`); return false; }
  const arrived = (ms) => page.waitForFunction((t) => window.__gogoRevamp.scene()?.placeId === t && window.__gogoRevamp.scene()?.walker && !window.__gogoRevamp.scene()?.leaving, to, { timeout: ms }).then(() => true, () => false);
  await scene((sc, a) => sc.tap(a[0], a[1]), d);
  if (!(await arrived(25000))) {
    retries += 1;
    while (await page.$('.revamp .tb')) { await page.keyboard.press('Space'); await page.waitForTimeout(250); }
    await scene((sc, a) => sc.tap(a[0], a[1]), d);
    if (!(await arrived(30000))) { problems.push(`could not walk to ${to} from ${await placeId()}`); return false; }
  }
  await page.waitForTimeout(700);
  return true;
}
async function goTo(to) {
  const from = await placeId();
  if (from === to) return true;
  const path = await route(from, to);
  if (!path) { problems.push(`no route from ${from} to ${to}`); return false; }
  for (const p of path) if (!(await step(p))) return false;
  return true;
}
const shot = (n) => page.screenshot({ path: path.join(OUT, `play-${name}-${n}.png`) });

// ------------------------------------------------------------------ before the world
const failedBefore = await passTrials(before);
if (failedBefore.length) problems.push(`could not pass the earlier trials: ${failedBefore.join(' ')}`);
const [lastPlace, firstPlace] = world.enter;
const door = (await placeJson(lastPlace)).doors.find((d) => d.to === firstPlace);
if (!door) problems.push(`no door from ${lastPlace} to ${firstPlace}`);
// Arrive exactly where the door from the last world sets the player down.
await scene((sc, a) => sc.scene.restart({ placeId: a.place, position: a.at, bus: sc.bus }), { place: firstPlace, at: door.at });
await page.waitForFunction((t) => window.__gogoRevamp.scene()?.placeId === t && window.__gogoRevamp.scene()?.walker, firstPlace, { timeout: 15000 });
await page.waitForTimeout(1500);
log(`arrived from ${lastPlace}`);
await shot('0-arrival');

// ------------------------------------------------------------------ the errands
const facts = async () => (await state()).facts;
for (const [k, [trial, place, teacher, steps, readyAs = trial]] of world.errands.entries()) {
  log(trial);
  await goTo(place); await talk(teacher);
  for (const [type, p, key] of steps) { await goTo(p); if (type === 'talk') await talk(key); else await look(key); }
  await goTo(place); await talk(teacher);
  if (!(await facts())[`${readyAs}Ready`]) problems.push(`${trial}: the errand did not finish`);
  await shot(`${k + 1}-${trial}`);
  const failed = await passTrials([trial]);
  if (failed.length) problems.push(`${trial}: the trial could not be passed`);
}
const [masterPlace, master] = world.master;
const masterTrial = world.trials.at(-1);
await goTo(masterPlace);
const said = await talk(master);
log(`${master}: ${said.slice(0, 100)}`);
const failed = await passTrials([masterTrial]);
if (failed.length) problems.push(`${masterTrial} could not be passed`);
const after = await talk(master);
if (!/page/.test(after)) problems.push(`${master} after the challenge said: ${after.slice(0, 120)}`);
await shot('9-master');
if (world.ending) {
  const [endPlace, endWho, endSays] = world.ending;
  await goTo(endPlace);
  const end = await talk(endWho);
  if (!endSays.test(end)) problems.push(`${endWho} at the end said: ${end.slice(0, 120)}`);
  await shot('10-ending');
}

// ------------------------------------------------------------------ every person and every thing
for (const p of world.places) {
  if (!(await goTo(p))) continue;
  // Looks that stand on a door (a room's way out) are walked onto, which leaves the place: skip them.
  const here = await scene((sc) => ({ people: sc.people.map((q) => q.id), looks: sc.looks.filter((l) => !l.squares.every(([x, y]) => sc.doors.has(`${x},${y}`))).map((l) => l.name) }));
  for (const id of here.people) { const t = await talk(id); if (/^\s*(\S+\s*)?\.\.\.\s*$/.test(t)) notes.push(`${p}: ${id} only says "..."`); }
  for (const l of [...new Set(here.looks)]) await look(l);
  log(`${p}: ${here.people.length} people, ${here.looks.length} things`);
}

await browser.close();
console.log(`taps that needed a second try: ${retries}`);
if (notes.length) console.log(`NOTES:\n${notes.join('\n')}`);
console.log(problems.length ? `PROBLEMS:\n${problems.join('\n')}` : `the ${name} world plays through with taps and choices only`);
process.exit(problems.length ? 1 : 0);
