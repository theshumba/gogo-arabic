import { courtScene } from '../road/palace.js';
import { coastScene, cupForMum } from '../road/coast.js';
import {libraryScene} from '../road/library.js';
import { kitchenTable } from './supper.js';
import { kitchen, loafChoice, breakfast, homecoming, firstMorning } from './basket.js';
import { store } from '../../store/store.js';
import { setOpeningProfile, hearOpeningWord, setOpeningFact, startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { LETTERS, WORDS, DISTRICT, openingProgress } from '../../data/opening/learning.js';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { returnVisit } from './returnVisits.js';
import { workVisit, workDone } from './work.js';
import { washingLine, reserveLoaf, guide } from './morning.js';
import { GROVE_STORY } from './groves.js';
import { SPRING_STORY } from './spring.js';
import { SOUK_STORY } from './souk.js';
import { SCHOLARS_STORY } from './scholars.js';
import { CARAVAN_STORY } from './caravan.js';
import { LIBRARY_STORY } from './library.js';
import { BINDERS_STORY } from './binders.js';
import { CATALOGUE_STORY } from './catalogue.js';
import { SCRIPT_STORY } from './script.js';
import { OBSERVATORY_STORY } from './observatory.js';
import { ARCHIVES_STORY } from './archives.js';
import { MARKETPLACE_STORY } from './marketplace.js';
import { FARMLAND_STORY } from './farmland.js';
import { CAMP_STORY } from './camp.js';
import { MOUNTAIN_STORY } from './mountain.js';
import { COAST_STORY } from './coast.js';
import { PALACE_STORY } from './palace.js';
import { pageForTalk, pageSeen } from './manuscript.js';

// The opening's story, kept from Codex's normal play (src/components/Opening/OpeningNormalMoment.jsx)
// and the approved September stills: the sign that finds your level quietly, Mum's good
// morning and the errand, Fatima's greeting and the bread taught at the player's level.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const MUM = { who: 'Mum', whoAr: 'أُمِّي' };
const FATIMA = { who: 'Fatima', whoAr: 'فَاطِمَة' };
const TARIQ = { who: 'Shaykh Tariq', whoAr: 'الشَّيْخ طَارِق' };

// The district trial (approved stills 16 to 18): only words that were taught, each asked the
// way it was learned, no mistakes, generous time or a calm mode without a timer.
function trial(calm) {
  return [{ kind: 'do', run: () => {
    const words = [...DISTRICT.words].sort(() => Math.random() - 0.5);
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...TARIQ, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...TARIQ, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') {
          return [{ kind: 'say', ...TARIQ, phrase: 'tariqTrial' }, { kind: 'line', ...TARIQ, en: 'You know the village now, every word of it. The road north is open to you.' }];
        }
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...TARIQ, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}, ` : ''}they go into your reviews. When they are strong, come back to me.` }];
      } },
    ];
  } }];
}

const NOOR = { who: 'Noor', whoAr: 'نُور' };
function noor(o) {
  const f = o.facts || {};
  if (!f.delivered) return [{ kind: 'line', ...NOOR, en: 'Take your mother her bread first. Then come back and taste my raisins.' }];
  if (o.words?.zabib?.taughtAt) return [{ kind: 'line', ...NOOR, en: 'Raisins from our own vines, dried on the roof. Your mother buys them every Thursday.' }];
  return [{ kind: 'lesson', ...NOOR, word: 'zabib', context: 'stall', intro: 'Noor tips a handful of dark, wrinkled fruit into your palm.' }];
}

// Where each village word can be found, for Tariq's hint. Looking at a thing only hears a word;
// Tariq teaches the words the player has found, a few at a time (see, hear, connect, practise).
const FIND = {
  khubz: "at Fatima's stall", bab: 'at any door', zabib: "from Noor at the stall", bayt: 'at your own house', maa: 'in the water jars',
  tamr: 'on the date mats', tawila: 'at home, on the table', jarra: 'by your door', bir: 'at the well', nakhla: 'under the palms',
  birka: 'at the pond', zahra: 'among the flowers', jamal: "beside Omar's cart", sakhra: 'at the big rock', furn: "at Fatima's oven", daqiq: 'from Fatima, in the bakery',
};
export const TEACH_AT_ONCE = 3;

export function tariqTeaching(o) {
  const words = o.words || {};
  const heard = DISTRICT.words.filter((id) => words[id]?.heardAt && !words[id]?.taughtAt);
  const unheard = DISTRICT.words.filter((id) => !words[id]?.heardAt);
  return { teach: heard.slice(0, TEACH_AT_ONCE), unheard };
}

