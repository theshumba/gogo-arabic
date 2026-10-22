import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';

// The Caravan Road, kept from Codex's (src/data/oasis/caravan.js): Captain Rashid's three travel notes
// send the player north (heat: a water stop at the standing stones), east (wind: rope from Suhayb) and
// west (rain: shelter in Safiya's tent). Then the four directions at the compass, Rashid's trial, and
// Nabil's Oasis challenge at the border of the next world.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const RASHID = { who: 'Captain Rashid', whoAr: 'الْقُبْطَان رَاشِد' };
const NABIL = { who: 'Nabil', whoAr: 'نَبِيل' };
const SUHAYB = { who: 'Suhayb', whoAr: 'صُهَيْب' };
const SAFIYA = { who: 'Safiya', whoAr: 'صَفِيَّة' };
const CARAVAN = NATIVE_TRIALS.caravan;
const MASTER = NATIVE_TRIALS.oasisMaster;
const DIRECTIONS = ['shamal', 'sharq', 'gharb', 'janub', 'jiha'];
const lesson = (who, word, intro) => ({ kind: 'lesson', ...who, word, context: 'caravan', intro });

export const CARAVAN_FIND = {
  khayma: 'at the tents', rihla: "at my route board", hisan: 'in the camel pens', hisn: 'at the old fort', habl: 'by the rope',
  tibn: 'by the straw', jamal: 'among the camels', sakhra: 'at the big rock', zill: 'under the shade cloth', raml: 'in the dunes',
  tariq: 'on the road from the Souk', bab: 'at a door', maa: 'at the trough', musafir: 'in the tents',
};
const FOUND_WORDS = CARAVAN.words.filter((id) => !DIRECTIONS.includes(id) && !['shams', 'rih', 'matar', 'sahab', 'harr'].includes(id));

function teacher(o, words, at = 3) {
  const w = o.words || {};
  return { teach: words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, at), unheard: words.filter((id) => !w[id]?.heardAt) };
}

