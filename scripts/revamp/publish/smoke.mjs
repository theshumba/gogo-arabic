// A fresh Firefox context, never a player's save. Pass the release directory or --live.
import { start as openGarden, step as gardenStep } from '../../../src/revamp/vault/glasshouse/round.js';
import { advice as gardenHint } from '../../../src/revamp/vault/glasshouse/guide.js';
import { bells as glassBells } from '../../../src/revamp/vault/glasshouse/floor.js';
import { diagram } from '../../../src/revamp/vault/faults/instrument.js';
import { byId } from '../../../src/revamp/vault/faults/cabinet.js';
import { enter, initial, tick, warning } from '../../../src/revamp/vault/engine.js';
import { firefox } from '../silent-firefox.mjs';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const dir = process.argv[2];
assert(dir);
const live = dir === '--live';
const base = (live ? 'https://theshumba.github.io' : 'http://127.0.0.1:3257') + '/gogo-arabic/';
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 780 } });
  page.setDefaultTimeout(live ? 30000 : 10000);
  page.on('pageerror', (e) => {
    console.error(e);
    errors.push(e.message);
  });
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push([r.status(), r.url()]);
  });
  await page.route('**/*', async (r) => {
    const u = r.request().url();
    if (!u.startsWith(base)) {
      errors.push(u);
      return r.abort();
    }
    if (live) return r.continue();
    const path = resolve(dir, u.slice(base.length).split('?')[0].replace(/\/$/, '/index.html'));
    if (!path.startsWith(dir + '/') || !existsSync(path)) return r.fulfill({ status: 404 });
    return r.fulfill({ path });
  });
  const shot = async (name) => page.screenshot({ path: '/tmp/gogo-release-' + name + '.png' });
  const btn = (name) => page.getByRole('button', { name }).first().click();
  try {
    await page.goto(base + 'play/?build=' + Date.now());
    await btn('Skip');
    await btn(/new game/i);
    await btn(/^My story/);
    await btn('Try family clothes');
    await btn('I fetched a rope.');
    await shot('my-story');
    await btn('Keep story');
    await btn(/Begin/i);
    await page.locator('canvas').first().waitFor();
    await page.waitForFunction(() => localStorage.getItem('gogo-revamp:place'));
    await page.waitForTimeout(850);
    await shot('room');
    await page.waitForFunction(() => {
      const p = JSON.parse(localStorage.getItem('gogo-revamp:character-v1'));
      return p?.enabled && p.history[0] === '1';
    });
    await page.evaluate(() => {
      const key = 'gogo-revamp:story-v1';
      const o = JSON.parse(localStorage.getItem(key)) || {
        version: 1,
        words: {},
        facts: {},
        trialHistory: [],
        letters: {},
        attempts: [],
        requests: [],
        exchanges: {},
      };
      o.facts = {
        metMum: true,
        errand: true,
        basketKnot: true,
        roadOpen: true,
        oasisMasterPassed: true,
        libraryMasterPassed: true,
        marketArrivalReady: true,
        marketMasterPassed: true,
        farmVillageReady: true,
        campWelcomeReady: true,
        mountainArrivalReady: true,
        coastalArrivalReady: true,
        palaceArrivalReady: true,
        delivered: true,
        bread: true,
      };
      localStorage.setItem(key, JSON.stringify(o));
      // These trips have their own full playthrough. Check that a finished
      // file on an older device can still open its extra game in the release.
      const complete = (choices) => ({ choices, marks: '0'.repeat(150), now: 0 });
      localStorage.setItem(
        'gogo-revamp:inquiry-v1',
        JSON.stringify({
          v: 1,
          files: {
            'INQ-04': complete('010101'),
            'INQ-05': complete('101010'),
            'INQ-06': complete('110011'),
            'INQ-07': complete('100110'),
            'INQ-08': complete('001011'),
            'INQ-09': complete('101101'),
          },
        })
      );
    });
    await page.reload();
    await btn('Skip');
    await btn(/continue/i);
    await page.locator('canvas').first().waitFor();
    await page.waitForTimeout(900);
    for (const label of [
      'Manuscript',
      'The way home',
      'The long table',
      'Letters by hand',
      'The reading room',
      'District stories',
      'The long shelf',
      'Writing room',
      'The inquiry desk',
      'Evening stories',
      'Conversations',
      'Promises',
      'Wardrobe',
      'Cisterns',
      'Homestead',
      'Expeditions',
      'Field guide',
      'Town square',
      'Careers',
      'Letters',
      'Beacon trials',
    ]) {
      await page.keyboard.press('Escape');
      const item = page.getByRole('menuitem', { name: label, exact: label !== 'Manuscript' });
      await item.waitFor();
      if (label === 'Homestead') await shot('menu');
      await item.click();
      const pane =
        label === 'Evening stories' ? page.locator('.ev-room') : page.getByRole('dialog').first();
      await pane.waitFor();
      await page.waitForTimeout(650);
      await shot(label.replaceAll(' ', '-'));
      if (label === 'Manuscript') {
        await btn(/^Page 1,/);
        await btn('Next line');
        await btn('Meanings');
        await page.getByText('The basket was empty.').waitFor();
        await page.waitForTimeout(850);
        await shot('first-leaf');
        await btn(/^Next · Library/);
        await page.waitForTimeout(1100);
        await shot('last-reader');
        await btn('Back to the book');
      }
      if (label === 'Letters by hand') {
        await btn(/^All sheets$/);
        await page.locator('[data-sheet="HAN-01"]').waitFor();
        await shot('handwriting');
        await btn(/^Back to desk$/);
      }
      if (label === 'The long table') {
        await btn(/^Reading/);
        await btn('bread');
        await page.getByText(/Matched without help/).waitFor();
        await shot('long-table');
        await btn('Put away');
      }
      if (label === 'District stories') {
        const story=page.locator('.ep-panel');
        const hit=(k)=>story.locator('[data-'+k+']').first().click();
        await story.locator('[data-episode="STO-OAS-1"]').waitFor();
        await hit('choice="0"');
        await hit('continue');
        await story.locator('[data-at="1"]').waitFor();
        await hit('choice="1"');
        await page.waitForTimeout(650);
        await shot('district-bakery');
        await hit('continue');
        await story.locator('[data-at="2"]').waitFor();
        await hit('choice="1"');
        await story.locator('[data-miss]').waitFor();
        await hit('choice="0"');
        await hit('continue');
        await story.locator('[data-at="3"]').waitFor();
        await page.waitForTimeout(900);
        await shot('district-slip');
      }
      if (label === 'The reading room') {
        await page.locator('[data-file="ladder"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn(/Next note/);
        await page.waitForTimeout(1300);
        await shot('case-notes');
        await page.locator('[data-pick="0"]').click();
        const box = page.getByRole('textbox', { name: 'Your message' });
        await box.focus();
        await page.keyboard.insertText('حمل');
        await page.keyboard.press('Space');
        await page.keyboard.insertText('رجلان السلم إلى السوق');
        await btn('Deliver message');
        await page.getByText('Delivered to Omar').waitFor();
        await page.waitForTimeout(600);
        await shot('letter');
        await btn('All papers');
        // Find an unplayed case in Arabic after doing some writing on another one.
        const find = page.getByRole('searchbox', { name: 'Find a case' });
        await find.fill('سجل الحضور');
        await page.locator('[data-file="attendance"]').waitFor();
        assert.equal(await page.locator('[data-file="ladder"]').count(), 0);
        await shot('register');
        await page.locator('[data-file="attendance"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn('Show meanings');
        await page.getByText('I entered the school every morning.').waitFor();
        await page.waitForTimeout(1050);
        await shot('two-rooms');
        await btn('All papers');
        await find.fill('');
        await page.getByLabel('Choose a district').selectOption('library');
        await find.fill('سجل البر');
        await page.locator('[data-file="doorWord"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn('Show meanings');
        await page.waitForTimeout(1100);
        await shot('readings');
        await page.locator('[data-pick="0"]').click();
        await box.fill('هذا سجل البر');
        await btn('Deliver message');
        await page.getByText(/mark on ba changes/).waitFor();
        await box.fill('هذا سجل البُر');
        await btn('Deliver message');
        await page.getByText(/Delivered to The painter/i).waitFor();
        await page.waitForTimeout(650);
        await shot('painted');
        await btn('All papers');
        await find.fill('The book that came back twice');
        await page.locator('[data-file="returned"]').click();
        await btn(/Open first/);
        await page.waitForTimeout(700);
        await shot('returned');
        await btn('All papers');
        await find.fill('');
        await page.getByLabel('Choose a district').selectOption('market');
        await find.fill('The cracked cup');
        await page.locator('[data-file="cup"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn('Show meanings');
        await page.getByText('There was a fine line and it was not a crack.').waitFor();
        await page.waitForTimeout(900);
        await shot('pottery');
        await page.locator('[data-pick="0"]').click();
        await box.fill('كان الخط ظاهرا لهما قبل النقل');
        await btn('Deliver message');
        await page.getByText(/Delivered to Salma/).waitFor();
        await btn('All papers');
        await find.fill('');
        await page.getByLabel('Choose a district').selectOption('farm');
        await find.fill('الجرّة');
        await page.locator('[data-file="hiss"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn('Show meanings');
        await page.getByText('I heard it too, but I thought it came from the window.').waitFor();
        await page.waitForTimeout(960);
        await shot('whistle');
        await page.locator('[data-pick="0"]').click();
        await box.fill('سمعت أسماء والطباخ صفيرا');
        await btn('Deliver message');
        await page.getByText(/Delivered to Asma/).waitFor();
        await btn('All papers');
        await find.fill('');
        await page.getByLabel('Choose a district').selectOption('camp');
        await find.fill('ملح في الشاي');
        await page.locator('[data-file="saltTea"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn('Show meanings');
        await page.getByText('My first cup is still full.').waitFor();
        await page.waitForTimeout(900);
        await shot('salt-tea');
        await page.locator('[data-pick="0"]').click();
        await box.fill('ما زال الفنجان الأول مملوءا');
        await btn('Deliver message');
        await page.getByText(/Delivered to The host/).waitFor();
        await btn('All papers');
        await find.fill('');
        await page.getByLabel('Choose a district').selectOption('mountain');
        await find.fill('بطانية');
        await page.locator('[data-file="quilt"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn('Show meanings');
        await page.getByText('None of us feels cold just now.').waitFor();
        await page.waitForTimeout(1100);
        await shot('blanket');
        await page.locator('[data-pick="0"]').click();
        await box.fill('الغرفة دافئة الآن وتنقصنا بطانية لليل');
        await btn('Deliver message');
        await page.getByText(/Delivered to Hana/).waitFor();
        await btn('All papers');
        await find.fill('');
        await page.getByLabel('Choose a district').selectOption('coast');
        await find.fill('شبكة');
        await page.locator('[data-file="borrowedNet"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn('Show meanings');
        await page.getByText(/hole in my net/).waitFor();
        await page.waitForTimeout(910);
        await shot('harbour-net');
        await page.locator('[data-pick="0"]').click();
        await box.fill('رتق يونس شبكة وبقي الثقب في شبكة ليلى');
        await btn('Deliver message');
        await page.getByText(/Delivered to Yunus/).waitFor();
        await btn('All papers');
        await find.fill('');
        await page.getByLabel('Choose a district').selectOption('palace');
        await find.fill('Too high for the council');
        await page.locator('[data-file="tallSeat"]').click();
        await btn(/Open first/);
        await btn(/Next note/);
        await btn('Show meanings');
        await page.getByText('We offered the guest our best seat.').waitFor();
        await page.waitForTimeout(1020);
        await shot('council-seat');
        await page.locator('[data-pick="0"]').click();
        await box.fill('اختارت الضيفة الدرجة بعد أن جربت المقعد');
        await btn('Deliver message');
        await page.getByText(/Delivered to Sadiqa/).waitFor();
        await btn('All papers');
        await find.fill('A week and a cake');
        await page.locator('[data-file="lateInvite"]').click();
        await page.getByText('The garden is empty').first().waitFor();
        await page.waitForTimeout(350);
        await shot('late-invite');
        await btn('All papers');
      }
      if (label === 'The inquiry desk') {
        await page.locator('[data-pattern="PAT-001"] button').click();
        await btn('Show meanings');
        await page.waitForTimeout(1300);
        await shot('school-board');
        await btn('The next consonant');
        await page.getByText('Slip 1 / 14').waitFor();
        await btn(/^All patterns$/);
        await btn(/^Long questions$/);
        const field = async (id) => {
          const search = page.locator('.iq-desk input[type=search]');
          if (await search.count()) await search.fill(id);
          await page.locator('[data-matter="' + id + '"] button').first().click();
        };
        const kept = () => page.evaluate(() => localStorage.getItem('gogo-revamp:inquiry-v1'));
        const original = await kept();
        const finishLines = async () => {
          await page.locator('.iq-desk .kt-ar').first().waitFor();
          await page.locator('.iq-desk').evaluate(async (el) => {
            const words = el.getAnimations({ subtree: true }).filter(
              (a) => a.effect?.target?.classList.contains('reply-word')
            );
            await Promise.allSettled(words.map(a => a.finished));
          });
        };
        await page.setViewportSize({ width: 1280, height: 940 });
        await field('INQ-02');
        await btn(/^Read the page/);
        await finishLines();
        await shot('date-jar');
        await btn(/^All files$/);
        await field('INQ-03');
        await btn(/^Read the page/);
        await finishLines();
        await shot('old-road');
        await btn(/^All files$/);
        await field('INQ-04');
        await btn(/^Write Basim a beginning$/);
        await btn(/^A shadow$/);
        await btn(/^Show the meanings$/);
        await btn(/^Turn to page three$/);
        await page.locator('.iq-first h3').evaluate(el => el.scrollIntoView({block:'start'}));
        await finishLines();
        await shot('basim-page');
        await btn(/^All files$/);
        await field('INQ-05');
        await btn(/^Play with Salim’s sister$/);
        await btn(/^One above$/);
        await btn(/^Read it to her$/);
        await btn(/^Her next question$/);
        await btn(/^Two below$/);
        await btn(/^See the meaning$/);
        await btn(/^Read it to her$/);
        await page.locator('.iq-sister h3').evaluate(el => el.scrollIntoView({block:'start'}));
        await finishLines();
        await shot('sister-lesson');
        const picture = async (name) => {
          await page.locator('.iq-first h3').evaluate(el => el.scrollIntoView({block:'start'}));
          await finishLines();
          await shot(name);
        };
        await btn(/^All files$/);
        await field('INQ-06');
        await btn(/^Carry the river books$/);
        await btn(/^Show the meanings$/);
        for (const id of [1,2,0]) await page.locator('[data-volume="' + id + '"]').click();
        await btn(/^Take the basket$/);
        await page.getByRole('button', { name: 'Next crossing' }).waitFor();
        await picture('river-books');
        await btn(/^All files$/);
        await field('INQ-07');
        await btn(/^Weigh bags with Iman$/);
        await btn(/^Show the meanings$/);
        for (const id of [0,1]) await page.locator('[data-bag="' + id + '"]').click();
        await btn(/^Weigh$/);
        await page.locator('[data-weight="1"]').waitFor();
        await page.waitForTimeout(680);
        await picture('weigh-bags');
        await btn(/^All files$/);
        await field('INQ-08');
        await btn(/^Run the bread hatch$/);
        await btn(/^Show the meanings$/);
        await page.locator('[data-dish="2"]').click();
        await btn(/^Fill the bowl$/);
        await page.locator('[data-dish="0"]').click();
        await btn(/^Fold the bread$/);
        await page.locator('[data-dish="1"]').click();
        await picture('kitchen-window');
        await btn(/^Check the ticket$/);
        await btn(/^Serve the trays$/);
        await page.getByRole('button', { name: 'Next order', exact: true }).waitFor();
        await btn(/^All files$/);
        await field('INQ-09');
        await finishLines();
        await shot('four-pebbles');
        await btn(/^Keep Rim’s delivery book$/);
        await btn(/^Show the meanings$/);
        for (const move of ['aside','stamp','aside','aside']) await page.locator('[data-' + move + ']').click();
        await page.locator('[data-review]').click();
        await page.locator('[data-finding="0"]').click();
        await btn(/^Next Thursday$/);
        await btn(/^Show the meanings$/);
        for (const move of ['stamp','stamp','aside','stamp']) await page.locator('[data-' + move + ']').click();
        await page.locator('[data-review]').click();
        await page.getByText(/same delivery as slip 1/).waitFor();
        await picture('rim-pockets');
        await page.setViewportSize({ width: 1280, height: 780 });
        assert.equal(await kept(), original);
      }
      if (label === 'The long shelf') {
        await page.locator('.ls-frame .ls-next').first().click();
        await btn(/^Show meaning$/);
        await page.waitForTimeout(1150);
        await shot('little-hens');
        await btn(/^My shelf$/);
        await btn(/^All books$/);
        await page.getByLabel('Reading length').selectOption('both');
        await page.getByRole('searchbox').fill('The index');
        const choice = page.locator('.ls-grid button').filter({ hasText: 'The index' }).first();
        await choice.waitFor();
        assert((await choice.textContent()).includes('24,162'));
        await choice.click();
        await btn(/^Read the longer chapter$/);
        await page.locator('.ls-extended h3').waitFor();
        await btn(/^Show meaning$/);
        await page.waitForTimeout(1200);
        await shot('two-ribbons');
        await btn(/^Turn the page$/);
        await btn(/^Short edition$/);
        await btn(/^Open longer ribbon$/);
        await page.getByText(/^Page 2 of \d+$/).first().waitFor();
        await btn(/^Short copy$/);
        await btn(/^My shelf$/);
        await btn(/^All books$/);
        await page.getByRole('searchbox').fill('The village that moved');
        await page.locator('.ls-grid button').filter({hasText:'The village that moved'}).first().click();
        await btn(/^Show meaning$/);
        await page.waitForTimeout(1300);
        await shot('village-moved');
        await btn(/^My shelf$/);
        await btn(/^All books$/);
        await page.getByRole('searchbox').fill('The history of a mistake');
        await page.locator('.ls-grid button').filter({hasText:'An unmarked drawer'}).first().click();
        await btn(/^Left drawer$/);
        await page.getByText(/Read Dima’s clue again/).waitFor();
        await btn(/^Right drawer$/);
        await btn(/^Open this copy$/);
        await btn(/^Show meaning$/);
        await shot('basma-gates');
        await btn(/^My shelf$/);
        await btn(/^All books$/);
        await page.getByRole('searchbox').fill('On not saying it');
        await page.locator('.ls-grid button').filter({hasText:'An unmarked drawer'}).first().click();
        await btn(/^Left drawer$/);
        await btn(/^Open this copy$/);
        await btn(/^Show meaning$/);
        await shot('widad-fire');

      }
      if (label === 'Writing room') {
        await btn(/^Open the first page$/);
        await page.locator('[data-mark]').first().waitFor();
        await page.waitForTimeout(1200);
        await shot('first-guest');
      }
      if (label === 'Evening stories') {
        await btn('Sit with Jaddah');
        await page.locator('.ev-read').waitFor();
        await btn(/^Meaning$/);
        await page.waitForTimeout(1460);
        await shot('jaddah');
        await page.setViewportSize({ width: 390, height: 830 });
        await btn('Word by word');
        await btn('Next word');
        await page.waitForTimeout(360);
        await shot('jaddah-phone');
        await page.setViewportSize({ width: 1280, height: 780 });
        for (const [area, title, capture] of [
          [/^Farmland ·/, 'The weather, according to ants', 'ants'],
          [/^Camp ·/, 'Two girls and one camel', 'girls-camel'],
          [/^Mountain/, 'The call that came back different', 'high-call'],
        ]) {
          await btn(/^Stories$/);
          await btn('Choose a story');
          await btn(area);
          await page.locator('.ev-grid button').filter({ hasText: title }).first().click();
          await page.locator('.ev-read').waitFor();
          await btn(/^Meaning$/);
          await page.waitForTimeout(1160);
          await shot(capture);
        }
      }
      if (label === 'Conversations') {
        await btn('Two speakers');
        await page
          .locator('.tc-stack button')
          .filter({ hasText: 'The last date in the jar' })
          .first()
          .click();
        await btn('Show meaning');
        await btn('Next word');
        await page.waitForTimeout(600);
        await shot('talk-date');
      }
      if (label === 'Letters') {
        await btn('Long letters');
        await btn(/^Khadija$/);
        await page.locator('.ink-open').waitFor();
        await page.waitForTimeout(450);
        await shot('long-post');
        await page.locator('.ink-open').click();
        await btn(/Find a word/);
        await page
          .locator('.ink-margin')
          .getByRole('button', { name: 'حَتَّى', exact: true })
          .click();
        await page
          .getByText(/connects an action/)
          .first()
          .waitFor();
        await page.waitForTimeout(450);
        await shot('falls-post');
        await btn(/^All letters$/);
        await btn(/^Short letters$/);
      }
      if (label === 'Promises') {
        await page.locator('[data-knot="HOME-1"]').click();
        await btn('Read the line');
        await page.waitForTimeout(1300);
        await shot('knot');
        await btn('Who did you meet on the road?');
        await btn('Bring her the names');
        await btn('Read the reply');
        await btn('I met Fatima at the oven.');
        await page.getByText(/Mum tries to put everyone/).waitFor();
        await btn('All promises');
      }
      if (label === 'Wardrobe') {
        await btn(/^Aids$/);
        await btn(/^Reading light$/);
        await shot('lamps');
        await btn(/^Loom$/);
        await page.locator('.wc-thread-jobs').waitFor();
        await page.waitForTimeout(550);
        await shot('loom');
        await btn(/^Harbour$/);
        await btn('Start commission');
        await page.locator('.wc-street').waitFor();
        await page.waitForTimeout(560);
        await shot('quay');
        await btn(/^Pause$/);
        await page.getByRole('button', { name: 'Resume commission' }).waitFor();
      }
      if (label === 'Careers') {
        await page.locator('.cr-profile').waitFor();
        if (await page.getByRole('button', { name: /Workshop apprentice/ }).count())
          await btn(/Workshop apprentice/);
        if (!(await page.locator('.ws').count())) await btn(/^Workshop$/);
        await page.locator('.ws-picture canvas').first().waitFor();
        await page.waitForTimeout(470);
        await shot('workshop');
        await btn(/Arabic at work/);
        await page.locator('[data-question="1"]').waitFor();
        await page.waitForTimeout(1000);
        await shot('softer');
        await page.locator('[data-question="1"]').click();
        await btn(/Prepare at/);
        await page.locator('[data-walk="goal"]').waitFor();
        await page.waitForTimeout(500);
        await shot('shop-ribbon');
        await btn('Back to workshop');
        await btn(/Start chapter 1/);
        await page.keyboard.press('e');
        await page.waitForTimeout(630);
        if (await page.getByRole('button', { name: 'Arrive now' }).count()) await btn('Arrive now');
        await page.waitForTimeout(380);
        await shot('first-order');
      }
      if (label === 'Town square') {
        if (!(await page.getByRole('button', { name: 'Sit and talk', exact: true }).count()))
          await btn(/^Visit$/);
        await btn(/^Sit and talk$/);
        await btn('Did he recognise his own loaf?');
        await page
          .getByText(/show both hands to Mum/)
          .first()
          .waitFor();
        await page.waitForTimeout(520);
        await shot('rana');
        await btn('Leave table');
        await btn(/^Walk$/);
        await page.waitForTimeout(650);
        await shot('lane');
        await btn('My shop');
        await page.getByLabel('Stock from home').selectOption('crops/Carrot');
        await btn(/Fill tray/);
        await shot('shop');
        await page.reload();
        await btn('Skip');
        await btn(/continue/i);
        await page.getByLabel('Price for Carrot').waitFor();
        await btn(/Take back/);
        await btn(/^Market$/);
        await btn(/^Brass scales$/);
        await btn(/^Take job$/);
        await btn(/^Show meanings$/);
        await page.waitForTimeout(1350);
        await shot('weigh-house');
        await btn(/^Put the job back$/);
        await btn(/^Back to market$/);
      }
      if (label === 'Cisterns') {
        await btn(/^Glasshouse$/);
        await btn(/^Enter the glasshouse$/);
        await page.locator('.gl-pad').waitFor();
        await page.waitForTimeout(390);
        await shot('glass-room');
        let garden = openGarden();
        const glassKeys = {
          rest: 'r', guard: 'c', tap: 'z', press: 'x', up: 'ArrowUp', down: 'ArrowDown',
          right: 'ArrowRight', left: 'ArrowLeft', dash: 'Space',
        };
        let captured = false;
        for (let i = 0; i < 90 && !garden.done; i++) {
          if (!garden.pending.length && !captured) {
            captured = true;
            await page.locator('.gl-ar').waitFor();
            await page.waitForTimeout(2200);
            await shot('glass-bells');
          }
          const { cmd } = gardenHint(garden);
          if (cmd.startsWith('sleeve@')) await page.keyboard.press(String(1 + Number(cmd.at(-1))));
          else if (cmd.startsWith('aim@')) {
            const target = Number(cmd.slice(4));
            const index = glassBells.indexOf(target);
            if (index !== -1) await page.locator('[data-bell="' + index + '"]').click();
            else {
              const canvas = page.locator('.gl-roof canvas');
              const box = await canvas.boundingBox();
              await canvas.click({ position: {
                x: Math.round(((36 + 20 * (target % 15)) * box.width) / 352),
                y: Math.round(((68 + 20 * Math.floor(target / 15)) * box.height) / 256),
              } });
            }
          } else await page.keyboard.press(glassKeys[cmd]);
          garden = gardenStep(garden, cmd);
        }
        assert.equal(garden.done, 'restored');
        await page.getByText('Water reaches the garden', {exact:true}).waitFor();
        await btn(/^Choose a room$/);
        await btn(/^Cisterns$/);
        await btn('Enter the cistern');
        let state = enter(initial());
        const send = async (a) => {
          await page.keyboard.press(
            {
              guard: 'c',
              tap: 'z',
              press: 'x',
              wait: 'r',
              left: 'ArrowLeft',
              right: 'ArrowRight',
              up: 'ArrowUp',
              down: 'ArrowDown',
            }[a]
          );
          state = tick(state, a);
          await page.waitForTimeout(52);
        };
        const safe = async (a) => {
          if (warning(state).left === 1) await send('guard');
          await send(a);
        };
        const run = () =>
          page.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:vault-v1')).run);
        for (let j = 0; j < 3; j++) {
          const r = state.run,
            gate = r.signs.indexOf(r.word);
          assert.equal((await run()).stage, j);
          await shot('chamber-' + j);
          for (let y = 0; y < 7; y++) await safe('up');
          if (gate !== 1) for (let x = 0; x < 4; x++) await safe(gate ? 'right' : 'left');
          await safe('up');
          if (j === 2) {
            await safe('down');
            if (gate !== 1) for (let x = 0; x < 4; x++) await safe(gate ? 'left' : 'right');
          }
        }
        for (let j = 0; j < 60 && !state.run.ended; j++)
          await safe(state.run.energy < 4 ? 'wait' : state.run.combo === 2 ? 'press' : 'tap');
        assert.equal((await run()).ended, 'Restored');
        await shot('flow');
        await page.getByText('Restored', { exact: true }).first().waitFor();
        await btn('Choose another route');
        await btn('Crew operations');
        await btn('Underways');
        await page.getByRole('button', { name: 'Enter the underways' }).waitFor();
        await page.waitForTimeout(550);
        await shot('waterworks');
        await btn(/^Headworks$/);
        await btn(/^Last fault$/);
        await page.locator('.ff-picture').waitFor();
        await page.waitForTimeout(1650);
        await shot('fault-room');
        await btn(/^Book of repairs$/);
        await page.locator('.ff-selects select').first().selectOption('9');
        const repairs = page.locator('.ff-catalogue button');
        assert.equal(await repairs.count(), 16);
        await repairs.nth(15).click();
        await page.locator('.ff-picture').waitFor();
        for (const turn of diagram(byId[159]).par)
          await page.keyboard.press(String(Number(turn) + 1));
        await page.locator('.ff-result').getByText('Gold repair').waitFor();
        const storageKey = 'gogo-revamp:vault-v1';
        const saved = await page.evaluate(
          (k) => JSON.parse(localStorage.getItem(k)).ops.headworks.faults,
          storageKey
        );
        assert.equal(saved.gold[159], 1);
        await page.waitForTimeout(630);
        await shot('last-fault');
        await btn(/^Read the note$/);
        await btn(/^The mill owner$/);
        await page.locator('.ff-post').getByText('Note filed').waitFor();
        await page.waitForTimeout(1700);
        await shot('workshop-post');
        await btn(/^Back to the repair$/);
      }
      if (label === 'Homestead') {
        await btn(/^Walk the rows$/);
        await btn(/^Show meaning$/);
        await btn(/^Mark the spot$/);
        await btn(/^Hint for one step$/);
        assert.equal(await page.locator('.hs-grove-grid button').count(), 20);
        await page.waitForTimeout(600);
        await shot('walk-rows');
        await btn(/^Back to beds$/);
        await btn(/^Walk$/);
        await page.keyboard.press('ArrowRight');
        await page.getByText(/Kitchen beds · Plot 3/).waitFor();
        await shot('walking');
        await btn(/^Home$/);
        await page.waitForTimeout(680);
        await shot('house');
        if (await page.getByRole('button', { name: 'Edit layout' }).count())
          await btn('Edit layout');
        await btn(/^Joinery$|^Joinery studio · find space/);
        await page.locator('.hs-joinery').first().waitFor();
        await page.waitForTimeout(470);
        await shot('joinery');
        await btn(/^Kitchen$/);
        await page
          .locator('.hs-prep-jump')
          .getByRole('button', { name: /Fit a tray/ })
          .click();
        await btn('Show hints');
        await page.locator('.hs-hit[data-guide="true"]').first().click();
        await page.waitForTimeout(520);
        await shot('pastries');
        await btn('Back to recipe');
        await page
          .getByRole('button', { name: /^Resume / })
          .first()
          .waitFor();
        await page
          .locator('.hs-prep-jump')
          .getByRole('button', { name: /Measure a drink/ })
          .click();
        await btn('Show hints');
        await page.waitForTimeout(500);
        await shot('jugs');
        await btn('Back to recipe');
        await page.getByRole('searchbox', { name: 'Find a dish or ingredient' }).fill('Wheat loaf');
        assert.equal(await page.locator('.hs-recipes strong').first().innerText(), 'Wheat loaf');
        await page.waitForTimeout(350);
        await shot('cookbook');
        await page
          .getByRole('searchbox', { name: 'Find a dish or ingredient' })
          .fill('Carrot and tomato soup');
        await page.getByRole('heading', { name: 'Carrot and tomato soup', exact: true }).waitFor();
        await btn(/^Cook by the window$/);
        await btn(/^Hint for one move$/);
        await page.locator('.hs-window-service [data-move][data-next="true"]').first().click();
        await btn(/^Undo move$/);
        await btn(/^Hint for one move$/);
        await page.waitForTimeout(530);
        await shot('supper');
        await btn(/^Back to recipe$/);
        await btn(/^Village$/);
        await page.locator('.hs-street-info').waitFor();
        await page.waitForTimeout(470);
        await shot('village-walk');
        await btn(/^Enter house$/);
        await page.getByRole('img', { name: 'Walking in the letter room' }).waitFor();
        await page.waitForTimeout(370);
        await shot('letter-room');
        await btn('Back outside');
        await page.getByText(/^Work diary/).click();
        await page.getByRole('searchbox', { name: /Find a room/ }).fill('flour');
        await btn(/^Walk over .*Village 2/);
        await btn(/^Enter bakery$/);
        await page.getByRole('img', { name: 'Walking in the cooling room' }).waitFor();
        await page.waitForTimeout(420);
        await shot('cooling');
        await btn('Back outside');
      }
      if (label === 'Expeditions') {
        await btn(/^Basket line$/);
        await btn(/^Show meanings$/);
        for (const level of [2, 1, 2]) await page.locator('[data-height="' + level + '"]').click();
        await page.waitForTimeout(1250);
        await shot('basket-line');
        for (const level of [2, 1, 0]) await page.locator('[data-height="' + level + '"]').click();
        await btn(/^Write to the next driver$/);
        await page.getByLabel('Message for the driver').fill('يكفي نصف ملعقة من العسل');
        await btn(/^Send line$/);
        await page.getByText('Message filed').waitFor();
        await btn(/^To chart$/);
        await btn('Explore on foot');
        await btn('Beyond the outpost');
        await page.locator('.erx .ef-country').waitFor();
        await page.waitForTimeout(570);
        await shot('survey');
        await btn(/^Back to field$/);
        await page.keyboard.press('ArrowUp');
        await page.waitForTimeout(350);
        await shot('paths');
        await btn(/^Port$/);
        await page.waitForTimeout(580);
        await shot('port');
        await btn(/^Quarter$/);
        await page.getByLabel('Walk around the quarter').waitFor();
        await page.locator('.eq-quarter canvas').first().waitFor();
        await page.waitForTimeout(510);
        await shot('quarter');
      }
      if (label === 'Field guide') {
        await btn(/^Shore$/);
        await page.getByLabel('Calm mode').check();
        await btn(/^Fish with a rod$/);
        const position = page.getByRole('slider', { name: 'Cast position' });
        await position.press('Home');
        await position.press('ArrowRight');
        assert.equal(await position.inputValue(), '1');
        await page.waitForTimeout(500);
        await shot('cast-rod');
        await btn(/^Back to shore$/);
        await btn('Trails');
        await page.locator('canvas.fg-path').waitFor();
        await btn('Go to sign');
        await page.getByText(/Track 2 of 3/).waitFor();
        await shot('wildlife');
        await btn(/^Sanctuary$/);
        await btn(/^Ranger station$/);
        await page.getByLabel('Ranger file').selectOption('duck');
        await page.locator('.rp [data-pier="0"]').click();
        await btn(/^Show meaning$/);
        await page.waitForTimeout(1430);
        await shot('crossing');
        await btn('Paddock');
        await page.waitForTimeout(450);
        await shot('paddock');
        await btn(/^Night round$/);
        await btn(/^Bring feed$/);
        await btn(/^Show meaning$/);
        await page.waitForTimeout(1320);
        await shot('evening-paddock');
        await btn(/^Back to paddock$/);
        await btn(/^Yard$/);
        await page.waitForTimeout(480);
        await shot('stable');
        await btn(/^League$/);
        await btn('Walk with Moss');
        await page.locator('canvas.cc-picture').waitFor();
        await page.waitForTimeout(430);
        await shot('keeper');
        await btn(/^Gallery$/);
        await page.getByText(/^Projection room · /).waitFor();
        await page.waitForTimeout(420);
        await shot('projection');
        await btn(/^Museum$/);
        await btn(/^Fossils$/);
        await btn(/^Brush square 1$/);
        await btn(/^Show possible squares$/);
        await page.getByRole('button', { name: 'Square 1 · 2 steps' }).waitFor();
        await shot('brush');
        await btn(/^Brush square 6$/);
        await page.getByRole('button', { name: /Ammonite/ }).waitFor();
        await btn(/^Rotate piece 1$/);
        await btn(/^Six windows$/);
        await btn(/^Photo$/);
        await btn(/^Sunset$/);
        await page.waitForTimeout(500);
        await shot('museum');
        await btn(/^Keep arranging$/);
      }
      if (label === 'Beacon trials') {
        await btn(/^Lantern Coast$/);
        await btn('Join Brass Ferries');
        await page.getByRole('button', { name: /^Recover three packs/ }).waitFor();
        await page.waitForTimeout(450);
        await shot('clubs');
        await btn(/^Recover three packs/);
        await page.locator('.lc-course').waitFor();
        await page.keyboard.press('KeyD');
        await page.waitForFunction(
          () => JSON.parse(localStorage.getItem('gogo-revamp:lantern-coast-v1'))?.active?.tick === 1
        );
        await page.waitForTimeout(550);
        await shot('straits');
        await btn('Save and leave');
        await btn('Team arena');
        await btn('The borrowed sash');
        await page.locator('.sash-quay').waitFor();
        await page.waitForTimeout(2200);
        await shot('club-letter');
        await page.locator('.sash-choices button').filter({hasText:'Leave all lanes open'}).click();
        await btn(/^Play · 3 vs 3/);
        await btn('Run South');
        await page.keyboard.press('2');
        await shot('club-run');
        await btn('Leave arena');
        await btn('End match');
        await page.locator('.sash-quay').waitFor();
        await btn(/^Teams$/);
        await btn('Start arena');
        await page.locator('.ba-field').waitFor();
        await page.waitForTimeout(520);
        await shot('arena');
        await btn('Leave arena');
        await btn('End match');
        await btn(/^Beacon trials$/);
        await btn('Type chart');
        assert.equal(await page.locator('.relay-table tr').count(), 25);
        await btn(/^Back$/);
        await btn('Start relay');
        await page.keyboard.press('2');
        await page.getByText(/Round 2\/18/).waitFor();
        await page.waitForTimeout(450);
        await shot('relay');
        await page.setViewportSize({ width: 390, height: 844 });
        await shot('relay-phone');
        await page.setViewportSize({ width: 1280, height: 780 });
        await btn('Leave match');
        await page.locator('.relay-pick select').nth(4).selectOption('2');
        await btn('Start relay');
        await page.getByRole('button', { name: 'Play again' }).waitFor({ timeout: 22500 });
      }
      console.log(label, errors.slice(0, 4));
      if (
        [
          'District stories',
          'Evening stories',
          'Conversations',
          'Writing room',
          'The long shelf',
          'The inquiry desk',
          'Letters by hand',
        ].includes(label)
      )
        await btn(/^Close$/);
      else await page.keyboard.press('Escape');
      if (label === 'Wardrobe') {
        // The reading light is a real fitting. Keep it on the disposable traveller.
        await page.getByText('Leave the fitting room?').waitFor();
        await btn(/^Wear outfit$/);
        await page.waitForFunction(
          () => JSON.parse(localStorage.getItem('gogo-revamp:character-v1'))?.enabled
        );
      }
      await pane.waitFor({ state: 'hidden' });
      await page.waitForTimeout(290);
    }
    // The next three roads open only after the binding. Keep the opening
    // checks above on an earlier save, then advance this disposable copy.
    await page.evaluate(() => {
      const key = 'gogo-revamp:story-v1';
      const copy = JSON.parse(localStorage.getItem(key));
      copy.facts.boundManuscript = true;
      copy.facts.heardMumRoad = true;
      // Reopen a completed copy in this disposable save as well as a fresh drawer.
      const shelfKey = 'gogo-revamp:bookshelf-v1';
      const shelf = JSON.parse(localStorage.getItem(shelfKey));
      const mark = shelf.marks['SHE-7-17'];
      mark[0] = 270;
      mark[1] = 1;
      const camp = shelf.marks['SHE-7-18'];
      camp[0] = 298;
      camp[1] = 1;
      localStorage.setItem(shelfKey, JSON.stringify(shelf));
      localStorage.setItem(key, JSON.stringify(copy));
    });
    await page.reload();
    await btn('Skip');
    await btn(/continue/i);
    await page.locator('.menu-btn').first().click();
    await page.getByRole('menuitem', { name: 'Three roads', exact: true }).click();
    const panel = page.getByRole('dialog', { name: 'Three roads' });
    await panel.locator('[data-roads="ROA-TRD-1"]').waitFor();
    await page.waitForFunction(
      () =>
        document.querySelector('.tr-place canvas')?.getContext('2d').getImageData(12, 12, 1, 1)
          .data[3]
    );
    await page.waitForTimeout(850);
    await shot('three-roads');
    await panel.locator('[data-index]').click();
    await panel.locator('[data-story="ROA-TEA-1"]').click();
    await panel.locator('[data-roads="ROA-TEA-1"]').waitFor();
    await page.waitForTimeout(850);
    await shot('class-day');
    await btn(/^Close$/);
    await panel.waitFor({ state: 'hidden' });
    console.log('Three roads', errors.slice(0, 4));
    await page.locator('.menu-btn').first().click();
    await page.getByRole('menuitem', { name: 'The long shelf', exact: true }).click();

    await btn(/^All books$/);
    await page.getByRole('searchbox').fill('The book that Sakina is writing');
    await page.locator('.ls-grid button').filter({hasText:'The book that Sakina is writing'}).first().click();
    await btn(/^Turn the page$/);
    await btn(/^This bit drags$/);
    await page.getByText(/Page 2 · This bit drags/).waitFor();
    await btn(/^My shelf$/);
    await btn(/^Ribbons$/);
    await page.locator('.ls-grid button').filter({hasText:'The book that Sakina is writing'}).first().click();
    await page.getByText(/Page 2 · This bit drags/).waitFor();
    await page.waitForTimeout(1100);
    await shot('blue-thread');
    await btn(/^My shelf$/);
    await btn(/^All books$/);
    await page.getByRole('searchbox').fill('The history of a mistake');
    await page.locator('.ls-grid button').filter({hasText:'The history of a mistake'}).first().click();
    await btn(/^Trace the forty copies$/);
    await btn(/^Translate the choices$/);
    await btn(/Both copied directly from one volume/);
    await page.getByText(/Ghanim › Lubna › Marwan/).waitFor();
    await btn(/^Close the copyists’ box$/);
    await btn(/^Put page nine under the lamp$/);
    await btn(/^Window$/);
    await btn(/^Tilt the book$/);
    await page.getByText(/What can you show Lubna/).waitFor();
    await page.locator('.ls-strip canvas').scrollIntoViewIfNeeded();
    await shot('basma-lamp');
    await btn(/^My shelf$/);
    await btn(/^All books$/);
    await page.getByRole('searchbox').fill('On not saying it');
    await page.locator('.ls-grid button').filter({hasText:'On not saying it'}).first().click();
    await btn(/^Widad’s last word$/);
    const card = page.getByRole('region', {name:'Tomorrow at the fire'});
    await card.getByText('Maha', {exact:true}).click();
    await card.getByText('وَفِي الْغَدِ سَتَرْوِي الْحِكَايَةَ مَهَا.', {exact:true}).waitFor();
    await btn(/^Turn the card towards Burhan$/);
    await card.getByText(/At the record tent · Maha/).waitFor();
    await card.scrollIntoViewIfNeeded();
    await shot('widad-card');
    await btn(/^Close$/);
    await page.locator('.ls-frame').waitFor({state:'hidden'});
    console.log('Sakina’s book', errors.slice(0,4));
    // A cold return can spend a few seconds waiting for a room. Simulate
    // that delay deterministically. A queued Escape must open exactly once.
    let resume;
    const gate = new Promise((resolve) => { resume = resolve; });
    const room = '**/revamp/places/**/place.json*';
    await page.route(room, async (route) => {
      await gate;
      return route.fallback();
    });
    await page.reload();
    await btn('Skip');
    await Promise.all([page.waitForRequest(room), btn(/continue/i)]);
    try {
      assert.equal(await page.locator('.menu-btn,.act-btn').count(), 0);
      await page.keyboard.press('Escape');
      assert.equal(await page.getByRole('menuitem').count(), 0);
    } finally {
      resume();
    }
    await page.getByRole('menuitem', { name: 'Three roads', exact: true }).waitFor();
    await page.keyboard.press('Escape');
    await page.locator('.menu-btn').waitFor();
    console.log('Cold return', errors.slice(0, 4));
    assert.deepEqual(errors, []);
  } catch (e) {
    await shot('error');
    console.log(errors.slice(0, 8), (await page.locator('body').innerText()).slice(0, 300));
    throw e;
  }
} finally {
  await browser.close();
}