function tariq(o) {
  const f = o.facts || {};
  if (f.roadOpen) return [{ kind: 'line', ...TARIQ, en: 'The road is open. Go well, and come home often.' }];
  if (!f.delivered) return [{ kind: 'line', ...TARIQ, en: 'Your mother is waiting for her bread, child. Duty first, then we talk.' }];
  const p = openingProgress(o);
  const { teach, unheard } = tariqTeaching(o);
  if (teach.length) {
    return [
      { kind: 'line', ...TARIQ, en: teach.length === 1 ? 'You have found a word in the village. Sit, and I will teach it to you properly.' : `You have found ${teach.length === TEACH_AT_ONCE ? 'some' : teach.length} words in the village. Sit, and I will teach them to you properly.` },
      ...teach.map((id) => ({ kind: 'lesson', ...TARIQ, word: id, context: 'village', intro: `Shaykh Tariq draws the ${WORDS[id].en} in the sand with his stick, then says its name slowly.` })),
      { kind: 'line', ...TARIQ, en: 'Good. They will come back in your reviews. Bring me more when you find them.' },
    ];
  }
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...TARIQ, en: `There ${unheard.length === 1 ? 'is one word' : `are ${unheard.length} words`} in the village you have not found yet. Look closely: ${hints}. Then come back, and I will teach you.` }];
  }
  if (!p.ready) {
    return [{ kind: 'say', ...TARIQ, phrase: 'tariqTrial' },
      { kind: 'line', ...TARIQ, en: `You have learned ${p.taught} of the village's ${p.total} words, and ${p.strong} are strong. Learn them all, keep them strong in your reviews, and I will open the road.` }];
  }
  return [{ kind: 'say', ...TARIQ, phrase: 'tariqTrial' },
    { kind: 'ask', ...TARIQ, en: 'You are ready. Take the Oasis trial now?', options: [
      { key: 'go', label: 'Yes', then: () => trial(false) },
      { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
      { key: 'later', label: 'Not yet' },
    ] }];
}

function sign(o) {
  if (o.profile) return null;
  return [
    { kind: 'line', en: "Your writing desk, under Mum's painting of home. She has written a word under the picture." },
    { kind: 'ask', ar: PHRASES.bayti.ar, sound: 'bayti', en: 'Can you read it?', options: [
      { key: 'reader', label: 'Yes: my home', then: () => store.dispatch(setOpeningProfile('reader')) },
      { key: 'letters', label: 'Some of the letters', then: () => store.dispatch(setOpeningProfile('letters')) },
      { key: 'beginner', label: 'Not yet', then: () => store.dispatch(setOpeningProfile('beginner')) },
    ] },
    { kind: 'line', en: 'Mum will be waiting downstairs.' },
  ];
}

function mum(o) {
  if (o.facts?.boundManuscript) {
    const done = workDone(o);
    return [
      ...homecoming(o.facts),
      {kind:'line',...MUM,en:o.facts.cup?'Let me move that cup. I remember the morning you brought it home with the bread.':'Put it here, next to the bread. Let me see the first page.'},
      {kind:'line',...MUM,en:done===18?'Eighteen orders! We’ll need another book for your work.':done?'Tell me what they asked for this time.':'Eight pages. Sit with me and read a little. Then you can choose a trade from Work in the menu.'},
      ...(o.words?.khubz?.taughtAt ? [{kind:'page',page:{word:WORDS.khubz,wordId:'khubz'}}] : [])
    ];
  }
  const f = o.facts || {};
  if (!f.metMum || !f.errand) {
    return [
      { kind: 'say', ...MUM, phrase: 'sabah' },
      { kind: 'reply', ...MUM, prompt: "Answer Mum's good morning", answer: 'sabahReply', wrong: ['shukran'], gentle: 'Mum smiles and waits. Try the morning reply.' },
      fact('metMum'),
      { kind: 'line', ...MUM, en: "We have dates and water, but the bread basket is empty. Bring a loaf from Fatima's bakery, just along from our door." },
      fact('errand'), fact('basketKnot'),
      {kind:'line',...MUM,en:'Leave this knot for Sakina. Look for the red stripes. Khadija’s still at the washing line if you have a minute.'},
    ];
  }
  if (f.delivered) return [{ kind: 'line', ...MUM, en: 'The bread is on the table. Go and see who is out in the village, Shaykh Tariq was asking for you.' }];
  if (f.bread) return [fact('delivered'),breakfast(f), { kind: 'line', ...MUM, en: f.cup ? 'Warm bread and a cup of water! Pass me the cup. I’ve been standing at this fire all morning.' : 'You brought the warm bread home. Breakfast is ready.' },
    {kind:'line',...MUM,en: f.reservedLoaf && !f.toldKhadija ? 'Go and tell Khadija about her loaf. She’s by the washing line.' : 'It’s quiet outside. I can usually hear the wheel. Ask Khadija by the washing line.' }];
  return [{ kind: 'line', ...MUM, en: "Fatima's bakery is just along from our door. Follow the smell of the oven." }];
}

