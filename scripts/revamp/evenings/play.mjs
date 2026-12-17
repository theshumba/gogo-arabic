// A new, silent Firefox profile. Set up the existing Oasis trials, then use
// real street navigation, focus, touches and typing throughout the story.
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY, WORLDS } from '../worlds.mjs';
import { books, library } from '../../../src/revamp/evenings/catalogue.js';
import { isEvenings, logKey } from '../../../src/revamp/evenings/log.js';
import { eveningPlaces } from '../../../src/revamp/story/rooftops.js';
import { well, pilot } from '../../../src/revamp/evenings/tales/well/index.js';
import { caravan } from '../../../src/revamp/evenings/tales/caravan/index.js';
import { nextMatch, letters } from '../../../src/revamp/evenings/tales/caravan/matching.js';
import { slate } from '../../../src/revamp/evenings/tales/slate/index.js';
import {
  nextLine,
  pages as lettersFromStall,
} from '../../../src/revamp/evenings/tales/slate/desk.js';
import { doors, household } from '../../../src/revamp/evenings/tales/doors/index.js';
import { entry as houseEntry } from '../../../src/revamp/evenings/tales/doors/ledger.js';
import { doorstep } from '../../../src/revamp/evenings/tales/doorstep/index.js';
import { nextSlip } from '../../../src/revamp/evenings/tales/doorstep/notes.js';
import { letters as skyLetters } from '../../../src/revamp/evenings/tales/letters/index.js';
import { nextJob as nextRoofJob } from '../../../src/revamp/evenings/tales/letters/days.js';
import { readers, nextLeaf } from '../../../src/revamp/evenings/tales/readers/index.js';
import { gate as gateNights, nextGap } from '../../../src/revamp/evenings/tales/gate/index.js';
import { receipts, nextReceipt } from '../../../src/revamp/evenings/tales/receipts/index.js';
import { counter, nextParcel } from '../../../src/revamp/evenings/tales/counter/index.js';
import { reserved, nextFinding } from '../../../src/revamp/evenings/tales/reserved/index.js';
import { tongues, nextVersion } from '../../../src/revamp/evenings/tales/tongues/index.js';
import { courtesy, nextHonour } from '../../../src/revamp/evenings/tales/courtesy/index.js';
import { arbour, nextPlot } from '../../../src/revamp/evenings/tales/arbour/index.js';
import { deputy, nextRuling } from '../../../src/revamp/evenings/tales/deputy/index.js';
import { mural, nextVisitor } from '../../../src/revamp/evenings/tales/mural/index.js';
import { island, nextTicket } from '../../../src/revamp/evenings/tales/island/index.js';
import { witness, nextDeposition } from '../../../src/revamp/evenings/tales/witness/index.js';
import { voyages, nextContradiction } from '../../../src/revamp/evenings/tales/voyages/index.js';
import { diver, nextTide } from '../../../src/revamp/evenings/tales/diver/index.js';
import { shore, nextYear } from '../../../src/revamp/evenings/tales/shore/index.js';
import { helm, nextMotion } from '../../../src/revamp/evenings/tales/helm/index.js';
import { soup, nextBowl } from '../../../src/revamp/evenings/tales/soup/index.js';
import { promise, nextPledge } from '../../../src/revamp/evenings/tales/promise/index.js';
import { apprentice, nextListener } from '../../../src/revamp/evenings/tales/apprentice/index.js';
import { guide, nextGuide } from '../../../src/revamp/evenings/tales/guide/index.js';
import { winters, nextWinter } from '../../../src/revamp/evenings/tales/winters/index.js';
import { mist, nextMountainPost } from '../../../src/revamp/evenings/tales/mist/index.js';
import { embers, nextTray } from '../../../src/revamp/evenings/tales/embers/index.js';
import { drifts, nextTrail } from '../../../src/revamp/evenings/tales/drifts/index.js';
import { cousin, nextPairing } from '../../../src/revamp/evenings/tales/cousin/index.js';
import { saddle, nextSighting } from '../../../src/revamp/evenings/tales/saddle/index.js';
import { names, nextName } from '../../../src/revamp/evenings/tales/names/index.js';
import { crossing, nextGuest } from '../../../src/revamp/evenings/tales/crossing/index.js';
import { fence, nextNotch } from '../../../src/revamp/evenings/tales/fence/index.js';
import { flowers, nextBed } from '../../../src/revamp/evenings/tales/flowers/index.js';
import { mill, nextReport } from '../../../src/revamp/evenings/tales/mill/index.js';
import { harvest, nextTag } from '../../../src/revamp/evenings/tales/harvest/index.js';
import { stable, nextShift } from '../../../src/revamp/evenings/tales/stable/index.js';
import { river, nextLeg } from '../../../src/revamp/evenings/tales/river/index.js';
import { barter, nextExchange } from '../../../src/revamp/evenings/tales/barter/index.js';
import { inn, nextPlace } from '../../../src/revamp/evenings/tales/inn/index.js';
import { kiln, nextCall } from '../../../src/revamp/evenings/tales/kiln/index.js';
import { pledge, nextCopy, rulings } from '../../../src/revamp/evenings/tales/pledge/index.js';
import { village } from '../../../src/revamp/evenings/tales/village/index.js';
import { nextEntry } from '../../../src/revamp/evenings/tales/village/filing.js';
import { missingDay } from '../../../src/revamp/evenings/tales/missingDay/index.js';
import { nextLine as nextDayLine } from '../../../src/revamp/evenings/tales/missingDay/timeline.js';
import { carts } from '../../../src/revamp/evenings/tales/carts/index.js';
import { pickup } from '../../../src/revamp/evenings/tales/carts/post.js';
import { hours } from '../../../src/revamp/evenings/tales/hours/index.js';
import { times } from '../../../src/revamp/evenings/tales/hours/clock.js';
import { nextDuty } from '../../../src/revamp/evenings/tales/hours/timetable.js';
import {
  DAY,
  VILLAGE,
  GATE,
  SALT_BOOK,
  RECEIPTS,
  FIG_BOOK,
  COUNTER,
  HALA_BOOK,
  PLEDGE,
  KILN,
  INN,
  BARTER,
  RIVER,
  STABLE,
  HARVEST,
  MILL,
  FLOWERS,
  FENCE,
  CROSSING,
  NAMES,
  SADDLE,
  COUSIN,
  DRIFTS,
  EMBERS,
  MIST,
  WINTERS,
  GUIDE,
  APPRENTICE,
  PROMISE,
  SOUP,
  HELM,
  SHORE,
  DIVER,
  VOYAGES,
  WITNESS,
  ISLAND,
  MURAL,
  DEPUTY,
  ARBOUR,
  COURTESY,
  TONGUES,
  RESERVED,
  MANUSCRIPT_CUP,
  PEN_BOOK,
  SEAT_BOOK,
  LEMON_BOOK,
  LETTERHEAD_BOOK,
  STAIR_BOOK,
  TIDE_BOOK,
  AMBER_BOOK,
  STORM_BOOK,
  PEARL_BOOK,
  BOTTLE_BOOK,
  ONION_BOOK,
  CLOUD_BOOK,
  GOAT_BOOK,
  ROPE_BOOK,
  PATH_BOOK,
  LAMP_BOOK,
  BOOTS_BOOK,
  ASH_BOOK,
  SAND_BOOK,
  ARWA_BOOK,
  HERDER_BOOK,
  SPOON_BOOK,
  SHORTCUT_BOOK,
  FIELDS_BOOK,
  ANT_BOOK,
  SACK_BOOK,
  HEN_BOOK,
  MEADOW_BOOK,
  SLUICE_BOOK,
  CUSHION_BOOK,
  YARD_BOOK,
  CUP_BOOK,
  PLANK_BOOK,
  READERS,
  BASIM_BOOK,
  LETTERS,
  HANI_BOOK,
  TASNIM_BOOK,
  CARTS,
  CARAVAN,
  WELL,
  SLATE,
  DOORS,
  HOURS,
  DOORSTEP,
  SAFIYA_TENT,
  guessNights,
} from '../../../src/revamp/evenings/serialLog.js';
import { canonical } from '../../../src/revamp/study/text.js';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3187';
assert(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-evenings/';
await mkdir(out, { recursive: true });
const mode = process.argv.slice(2);
const inLetters = mode.includes('letters') || mode.includes('all');
const inReaders = mode.includes('readers') || mode.includes('all');
const inReserved = mode.includes('reserved') || mode.includes('all');
const inTongues = mode.includes('tongues') || mode.includes('all');
const inCourtesy = mode.includes('courtesy') || mode.includes('all');
const inArbour = mode.includes('arbour') || mode.includes('all');
const inDeputy = mode.includes('deputy') || mode.includes('all');
const inMural = mode.includes('mural') || mode.includes('all');
const inIsland = mode.includes('island') || mode.includes('all');
const inWitness = mode.includes('witness') || mode.includes('all');
const inVoyages = mode.includes('voyages') || mode.includes('all');
const inDiver = mode.includes('diver') || mode.includes('all');
const inShore = mode.includes('shore') || mode.includes('all');
const inHelm = mode.includes('helm') || mode.includes('all');
const inSoup = mode.includes('soup') || mode.includes('all');
const inPromise = mode.includes('promise') || mode.includes('all');
const inApprentice = mode.includes('apprentice') || mode.includes('all');
const inGuide = mode.includes('guide') || mode.includes('all');
const inWinters = mode.includes('winters') || mode.includes('all');
const inMist = mode.includes('mist') || mode.includes('all');
const inEmbers = mode.includes('embers') || mode.includes('all');
const inDrifts = mode.includes('drifts') || mode.includes('all');
const inCousin = mode.includes('cousin') || mode.includes('all');
const inSaddle = mode.includes('saddle') || mode.includes('all');
const inNames = mode.includes('names') || mode.includes('all');
const inCrossing = mode.includes('crossing') || mode.includes('all');
const inFence = mode.includes('fence') || mode.includes('all');
const inFlowers = mode.includes('flowers') || mode.includes('all');
const inMill = mode.includes('mill') || mode.includes('all');
const inHarvest = mode.includes('harvest') || mode.includes('all');
const inStable = mode.includes('stable') || mode.includes('all');
const inRiver = mode.includes('river') || mode.includes('all');
const inBarter = mode.includes('barter') || mode.includes('all');
const inInn = mode.includes('inn') || mode.includes('all');
const inKiln = mode.includes('kiln') || mode.includes('all');
const inPledge = mode.includes('pledge') || mode.includes('all');
const inCounter = mode.includes('counter') || mode.includes('all');
const inReceipts = mode.includes('receipts') || mode.includes('all');
const inGate = mode.includes('gate') || mode.includes('all');
const inVillage = mode.includes('village') || mode.includes('all');
const inDay = mode.includes('missingDay') || mode.includes('all');
const inCarts = mode.includes('carts') || mode.includes('all');
const inDoorstep = mode.includes('doorstep') || mode.includes('all');
const inHours = mode.includes('hours') || mode.includes('all');
const inDoors = mode.includes('doors') || mode.includes('all');
const inSlate = mode.includes('slate') || mode.includes('all');
const inCaravan = mode.includes('caravan') || mode.includes('all');
const inWell = mode.includes('well') || mode.includes('all');
const inLibrary = mode.includes('library') || mode.includes('all');
const inMarket = mode.includes('market') || mode.includes('all');
const inFarm = mode.includes('farm') || mode.includes('all');
const inHome = mode.includes('home') || mode.includes('all');
const inPalace = mode.includes('palace') || mode.includes('all');
const inCoast = mode.includes('coast') || mode.includes('all');
const needsPalace =
  inPalace || inDeputy || inArbour || inCourtesy || inTongues || inReserved || inMural;
const needsCoast = inCoast || inShore || inDiver || inVoyages || inWitness || inIsland || inHelm;
const inMountain = mode.includes('mountain') || mode.includes('all');
const needsMountain =
  inMountain || inWinters || inGuide || inApprentice || inPromise || inSoup || inMist;
const inCamp = mode.includes('camp') || mode.includes('all');
const errors = [];
const browser = await firefox.launch();
let page;
try {
  page = await browser.newPage({
    viewport: { width: 1280, height: 920 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(12000);
  await page.addInitScript(() => localStorage.setItem('gogo-revamp:sound-off', '1'));
  await page.route('**/*', (r) =>
    new URL(r.request().url()).origin === new URL(host).origin &&
    r.request().resourceType() !== 'media'
      ? r.continue()
      : r.abort()
  );
  page.on('request', (r) => {
    if (r.url().includes('/voices/')) errors.push('Voice requested');
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.clock.install();
  await page.goto(host + '/play?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 45000,
  });
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
  assert.deepEqual(
    await passTrials(
      page,
      needsMountain ||
        inCamp ||
        inEmbers ||
        inDrifts ||
        inCousin ||
        inSaddle ||
        inNames ||
        inCrossing ||
        needsCoast ||
        needsPalace ||
        inHome
        ? [
            ...OASIS_AND_LIBRARY,
            ...WORLDS.market.trials,
            ...WORLDS.farm.trials,
            ...WORLDS.camp.trials,
            ...(needsMountain || needsCoast || needsPalace || inHome ? WORLDS.mountain.trials : []),
            ...(needsCoast || needsPalace || inHome ? WORLDS.coast.trials : []),
            ...(needsPalace || inHome ? WORLDS.palace.trials : []),
          ]
        : inFarm || inRiver || inFence || inFlowers || inMill || inHarvest || inStable
          ? [...OASIS_AND_LIBRARY, ...WORLDS.market.trials, ...WORLDS.farm.trials]
          : inMarket || inReceipts || inCounter || inPledge || inKiln || inInn || inBarter
            ? [...OASIS_AND_LIBRARY, ...WORLDS.market.trials]
            : inLibrary || inCarts || inDay || inGate || inReaders || inLetters || inVillage
              ? OASIS_AND_LIBRARY
              : OASIS_AND_LIBRARY.slice(0, 7)
    ),
    []
  );
  const room = page.locator('.ev-room');
  const button = (name) =>
    room.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const press = (name) => page.keyboard.press(name);
  const log = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), logKey);
  const phone = { width: 360, height: 800 },
    wide = { width: 1280, height: 920 },
    small = { width: 320, height: 665 };
  const snap = async (name) => {
    await room.locator('canvas').waitFor();
    await page.evaluate(() => document.fonts.ready);
    const overflow = await room.evaluate((el) => el.scrollWidth - el.clientWidth);
    assert(overflow <= 1, name + ' overflow ' + overflow);
    // Checking only the screen width missed flex children squeezed to one Arabic letter per line.
    const notes = await room
      .locator('.ev-before [lang=ar]')
      .evaluateAll((nodes) =>
        nodes.map((n) => [n.clientWidth, n.scrollWidth, n.closest('.ev-paper').clientWidth])
      );
    for (const [width, content, body] of notes)
      assert(
        width >= body - 60 && content <= width + 1,
        name + ' note widths ' + [width, content, body]
      );
    await page.screenshot({ path: out + 'live-' + name + '.png' });
  };
  const open = async () => {
    await page.waitForFunction(() => !window.__gogoRevamp.scene()?.frozen);
    await press('Escape');
    await page.getByRole('menuitem', { name: 'Evening stories', exact: true }).click();
    await room.waitFor();
  };
  const street = async (id, stay = false) => {
    const { place, object, label } = eveningPlaces[id];
    await page.waitForFunction(() => !window.__gogoRevamp.scene()?.frozen);
    if ((await page.evaluate(() => window.__gogoRevamp.scene().placeId)) !== place) {
      await page.evaluate(
        (id) => window.__gogoRevamp.scene().scene.restart({ placeId: id }) && null,
        place
      );
      await page.waitForFunction((id) => {
        const s = window.__gogoRevamp.scene();
        return s?.place?.id === id && s.walker && !s.leaving && !s.frozen;
      }, place);
    }
    await page.waitForTimeout(400);
    const dest = await page.evaluate((name) => {
      const s = window.__gogoRevamp.scene(),
        item = s.looks.find((q) => q.name === name);
      if (!item)
        throw Error(
          'Missing site ' +
            s.placeId +
            ' ' +
            name +
            ' · Active looks ' +
            s.looks.map((o) => o.name).join(', ')
        );
      const own = item.squares.filter(
        ([x, y]) => s.looks.find((q) => q.squares.some(([a, b]) => a === x && b === y)) === item
      );
      const square =
        own.find(
          ([x, y]) =>
            !s.doors.has(x + ',' + y) &&
            [
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1],
            ].some(
              ([a, b]) => !s.blocked(x + a, y + b, 'player') && !s.doors.has(x + a + ',' + (y + b))
            )
        ) ||
        own[0] ||
        item.squares[0];
      s.tap(...square);
      return square;
    }, object);
    console.log(id, place, object, dest);
    const box = page.locator('.revamp .tb');
    await box.waitFor();
    const trip = page.locator('.tb-trip');
    for (let j = 0; j < 6 && !(await trip.count()) && (await box.count()); j++) {
      await press('Space');
      await page.waitForTimeout(155);
    }
    assert((await trip.count()) > 0, id + ' missing invitation');
    assert((await trip.innerText()).includes(label));
    const fits = await trip.evaluate((t) => {
      const r = t.getBoundingClientRect();
      return [r.left, r.right - innerWidth, r.bottom - innerHeight, t.scrollWidth - t.clientWidth];
    });
    assert(fits[0] >= -1 && fits.slice(1).every((n) => n < 2), id + ' street button ' + fits);
    await page.screenshot({ path: out + 'street-' + id + '.png' });
    await trip.tap();
    await room.getByRole('heading', { name: library[id].title, exact: true }).waitFor();
    await room.locator('.ev-read').waitFor();
    assert.equal((await log()).current, id);
    await snap(id);
    if (!stay) await tap('Close');
  };
  if (!mode.length || mode.includes('story') || mode.includes('all')) {
    await open();
    await button('Sit with Jaddah').waitFor();
    await snap('invitation');
    await tap('Choose a story');
    await tap('In the streets');
    assert.equal(await room.locator('.ev-grid article').count(), 8);
    await snap('find');
    await tap('Sit with Jaddah');
    await tap('Meaning');
    await snap('opening');
    await page.setViewportSize(phone);
    await tap('Word by word');
    await tap('Next word');
    await snap('words');
    await tap('Next line');
    await tap('Previous');
    await tap('Next line');
    for (let i = 0; i < 6; i++) await press('Enter');
    await tap('Retell to Omar');
    const book = books[0],
      turn = book.turns[0];
    await tap('Meaning');
    await snap('dawn-phone');
    await page.setViewportSize(wide);
    const picks = async (t, s) => {
      for (const k of s) await tap(t.choices[k]);
    };
    await picks(turn, '032');
    await tap('Tell Omar');
    assert.equal((await log()).files[book.id].repair, 1);
    await snap('repair');
    await tap('Notebook line');
    await picks(turn, '01');
    await tap('Undo');
    await tap(turn.choices[1]);
    await tap('Close');
    await open();
    await tap(/^Continue/);
    assert.equal((await log()).files[book.id].slate, '01');
    await tap(turn.choices[2]);
    await snap('dawn');
    await tap('Tell Omar');
    for (const [i, t] of book.turns.entries()) {
      if (i === 0) continue;
      if (i === 2) {
        await tap('Type instead');
        await room.getByRole('textbox').fill(canonical(t.ar, false));
        await press('Enter');
      } else {
        await picks(t, '012');
        await tap('Tell Omar');
      }
      assert.equal((await log()).files[book.id].turn, i + 1);
    }
    await tap('Meaning');
    await snap('choice');
    await room.locator('.ev-end').nth(1).tap();
    await tap('Meaning');
    await snap('ending');
    const r = (await log()).files[book.id];
    assert.equal(r.ending, 1);
    assert.equal(r.typed, 4);
    await tap('Practise retelling');
    await picks(turn, '012');
    await tap('Tell Omar');
    await press('Escape');
    await button('Another evening').waitFor();
    assert.deepEqual((await log()).files[book.id], r);
    await tap('Another evening');
    await tap('Choose a story');
    await tap(/^The burglar/);
    await page.setViewportSize(small);
    await snap('burglar');
    await tap('Close');
    console.log('Two sittings, word stepping, repair, tiles, typed, ending and practice reached');
  }
  if (!mode.length || mode.includes('streets') || mode.includes('all')) {
    for (const [i, id] of Object.keys(eveningPlaces)
      .filter((k) => k.startsWith('EVE-OAS-'))
      .entries()) {
      await page.setViewportSize([small, phone, wide][i % 3]);
      await street(id);
    }
    await open();
    await tap('Choose a story');
    await tap('In the streets');
    assert.equal(await room.locator('.ev-grid button').count(), 8);
    await tap(/^One cat, six names/);
    assert.equal((await log()).current, books[19].id);
    console.log('All eight street entries reopened from the shelf.');
  }
  if (inLibrary) {
    if (await room.count()) await tap('Close');
    for (const [i, id] of Object.keys(eveningPlaces)
      .filter((k) => k.startsWith('EVE-LIB-'))
      .entries()) {
      await page.setViewportSize([small, phone, wide][i % 3]);
      await street(id);
    }
    await page.setViewportSize(wide);
    await open();
    await tap('Choose a story');
    await tap('In the streets');
    assert.equal(await room.locator('.ev-grid button').count(), 8);
    await tap('All');
    await snap('library-shelf');
    await tap(/^Latif on the subject/);
    await snap('library-dusk');
    const read = async (book) => {
      const notes = book.number === 15;
      await button('Next line').focus();
      for (let i = 0; i < 7; i++) await press('Enter');
      await tap(notes ? 'Open your notebook' : 'Retell to ' + book.listener);
      for (const [i, t] of book.turns.entries()) {
        if (i % 2 === 1) {
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(t.ar, false));
          await press('Enter');
        } else {
          for (const letter of '012') await tap(t.choices[letter]);
          if (!i) await snap(notes ? 'library-private' : 'library-leen');
          await tap(notes ? 'Keep this line' : 'Tell ' + book.listener);
        }
        assert.equal((await log()).files[book.id].turn, i + 1);
      }
      await page.setViewportSize(small);
      const options = room.locator('.ev-end');
      const prior = book.proof.options.findIndex((i) => i !== book.proof.page);
      await options.nth(prior).tap();
      await room.getByRole('status').waitFor();
      await tap('Word by word');
      await tap('Key words');
      assert(!(await log()).files[book.id].proven);
      await snap(notes ? 'library-quote-phone' : 'library-leen-phone');
      await page.setViewportSize(wide);
      await tap('Meaning');
      await snap(notes ? 'library-quote' : 'library-quote-leen');
      await options.nth(book.proof.options.indexOf(book.proof.page)).tap();
      assert((await log()).files[book.id].proven);
      await tap('Close');
      await open();
      await tap(/^Continue · Last question/);
      assert((await log()).files[book.id].proven);
      await tap('Meaning');
      await snap(notes ? 'library-points' : 'library-choice');
      await room.locator('.ev-end').last().tap();
      assert.equal((await log()).files[book.id].ending, 1);
    };
    const first = library['EVE-LIB-15'],
      second = library['EVE-LIB-16'];
    await read(first);
    await tap(/^Next door/);
    await page.setViewportSize(phone);
    await read(second);
    await tap('Meaning');
    await snap('library-both');
    await tap(/^Revisit/);
    await tap('Meaning');
    await snap('library-notes');
    await button('Stories').focus();
    await press('Shift+Tab');
    assert(await room.locator(':focus').count());
    await press('Tab');
    assert.equal(await room.locator(':focus').innerText(), 'Stories');
    await tap('Stories');
    await tap('Choose a story');
    await tap(/^Oasis ·/);
    if (!mode.includes('all')) await button('Sit with Jaddah').waitFor();
    await tap(/^Library ·/);
    await tap(/^Two words for one thing/);
    for (let i = 0; i < 7; i++) await press('Enter');
    await tap('Retell to both readers');
    await snap('library-readers');
    await tap('Close');
    console.log('Library stops, two camel accounts, proof, return and focus loop passed.');
  }
  if (inMarket) {
    if (await room.count()) await tap('Close');
    for (const [i, id] of Object.keys(eveningPlaces)
      .filter((k) => k.startsWith('EVE-MKT-'))
      .entries()) {
      await page.setViewportSize([small, phone, wide][i % 3]);
      await street(id);
    }
    await page.setViewportSize(wide);
    await open();
    await tap('Choose a story');
    await tap('In the streets');
    assert.equal(await room.locator('.ev-grid button').count(), 8);
    await tap('All');
    await snap('market-shelf');
    async function marketRead(id, name) {
      const book = library[id],
        { proof } = book;
      await button('Next line').focus();
      await snap('market-' + name + '-dusk');
      for (let i = 0; i < 7; i++) await press('Enter');
      await tap(/^(Answer |Retell to )/);
      for (const [i, t] of book.turns.entries()) {
        if (i % 2 === 0) {
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(t.ar, false));
          await press('Enter');
        } else {
          for (const letter of '012') await tap(t.choices[letter]);
          if (i === 1) await snap('market-' + name + '-dawn');
          await room.locator('.ev-primary').first().tap();
        }
        assert.equal((await log()).files[id].turn, i + 1);
      }
      await page.setViewportSize(small);
      const options = room.locator('.ev-end');
      await options.nth(proof.options.indexOf(1)).tap();
      await room.getByRole('status').waitFor();
      assert((await room.getByRole('status').innerText()).includes(proof.note.repairs[0]));
      await snap('market-' + name + '-phone');
      await tap('Meaning');
      await tap('Read the source');
      await page.setViewportSize(wide);
      await snap('market-' + name + '-source');
      await options.nth(proof.options.indexOf(0)).tap();
      assert((await log()).files[id].proven);
      await tap('Close');
      await open();
      await tap(/^Continue · Last question/);
      await tap('Meaning');
      await snap('market-' + name + '-choice');
      await page.setViewportSize(small);
      await snap('market-' + name + '-choice-phone');
      await page.setViewportSize(wide);
      await options.first().tap();
      assert.equal((await log()).files[id].ending, 0);
      await tap('Meaning');
      await snap('market-' + name + '-ending');
    }
    await tap(/^A lamp for the driver/);
    await marketRead('EVE-MKT-19', 'lamp');
    await tap(/^Next door/);
    await marketRead('EVE-MKT-08', 'footsteps');
    await tap('Another evening');
    await tap('Choose a story');
    await tap(/^The question about the scales/);
    await marketRead('EVE-MKT-16', 'scales');
    await tap('Another evening');
    await tap('Choose a story');
    await tap(/^Library ·/);
    await tap(/^How to hold a pen/);
    assert.equal((await log()).current, 'EVE-LIB-04');
    await tap('Close');
    console.log(
      'Eight Market stops, paired footsteps and lamp accounts, private weighing, repairs and returns passed.'
    );
  }
  async function morning(prefix, name, id) {
    const book = library[id];
    await tap(new RegExp('^' + book.title));
    await button('Next line').focus();
    await snap(prefix + '-' + name + '-dusk');
    for (let i = 0; i < 7; i++) await press('Enter');
    if (id === 'EVE-CST-09') {
      await tap('Retell to Shakir');
      assert.equal((await log()).files[id].audience, 'Shakir');
    } else await tap(/^(Answer |Retell to |Write to |Open your notebook)/);
    for (const [i, t] of book.turns.entries()) {
      if (i % 2 === 0) {
        await tap('Type instead');
        await room.getByRole('textbox').fill(canonical(t.ar, false));
        await press('Enter');
      } else {
        for (const letter of '012') await tap(t.choices[letter]);
        if (i === 1) await snap(prefix + '-' + name + '-dawn');
        await room.locator('.ev-primary').first().tap();
      }
      assert.equal((await log()).files[id].turn, i + 1);
    }
    await page.setViewportSize(small);
  }
  if (inFarm) {
    if (await room.count()) await tap('Close');
    for (const [i, id] of Object.keys(eveningPlaces)
      .filter((k) => k.startsWith('EVE-FRM-'))
      .entries()) {
      await page.setViewportSize([small, phone, wide][i % 3]);
      await street(id);
    }
    await page.setViewportSize(wide);
    await open();
    await tap('Choose a story');
    await tap('In the streets');
    assert.equal(await room.locator('.ev-grid button').count(), 8);
    await tap('All');
    await snap('farm-shelf');
    for (const [id, name] of [
      ['EVE-FRM-13', 'straw'],
      ['EVE-FRM-20', 'wells'],
      ['EVE-FRM-07', 'letter'],
    ]) {
      const book = library[id],
        { proof } = book;
      await morning('farm', name, id);
      if (proof.note.lead) {
        await tap(book.words[0].ar);
        await room.getByRole('status').waitFor();
        await snap('farm-one-word');
        await tap(book.words[1].ar);
      }
      const cards = room.locator('.ev-cards button');
      const pick = (n) => cards.nth(proof.options.indexOf(n)).tap();
      await pick(0);
      await pick(2);
      await snap('farm-' + name + '-cards');
      await tap('Close');
      await open();
      await tap(/^Continue · Field notes/);
      assert.equal((await log()).files[id].slate, '02');
      await pick(1);
      await tap('Check the order');
      await room.getByRole('status').waitFor();
      assert.equal((await log()).files[id].slate, '0');
      await tap('Meaning');
      await tap('Read the source');
      await snap('farm-' + name + '-phone');
      await page.setViewportSize(wide);
      await snap('farm-' + name + '-source');
      await pick(1);
      await pick(2);
      await snap('farm-' + name + '-order');
      await tap('Check the order');
      assert((await log()).files[id].proven);
      await tap('Meaning');
      await snap('farm-' + name + '-choice');
      await page.setViewportSize(small);
      await snap('farm-' + name + '-choice-phone');
      await page.setViewportSize(wide);
      await room.locator('.ev-end').last().tap();
      assert.equal((await log()).files[id].ending, 1);
      await tap('Meaning');
      await snap('farm-' + name + '-ending');
      await tap('Another evening');
      await tap('Choose a story');
      await tap('All');
    }
    await tap(/^Library ·/);
    await tap(/^How to hold a pen/);
    assert.equal((await log()).current, 'EVE-LIB-04');
    await tap('Close');
    console.log(
      'Eight Farm street entries, Dalia’s ten words, two family accounts, letter to Sami, repairs and saved field notes passed.'
    );
  }
  if (inCamp) {
    if (await room.count()) await tap('Close');
    for (const [i, id] of Object.keys(eveningPlaces)
      .filter((k) => k.startsWith('EVE-CMP-'))
      .entries()) {
      await page.setViewportSize([small, phone, wide][i % 3]);
      await street(id);
    }
    await page.setViewportSize(wide);
    await open();
    await tap('Choose a story');
    await tap('In the streets');
    assert.equal(await room.locator('.ev-grid button').count(), 8);
    await tap('All');
    await snap('camp-shelf');
    for (const [id, name] of [
      ['EVE-CMP-01', 'courier'],
      ['EVE-CMP-20', 'quiet'],
      ['EVE-CMP-22', 'thirst'],
      ['EVE-CMP-24', 'ashes'],
    ]) {
      const { proof } = library[id];
      await morning('camp', name, id);
      const choose = (i) => room.locator('.ev-cards button').nth(proof.options.indexOf(i)).tap();
      await choose(proof.right[1]);
      await room.getByRole('status').waitFor();
      assert(
        (await room.getByRole('status').innerText()).includes(
          proof.note.voices[proof.right[0]].hint
        )
      );
      await snap('camp-' + name + '-hint');
      await tap('Word by word');
      await tap('Next word');
      await tap('Read the source');
      await tap('Meaning');
      await snap('camp-' + name + '-phone');
      await page.setViewportSize(wide);
      await snap('camp-' + name + '-source');
      await choose(proof.right[0]);
      await tap('Close');
      await open();
      await tap(/^Continue · At the fire/);
      assert.equal((await log()).files[id].slate, '0');
      await choose(proof.right[1]);
      await page.setViewportSize(small);
      await snap('camp-' + name + '-return');
      await choose(proof.right[2]);
      assert((await log()).files[id].proven);
      await tap('Meaning');
      await page.setViewportSize(wide);
      await snap('camp-' + name + '-choice');
      await page.setViewportSize(small);
      await snap('camp-' + name + '-choice-phone');
      await page.setViewportSize(wide);
      await room.locator('.ev-end').last().tap();
      assert.equal((await log()).files[id].ending, 1);
      await tap('Meaning');
      await snap('camp-' + name + '-ending');
      await tap('Your retelling');
      for (const v of proof.note.voices)
        assert((await room.locator('.ev-before').last().innerText()).includes(v.ar));
      await tap('Another evening');
      await tap('Choose a story');
      await tap('All');
    }
    await tap(/^Library ·/);
    await tap(/^How to hold a pen/);
    assert.equal((await log()).current, 'EVE-LIB-04');
    await tap('Close');
    console.log(
      'Eight Camp street entries, Adil’s delivery, private account, both sides at the well, ashes and speaker recognition passed.'
    );
  }
  async function handover(world, code, cases) {
    if (await room.count()) await tap('Close');
    for (const [i, id] of Object.keys(eveningPlaces)
      .filter((k) => k.startsWith('EVE-' + code + '-'))
      .entries()) {
      await page.setViewportSize([small, phone, wide][i % 3]);
      await street(id);
    }
    await page.setViewportSize(wide);
    await open();
    await tap('Choose a story');
    await tap('In the streets');
    assert.equal(await room.locator('.ev-grid button').count(), 8);
    await tap('All');
    await snap(world + '-shelf');
    for (const [num, name] of cases) {
      const id = 'EVE-' + code + '-' + String(num).padStart(2, '0');
      const { proof } = library[id];
      const records = proof.note.path || proof.note.manifest || proof.note.edits;
      await morning(world, name, id);
      const choose = (i) => room.locator('.ev-cards button').nth(i).tap();
      await choose(proof.right[0] === 0 ? 1 : 0);
      await room.getByRole('status').waitFor();
      assert((await room.getByRole('status').innerText()).includes(records[0].hint));
      await snap(world + '-' + name + '-hint');
      await tap('Word by word');
      await tap('Next word');
      await tap('Read the source');
      await tap('Meaning');
      await snap(world + '-' + name + '-phone');
      await page.setViewportSize(wide);
      await snap(world + '-' + name + '-source');
      await choose(proof.right[0]);
      await tap('Close');
      await open();
      await tap(new RegExp('^Continue · ' + proof.heading));
      assert.equal((await log()).files[id].slate, '0');
      if (proof.note.edits) {
        assert.equal(
          await room.locator('.ev-before mark').innerText(),
          records[0].original[records[0].part]
        );
        await choose((proof.right[1] + 1) % 3);
        assert((await room.getByRole('status').innerText()).includes(records[0].hint));
        await tap('Meaning');
        await snap(world + '-' + name + '-replace');
      }
      await choose(proof.right[1]);
      await page.setViewportSize(small);
      await snap(world + '-' + name + '-return');
      for (let i = 2; i < proof.right.length; i++) {
        assert.equal((await log()).files[id].slate, '01234'.slice(0, i));
        await choose(proof.right[i]);
      }
      assert((await log()).files[id].proven);
      await tap('Meaning');
      await page.setViewportSize(wide);
      await snap(world + '-' + name + '-choice');
      await page.setViewportSize(small);
      await snap(world + '-' + name + '-choice-phone');
      await page.setViewportSize(wide);
      await room.locator('.ev-end').last().tap();
      assert.equal((await log()).files[id].ending, 1);
      await tap('Meaning');
      await snap(world + '-' + name + '-ending');
      await tap('Your retelling');
      for (const v of records)
        assert((await room.locator('.ev-before').last().innerText()).includes(v.ar));
      await tap('Another evening');
      await tap('Choose a story');
      await tap('All');
    }
    await tap(/^Library ·/);
    await tap(/^How to hold a pen/);
    assert.equal((await log()).current, 'EVE-LIB-04');
    await tap('Close');
  }
  if (inMountain) {
    await handover('mountain', 'MTN', [
      [1, 'count'],
      [5, 'cloud'],
      [20, 'bend'],
      [24, 'wall'],
    ]);
    console.log(
      'Eight Mountain street entries, four seven-terrace calls, a promise of privacy, weather report, letter to Sakina and saved relay passed.'
    );
  }
  if (inCoast) {
    await handover('coast', 'CST', [
      [3, 'bread'],
      [9, 'button'],
      [22, 'label'],
      [24, 'crate'],
    ]);
    console.log(
      'Eight Coast street entries, four quay registers, letter home, Shakir at the Palace, Hani’s confidence and the final crate passed.'
    );
  }
  if (inPalace) {
    await handover('palace', 'PAL', [
      [7, 'lemons'],
      [10, 'ladder'],
      [19, 'strip'],
      [22, 'cuff'],
      [24, 'seed'],
    ]);
    console.log(
      'Eight Palace street entries, five complete corrections including bad amendments and restore, two letters and Afaf’s confidence passed.'
    );
  }
  if (inHome) {
    assert(
      await page.evaluate(async () => {
        const { store } = window.__gogoRevamp;
        const s = await import('/src/store/slices/openingSlice.js');
        store.dispatch(s.setOpeningFact('boundManuscript'));
        return store.getState().opening.facts.boundManuscript;
      })
    );
    await handover('home', 'HOM', [
      [1, 'onion'],
      [17, 'letter'],
      [20, 'basket'],
      [21, 'sack'],
      [24, 'quiet'],
    ]);
    console.log(
      'Eight Home discoveries, clues after binding, private morning notes, a letter and five readings with restores passed.'
    );
  }
  if (inWell) {
    await page.setViewportSize(wide);
    const title = /^The well with two owners/;
    const state = async () => (await log()).series[WELL];
    const cards = room.locator('.ev-cards button');
    const bookcase = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      if (!(await button(title).count())) {
        await tap('Choose a story');
        if (await button(/^Oasis ·/).count()) await tap(/^Oasis ·/);
        if (!(await button(title).count())) {
          await tap('Sit with Jaddah');
          await tap('Stories');
        }
      }
      await tap(title);
    };
    await bookcase();
    await button('Start night 1').waitFor();
    await snap('well');
    await tap('Start night 1');
    await tap('Read the extended first night');
    await tap('Meaning');
    await tap('Word by word');
    await tap('Next word');
    assert.equal(await room.locator('mark').innerText(), pilot.paragraphs[0].ar.split(' ')[1]);
    await tap('Next passage');
    await tap('Chapters');
    await tap(/^3 · The wall/);
    await snap('well-long');
    const chapter = pilot.chapters[2].start;
    assert.equal((await state()).long, chapter);
    await tap('Close');
    await bookcase();
    await tap(/^Extended first night · Passage/);
    assert.equal(await room.locator('.ev-read').textContent(), pilot.paragraphs[chapter].ar);
    await tap('Chapters');
    await tap(/^8 · /);
    for (let j = 0; j < pilot.chapters[7].length - 1; j++) await press('Enter');
    await tap('Close the chapter');
    await tap('Return to the first night');
    assert.equal((await state()).long, pilot.paragraphs.length);
    for (const b of well) {
      const n = b.number;
      if (n === 1) {
        await page.setViewportSize(small);
        await tap('Next page');
        await tap('Previous');
        assert.equal((await state()).step, 1);
      }
      if (n === 2) {
        const choice = well[0].keepsakes[1];
        assert.equal(await room.locator('.ev-before [lang=ar]').textContent(), choice.after);
        await snap('well-remember');
      }
      if (n === 3) await page.setViewportSize(wide);
      if (n === 10 || n === 23) await snap('well-night-' + n);
      await tap('Next page');
      await tap('Next page');
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const index = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 1 && i === 0) {
          await cards.nth(1 - index).tap();
          assert.equal((await state()).corrections, 1);
          await tap('Jaddah’s words');
          await tap('In the extended reading');
          assert.equal((await state()).long, pilot.paragraphs.length);
          await tap('Meaning');
          await tap('Type instead');
          await snap('well-type');
          await room.getByRole('textbox').fill(canonical(q.answer, false));
          await press('Enter');
          assert.equal((await state()).step, 4);
          await tap('Choose instead');
        } else {
          await cards.nth(index).tap();
        }
      }
      if (b.recap) {
        assert.equal((await state()).step, 12);
        for (const [j, line] of b.recap.entries()) {
          if (n === 6 && j === 2) {
            await tap('Close');
            await bookcase();
            await tap(/^Continue night 6/);
            assert.equal((await state()).summary, 2);
            await tap('Your summary');
            await snap('well-recap');
          }
          if (n === 12 && j === 0) {
            await tap('Look back at the story');
            await tap('Type instead');
            const input = room.getByRole('textbox');
            await input.fill(canonical(line.ar, false));
            await snap('well-summary');
            await press('Enter');
            assert.equal((await state()).summary, 1);
            await tap('Choose instead');
          } else await cards.filter({ hasText: line.ar }).tap();
        }
        console.log('Reached the end of night ' + n + ' with its five-part summary.');
      }
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    await tap('All 24 nights');
    await tap('Meaning');
    await snap('well-final');
    await tap('Return to the last night');
    await tap('Summary');
    await page.setViewportSize(phone);
    await snap('well-record');
    await tap('Back to the tale');
    await tap('Stories');
    await tap('Back to game');
    assert.equal((await state()).marks, '10'.repeat(12));
    console.log(
      'All 24 nights, 216 replies, four summaries, one wrong answer, a typed repair, a chapter and a recap restored.'
    );
  }
  if (inCaravan) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[CARAVAN];
    const title = /^The caravan that went home/;
    const cards = room.locator('.ev-cards button');
    const openRoll = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      if (!(await button(title).count())) {
        await tap('Choose a story');
        if (await button(/^Oasis ·/).count()) await tap(/^Oasis ·/);
        if (!(await button(title).count())) {
          await room.locator('.ev-grid button').filter({ hasText: 'A story about a horse' }).tap();
          await tap('Stories');
        }
      }
      await tap(title);
    };
    await openRoll();
    await button('Start night 1').waitFor();
    await snap('caravan');
    await tap('Check the ledger');
    await tap('Returning · 0');
    await tap('Close the ledger');
    await tap('Start night 1');
    for (const b of caravan) {
      const n = b.number;
      if (n === 1) await page.setViewportSize(small);
      if (n === 2) await page.setViewportSize(wide);
      if ([1, 5, 9, 13, 17, 24].includes(n)) await snap('caravan-night-' + n);
      await tap('Next page');
      await tap('Next page');
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 1 && i === 2) {
          await tap('Captain Rashid’s words');
          await tap('Meaning');
          await tap('Word by word');
          await tap('Next word');
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(q.answer, false));
          await press('Enter');
          await tap('Choose instead');
          continue;
        }
        if (n === 1 && i === 5) {
          await snap('caravan-slip');
          await tap('Close');
          await openRoll();
          await tap(/^Continue night 1 /);
          assert.equal((await state()).step, 8);
        }
        if (n === 1 && i === 6) {
          await tap('Check the ledger');
          await tap('Returning · 1');
          await tap('Inspect ' + b.passenger.name.ar);
          await snap('caravan-first');
          await tap('Put the ledger away');
        }
        if (n === 12 && i === 6) {
          await tap('Check the ledger');
          await tap('Returning · 12');
          await tap('Inspect ' + b.passenger.name.ar);
          await tap('Meaning');
          await snap('caravan-ledger');
          await tap('Close the ledger');
        }
        if (n === 18 && i === 7) {
          await tap('Captain Rashid’s words');
          await snap('caravan-trace');
        }
        await cards.nth(pick).tap();
      }
      if (b.recap) {
        assert.equal((await state()).step, 12);
        for (const row of b.recap) await cards.filter({ hasText: row.ar }).tap();
      }
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (b.recap) {
        await tap(/^Baggage table/);
        for (let j = 0; j < 12; j++) {
          const pack = nextMatch(await state());
          const labels = room.locator('.ev-grid button, .ev-cards button');
          if (n === 6 && j === 0) {
            await labels.nth(pack.choices.findIndex((c) => c.ar !== pack.target.ar)).tap();
            await tap('Show the slip');
            await snap('caravan-pack');
          }
          if (n === 6 && j === 1) {
            await tap('Close');
            await openRoll();
            await tap(/^Baggage table/);
            assert.equal((await state()).packed, 1);
          }
          if (n === 18 && j === 3) {
            await page.setViewportSize(phone);
            await snap('caravan-phone');
            await page.setViewportSize(wide);
          }
          await labels.filter({ hasText: pack.target.ar }).tap();
        }
        await room.getByText(letters[n / 6 - 1].ar, { exact: true }).waitFor();
        if (n === 24) await snap('caravan-letters');
        await tap('Back to the journey');
        console.log('Filed ' + n + ' departures and matched ' + n + ' bundles.');
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await state()).packed, 48);
    await tap('Check the ledger');
    await tap('On the road · 0');
    await snap('caravan-end');
    await tap('Close the ledger');
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    if (inWell) assert.equal((await log()).series[WELL].marks.length, 24);
    console.log(
      'All 24 journeys, four letters, final roster, typed answer, return slip and bundle restores passed.'
    );
  }
  if (inSlate) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[SLATE];
    const title = /^The boy who sold questions/;
    const cards = room.locator('.ev-cards button');
    const stall = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      if (!(await button(title).count())) {
        await tap('Choose a story');
        if (await button(/^Oasis ·/).count()) await tap(/^Oasis ·/);
        if (!(await button(title).count())) {
          await room
            .locator('.ev-grid button')
            .filter({ hasText: 'The man who sold the moon' })
            .tap();
          await tap('Stories');
        }
      }
      await tap(title);
    };
    await stall();
    await tap('How the boy sets his prices');
    await snap('slate-rules');
    await tap('Close the price book');
    await tap('Start night 1');
    let guesses = '';
    for (const b of slate) {
      const n = b.number;
      if (n === 2) await page.setViewportSize(small);
      if (n === 3) await page.setViewportSize(wide);
      if (n === 11) await page.setViewportSize({ width: 960, height: 540 });
      if (n === 12) await page.setViewportSize(wide);
      if ([1, 6, 11, 16, 18, 24].includes(n)) await snap('slate-night-' + n);
      await tap('Next page');
      const quote = n === 1 ? 3 : b.tag;
      guesses += quote;
      if (n === 1) {
        await tap('Meaning');
        await tap('Previous');
        await tap('Next page');
        await tap('Word by word');
        await tap('Next word');
        await snap('slate-price');
        await tap('Close');
        await stall();
        assert.equal((await state()).quotes, undefined);
        await tap(/^Continue night 1 /);
      }
      if (n === 2) await snap('slate-price-small');
      assert.equal(await room.getByText(b.why.ar, { exact: true }).count(), 0);
      await tap([/^For yourself /, /^One fact /, /^Compare /, /^Test /][quote]);
      assert.equal((await state()).quotes, guesses);
      if (n === 1) {
        await tap('Previous');
        assert.equal(await room.getByRole('group', { name: 'Your prediction' }).count(), 0);
        await tap('Next page');
        await tap('Meaning');
        await snap('slate-receipt');
      }
      if (n === 7) {
        await tap('Close');
        await stall();
        await tap(/^Price book/);
        await tap('Earlier price');
        await tap('Meaning');
        await snap('slate-book');
        await tap('Later price');
        await tap('Close the price book');
        await tap(/^Continue night 7 /);
        assert.equal((await state()).quotes, guesses);
      }
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 2 && i === 5) {
          await tap('Shaykh Tariq’s words');
          await tap('Why this price');
          await snap('slate-reason');
        }
        if (n === 4 && i === 8) {
          await cards.nth(1 - pick).tap();
          await tap('Shaykh Tariq’s words');
          await tap('Advice from the stall');
          await snap('slate-clue');
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(q.answer, false));
          await press('Enter');
          continue;
        }
        if (n === 5 && i === 0) await tap('Choose instead');
        await cards.nth(pick).tap();
      }
      if (b.recap) {
        assert.equal((await state()).step, 12);
        for (const row of b.recap) await cards.filter({ hasText: row.ar }).tap();
      }
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (b.recap) {
        await tap(/^Writing desk/);
        for (let j = 0; j < 18; j++) {
          const next = nextLine(await state());
          const choices = room.locator('.ev-grid button');
          if (n === 6 && j === 1) {
            await choices.nth(next.choices.findIndex((c) => c.ar !== next.answer)).tap();
            await tap('The question you chose');
            await snap('slate-hint');
            await tap('Close');
            await stall();
            await tap(/^Writing desk/);
            assert.equal((await state()).written, 1);
          }
          if (n === 12 && j === 2) {
            await page.setViewportSize(phone);
            await tap('Meaning');
            await snap('slate-desk-phone');
            await page.setViewportSize(wide);
          }
          await choices.nth(next.choices.findIndex((c) => c.ar === next.answer)).tap();
        }
        await room.getByText(lettersFromStall[n / 6 - 1].ar, { exact: true }).waitFor();
        if (n === 24) await snap('slate-letters');
        await tap('Back to the stall');
        console.log('Predicted ' + n + ' prices and wrote ' + n + ' questions at the stall.');
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await state()).written, 72);
    assert.equal((await state()).corrections, 1);
    await tap(/^Price book · 23 of 24 matched/);
    await snap('slate-end');
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    if (inWell) assert.equal((await log()).series[WELL].marks.length, 24);
    if (inCaravan) assert.equal((await log()).series[CARAVAN].packed, 48);
    console.log(
      'Completed all 24 nights, 216 replies, four summaries, saved guesses, writing desk and four letters.'
    );
  }
  if (inDoors) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[DOORS];
    const title = /^The seven doors/;
    const cards = room.locator('.ev-cards button');
    const house = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      if (!(await button(title).count())) {
        await tap('Choose a story');
        if (await button(/^Oasis ·/).count()) await tap(/^Oasis ·/);
        if (!(await button(title).count())) {
          await tap('Close');
          await street('EVE-OAS-22');
          await open();
          if (await button('Stories').count()) await tap('Stories');
        }
      }
      await tap(title);
    };
    await house();
    await tap('Start night 1');
    let leads = '';
    for (const b of doors) {
      const n = b.number;
      if (n === 2) await page.setViewportSize(small);
      if (n === 3) await page.setViewportSize(wide);
      if (n === 11) await page.setViewportSize({ width: 960, height: 540 });
      if (n === 12) await page.setViewportSize(wide);
      assert.equal(await room.locator('.ev-kicker bdi').innerText(), household[b.room].stud.ar);
      if ([1, 4, 7, 11, 14, 16, 19, 24].includes(n)) await snap('doors-night-' + n);
      await tap('Next page');
      const branch = n % 2;
      leads += branch;
      if (n === 1) {
        await tap('Meaning');
        await tap('Previous');
        await tap('Next page');
        await tap('Word by word');
        await tap('Next word');
        await snap('doors-leads');
        await tap('Close');
        await house();
        assert.equal((await state()).traces, undefined);
        await tap(/^Continue night 1 /);
      }
      if (n === 2) await snap('doors-leads-small');
      assert.equal(await room.getByText(b.traces[branch].after, { exact: true }).count(), 0);
      await room.getByRole('group', { name: 'Investigate' }).locator('button').nth(branch).tap();
      assert.equal((await state()).traces, leads);
      if (n === 1) {
        await tap('Previous');
        assert.equal(await room.getByRole('group', { name: 'Investigate' }).count(), 0);
        await tap('Next page');
        await tap('Meaning');
        await room.getByText(b.traces[branch].after, { exact: true }).waitFor();
        await snap('doors-outcome');
      }
      if (n === 7) {
        await tap('Close');
        await house();
        await tap(/^Husna’s notebook/);
        await tap('Earlier lead');
        await tap('Meaning');
        await snap('doors-book');
        await tap('Later lead');
        await tap(/^Door 2 · Iman/);
        await room.getByText(doors[3].traces[0].after, { exact: true }).waitFor();
        await tap('Close the notebook');
        await tap(/^Continue night 7 /);
        assert.equal((await state()).traces, leads);
      }
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 2 && i === 2) {
          await tap('Husna’s words');
          await tap('Husna’s notes');
          await snap('doors-notes');
        }
        if (n === 4 && i === 5) {
          await cards.nth((pick + 1) % 3).tap();
          await tap('Husna’s words');
          await tap('Name of the object');
          await snap('doors-clue');
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(q.answer, false));
          await press('Enter');
          continue;
        }
        if (n === 4 && i === 6) await tap('Choose instead');
        await cards.nth(pick).tap();
      }
      if (b.recap) {
        assert.equal((await state()).step, 12);
        for (const row of b.recap) await cards.filter({ hasText: row.ar }).tap();
      }
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (n % 3 === 0) {
        await tap(/^House book/);
        for (let j = 0; j < (n === 24 ? 7 : 3); j++) {
          const next = houseEntry(await state());
          const choices = room.getByRole('group', { name: 'House book entries' }).locator('button');
          if (n === 3 && j === 1) {
            await choices.nth(next.choices.findIndex((c) => c.ar !== next.answer)).tap();
            await tap('Check the notebook');
            await snap('doors-hint');
            await tap('Close');
            await house();
            await tap(/^House book/);
            assert.equal((await state()).mapped, 1);
          }
          if (n === 12 && j === 2) {
            await page.setViewportSize(phone);
            await tap('Meaning');
            await snap('doors-ledger-phone');
            await page.setViewportSize(wide);
          }
          if (n === 24 && j === 6) await snap('doors-trail');
          await choices.nth(next.choices.findIndex((c) => c.ar === next.answer)).tap();
        }
        await room
          .getByRole('heading', {
            name: n === 24 ? 'The trail of the key' : 'Your house book',
            exact: true,
          })
          .waitFor();
        if (n === 24) await snap('doors-complete');
        await tap('Back to Husna');
        console.log(
          'Investigated ' + n + ' leads, restored ' + (await state()).mapped + ' entries.'
        );
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await state()).mapped, 28);
    assert.equal((await state()).corrections, 1);
    await tap('Read the trail of the key');
    await tap('Back to Husna');
    await snap('doors-end');
    await tap(/^Husna’s notebook/);
    await tap('What if I had chosen the other lead?');
    await room.getByText(doors[23].traces[1].after, { exact: true }).waitFor();
    await tap('Earlier lead');
    assert.equal(await room.getByText(doors[23].traces[1].after, { exact: true }).count(), 0);
    await tap('Close the notebook');
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    if (inWell) assert.equal((await log()).series[WELL].marks.length, 24);
    if (inCaravan) assert.equal((await log()).series[CARAVAN].packed, 48);
    if (inSlate) assert.equal((await log()).series[SLATE].written, 72);
    console.log(
      'Completed 24 nights, 216 replies, 24 chosen leads, four summaries and 28 entries in the house book.'
    );
  }
  if (inHours) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[HOURS];
    const title = /^The man who was always on time/;
    const cards = room.locator('.ev-cards button');
    const mill = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      if (!(await button(title).count())) {
        await tap('Choose a story');
        if (await button(/^Oasis ·/).count()) await tap(/^Oasis ·/);
        if (!(await button(title).count())) {
          await room
            .locator('.ev-grid button')
            .filter({ hasText: 'The summer the spring stopped' })
            .tap();
          await tap('Stories');
        }
      }
      await tap(title);
    };
    await mill();
    await tap('Read a paper clock');
    await snap('hours-hands');
    await tap('Put the clock away');
    await tap('Start night 1');
    for (const b of hours) {
      const n = b.number;
      if (n === 2) await page.setViewportSize(small);
      if (n === 3) await page.setViewportSize(wide);
      if (n === 11) await page.setViewportSize({ width: 960, height: 540 });
      if (n === 12) await page.setViewportSize(wide);
      await room.getByText('Village time ' + times[n - 1].digits + ' am').waitFor();
      if ([1, 5, 9, 13, 17, 24].includes(n)) await snap('hours-night-' + n);
      await tap('Next page');
      const { start, target } = b.appointment;
      let tick = start;
      if (n === 1) {
        await tap('Meaning');
        await tap('Previous');
        await tap('Next page');
        await tap('Word by word');
        await tap('Next word');
        await tap('Check the time');
        assert.equal((await state()).corrections, 1);
        await tap('See the answer');
        await snap('hours-answer');
        await tap('Back 5 min');
        tick--;
        await tap('Close');
        await mill();
        assert.equal((await state()).hand, tick);
        await tap(/^Continue night 1 /);
        await room
          .getByText('Your paper clock · ' + times[tick].digits + ' am', { exact: true })
          .waitFor();
      }
      if (n === 2) {
        await button('Check the time').scrollIntoViewIfNeeded();
        await snap('hours-clock-small');
      }
      if (n === 6) {
        await button('Check the time').scrollIntoViewIfNeeded();
        await snap('hours-clock');
      }
      while (tick !== target) {
        const delta = target - tick,
          span = [12, 3, 1].find((amount) => amount <= Math.abs(delta));
        const key = (delta < 0 ? 'Back ' : 'Add ') + (span === 12 ? '1 hour' : span * 5 + ' min');
        await tap(key);
        tick += Math.sign(delta) * span;
        assert.equal((await state()).hand, tick);
      }
      await tap('Check the time');
      assert.equal((await state()).hand, undefined);
      await room
        .getByText('Your appointment · ' + times[target].digits + ' am', { exact: true })
        .waitFor();
      if (n === 1) {
        await tap('Previous');
        assert.equal(await room.getByRole('group', { name: 'Set the clock' }).count(), 0);
        await tap('Next page');
        await tap('Meaning');
        await snap('hours-outcome');
      }
      if (n === 7) {
        await tap('Close');
        await mill();
        await tap(/^Paper clock/);
        await tap('Previous appointment');
        await tap('Meaning');
        await snap('hours-book');
        await tap('Next appointment');
        await tap('Put the clock away');
        await tap(/^Continue night 7 /);
      }
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 2 && i === 5) {
          await tap('Khadija’s words');
          await tap('Two readings');
          await snap('hours-interval');
        }
        if (n === 4 && i === 2) {
          await cards.nth((pick + 1) % 3).tap();
          await tap('Khadija’s words');
          await tap('Start of this part');
          await snap('hours-clue');
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(q.answer, false));
          await press('Enter');
          continue;
        }
        if (n === 4 && i === 3) await tap('Choose instead');
        await cards.nth(pick).tap();
      }
      if (b.recap) {
        assert.equal((await state()).step, 12);
        for (const row of b.recap) await cards.filter({ hasText: row.ar }).tap();
      }
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (n % 4 === 0) {
        await tap(/^Arrange tomorrow/);
        for (let j = 0; j < 4; j++) {
          const next = nextDuty(await state());
          const choices = room.getByRole('group', { name: 'Tomorrow’s jobs' }).locator('button');
          if (n === 4 && j === 1) {
            await choices.nth(next.choices.findIndex((c) => c !== next.active)).tap();
            await tap('See the next entry');
            await snap('hours-hint');
            await tap('Close');
            await mill();
            await tap(/^Arrange tomorrow/);
            assert.equal((await state()).jobs, 1);
          }
          if (n === 12 && j === 2) {
            await page.setViewportSize(phone);
            await tap('Meaning');
            await snap('hours-rota-phone');
            await page.setViewportSize(wide);
          }
          if (n === 24 && j === 1) await snap('hours-rota');
          await choices.nth(next.choices.indexOf(next.active)).tap();
        }
        await room.getByRole('heading', { name: 'Tomorrow’s timetable', exact: true }).waitFor();
        if (n === 24) await snap('hours-complete');
        await tap('Back to Khadija');
        console.log('Set ' + n + ' appointments and arranged ' + (await state()).jobs + ' jobs.');
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await state()).jobs, 24);
    assert.equal((await state()).corrections, 2);
    await tap('See tomorrow’s timetable');
    await tap('Back to Khadija');
    await snap('hours-end');
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    if (inWell) assert.equal((await log()).series[WELL].marks.length, 24);
    if (inCaravan) assert.equal((await log()).series[CARAVAN].packed, 48);
    if (inSlate) assert.equal((await log()).series[SLATE].written, 72);
    if (inDoors) assert.equal((await log()).series[DOORS].mapped, 28);
    console.log(
      'Completed 24 nights, 216 replies, 24 analogue time challenges and four summaries, then timed all 24 jobs in six places.'
    );
  }
  if (inDoorstep) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[DOORSTEP];
    const cards = room.locator('.ev-cards button');
    const invite = 'Ask Safiya · Dates on the doorstep';
    const visit = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      if (!(await button(/^Dates on the doorstep/).count())) {
        await tap('Choose a story');
        await tap(/^Oasis ·/);
      }
      await tap(/^Dates on the doorstep/);
    };
    await street(SAFIYA_TENT, true);
    await tap('Next line');
    await tap(invite);
    await tap('Start night 1');
    await tap('Your nights');
    await tap('Safiya’s tent');
    assert.equal((await log()).files[SAFIYA_TENT].page, 1);
    await snap('doorstep-return');
    await tap(invite);
    await tap('Start night 1');
    const guesses = [1, 4, 0, 1, 3, 3];
    for (const b of doorstep) {
      const n = b.number;
      if ([1, 5, 9, 13, 17, 24].includes(n)) await snap('doorstep-night-' + n);
      if (n === 4) await page.setViewportSize(small);
      if (n === 18) await page.setViewportSize({ width: 960, height: 540 });
      if (n === 19) await page.setViewportSize(wide);
      await tap('Next page');
      if (guessNights.includes(n)) {
        const choices = room
          .getByRole('group', { name: 'Who leaves the dates?' })
          .locator('button');
        await choices.first().waitFor();
        if (n === 4) {
          await tap('Meaning');
          await tap('Reopen a clue');
          await tap('Page 1');
          assert.equal(await button('Page 3').count(), 0);
          await snap('doorstep-clue-small');
          await tap('Reopen a clue');
          await choices.first().scrollIntoViewIfNeeded();
          await snap('doorstep-guess-small');
          await tap('Meaning');
        }
        if (n === 16) await snap('doorstep-question');
        if (n === 23) {
          assert.equal(await room.getByText(doorstep[23].pages[0].ar).count(), 0);
          await snap('doorstep-final-guess');
        }
        await choices.nth(guesses[guessNights.indexOf(n)]).tap();
        if (n === 4) {
          await snap('doorstep-answer-small');
          await page.setViewportSize(wide);
        }
        if (n === 8) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 8/);
          assert.equal((await state()).guesses, '14');
          await snap('doorstep-saved');
        }
      } else await tap('Next page');
      if (n === 24) await snap('doorstep-result');
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 10 && i === 2) {
          await cards.nth((pick + 1) % 3).tap();
          await tap('Safiya’s words');
          await snap('doorstep-riddle');
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(q.answer, false));
          await press('Enter');
          continue;
        }
        if (n === 10 && i === 3) await tap('Choose instead');
        if (n === 20 && i === 4) {
          await tap(/^Safiya’s notebook/);
          await tap('Reopen a clue');
          await snap('doorstep-review');
          await tap(/^Safiya’s notebook/);
        }
        await cards.nth(pick).tap();
      }
      if (b.recap) {
        assert.equal((await state()).step, 12);
        for (const row of b.recap) await cards.filter({ hasText: row.ar }).tap();
      }
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (n % 4 === 0) {
        await tap(/^Sort Safiya’s notes/);
        for (let j = 0; j < 4; j++) {
          const next = nextSlip(await state());
          assert.equal(next.number, n - 3 + j);
          if (next.number === 2) {
            await cards.nth((next.slip.label + 1) % 3).tap();
            await tap(/^Open night 2 ·/);
            await snap('doorstep-hint');
            await tap('Close');
            await visit();
            await tap(/^Sort Safiya’s notes/);
            assert.equal((await state()).sorted, 1);
          }
          if (next.number === 12) {
            await page.setViewportSize(phone);
            await tap('Meaning');
            await tap(/^Open night 12 ·/);
            await snap('doorstep-sort-phone');
            await tap('Meaning');
            await page.setViewportSize(wide);
          }
          await cards.nth(next.slip.label).tap();
        }
        await tap(/^Read the sorted notes/);
        if (n === 24) await snap('doorstep-sorted');
        await tap('Back to the tale');
        console.log('Retold ' + n + ' nights, sorted ' + (await state()).sorted + ' notes.');
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await state()).guesses, guesses.join(''));
    assert.equal((await state()).corrections, 1);
    assert.equal((await log()).files[SAFIYA_TENT].page, 1);
    await snap('doorstep-end');
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    if (inHours) assert.equal((await log()).series[HOURS].jobs, 24);
    console.log(
      'Completed 24 nights, six private guesses, 216 replies and four summaries, sorted 24 notes after street entry.'
    );
  }
  if (inCarts) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[CARTS];
    const cards = room.locator('.ev-cards button');
    const shelf = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      await tap('Choose a story');
      await tap(/^Library ·/);
    };
    const visit = async () => {
      await shelf();
      await tap(/^The library that moved house/);
    };
    await shelf();
    await room.locator('.ev-grid button').filter({ hasText: 'The blue one' }).first().tap();
    await tap('Next line');
    await tap('Ask Dima · The library that moved house');
    await tap('The blue one');
    assert.equal((await log()).files['EVE-LIB-09'].page, 1);
    await tap('Stories');
    await tap(/^The library that moved house/);
    await tap('Read the brass plates');
    await tap('31 to 40');
    await snap('carts-plates');
    await tap('Put the plates away');
    await tap('Start night 1');
    for (const b of carts) {
      const n = b.number;
      if ([1, 5, 9, 13, 17, 24].includes(n)) await snap('carts-night-' + n);
      if (n === 2) await page.setViewportSize(small);
      if (n === 11) await page.setViewportSize({ width: 960, height: 540 });
      if (n === 3 || n === 12) await page.setViewportSize(wide);
      await tap('Next page');
      if (n === 1) {
        await tap('Deliver here');
        await tap('Meaning');
        await tap('See the route');
        await snap('carts-clue');
        await tap('Meaning');
      }
      if (n === 2) {
        await button('Deliver here').scrollIntoViewIfNeeded();
        await snap('carts-road-small');
      }
      let at = b.start;
      while (at !== b.destination) {
        const d = b.destination - at;
        const stride = Math.abs(d) >= 5 ? 5 : 1;
        await tap(stride + ' towards ' + (d < 0 ? 'front' : 'back'));
        at += Math.sign(d) * stride;
        assert.equal((await state()).cart, at);
        if (n === 6 && at === b.start + 2) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 6/);
          assert.equal((await state()).cart, at);
          await snap('carts-resumed');
        }
      }
      await tap('Deliver here');
      assert.equal((await state()).step, 2);
      assert.equal((await state()).cart, undefined);
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 10 && i === 2) {
          await cards.nth((pick + 1) % 3).tap();
          if (!(await button('The catalogue card').count())) await tap('Dima’s words');
          await tap('The catalogue card');
          await snap('carts-question');
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(q.answer, false));
          await press('Enter');
          continue;
        }
        if (n === 10 && i === 3) await tap('Choose instead');
        if (n === 4 && i === 5) {
          await tap(/^Dima’s register/);
          await tap('Previous book');
          if (!(await button('The message route').count())) await tap('Dima’s words');
          await tap('The message route');
          await snap('carts-register');
          await tap(/^Dima’s register/);
        }
        await cards.nth(pick).tap();
      }
      if (b.recap) for (const row of b.recap) await cards.filter({ hasText: row.ar }).tap();
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (n % 4 === 0) {
        await tap(/^Match the requests/);
        for (let p = pickup(await state()); p; p = pickup(await state())) {
          const j = (await state()).sent ?? 0;
          const idx = p.choices.findIndex((c) => c.key === p.book.id);
          if (j === 1) {
            await cards.nth((idx + 1) % 4).tap();
            await tap('See the passage');
            await tap('Show this match');
            await snap('carts-dispatch');
            await tap('Close');
            await visit();
            await tap(/^Match the requests/);
            assert.equal((await state()).sent, 1);
          }
          if (j === 24) {
            assert(p.back);
            await page.setViewportSize(phone);
            await tap('Meaning');
            await tap('See the passage');
            await snap('carts-home-phone');
            await tap('Meaning');
            await page.setViewportSize(wide);
            await tap('Back to Dima');
            await tap(/^Find the readers/);
          }
          await cards.nth(idx).tap();
          assert.equal((await state()).sent, j + 1);
        }
        await tap(/^Dispatch book/);
        if (n === 24) await snap('carts-complete');
        await tap('Back to Dima');
        console.log('Retold ' + n + ' nights, filled ' + (await state()).sent + ' slips.');
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await state()).sent, 48);
    assert.equal((await state()).corrections, 2);
    assert.equal((await log()).files['EVE-LIB-09'].page, 1);
    await snap('carts-end');
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    console.log(
      'Completed Dima’s 24 nights, 24 cart deliveries, 216 replies and four summaries, sorted 24 requests and 24 addresses.'
    );
  }
  if (inDay) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[DAY];
    const cards = room.locator('.ev-cards button');
    const shelf = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      await tap('Choose a story');
      await tap(/^Library ·/);
    };
    const visit = async () => {
      await shelf();
      await tap(/^The missing day/);
    };
    await shelf();
    await room
      .locator('.ev-grid button')
      .filter({ hasText: 'Why Farah counts the stairs' })
      .first()
      .tap();
    await tap('Next line');
    await tap('Ask Farah · The missing day');
    await tap('Start night 1');
    await tap('Your nights');
    await tap('Why Farah counts the stairs');
    assert.equal((await log()).files['EVE-LIB-11'].page, 1);
    await tap('Stories');
    await tap(/^The missing day/);
    await tap('Time words');
    await snap('day-words');
    await tap('Time words');
    await tap('Start night 1');
    for (const b of missingDay) {
      const n = b.number;
      if ([1, 5, 9, 13, 17, 24].includes(n)) await snap('day-night-' + n);
      if (n === 2) await page.setViewportSize(small);
      if (n === 11) await page.setViewportSize({ width: 960, height: 540 });
      if (n === 3 || n === 12) await page.setViewportSize(wide);
      await tap('Next page');
      if (n === 1) {
        await cards.first().tap();
        await tap('Meaning');
        await tap('Show the time phrase');
        await snap('day-clue');
        await tap('Meaning');
      }
      if (n === 2) {
        await cards.first().scrollIntoViewIfNeeded();
        await snap('day-picker-small');
      }
      await cards.nth(b.target - 13).tap();
      assert.equal((await state()).step, 2);
      if (n === 6) {
        await tap('Close');
        await visit();
        await tap(/^Continue night 6/);
        assert.equal((await state()).step, 2);
        await snap('day-resumed');
      }
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 10 && i === 2) {
          await cards.nth((pick + 1) % 2).tap();
          await tap('Farah’s words');
          await tap('Read the example');
          await snap('day-question');
          await tap('Type instead');
          await room.getByRole('textbox').fill(canonical(q.answer, false));
          await press('Enter');
          continue;
        }
        if (n === 10 && i === 3) await tap('Choose instead');
        if (n === 4 && i === 5) {
          await tap(/^Farah’s dates/);
          await tap('Previous example');
          await tap('Farah’s words');
          await tap('Two dates');
          await snap('day-change');
          await tap(/^Farah’s dates/);
        }
        await cards.nth(pick).tap();
      }
      if (b.recap) for (const row of b.recap) await cards.filter({ hasText: row.ar }).tap();
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (n % 4 === 0) {
        await tap(/^Order Huda’s record/);
        for (let p = nextDayLine(await state()); p; p = nextDayLine(await state())) {
          const idx = p.choices.findIndex((c) => c.id === p.next.id);
          if (p.cursor === 1) {
            await cards.nth(p.choices.findIndex((c) => c.id === p.events[4].id)).tap();
            await tap('Check that line');
            await snap('day-slip');
            await tap('Close');
            await visit();
            await tap(/^Order Huda’s record/);
            assert.equal((await state()).lined, 1);
          }
          if (p.cursor === 9) {
            await page.setViewportSize(phone);
            await tap('Meaning');
            await tap('Read a clue');
            await snap('day-notes-phone');
            await tap('Meaning');
            await page.setViewportSize(wide);
          }
          if (p.cursor === 16) {
            await tap('Show next line');
            await snap('day-next');
          }
          await cards.nth(idx).tap();
          assert.equal((await state()).lined, p.cursor + 1);
        }
        await tap(/^Huda’s pages/);
        if (n === 24) {
          await snap('day-complete');
          await tap('Previous note');
          await tap('Next note');
        }
        await tap('Back to Farah');
        console.log('Retold ' + n + ' nights, placed ' + (await state()).lined + ' lines.');
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await state()).lined, 24);
    assert.equal((await state()).corrections, 2);
    assert.equal((await log()).files['EVE-LIB-11'].page, 1);
    await snap('day-end');
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    console.log(
      'Completed Farah’s 24 nights, 24 calendar challenges, 216 replies and four summaries, restored 24 lines with six changes excluded.'
    );
  }
  if (inVillage) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[VILLAGE];
    const cards = room.locator('.ev-cards button');
    const visit = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      await tap('Choose a story');
      await tap(/^Library ·/);
      await tap(/^A dictionary of my village/);
    };
    await street(TASNIM_BOOK, true);
    await tap('Next line');
    await tap('Ask Tasnim · A dictionary of my village');
    await tap('Start night 1');
    await tap('Your nights');
    await tap('What one dot cost');
    assert.equal((await log()).files[TASNIM_BOOK].page, 1);
    await tap('Stories');
    await tap(/^A dictionary of my village/);
    await tap('Start night 1');
    for (const b of village) {
      const n = b.number;
      if ([1, 5, 9, 13, 17, 24].includes(n)) await snap('village-night-' + n);
      if (n === 2) await page.setViewportSize(small);
      if (n === 3 || n === 12) await page.setViewportSize(wide);
      if (n === 11) await page.setViewportSize({ width: 960, height: 540 });
      await tap('Next page');
      if (n === 2) {
        await tap('Meaning');
        await cards.first().scrollIntoViewIfNeeded();
        await snap('village-choose-small');
        await tap('Meaning');
      }
      await cards.nth(n % 2).tap();
      assert.equal((await state()).senses.length, n);
      if (n === 3) {
        await tap('Close');
        await visit();
        await tap(/^Continue night 3/);
        assert.equal((await state()).senses, '101');
        await tap('Meaning');
        await room.getByText(b.senses[1].example.en).scrollIntoViewIfNeeded();
        await snap('village-restored');
        await tap('Meaning');
      }
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        if (n === 5 && i === 2) {
          await cards.nth(1 - pick).tap();
          await tap(/^My dictionary/);
          await tap('Tasnim’s words');
          await snap('village-example');
          await tap('Tasnim’s words');
          await tap('Close dictionary');
        }
        await cards.nth(pick).tap();
      }
      if (b.recap) for (const line of b.recap) await cards.filter({ hasText: line.ar }).tap();
      await cards.nth((n + 1) % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (n % 4 === 0) {
        await tap(/^File your words/);
        for (let w = nextEntry(await state()); w; w = nextEntry(await state())) {
          const i = w.choices.findIndex((c) => c.n === w.answer);
          if (w.cursor === 2) {
            await cards.nth((i + 1) % w.choices.length).tap();
            await tap('Show the gap');
            await snap('village-clue');
            await tap('Close');
            await visit();
            assert.equal((await state()).filed, 2);
            await tap(/^File your words/);
          }
          if (w.cursor === 10) {
            await page.setViewportSize(phone);
            await tap('Letter numbers');
            await cards.nth(i).scrollIntoViewIfNeeded();
            await snap('village-gaps-phone');
            await tap('Letter names');
            await snap('village-alphabet-phone');
            await tap('Letter names');
            await page.setViewportSize(wide);
          }
          if (w.cursor === 18) {
            await tap('Letter numbers');
            await snap('village-second');
          }
          await cards.nth(i).tap();
          assert.equal((await state()).filed, w.cursor + 1);
        }
        if (n === 24) {
          await tap(/^My dictionary/);
          await tap('Meaning');
          await tap(new RegExp(village[0].word.ar));
          await room.getByText(village[0].senses[1].example.ar).scrollIntoViewIfNeeded();
          await snap('village-end');
          await page.setViewportSize(small);
          await room.getByText(village[0].senses[0].example.ar).scrollIntoViewIfNeeded();
          await snap('village-last-small');
          await page.setViewportSize(wide);
        }
        await tap('Back to Tasnim');
        console.log('Retold ' + n + ' nights, filed ' + (await state()).filed + ' words.');
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await state()).corrections, 1);
    assert.equal((await state()).filed, 24);
    assert.equal((await state()).senses, '10'.repeat(12));
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    console.log(
      'Completed 24 village quarrels with 48 meanings, 216 replies, four summaries and 24 alphabetic insertions.'
    );
  }
  // A shared walk for the later Library and Marketplace serials. Each keeps its own
  // visit, exercise, return after a closed panel and side activity below.
  async function playSerial({
    id,
    bookId,
    title,
    teller,
    first,
    returnTo,
    streetEntry = false,
    world = 'Library',
    journey,
    exercise,
    afterExercise,
    onReply,
    atDesk,
    afterStory,
  }) {
    await page.setViewportSize(wide);
    const state = async () => (await log()).series[id];
    const cards = room.locator('.ev-cards button');
    const shelf = async () => {
      await open();
      if (await button('Stories').count()) await tap('Stories');
      await tap('Choose a story');
      await tap(new RegExp('^' + world + ' ·'));
    };
    const visit = async () => {
      await shelf();
      await tap(new RegExp('^' + title));
    };
    if (streetEntry) await street(bookId, true);
    else {
      await shelf();
      await room.locator('.ev-grid button').filter({ hasText: returnTo }).first().tap();
    }
    await tap('Next line');
    await tap('Ask ' + teller + ' · ' + title);
    await tap('Start night 1');
    await tap('Your nights');
    await tap(returnTo);
    assert.equal((await log()).files[bookId].page, 1);
    await tap('Stories');
    await tap(new RegExp('^' + title));
    await tap('Start night 1');
    for (const b of journey) {
      const n = b.number,
        ctx = { b, n, state, cards, visit };
      if ([1, 5, 9, 13, 17, 24].includes(n)) await snap(first + '-night-' + n);
      if (n === 2) await page.setViewportSize(small);
      if (n === 11) await page.setViewportSize({ width: 960, height: 540 });
      if (n === 3 || n === 12) await page.setViewportSize(wide);
      await tap('Next page');
      await exercise(ctx);
      assert.equal((await state()).step, 2);
      await afterExercise?.(ctx);
      await tap('Where were we?');
      for (const [i, q] of b.questions.entries()) {
        const pick = q.choices.findIndex((c) => c.ar === q.answer);
        await onReply?.({ ...ctx, q, pick, i });
        await cards.nth(pick).tap();
      }
      if (b.recap) for (const row of b.recap) await cards.filter({ hasText: row.ar }).tap();
      await cards.nth(n % 2).tap();
      assert.equal((await state()).marks.length, n);
      if (n === 24) await tap('All 24 nights');
      if (n % 4 === 0) {
        await atDesk(ctx);
        console.log(first + ' · ' + n + ' nights retold');
      }
      if (n < 24) await tap('Start night ' + (n + 1));
    }
    assert.equal((await log()).files[bookId].page, 1);
    await afterStory({ state, visit });
    await snap(first + '-complete');
    await tap('Return to the last night');
    await tap('Summary');
    await tap('Close');
    console.log(title + ' · reached the last night, 216 replies and four recaps.');
  }
  if (inLetters)
    await playSerial({
      id: LETTERS,
      bookId: HANI_BOOK,
      title: "The astronomer's neighbour",
      teller: 'Hani',
      first: 'letters',
      returnTo: 'The mistake that became a road',
      journey: skyLetters,
      exercise: async ({ n, b, cards, state, visit }) => {
        if (n === 1) {
          await tap(b.strips[2]);
          await tap('Whole note');
          await snap('letters-fold');
        }
        if (n === 2) {
          await tap('Meaning');
          await cards.first().scrollIntoViewIfNeeded();
          await snap('letters-pieces-small');
          await tap('Meaning');
        }
        await tap(b.strips[0]);
        if (n === 4) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 4/);
          assert.equal((await state()).joined, true);
          await snap('letters-resume');
        }
        await tap(b.strips[1]);
      },
      onReply: async ({ n, i, cards, pick }) => {
        if (n === 5 && i === 2) {
          await cards.nth((pick + 1) % 3).tap();
          await tap('Meaning');
          await snap('letters-intent');
          await tap('Meaning');
        }
      },
      atDesk: async ({ n, cards, state, visit }) => {
        await tap(/^Plan a day on the roof/);
        for (let w = nextRoofJob(await state()); w; w = nextRoofJob(await state())) {
          const i = w.choices.indexOf(w.next);
          if (w.cursor === 0) {
            await cards.nth((i + 1) % 4).tap();
            await tap('Meaning');
            await snap('letters-jobs');
            await tap('Meaning');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Plan a day on the roof/);
            assert.equal((await state()).scheduled, 1);
          }
          if (w.cursor === 8) {
            await page.setViewportSize(phone);
            await tap('Show one day');
            await cards.first().scrollIntoViewIfNeeded();
            await snap('letters-jobs-phone');
            await tap('Show one day');
            await page.setViewportSize(wide);
          }
          await cards.nth(i).tap();
          assert.equal((await state()).scheduled, w.cursor + 1);
        }
        if (n === 24) {
          await tap(/^Finished days/);
          await tap('Earlier day');
          await snap('letters-days');
        }
        await tap('Back to Hani');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).scheduled, 24);
        assert.equal((await state()).corrections, 2);
        await tap(/^Correspondence/);
        await tap('Meaning');
        await tap('Previous note');
        await page.setViewportSize(small);
        await button('Next note').scrollIntoViewIfNeeded();
        await snap('letters-post-small');
        await tap('Next note');
        await page.setViewportSize(wide);
      },
    });
  if (inReaders)
    await playSerial({
      id: READERS,
      bookId: BASIM_BOOK,
      title: 'The book that its readers wrote',
      teller: 'Basim',
      first: 'readers',
      returnTo: "The bookseller's confession",
      journey: readers,
      streetEntry: true,
      exercise: async ({ n, state }) => {
        if (n === 2) {
          await tap('Meaning');
          await button('Leave clear').scrollIntoViewIfNeeded();
          await snap('readers-mark-small');
          await tap('Meaning');
        }
        await tap(n % 3 === 0 ? 'Mark for another look' : 'Leave clear');
        assert.equal((await state()).dots.length, n);
      },
      onReply: async ({ n, i, cards, pick }) => {
        if (n === 8 && i === 5) {
          await cards.nth((pick + 1) % 3).tap();
          await tap('Meaning');
          await snap('readers-claim');
          await tap('Meaning');
        }
      },
      atDesk: async ({ state, visit }) => {
        await tap(/^Find a missing reference/);
        for (let w = nextLeaf(await state()); w; w = nextLeaf(await state())) {
          const index = (b) => new RegExp('^' + b.number + ' · ');
          if (w.cursor === 0) {
            const wrong = w.volume.find((b) => b !== w.next);
            await tap(index(wrong));
            await tap('File page ' + wrong.number);
            await tap('Meaning');
            await snap('readers-miss');
            await tap('Meaning');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Find a missing reference/);
            assert.equal((await state()).located, 1);
          }
          await tap(index(w.next));
          if (w.cursor === 7) {
            await page.setViewportSize(phone);
            await button('File page ' + w.next.number).scrollIntoViewIfNeeded();
            await snap('readers-index-phone');
            await page.setViewportSize(wide);
          }
          await tap('File page ' + w.next.number);
          assert.equal((await state()).located, w.cursor + 1);
        }
        await tap('Back to Basim');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).located, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Warda’s sheet/);
        await tap('Meaning');
        await tap('3 · Marked');
        await page.setViewportSize(small);
        await button('Close the sheet').scrollIntoViewIfNeeded();
        await snap('readers-marked-small');
        await page.setViewportSize(wide);
      },
    });
  if (inReserved)
    await playSerial({
      id: RESERVED,
      bookId: MANUSCRIPT_CUP,
      title: 'The empty chair',
      teller: 'Rashida',
      first: 'reserved',
      returnTo: 'A cup in the manuscript room',
      journey: reserved,
      world: 'Palace',
      streetEntry: true,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('reserved-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Rashida');
          await button('Read with Rashida').scrollIntoViewIfNeeded();
          await snap('reserved-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextFinding(await state())) return;
        await tap(/^Follow the traces/);
        for (let w = nextFinding(await state()); w; w = nextFinding(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('reserved-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Follow the traces/);
            assert.equal((await state()).findings, 1);
            await tap('Meaning');
            await tap('Ask Rashida');
            await snap('reserved-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Follow the traces/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('reserved-findings-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).findings, w.cursor + 1);
        }
        await tap('Back to Rashida');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).findings, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Open the record/);
        await tap('Meaning');
        await snap('reserved-list');
        await tap('Back to Rashida');
        await tap('Meaning');
      },
    });
  if (inTongues)
    await playSerial({
      id: TONGUES,
      bookId: PEN_BOOK,
      title: 'The interpreter',
      teller: 'Jumana',
      first: 'tongues',
      returnTo: 'How Raif chooses a pen',
      journey: tongues,
      world: 'Palace',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('tongues-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Jumana');
          await button('Read with Jumana').scrollIntoViewIfNeeded();
          await snap('tongues-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextVersion(await state())) return;
        await tap(/^Read both ways/);
        for (let w = nextVersion(await state()); w; w = nextVersion(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('tongues-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Read both ways/);
            assert.equal((await state()).versions, 1);
            await tap('Meaning');
            await tap('Ask Jumana');
            await snap('tongues-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Read both ways/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('tongues-versions-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).versions, w.cursor + 1);
        }
        await tap('Back to Jumana');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).versions, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Open both letters/);
        await tap('Meaning');
        await snap('tongues-list');
        await tap('Back to Jumana');
        await tap('Meaning');
      },
    });
  if (inCourtesy)
    await playSerial({
      id: COURTESY,
      bookId: SEAT_BOOK,
      title: 'Two old friends and a chair',
      teller: 'Hilal',
      first: 'courtesy',
      returnTo: 'The seat that Rafid will not take',
      journey: courtesy,
      world: 'Palace',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('courtesy-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Hilal');
          await button('Read with Hilal').scrollIntoViewIfNeeded();
          await snap('courtesy-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextHonour(await state())) return;
        await tap(/^Balance the gifts/);
        for (let w = nextHonour(await state()); w; w = nextHonour(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('courtesy-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Balance the gifts/);
            assert.equal((await state()).honours, 1);
            await tap('Meaning');
            await tap('Ask Hilal');
            await snap('courtesy-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Balance the gifts/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('courtesy-honours-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).honours, w.cursor + 1);
        }
        await tap('Back to Hilal');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).honours, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the ledger/);
        await tap('Meaning');
        await snap('courtesy-list');
        await tap('Back to Hilal');
        await tap('Meaning');
      },
    });
  if (inArbour)
    await playSerial({
      id: ARBOUR,
      bookId: LEMON_BOOK,
      title: 'The garden with a plan',
      teller: 'Naima',
      first: 'arbour',
      returnTo: 'Too many lemons',
      journey: arbour,
      world: 'Palace',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('arbour-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Naima');
          await button('Read with Naima').scrollIntoViewIfNeeded();
          await snap('arbour-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextPlot(await state())) return;
        await tap(/^Trace the paths/);
        for (let w = nextPlot(await state()); w; w = nextPlot(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('arbour-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Trace the paths/);
            assert.equal((await state()).plots, 1);
            await tap('Meaning');
            await tap('Ask Naima');
            await snap('arbour-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Trace the paths/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('arbour-plots-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).plots, w.cursor + 1);
        }
        await tap('Back to Naima');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).plots, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read your survey/);
        await tap('Meaning');
        await snap('arbour-list');
        await tap('Back to Naima');
        await tap('Meaning');
      },
    });
  if (inDeputy)
    await playSerial({
      id: DEPUTY,
      bookId: LETTERHEAD_BOOK,
      title: 'Mistaken for somebody important',
      teller: 'Wafiq',
      first: 'deputy',
      returnTo: 'The longest letter in the building',
      journey: deputy,
      world: 'Palace',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('deputy-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Wafiq');
          await button('Read with Wafiq').scrollIntoViewIfNeeded();
          await snap('deputy-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextRuling(await state())) return;
        await tap(/^Read the minutes/);
        for (let w = nextRuling(await state()); w; w = nextRuling(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('deputy-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Read the minutes/);
            assert.equal((await state()).rulings, 1);
            await tap('Meaning');
            await tap('Ask Wafiq');
            await snap('deputy-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Read the minutes/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('deputy-rulings-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).rulings, w.cursor + 1);
        }
        await tap('Back to Wafiq');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).rulings, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the decisions/);
        await tap('Meaning');
        await snap('deputy-list');
        await tap('Back to Wafiq');
        await tap('Meaning');
      },
    });
  if (inMural)
    await playSerial({
      id: MURAL,
      bookId: STAIR_BOOK,
      title: 'The door that was drawn on a wall',
      teller: 'Badia',
      first: 'mural',
      returnTo: 'The stair that is not needed',
      journey: mural,
      world: 'Palace',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('mural-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Badia');
          await button('Read with Badia').scrollIntoViewIfNeeded();
          await snap('mural-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextVisitor(await state())) return;
        await tap(/^Follow the visitors/);
        for (let w = nextVisitor(await state()); w; w = nextVisitor(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('mural-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Follow the visitors/);
            assert.equal((await state()).requests, 1);
            await tap('Meaning');
            await tap('Ask Badia');
            await snap('mural-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Follow the visitors/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('mural-requests-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).requests, w.cursor + 1);
        }
        await tap('Back to Badia');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).requests, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the queue/);
        await tap('Meaning');
        await snap('mural-list');
        await tap('Back to Badia');
        await tap('Meaning');
      },
    });
  if (inIsland)
    await playSerial({
      id: ISLAND,
      bookId: TIDE_BOOK,
      title: 'The island of lost property',
      teller: 'Mays',
      first: 'island',
      returnTo: 'The highest tide of the year',
      journey: island,
      world: 'Coast',
      streetEntry: true,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('island-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Mays');
          await button('Read with Mays').scrollIntoViewIfNeeded();
          await snap('island-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextTicket(await state())) return;
        await tap(/^Hang the tickets/);
        for (let w = nextTicket(await state()); w; w = nextTicket(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('island-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Hang the tickets/);
            assert.equal((await state()).claims, 1);
            await tap('Meaning');
            await tap('Ask Mays');
            await snap('island-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Hang the tickets/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('island-claims-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).claims, w.cursor + 1);
        }
        await tap('Back to Mays');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).claims, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the ticket book/);
        await tap('Meaning');
        await snap('island-list');
        await tap('Back to Mays');
        await tap('Meaning');
      },
    });
  if (inWitness)
    await playSerial({
      id: WITNESS,
      bookId: AMBER_BOOK,
      title: 'Who moved the lamp?',
      teller: 'Luay',
      first: 'witness',
      returnTo: 'The night of the green lamp',
      journey: witness,
      world: 'Coast',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('witness-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Luay');
          await button('Read with Luay').scrollIntoViewIfNeeded();
          await snap('witness-order-small');
          await tap('Meaning');
        }
        if (n === 24) {
          await tap('Meaning');
          await cards.first().scrollIntoViewIfNeeded();
          await snap('witness-verdict');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextDeposition(await state())) return;
        await tap(/^File the evidence/);
        for (let w = nextDeposition(await state()); w; w = nextDeposition(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('witness-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^File the evidence/);
            assert.equal((await state()).statements, 1);
            await tap('Meaning');
            await tap('Ask Luay');
            await snap('witness-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^File the evidence/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('witness-statements-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).statements, w.cursor + 1);
        }
        await tap('Back to Luay');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).statements, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the case file/);
        await tap('Meaning');
        await snap('witness-list');
        await tap('Back to Luay');
        await tap('Meaning');
      },
    });
  if (inVoyages)
    await playSerial({
      id: VOYAGES,
      bookId: STORM_BOOK,
      title: 'The eleven voyages of Zaki',
      teller: 'Zaki',
      first: 'voyages',
      returnTo: 'Zaki in the great storm',
      journey: voyages,
      world: 'Coast',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('voyages-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Zaki');
          await button('Read with Zaki').scrollIntoViewIfNeeded();
          await snap('voyages-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextContradiction(await state())) return;
        await tap(/^Match the details/);
        for (let w = nextContradiction(await state()); w; w = nextContradiction(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('voyages-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Match the details/);
            assert.equal((await state()).crossings, 1);
            await tap('Meaning');
            await tap('Ask Zaki');
            await snap('voyages-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Match the details/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('voyages-crossings-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).crossings, w.cursor + 1);
        }
        await tap('Back to Zaki');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).crossings, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the two accounts/);
        await tap('Meaning');
        await snap('voyages-list');
        await tap('Back to Zaki');
        await tap('Meaning');
      },
    });
  if (inDiver)
    await playSerial({
      id: DIVER,
      bookId: PEARL_BOOK,
      title: "The diver's notebook",
      teller: 'Salwa',
      first: 'diver',
      returnTo: 'The pearl that was a button',
      journey: diver,
      world: 'Coast',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('diver-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Salwa');
          await button('Read with Salwa').scrollIntoViewIfNeeded();
          await snap('diver-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextTide(await state())) return;
        await tap(/^Match the finds/);
        for (let w = nextTide(await state()); w; w = nextTide(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('diver-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Match the finds/);
            assert.equal((await state()).soundings, 1);
            await tap('Meaning');
            await tap('Ask Salwa');
            await snap('diver-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Match the finds/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('diver-soundings-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).soundings, w.cursor + 1);
        }
        await tap('Back to Salwa');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).soundings, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the shore register/);
        await tap('Meaning');
        await snap('diver-list');
        await tap('Back to Salwa');
        await tap('Meaning');
      },
    });
  if (inShore)
    await playSerial({
      id: SHORE,
      bookId: BOTTLE_BOOK,
      title: 'Letters from the far shore',
      teller: 'Nisrin',
      first: 'shore',
      returnTo: 'A letter in a bottle',
      journey: shore,
      world: 'Coast',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('shore-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Ask for a date clue');
          await button('Ask for a date clue').scrollIntoViewIfNeeded();
          await snap('shore-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextYear(await state())) return;
        await tap(/^Match the letters/);
        for (let w = nextYear(await state()); w; w = nextYear(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('shore-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Match the letters/);
            assert.equal((await state()).postmarks, 1);
            await tap('Meaning');
            await tap('Ask Nisrin');
            await snap('shore-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Match the letters/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('shore-postmarks-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).postmarks, w.cursor + 1);
        }
        await tap('Back to Nisrin');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).postmarks, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the four years/);
        await tap('Meaning');
        await snap('shore-list');
        await tap('Back to Nisrin');
        await tap('Meaning');
      },
    });
  if (inHelm)
    await playSerial({
      id: HELM,
      bookId: ONION_BOOK,
      title: 'The ship with no captain',
      teller: 'Captain Safiya',
      first: 'helm',
      returnTo: 'The captain who steered by smell',
      journey: helm,
      world: 'Coast',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('helm-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Ask for a clue');
          await button('Ask for a clue').scrollIntoViewIfNeeded();
          await snap('helm-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextMotion(await state())) return;
        await tap(/^Match the concerns/);
        for (let w = nextMotion(await state()); w; w = nextMotion(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('helm-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Match the concerns/);
            assert.equal((await state()).motions, 1);
            await tap('Meaning');
            await tap('Ask Captain Safiya');
            await snap('helm-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Match the concerns/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('helm-motions-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).motions, w.cursor + 1);
        }
        await tap('Back to Captain Safiya');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).motions, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the ship’s minutes/);
        await tap('Meaning');
        await snap('helm-list');
        await tap('Back to Captain Safiya');
        await tap('Meaning');
      },
    });
  if (inSoup)
    await playSerial({
      id: SOUP,
      bookId: CLOUD_BOOK,
      title: 'The soup house',
      teller: 'Harun',
      first: 'soup',
      returnTo: 'A cloud in the kitchen',
      journey: soup,
      world: 'Mountain',
      streetEntry: true,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('soup-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await page.getByText('Read the two amounts', { exact: true }).tap();
          await tap('Count with Harun');
          await button('Count with Harun').scrollIntoViewIfNeeded();
          await snap('soup-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextBowl(await state())) return;
        await tap(/^Set the supper table/);
        for (let w = nextBowl(await state()); w; w = nextBowl(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('soup-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Set the supper table/);
            assert.equal((await state()).bowls, 1);
            await tap('Meaning');
            await tap('Ask the cook');
            await snap('soup-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Set the supper table/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('soup-bowls-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).bowls, w.cursor + 1);
        }
        await tap('Back to Harun');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).bowls, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the cook’s account/);
        await tap('Meaning');
        await snap('soup-list');
        await tap('Back to Harun');
        await tap('Meaning');
      },
    });
  if (inPromise)
    await playSerial({
      id: PROMISE,
      bookId: GOAT_BOOK,
      title: 'The bridge that was promised',
      teller: 'Imad',
      first: 'promise',
      returnTo: 'The visitor who was afraid of goats',
      journey: promise,
      world: 'Mountain',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('promise-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read the names');
          await button('Read the names').scrollIntoViewIfNeeded();
          await snap('promise-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextPledge(await state())) return;
        await tap(/^Match the promises/);
        for (let w = nextPledge(await state()); w; w = nextPledge(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('promise-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Match the promises/);
            assert.equal((await state()).bridges, 1);
            await tap('Meaning');
            await tap('Ask Imad');
            await snap('promise-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Match the promises/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('promise-bridges-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).bridges, w.cursor + 1);
        }
        await tap('Back to Imad');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).bridges, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the bridge book/);
        await tap('Meaning');
        await snap('promise-list');
        await tap('Back to Imad');
        await tap('Meaning');
      },
    });
  if (inApprentice)
    await playSerial({
      id: APPRENTICE,
      bookId: ROPE_BOOK,
      title: 'The apprentice who listened',
      teller: 'Anwar',
      first: 'apprentice',
      returnTo: 'A rope as long as a story',
      journey: apprentice,
      world: 'Mountain',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('apprentice-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Hisham');
          await button('Read with Hisham').scrollIntoViewIfNeeded();
          await snap('apprentice-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextListener(await state())) return;
        await tap(/^Help the visitors/);
        for (let w = nextListener(await state()); w; w = nextListener(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('apprentice-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Help the visitors/);
            assert.equal((await state()).gestures, 1);
            await tap('Meaning');
            await tap('Ask Anwar');
            await snap('apprentice-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Help the visitors/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('apprentice-gestures-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).gestures, w.cursor + 1);
        }
        await tap('Back to Anwar');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).gestures, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the visitors’ book/);
        await tap('Meaning');
        await snap('apprentice-list');
        await tap('Back to Anwar');
        await tap('Meaning');
      },
    });
  if (inGuide)
    await playSerial({
      id: GUIDE,
      bookId: PATH_BOOK,
      title: 'The last guide',
      teller: 'Mariam',
      first: 'guide',
      returnTo: 'A path that moved',
      journey: guide,
      world: 'Mountain',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('guide-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Ask Hamid');
          await button('Ask Hamid').scrollIntoViewIfNeeded();
          await snap('guide-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextGuide(await state())) return;
        await tap(/^Match the questions/);
        for (let w = nextGuide(await state()); w; w = nextGuide(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('guide-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Match the questions/);
            assert.equal((await state()).guidance, 1);
            await tap('Meaning');
            await tap('Ask Mariam');
            await snap('guide-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Match the questions/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('guide-guidance-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).guidance, w.cursor + 1);
        }
        await tap('Back to Mariam');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).guidance, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the trail book/);
        await tap('Meaning');
        await snap('guide-list');
        await tap('Back to Mariam');
        await tap('Meaning');
      },
    });
  if (inWinters)
    await playSerial({
      id: WINTERS,
      bookId: LAMP_BOOK,
      title: 'Three winters',
      teller: 'Hana',
      first: 'winters',
      returnTo: 'Who lights the first lamp?',
      journey: winters,
      world: 'Mountain',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('winters-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Find both verbs');
          await button('Find both verbs').scrollIntoViewIfNeeded();
          await snap('winters-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextWinter(await state())) return;
        await tap(/^Match the memories/);
        for (let w = nextWinter(await state()); w; w = nextWinter(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('winters-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Match the memories/);
            assert.equal((await state()).seasons, 1);
            await tap('Meaning');
            await tap('Ask the storyteller');
            await snap('winters-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Match the memories/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('winters-seasons-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).seasons, w.cursor + 1);
        }
        await tap('Back to the table');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).seasons, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Compare the winters/);
        await tap('Meaning');
        await snap('winters-list');
        await tap('Back to the table');
        await tap('Meaning');
      },
    });
  if (inMist)
    await playSerial({
      id: MIST,
      bookId: BOOTS_BOOK,
      title: 'The village above the cloud',
      teller: 'Adila',
      first: 'mist',
      returnTo: 'Two friends and one pair of boots',
      journey: mist,
      world: 'Mountain',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('mist-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Change places with Adila');
          await button('Change places with Adila').scrollIntoViewIfNeeded();
          await snap('mist-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextMountainPost(await state())) return;
        await tap(/^Sort the post/);
        for (let w = nextMountainPost(await state()); w; w = nextMountainPost(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('mist-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Sort the post/);
            assert.equal((await state()).mail, 1);
            await tap('Meaning');
            await tap('Ask Adila');
            await snap('mist-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Sort the post/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('mist-mail-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).mail, w.cursor + 1);
        }
        await tap('Back to Adila');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).mail, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the delivered letters/);
        await tap('Meaning');
        await snap('mist-list');
        await tap('Back to Adila');
        await tap('Meaning');
      },
    });
  if (inEmbers)
    await playSerial({
      id: EMBERS,
      bookId: ASH_BOOK,
      title: 'The fire that was never put out',
      teller: 'Khalida',
      first: 'embers',
      returnTo: 'Ashes',
      journey: embers,
      world: 'Camp',
      streetEntry: true,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('embers-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Ask about the ending');
          await button('Ask about the ending').scrollIntoViewIfNeeded();
          await snap('embers-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextTray(await state())) return;
        await tap(/^Follow the gifts/);
        for (let w = nextTray(await state()); w; w = nextTray(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('embers-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Follow the gifts/);
            assert.equal((await state()).handoffs, 1);
            await tap('Meaning');
            await tap('Ask Khalida');
            await snap('embers-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Follow the gifts/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('embers-handoffs-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).handoffs, w.cursor + 1);
        }
        await tap('Back to Khalida');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).handoffs, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the register/);
        await tap('Meaning');
        await snap('embers-list');
        await tap('Back to Khalida');
        await tap('Meaning');
      },
    });
  if (inDrifts)
    await playSerial({
      id: DRIFTS,
      bookId: SAND_BOOK,
      title: 'The map in the sand',
      teller: 'Mahdi',
      first: 'drifts',
      returnTo: 'The well in the story',
      journey: drifts,
      world: 'Camp',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('drifts-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Ask about the wind');
          await button('Ask about the wind').scrollIntoViewIfNeeded();
          await snap('drifts-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextTrail(await state())) return;
        await tap(/^Walk the rim/);
        for (let w = nextTrail(await state()); w; w = nextTrail(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('drifts-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Walk the rim/);
            assert.equal((await state()).routes, 1);
            await tap('Meaning');
            await tap('Ask Mahdi');
            await snap('drifts-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Walk the rim/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('drifts-routes-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).routes, w.cursor + 1);
        }
        await tap('Back to Mahdi');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).routes, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read your maps/);
        await tap('Meaning');
        await snap('drifts-list');
        await tap('Back to Mahdi');
        await tap('Meaning');
      },
    });
  if (inCousin)
    await playSerial({
      id: COUSIN,
      bookId: ARWA_BOOK,
      title: "Yusra's cousin and the wolf",
      teller: 'Yusra',
      first: 'cousin',
      returnTo: 'What Arwa actually saw',
      journey: cousin,
      world: 'Camp',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('cousin-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Ask about the change');
          await button('Ask about the change').scrollIntoViewIfNeeded();
          await snap('cousin-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextPairing(await state())) return;
        await tap(/^Compare the notebooks/);
        for (let w = nextPairing(await state()); w; w = nextPairing(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('cousin-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Compare the notebooks/);
            assert.equal((await state()).versions, 1);
            await tap('Meaning');
            await tap('Ask Yusra');
            await snap('cousin-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Compare the notebooks/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('cousin-versions-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).versions, w.cursor + 1);
        }
        await tap('Back to Yusra');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).versions, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read both books/);
        await tap('Meaning');
        await snap('cousin-list');
        await tap('Back to Yusra');
        await tap('Meaning');
      },
    });
  if (inSaddle)
    await playSerial({
      id: SADDLE,
      bookId: HERDER_BOOK,
      title: 'The blue camel',
      teller: 'Rafi',
      first: 'saddle',
      returnTo: 'The herder who could count to four',
      journey: saddle,
      world: 'Camp',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('saddle-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Match with Rafi');
          await button('Match with Rafi').scrollIntoViewIfNeeded();
          await snap('saddle-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextSighting(await state())) return;
        await tap(/^Weigh the reports/);
        for (let w = nextSighting(await state()); w; w = nextSighting(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('saddle-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Weigh the reports/);
            assert.equal((await state()).testimony, 1);
            await tap('Meaning');
            await tap('Ask Rafi');
            await snap('saddle-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Weigh the reports/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('saddle-testimony-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).testimony, w.cursor + 1);
        }
        await tap('Back to Rafi');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).testimony, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read your reports/);
        await tap('Meaning');
        await snap('saddle-list');
        await tap('Back to Rafi');
        await tap('Meaning');
      },
    });
  if (inNames)
    await playSerial({
      id: NAMES,
      bookId: SPOON_BOOK,
      title: 'The guest with no name',
      teller: 'Nahla',
      first: 'names',
      returnTo: 'The guest who took the spoon',
      journey: names,
      world: 'Camp',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('names-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Nahla');
          await button('Read with Nahla').scrollIntoViewIfNeeded();
          await snap('names-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextName(await state())) return;
        await tap(/^Hang the slips/);
        for (let w = nextName(await state()); w; w = nextName(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('names-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Hang the slips/);
            assert.equal((await state()).initials, 1);
            await tap('Meaning');
            await tap('Ask Nahla');
            await snap('names-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Hang the slips/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('names-initials-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).initials, w.cursor + 1);
        }
        await tap('Back to Nahla');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).initials, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the letters/);
        await tap('Meaning');
        await snap('names-list');
        await tap('Back to Nahla');
        await tap('Meaning');
      },
    });
  if (inCrossing)
    await playSerial({
      id: CROSSING,
      bookId: SHORTCUT_BOOK,
      title: 'The long way to the sea',
      teller: 'Murad',
      first: 'crossing',
      returnTo: 'A journey of one day that took a year',
      journey: crossing,
      world: 'Camp',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('crossing-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Murad');
          await button('Read with Murad').scrollIntoViewIfNeeded();
          await snap('crossing-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextGuest(await state())) return;
        await tap(/^Follow the guests/);
        for (let w = nextGuest(await state()); w; w = nextGuest(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('crossing-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Follow the guests/);
            assert.equal((await state()).guests, 1);
            await tap('Meaning');
            await tap('Ask Murad');
            await snap('crossing-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Follow the guests/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('crossing-guests-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).guests, w.cursor + 1);
        }
        await tap('Back to Murad');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).guests, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the guest book/);
        await tap('Meaning');
        await snap('crossing-list');
        await tap('Back to Murad');
        await tap('Meaning');
      },
    });
  if (inFence)
    await playSerial({
      id: FENCE,
      bookId: FIELDS_BOOK,
      title: 'The fence',
      teller: 'Salih',
      first: 'fence',
      returnTo: 'The field that nobody ploughs',
      journey: fence,
      world: 'Farmland',
      streetEntry: true,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('fence-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Swap sides with Salih');
          await button('Swap sides with Salih').scrollIntoViewIfNeeded();
          await snap('fence-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextNotch(await state())) return;
        await tap(/^Sort the years/);
        for (let w = nextNotch(await state()); w; w = nextNotch(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('fence-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Sort the years/);
            assert.equal((await state()).bench, 1);
            await tap('Meaning');
            await tap('Ask Salih');
            await snap('fence-back');
            await tap('Meaning');
          }
          if (w.cursor === 15) {
            await tap('Close');
            await visit();
            await tap(/^Sort the years/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('fence-sort-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).bench, w.cursor + 1);
        }
        await tap('Back to Salih');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).bench, 18);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the years/);
        await tap('Meaning');
        await snap('fence-list');
        await tap('Back to Salih');
        await tap('Meaning');
      },
    });
  if (inFlowers)
    await playSerial({
      id: FLOWERS,
      bookId: ANT_BOOK,
      title: 'The girl who talked to bees',
      teller: 'Rafa',
      first: 'flowers',
      returnTo: 'The weather, according to ants',
      journey: flowers,
      world: 'Farmland',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('flowers-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Rafa');
          await button('Read with Rafa').scrollIntoViewIfNeeded();
          await snap('flowers-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextBed(await state())) return;
        await tap(/^Place the labels/);
        for (let w = nextBed(await state()); w; w = nextBed(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('flowers-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Place the labels/);
            assert.equal((await state()).labelled, 1);
            await tap('Meaning');
            await tap('Ask Rafa');
            await snap('flowers-back');
            await tap('Meaning');
          }
          if (w.cursor === 16) {
            await tap('Close');
            await visit();
            await tap(/^Place the labels/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('flowers-labels-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).labelled, w.cursor + 1);
        }
        await tap('Back to Rafa');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).labelled, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read your map/);
        await tap('Meaning');
        await snap('flowers-list');
        await tap('Back to Rafa');
        await tap('Meaning');
      },
    });
  if (inMill)
    await playSerial({
      id: MILL,
      bookId: SACK_BOOK,
      title: "The miller's silence",
      teller: 'Marwan',
      first: 'mill',
      returnTo: 'A noise in the grain store',
      journey: mill,
      world: 'Farmland',
      streetEntry: true,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('mill-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Count with Hana');
          await button('Count with Hana').scrollIntoViewIfNeeded();
          await snap('mill-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        if (!nextReport(await state())) return;
        await tap(/^Ask the witnesses/);
        for (let w = nextReport(await state()); w; w = nextReport(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('mill-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Ask the witnesses/);
            assert.equal((await state()).heard, 1);
            await tap('Meaning');
            await tap('Ask Hana');
            await snap('mill-back');
            await tap('Meaning');
          }
          if (w.cursor === 6) {
            await tap('Close');
            await visit();
            await tap(/^Check the evidence/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('mill-evidence-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).heard, w.cursor + 1);
        }
        await tap('Back to the mill');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).heard, 12);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the accounts/);
        await tap('Meaning');
        await snap('mill-list');
        await tap('Back to the mill');
        await tap('Meaning');
      },
    });
  if (inHarvest)
    await playSerial({
      id: HARVEST,
      bookId: HEN_BOOK,
      title: 'Seven bad harvests',
      teller: 'Samah',
      first: 'harvest',
      returnTo: 'Three ways to catch a hen',
      journey: harvest,
      world: 'Farmland',
      streetEntry: false,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.connect.choices.find((c) => c !== b.connect.answer).ar);
          await snap('harvest-order');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).step, 1);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Read with Samah');
          await button('Read with Samah').scrollIntoViewIfNeeded();
          await snap('harvest-order-small');
          await tap('Meaning');
        }
        await cards.nth(b.connect.choices.indexOf(b.connect.answer)).tap();
      },
      atDesk: async ({ state, visit, cards }) => {
        await tap(/^Hang the slips/);
        for (let w = nextTag(await state()); w; w = nextTag(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('harvest-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Hang the slips/);
            assert.equal((await state()).hung, 1);
            await tap('Meaning');
            await tap('Ask Samah');
            await snap('harvest-back');
            await tap('Meaning');
          }
          if (w.cursor === 14) {
            await tap('Close');
            await visit();
            await tap(/^Fill in the names/);
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('harvest-fold-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).hung, w.cursor + 1);
        }
        await tap('Back to the kitchen');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).hung, 21);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the list/);
        await tap('Meaning');
        await snap('harvest-list');
        await tap('Back to the kitchen');
        await tap('Meaning');
      },
    });
  if (inStable)
    await playSerial({
      id: STABLE,
      bookId: MEADOW_BOOK,
      title: 'The donkey who inherited a farm',
      teller: 'Dawud',
      first: 'stable',
      returnTo: 'Sheep in the wrong meadow',
      journey: stable,
      world: 'Farmland',
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.pick.choices.find((c) => c !== b.pick.answer).ar);
          await snap('stable-place');
        }
        await cards.nth(b.pick.choices.indexOf(b.pick.answer)).tap();
        if (n === 1) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).asked, true);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Ask Dawud');
          await button('Ask Dawud').scrollIntoViewIfNeeded();
          await snap('stable-turn-small');
          await tap('Meaning');
        }
        if (n === 22) await snap('stable-turn');
        await cards.nth(b.offer.choices.indexOf(b.offer.answer)).tap();
        assert.equal((await state()).asked, undefined);
      },
      atDesk: async ({ state, visit, cards }) => {
        await tap(/^Fill the rota/);
        for (let w = nextShift(await state()); w; w = nextShift(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('stable-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Fill the rota/);
            assert.equal((await state()).assigned, 1);
            await tap('Meaning');
            await tap('Ask Dawud');
            await snap('stable-change');
            await tap('Meaning');
          }
          if (w.cursor === 17) {
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('stable-rota-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).assigned, w.cursor + 1);
        }
        await tap('Back to the stable');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).assigned, 48);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the rota/);
        await tap('Previous day');
        await tap('Meaning');
        await snap('stable-four');
        await tap('Back to the stable');
        await tap('Meaning');
      },
    });
  if (inRiver)
    await playSerial({
      id: RIVER,
      bookId: SLUICE_BOOK,
      title: 'The year the river moved',
      teller: 'Shafi and Hanan',
      first: 'river',
      returnTo: 'The night the sluice stuck',
      journey: river,
      world: 'Farmland',
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.front.choices.find((c) => c !== b.front.answer).ar);
          await snap('river-place');
        }
        await cards.nth(b.front.choices.indexOf(b.front.answer)).tap();
        if (n === 1) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).pivot, true);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Said’s compass');
          await button('Said’s compass').scrollIntoViewIfNeeded();
          await snap('river-turn-small');
          await tap('Meaning');
        }
        if (n === 22) await snap('river-turn');
        await cards.nth(b.back.choices.indexOf(b.back.answer)).tap();
        assert.equal((await state()).pivot, undefined);
      },
      atDesk: async ({ state, visit, cards }) => {
        await tap(/^Walk the map/);
        for (let w = nextLeg(await state()); w; w = nextLeg(await state())) {
          if (w.cursor === 0) {
            await cards.nth(w.choices.findIndex((p) => p !== w.answer)).tap();
            await snap('river-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Walk the map/);
            assert.equal((await state()).traced, 1);
            await tap('Earlier on this route');
            assert.equal(
              await button('Earlier on this route').getAttribute('aria-expanded'),
              'true'
            );
            await tap('Earlier on this route');
            await tap('Meaning');
            await tap('Said’s compass');
            await snap('river-change');
            await tap('Meaning');
          }
          if (w.cursor === 17) {
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('river-map-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).traced, w.cursor + 1);
        }
        await tap('Back to the river');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).traced, 72);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the routes/);
        await tap('Previous route');
        await tap('Meaning');
        await snap('river-four');
        await tap('Back to the river');
        await tap('Meaning');
      },
    });
  if (inBarter)
    await playSerial({
      id: BARTER,
      bookId: CUSHION_BOOK,
      title: 'The night market',
      teller: 'Razan',
      first: 'barter',
      returnTo: 'The cushion by the wall',
      journey: barter,
      world: 'Marketplace',
      streetEntry: true,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.stall.offer.ar);
          await snap('barter-offer');
        }
        await cards.nth(b.front.choices.indexOf(b.front.answer)).tap();
        if (n === 1) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).flipped, true);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Help from Razan');
          await button('Help from Razan').scrollIntoViewIfNeeded();
          await snap('barter-ask-small');
          await tap('Meaning');
        }
        if (n === 22) await snap('barter-ask');
        await cards.nth(b.back.choices.indexOf(b.back.answer)).tap();
        assert.equal((await state()).flipped, undefined);
      },
      atDesk: async ({ state, visit, cards }) => {
        await tap(/^Complete a circle/);
        for (let w = nextExchange(await state()); w; w = nextExchange(await state())) {
          const choices = w.choices.filter((p) => p.name !== w.host);
          if (w.cursor === 0) {
            await cards.nth(choices.findIndex((p) => p.name !== w.answer)).tap();
            await snap('barter-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Complete a circle/);
            assert.equal((await state()).linked, 1);
            await tap('Meaning');
            await tap('Follow the thread');
            await snap('barter-change');
            await tap('Meaning');
          }
          if (w.cursor === 17) {
            await page.setViewportSize(phone);
            await cards.first().scrollIntoViewIfNeeded();
            await snap('barter-match-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(choices.findIndex((p) => p.name === w.answer)).tap();
          assert.equal((await state()).linked, w.cursor + 1);
        }
        await tap('Back to Razan');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).linked, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the circles/);
        await tap('Circle 2');
        await tap('Meaning');
        await snap('barter-four');
        await tap('Back to Razan');
        await tap('Meaning');
      },
    });
  if (inInn)
    await playSerial({
      id: INN,
      bookId: YARD_BOOK,
      title: 'The inn at the crossroads',
      teller: 'Usama',
      first: 'inn',
      returnTo: 'The yard when it is empty',
      journey: inn,
      world: 'Marketplace',
      exercise: async ({ b, n, state, visit }) => {
        if (n === 1) {
          await tap('Place 5');
          await tap('Serve here');
          await snap('inn-hint');
        }
        await tap('Place ' + b.target);
        if (n === 1) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).plate, b.target);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Show the place');
          await button('Show the place').scrollIntoViewIfNeeded();
          await snap('inn-seats-small');
          const boxes = await room.locator('[role="group"] button').evaluateAll((list) =>
            list.map((item) => {
              const { x, y, width, height } = item.getBoundingClientRect();
              return { x, y, width, height };
            })
          );
          assert.equal(boxes.length, 5);
          assert.ok(
            boxes.every(
              (b, i) =>
                b.width >= 44 &&
                b.height >= 44 &&
                b.y === boxes[0].y &&
                (i === 0 || b.x > boxes[i - 1].x)
            )
          );
          await tap('Meaning');
        }
        if (n === 22) await snap('inn-order');
        await tap('Serve here');
        assert.equal((await state()).plate, undefined);
      },
      onReply: async ({ n, i }) => {
        if (n === 13 && i === 8) {
          await tap('Usama’s words');
          await tap('Read the first two pages again');
          await snap('inn-evidence');
        }
      },
      atDesk: async ({ state, visit }) => {
        await tap(/^Serve across the table/);
        for (let w = nextPlace(await state()); w; w = nextPlace(await state())) {
          if (w.cursor === 0) {
            await tap('Place ' + (6 - w.answer));
            await snap('inn-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Serve across the table/);
            assert.equal((await state()).served, 1);
            await tap('Meaning');
            await tap('Usama’s way');
            await snap('inn-change');
            await tap('Meaning');
          }
          if (w.cursor === 17) {
            await page.setViewportSize(phone);
            await button('Place ' + w.answer).scrollIntoViewIfNeeded();
            await snap('inn-change-phone');
            await page.setViewportSize(wide);
          }
          await tap('Place ' + w.answer);
          assert.equal((await state()).served, w.cursor + 1);
        }
        await tap('Back to Usama');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).served, 48);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the guest list/);
        await tap('Earlier guest');
        await tap('Meaning');
        await snap('inn-book');
        await tap('Back to Usama');
        await tap('Meaning');
      },
    });
  if (inKiln)
    await playSerial({
      id: KILN,
      bookId: CUP_BOOK,
      title: "The potter's three daughters",
      teller: 'Salma',
      first: 'kiln',
      returnTo: 'The same cup every year',
      journey: kiln,
      world: 'Marketplace',
      streetEntry: true,
      exercise: async ({ b, n, state, visit, cards }) => {
        if (n === 1) {
          await tap(b.names.find((p) => p !== b.actor).ar);
          await snap('kiln-actor');
        }
        await tap(b.actor.ar);
        if (n === 1) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).turned, true);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Salma’s example');
          await button('Salma’s example').scrollIntoViewIfNeeded();
          await snap('kiln-pass-small');
          await tap('Meaning');
        }
        if (n === 22) await snap('kiln-pass');
        await cards.nth(b.forms.indexOf(b.pass.result)).tap();
        assert.equal((await state()).turned, undefined);
      },
      atDesk: async ({ state, visit, cards }) => {
        await tap(/^Call across the workshop/);
        for (let w = nextCall(await state()); w; w = nextCall(await state())) {
          if (w.cursor === 0) {
            await tap(w.choices.find((x) => x !== w.answer).ar);
            await snap('kiln-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Call across the workshop/);
            assert.equal((await state()).called, 1);
            await tap('Meaning');
            await tap('Salma’s example');
            await snap('kiln-change');
            await tap('Meaning');
          }
          if (w.cursor === 17) {
            await page.setViewportSize(phone);
            await button(w.answer.ar).scrollIntoViewIfNeeded();
            await snap('kiln-call-phone');
            await page.setViewportSize(wide);
          }
          await cards.nth(w.choices.indexOf(w.answer)).tap();
          assert.equal((await state()).called, w.cursor + 1);
        }
        await tap('Back to Salma');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).called, 48);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the workshop calls/);
        await tap('Earlier job');
        await tap('Meaning');
        await snap('kiln-four');
        await tap('Back to Salma');
        await tap('Meaning');
      },
    });
  if (inPledge)
    await playSerial({
      id: PLEDGE,
      bookId: PLANK_BOOK,
      title: 'The weight of a word',
      teller: 'Tahir',
      first: 'pledge',
      returnTo: 'A bargain that both sides lost',
      journey: pledge,
      world: 'Marketplace',
      exercise: async ({ b, n, state, visit }) => {
        if (n === 1) {
          await tap(b.pieces[1].ar);
          await tap('Seal this copy');
        }
        await tap(b.word);
        if (n === 1) {
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).stamp, 0);
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('See Tahir’s copy');
          await button('See Tahir’s copy').scrollIntoViewIfNeeded();
          await snap('pledge-seal-small');
          await tap('Meaning');
        }
        if (n === 22) await snap('pledge-seal');
        await tap('Seal this copy');
        assert.equal((await state()).stamp, undefined);
      },
      atDesk: async ({ state, visit }) => {
        await tap(/^Compare two accounts/);
        for (let w = nextCopy(await state()); w; w = nextCopy(await state())) {
          if (w.cursor === 0) {
            await tap(rulings.find((x) => x !== w.answer).ar);
            await snap('pledge-first');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Compare two accounts/);
            assert.equal((await state()).checked, 1);
            await tap('Meaning');
            await tap('Tahir’s reason');
            await snap('pledge-revision');
            await tap('Meaning');
          }
          if (w.cursor === 17) {
            await page.setViewportSize(phone);
            await button(w.answer.ar).scrollIntoViewIfNeeded();
            await snap('pledge-revision-phone');
            await page.setViewportSize(wide);
          }
          await tap(w.answer.ar);
          assert.equal((await state()).checked, w.cursor + 1);
        }
        await tap('Back to Tahir');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).checked, 48);
        assert.equal((await state()).corrections, 1);
        await tap(/^Read the paired notes/);
        await tap('Note 7');
        await tap('Meaning');
        await snap('pledge-compare');
        await tap('Back to Tahir');
        await tap('Meaning');
      },
    });
  if (inCounter)
    await playSerial({
      id: COUNTER,
      bookId: HALA_BOOK,
      title: 'Forty days a shopkeeper',
      teller: 'Bashir',
      first: 'counter',
      returnTo: 'Thirty years at one counter',
      journey: counter,
      world: 'Marketplace',
      exercise: async ({ b, n, state, visit }) => {
        const goods = [0, 1, 2, 3].filter((i) => b.goods[i].wanted);
        const pick = (i) => tap(new RegExp('^' + (i + 1) + ' · (On shelf|In basket)'));
        await pick(goods[0]);
        if (n === 1) {
          await pick(2);
          await tap('Hand over the basket');
          await pick(2);
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).basket, '0');
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('What to pack');
          await button('What to pack').scrollIntoViewIfNeeded();
          await snap('counter-basket-small');
          await tap('Meaning');
        }
        await pick(goods[1]);
        if (n === 18) await snap('counter-basket');
        await tap('Hand over the basket');
        assert.equal((await state()).basket, undefined);
      },
      atDesk: async ({ state, visit }) => {
        await tap(/^Run the second shift/);
        for (let w = nextParcel(await state()); w; w = nextParcel(await state())) {
          const item = w.goods[w.answer[w.slot]];
          if (w.cursor === 0) {
            await tap(w.goods[1].ar);
            await tap(w.goods[3].ar);
            await snap('counter-blocked');
            await tap('Close');
            await visit();
            await tap(/^Run the second shift/);
            assert.equal((await state()).orders, '3');
            await tap('Undo last parcel');
            await tap('Meaning');
            await tap('Plan this round');
            await snap('counter-shift');
            await tap('Meaning');
          }
          if (w.cursor === 5) {
            await page.setViewportSize(phone);
            await button(item.ar).scrollIntoViewIfNeeded();
            await snap('counter-parcel-phone');
            await page.setViewportSize(wide);
          }
          await tap(item.ar);
          assert.equal((await state()).orders.length, w.cursor + 1);
        }
        await tap('Back to Bashir');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).orders.length, 24);
        assert.equal((await state()).corrections, 1);
        await tap(/^Review the rounds/);
        await tap('Round 1');
        await tap('Meaning');
        await snap('counter-first');
        await tap('Back to Bashir');
        await tap('Meaning');
      },
    });
  if (inReceipts)
    await playSerial({
      id: RECEIPTS,
      bookId: FIG_BOOK,
      title: 'The honest thief',
      teller: 'Sabir',
      first: 'receipts',
      returnTo: 'A debt of one fig',
      journey: receipts,
      world: 'Marketplace',
      exercise: async ({ b, n, state, visit }) => {
        if (n === 1) {
          await tap('3');
          await tap('Pay 3 and return 0');
          await tap('2');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).share, 2);
        }
        await tap(String(b.pay));
        if (n === 2) {
          await tap('Meaning');
          await tap('Work it out');
          await button('Work it out').scrollIntoViewIfNeeded();
          await snap('receipts-count-small');
          await tap('Meaning');
        }
        if (n === 24) await snap('receipts-count');
        await tap('Pay ' + b.pay + ' and return ' + b.returned);
        assert.equal((await state()).share, undefined);
      },
      atDesk: async ({ state, visit }) => {
        await tap(/^Check a wage slip/);
        for (let w = nextReceipt(await state()); w; w = nextReceipt(await state())) {
          if (w.cursor === 0) {
            await tap(w.options.find((c) => c !== w.answer).ar);
            await tap('Meaning');
            await tap('Check the ledger');
            await snap('receipts-worker');
            await tap('Meaning');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Check a wage slip/);
            assert.equal((await state()).settled, 1);
          }
          if (w.cursor === 9) {
            await page.setViewportSize(phone);
            await button(w.answer.ar).scrollIntoViewIfNeeded();
            await snap('receipts-wage-phone');
            await page.setViewportSize(wide);
          }
          await tap(w.answer.ar);
          assert.equal((await state()).settled, w.cursor + 1);
        }
        await tap('Back to Sabir');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).settled, 48);
        assert.equal((await state()).corrections, 1);
        await tap(/^Inspect the board/);
        await tap('5 · Grinding wheat');
        await tap('Meaning');
        await snap('receipts-still-due');
        await tap('Back to Sabir');
        await tap('Meaning');
      },
    });
  if (inGate)
    await playSerial({
      id: GATE,
      bookId: SALT_BOOK,
      title: 'The argument with the camels in it',
      teller: 'Latif',
      first: 'gate',
      returnTo: 'A question nobody could look up',
      journey: gateNights,
      streetEntry: true,
      exercise: async ({ b, n, state, visit }) => {
        if (n === 1) {
          await tap('Record 0');
          await tap('Add 5');
          await tap('Remove 1');
          await tap('Close');
          await visit();
          await tap(/^Continue night 1/);
          assert.equal((await state()).tray, 4);
          await tap('Clear');
        }
        if (n === 2) {
          await tap('Meaning');
          await tap('Show working');
          await button('Unknown').scrollIntoViewIfNeeded();
          await snap('gate-count-small');
          await tap('Meaning');
        }
        if (b.target < 0) await tap('Unknown');
        else {
          for (let i = 0; i < Math.floor(b.target / 5); i++) await tap('Add 5');
          for (let i = 0; i < b.target % 5; i++) await tap('Add 1');
          if (n === 12) {
            await button('Record ' + b.target).scrollIntoViewIfNeeded();
            await snap('gate-count');
          }
          await tap('Record ' + b.target);
        }
        assert.equal((await state()).tray, undefined);
      },
      onReply: async ({ n, i, cards, pick }) => {
        if (n === 8 && i === 5) {
          await cards.nth((pick + 1) % 3).tap();
          await tap('Meaning');
          await snap('gate-retry');
          await tap('Meaning');
        }
      },
      atDesk: async ({ state, visit }) => {
        await tap(/^Mend a torn page/);
        for (let w = nextGap(await state()); w; w = nextGap(await state())) {
          if (w.cursor === 0) {
            await tap(w.options.find((b) => b !== w.page).quote.ar);
            await tap('Meaning');
            await tap('See the original');
            await snap('gate-original');
            await tap('Meaning');
          }
          if (w.cursor === 1) {
            await tap('Close');
            await visit();
            await tap(/^Mend a torn page/);
            assert.equal((await state()).restored, 1);
          }
          if (w.cursor === 7) {
            await page.setViewportSize(phone);
            await button(w.page.quote.ar).scrollIntoViewIfNeeded();
            await snap('gate-mend-phone');
            await page.setViewportSize(wide);
          }
          await tap(w.page.quote.ar);
          assert.equal((await state()).restored, w.cursor + 1);
        }
        await tap('Back to the gate');
      },
      afterStory: async ({ state }) => {
        assert.equal((await state()).restored, 24);
        assert.equal((await state()).corrections, 2);
        await tap(/^Read the restored pages/);
        await tap('24 · Ilyas');
        await tap('Meaning');
        await page.setViewportSize(small);
        await button('Back to the gate').last().scrollIntoViewIfNeeded();
        await snap('gate-restored-small');
        await page.setViewportSize(wide);
        await tap('Back to the gate');
        await tap('Meaning');
      },
    });
  assert(isEvenings(await log()));
  assert.deepEqual(errors, []);
} catch (e) {
  console.error(errors);
  if (page) await page.screenshot({ path: out + 'issue.png' }).catch(() => {});
  throw e;
} finally {
  await browser.close();
}