function trialFor(district, words, who, passed) {
  return (calm) => [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...words].sort(() => Math.random() - 0.5), district }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...who, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...who, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...who, en: passed }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).slice(0, 6).join(', ');
        return [{ kind: 'line', ...who, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}
const askTrial = (who, en, trial) => [{ kind: 'ask', ...who, en, options: [
  { key: 'go', label: 'Yes', then: () => trial(false) },
  { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
  { key: 'later', label: 'Not yet' },
] }];

function rashid(o) {
  const f = o.facts || {};
  if (!f.metRashid) {
    return [
      { kind: 'line', ...RASHID, en: 'You must be the scholar Ibrahim wrote about. Good. I need someone with sharp eyes to plan this trip.' },
      { kind: 'ask', ...RASHID, en: 'Will you help plan the caravan\'s stops?', options: [
        { key: 'help', label: 'Yes, I will help', then: () => [fact('metRashid'),
          { kind: 'line', ...RASHID, en: 'Three travellers sent notes. The northern note reports heat: plan a water stop beside the standing stones. Go and see the place.' }] },
        { key: 'later', label: 'Not yet' },
      ] },
    ];
  }
  if (f.caravanPassed) return [{ kind: 'line', ...RASHID, en: 'The caravan will be ready when you are. Nabil is waiting by the stones.' }];
  if (!f.stop_north) return [{ kind: 'line', ...RASHID, en: 'The northern stones first. Heat on that road means water at every stop.' }];
  if (!f.stop_east) return [{ kind: 'line', ...RASHID, en: "Suhayb's note from the east reports strong wind. Ask him what we must bring." }];
  if (!f.stop_west) return [{ kind: 'line', ...RASHID, en: "Safiya's note from the west reports rain. Her tent is the western shelter: go and see it." }];
  if (!f.caravanSurveyed) {
    return [
      { kind: 'line', ...RASHID, en: 'North, east and west, all planned. Now stand on the compass with me and learn the four directions properly.' },
      ...DIRECTIONS.map((id) => lesson(RASHID, id, `Rashid points with his whole arm: the ${WORDS[id].en}.`)),
      fact('caravanSurveyed'),
    ];
  }
  const { teach, unheard } = teacher(o, FOUND_WORDS);
  if (teach.length) return [{ kind: 'line', ...RASHID, en: 'What did you find on the road? Tell me.' }, ...teach.map((id) => lesson(RASHID, id, `Rashid names the ${WORDS[id].en} the way caravan men call it.`))];
  const p = openingProgress(o, Date.now(), CARAVAN);
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => CARAVAN_FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...RASHID, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} here you have not found yet. Look ${hints}.` }];
  }
  if (!p.ready) return [{ kind: 'line', ...RASHID, en: `You know ${p.taught} of the road's ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return askTrial(RASHID, 'You are ready for the Caravan Road trial. Shall we?', trialFor('caravan', CARAVAN.words, RASHID, 'You could lead a caravan yourself. Go and see Nabil by the stones.'));
}

function northStones(o) {
  const f = o.facts || {};
  if (!f.metRashid || f.stop_north) return null;
  return [
    { kind: 'line', en: 'The sun beats down on the stones. There is no shade, and the sand is too hot to stand on for long.' },
    fact('stop_north'),
    lesson({ who: 'Nabil', whoAr: 'نَبِيل' }, 'harr', 'Nabil looks up from his desk and fans himself: hot.'),
    lesson({ who: 'Nabil', whoAr: 'نَبِيل' }, 'shams', 'He points straight up at the sun.'),
    { kind: 'line', en: 'A water stop here, then. Rashid will want to know.' },
  ];
}

function suhayb(o) {
  const f = o.facts || {};
  if (!f.stop_north) return [{ kind: 'line', ...SUHAYB, en: 'The wind out here never stops. Keep your loads tied.' }];
  if (f.stop_east) return [{ kind: 'line', ...SUHAYB, en: 'Rope on the packing list, and the eastern stop is set.' }];
  return [
    { kind: 'line', ...SUHAYB, en: 'My note? Wind, strong wind, all the way east. Loose loads fly off the camels.' },
    lesson(SUHAYB, 'rih', 'Suhayb holds up his hand and lets the wind tug his sleeve.'),
    lesson(SUHAYB, 'habl', 'He tosses you a coil of rope: bring plenty of this.'),
    fact('stop_east'),
  ];
}

function safiya(o) {
  const f = o.facts || {};
  if (!f.stop_east) return [{ kind: 'line', ...SAFIYA, en: 'My tent is the western shelter. It rains out there more than you would think.' }];
  if (f.stop_west) return [{ kind: 'line', ...SAFIYA, en: 'The western stop is remembered. Tell Rashid.' }];
  return [
    { kind: 'line', ...SAFIYA, en: 'Rain on the western road, from clouds that come up out of nowhere. My tent stays dry.' },
    lesson(SAFIYA, 'matar', 'Safiya wiggles her fingers like falling rain.'),
    lesson(SAFIYA, 'sahab', 'She points west, where grey clouds are gathering low.'),
    fact('stop_west'),
  ];
}

// Nabil, the Oasis master scholar: teaches any found words of the whole Oasis, then the final challenge.
function nabil(o) {
  const f = o.facts || {};
  if (!f.caravanPassed) return [{ kind: 'line', ...NABIL, en: "Finish Rashid's road first, young scholar. Then come and see me." }];
  if (f.oasisMasterPassed) return [{ kind: 'line', ...NABIL, en: 'The page is yours. Beyond these stones is the Ancient Library, and its scholars are expecting you.' }];
  const { teach, unheard } = teacher(o, MASTER.words);
  if (teach.length) return [{ kind: 'line', ...NABIL, en: 'Some words of the Oasis you have found but never learned. Let me teach them now.' }, ...teach.map((id) => lesson(NABIL, id, `Nabil writes the word for ${WORDS[id].en} in a fine hand.`))];
  const p = openingProgress(o, Date.now(), MASTER);
  if (!p.ready && unheard.length) return [{ kind: 'line', ...NABIL, en: `My challenge covers every word of the Oasis. You have not yet met ${unheard.length}: ${unheard.slice(0, 3).map((id) => WORDS[id]?.en).join(', ')}. Look for them, then come back.` }];
  if (!p.ready) return [{ kind: 'line', ...NABIL, en: `You know ${p.taught} of the Oasis's ${p.total} words, and ${p.strong} are strong. When every one is strong, take my challenge.` }];
  return askTrial(NABIL, 'Every word of the Oasis. Are you ready for my challenge?', trialFor('oasisMaster', MASTER.words, NABIL,
    'Every word of the Oasis, and not one missed. This manuscript page is yours. The road north is open.'));
}

export const CARAVAN_STORY = {
  'caravan-road': { talk: { rashid, suhayb, safiya, nabil }, look: { 'standing stone': northStones } },
};