function breadLesson(o) {
  const p = o.profile || 'beginner';
  const steps = [{ kind: 'say', ...FATIMA, phrase: p === 'reader' ? 'hadhaKhubz' : 'maadha' },
    { kind: 'lesson', ...FATIMA, word: 'khubz', context: 'bakery', intro: 'Fatima lifts a warm loaf from the tray before she names it.' }];
  if (p === 'beginner') steps.push(...LETTERS.slice(0, 3).map((_, index) => ({ kind: 'letter', ...FATIMA, index })));
  if (p === 'reader') steps.push({ kind: 'reply', ...FATIMA, prompt: 'Thank Fatima', answer: 'shukranJazilan', wrong: ['shukran'] });
  steps.push({ kind: 'reply', ...FATIMA, prompt: 'Ask Fatima for bread', answer: 'wantBread', wrong: ['wantWater'],
    miss: () => fact('cup').run(), gentle: '“Here’s your water. Keep the cup for Mum. Was there something else?”' });
  if (p !== 'reader') steps.push({ kind: 'say', ...FATIMA, phrase: 'hadhaKhubz' });
  steps.push({ kind: 'line', en: 'You take the warm loaf. Mum is waiting for it.' }, fact('bread'));
  if(o.facts.promisedLoaf && !o.facts.reservedLoaf) steps.push(...reserveLoaf());
  steps.push(loafChoice());
  return steps;
}

function fatima(o) {
  const f = o.facts || {};
  if (!f.greetedFatima) {
    return [
      { kind: 'say', ...FATIMA, phrase: 'salam' },
      { kind: 'reply', ...FATIMA, prompt: "Answer Fatima's greeting", answer: 'salamReply', wrong: ['sabahReply'] },
      fact('greetedFatima'),
      ...(f.errand && !f.bread ? breadLesson(o) : [{ kind: 'line', ...FATIMA, en: 'Come back when your mother needs bread. It is always warm here.' }]),
    ];
  }
  if (f.errand && !f.bread) return breadLesson(o);
  if (f.bread && f.promisedLoaf && !f.reservedLoaf) return reserveLoaf();
  if (f.bread && !f.delivered) return [{ kind: 'line', ...FATIMA, en: 'Take the bread home while it is warm.' }];
  if (f.delivered) return [{ kind: 'line', ...FATIMA, en: 'Every loaf starts as flour from the sacks behind me.' }, { kind: 'lesson', ...FATIMA, word: 'daqiq', context: 'bakery', intro: 'Fatima scoops a little flour into her palm.' }];
  return null;
}

const OMAR = { who: 'Omar', whoAr: 'عُمَر' };
function omarOnTheRoad(o) {
  const f = o.facts || {};
  if (!f.metOmarOnRoad) {
    return [
      { kind: 'line', ...OMAR, en: 'So Shaykh Tariq opened the road for you! I brought the cart up at dawn, to meet the caravan here at the stones.' },
      { kind: 'line', ...OMAR, en: 'Beyond the stones the road runs north to the palm groves. Every traveller from our village has walked through this gate.' },
      { kind: 'lesson', ...OMAR, word: 'tariq', context: 'road', intro: 'Omar sweeps his arm along the road that runs between the stones.' },
      fact('metOmarOnRoad'),
      { kind: 'line', ...OMAR, en: 'My farm is in the groves, up the road past the stones. I will take the short way with the cart and meet you there.' },
    ];
  }
  return [{ kind: 'line', ...OMAR, en: 'The caravan is late, as always. The road is waiting for you, though.' }];
}

// A small errand on the road: a dropped bag, and the traveller it belongs to.
const HASSAN = { who: 'Hassan', whoAr: 'حَسَن' };
function droppedBag(o) {
  if (o.facts?.foundBag) return null;
  return [
    { kind: 'line', en: 'A dark wool bag, dropped by the road. A name is stitched on the strap in red thread: Hassan.' },
    fact('foundBag'),
    { kind: 'line', en: 'You pick it up. Someone will be missing this.' },
  ];
}
function hassan(o) {
  const f = o.facts || {};
  if (!f.foundBag || f.returnedBag) return null;
  return [
    ...(f.loafShared?[{kind:'line',...HASSAN,en:'First half your bread, now this!'}]:[]),
    { kind: 'line', ...HASSAN, en: 'My bag! I walked all night and never felt it fall. Everything I own for the journey is in there.' },
    { kind: 'lesson', ...HASSAN, word: 'musafir', context: 'road', intro: 'Hassan taps his chest and smiles: that is what he is, a traveller.' },
    fact('returnedBag'),
    { kind: 'line', ...HASSAN, en: 'May your road be kind to you, as you were kind to me.' },
  ];
}

// Each place's people and things: return steps, or null to use the place's own line.
const STORY = {
  bedroom: { look: { 'writing desk': sign, window: o => [
    {kind:'line',en:o.facts.springFlowing?'Beyond the striped awning the wheel is turning again.':'Red stripes over Fatima’s door. The waterwheel below the washing line is still.'},
    {kind:'page',page:{word:WORDS.nafidha,wordId:'nafidha'},run:()=>store.dispatch(hearOpeningWord({id:'nafidha',at:Date.now()}))}] } },
  downstairs: { talk: { umm: mum },look:{bread:kitchen} },
  bakery: { talk: { fatima } },
  'village-corner': { talk: { tariq, noor, khadija:washingLine, sami:guide },look:{wheel:o=>[{kind:'line',en:o.facts.springFlowing?'The paddles throw spray onto the bridge.':'Dry paddles. Khadija is carrying buckets up to the washing line.'}]} },
  'north-road': { talk: { omar: omarOnTheRoad, hassan }, look: { 'dropped bag': droppedBag } },
  ...GROVE_STORY,
  ...SPRING_STORY,
  ...SOUK_STORY,
  ...SCHOLARS_STORY,
  ...CARAVAN_STORY,
  ...LIBRARY_STORY,
  ...BINDERS_STORY,
  ...CATALOGUE_STORY,
  ...SCRIPT_STORY,
  ...OBSERVATORY_STORY,
  ...ARCHIVES_STORY,
  ...MARKETPLACE_STORY,
  ...FARMLAND_STORY,
  ...CAMP_STORY,
  ...MOUNTAIN_STORY,
  ...COAST_STORY,
  ...PALACE_STORY,
};

export function storyFor(type, placeId, key) {
  const o = store.getState().opening || {};
  if(type==='talk' && placeId==='palace-gate' && key==='faris' && o.facts.royalMasterPassed) return firstMorning(o.facts);
  if(type==='talk' && placeId==='downstairs' && key==='umm' && o.facts.delivered && (!o.facts.boundManuscript || o.facts.heardMumRoad || !o.facts.basketKnot)){
    const invitation = kitchenTable(o.facts);
    if(invitation.length)return [...cupForMum(o.facts),...mum(o),...invitation];
  }
  const fn = STORY[placeId]?.[type]?.[key];
  let steps = fn ? fn(o) : null;
  if (type === 'talk' && o.trial?.status !== 'active') {
    const f = o.facts || {};
    if (placeId === 'downstairs' && key === 'umm' && f.delivered && f.jarUnwrapped && !f.jarHome)
      steps = [...cupForMum(f), ...(steps || [])];
    const other = libraryScene(placeId, key, f) || coastScene(placeId, key, f) || courtScene(placeId, key, f);
    // Basil has other readers waiting. Complete their requests first.
    if (other) steps = key === 'basil' && (!f.copy_a || !f.copy_b || !f.copy_c) && !f.cataloguePassed
      ? [...(steps || []), ...other] : other;
    // Start after the requested dictionary and its lesson, never before.
    if (placeId === 'catalogue-hall' && key === 'reader-a' && f.copy_a && !f.given_a && !other)
      steps = [...(steps || []), { kind:'do', run:()=> libraryScene(placeId,key,store.getState().opening.facts) }];
  }
  // A page usually arrives inside the master's challenge (src/revamp/shell/Moment.jsx). One earned
  // any other way, such as an older save, arrives the next time the player speaks to that master.
  const page = type === 'talk' && steps?.length ? pageForTalk(placeId, key) : null;
  if (page && o.facts?.[page.fact] && !pageSeen(page.id)) return [{ kind: 'pageEarned', page: page.id }, ...steps];
  if (type !== 'talk') return steps;
  return returnVisit(o, placeId, key, workVisit(o, placeId, key, steps));
}
