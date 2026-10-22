import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { GROVE_DISTRICT, GROVE_NUMBERS } from '../../data/oasis/groveCurriculum.js';

// The Palm Groves, kept from Codex's groves (src/data/oasis/grovePlaces.js): Omar's farm and his
// counted orders, Jaddah's lost ring on the shelter path, the stuck gate that keeps water from the
// seedlings, and Omar's Groves trial. Words are found by looking and taught by people.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const OMAR = { who: 'Omar', whoAr: 'عُمَر' };
const JADDAH = { who: 'Jaddah', whoAr: 'جَدَّة' };
const SHAFI = { who: 'Shafi', whoAr: 'شَافِي' };
const HANAN = { who: 'Hanan', whoAr: 'حَنَان' };

export const GROVE_FIND = {
  tibn: 'by the straw stacks', nabta: "at Hanan's seedlings", raml: 'in the soft sand by the resting place', khatam: 'from Jaddah',
  nakhla: 'in the orchard rows', tamr: 'on the drying mats', maa: 'at the grove well', bayt: "at Omar's house", tawila: 'at the counting bench',
  jarra: 'by the water jars',
};
const LOOK_WORDS = GROVE_DISTRICT.words.filter((id) => !GROVE_NUMBERS.includes(id) && id !== 'khatam');

export function groveTeaching(o, at = 3) {
  const words = o.words || {};
  return {
    teach: LOOK_WORDS.filter((id) => words[id]?.heardAt && !words[id]?.taughtAt).slice(0, at),
    unheard: LOOK_WORDS.filter((id) => !words[id]?.heardAt),
    numbers: GROVE_NUMBERS.filter((id) => !words[id]?.taughtAt),
  };
}

function trial(calm) {
  return [{ kind: 'do', run: () => {
    const words = [...GROVE_DISTRICT.words].sort(() => Math.random() - 0.5);
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words, district: 'groves' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...OMAR, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...OMAR, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') {
          return [{ kind: 'line', ...OMAR, en: 'Every word, and every number, counted right. You know the groves as well as I do now.' }];
        }
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...OMAR, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews. Come back when they are strong.` }];
      } },
    ];
  } }];
}

function omar(o) {
  const f = o.facts || {};
  if (!f.metOmarGroves) {
    return [
      { kind: 'line', ...OMAR, en: 'You found the groves! I came the short way with the cart. Welcome to the farm.' },
      { kind: 'line', ...OMAR, en: 'There is work for everyone at harvest. I need orders counted, Shafi cannot shift the east water gate, and Jaddah has lost something on her walk.' },
      fact('metOmarGroves'),
      { kind: 'line', ...OMAR, en: 'Look around and learn the groves. Bring me what you find and I will teach it to you.' },
    ];
  }
  if (f.grovesPassed) return [{ kind: 'line', ...OMAR, en: 'The groves are yours to wander. The spring is up beyond the farm, when that path is open.' }];
  const { teach, unheard, numbers } = groveTeaching(o);
  if (teach.length) {
    return [
      { kind: 'line', ...OMAR, en: 'You have been looking around. Sit on the bench and I will teach you properly.' },
      ...teach.map((id) => ({ kind: 'lesson', ...OMAR, word: id, context: 'groves', intro: `Omar holds up the ${WORDS[id].en} and says its name slowly.` })),
    ];
  }
  if (numbers.length) {
    const next = numbers.slice(0, numbers.length > 4 ? 3 : 4);
    return [
      { kind: 'line', ...OMAR, en: numbers.length === GROVE_NUMBERS.length ? 'Now, the orders. Every basket is counted before it goes to the storehouse. Count with me.' : 'More counting. We go on from where we stopped.' },
      ...next.map((id) => ({ kind: 'lesson', ...OMAR, word: id, context: 'counting', intro: `Omar lays dates on the bench one by one until there are ${WORDS[id].en}.` })),
    ];
  }
  const p = openingProgress(o, Date.now(), GROVE_DISTRICT);
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => GROVE_FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...OMAR, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} in the groves you have not found yet. Try looking ${hints}.` }];
  }
  if (!p.ready) {
    return [
      { kind: 'line', ...OMAR, en: 'Count me an order before you go.' },
      ...GROVE_NUMBERS.filter((id) => o.words?.[id]?.taughtAt).sort(() => Math.random() - 0.5).slice(0, 3)
        .map((id, i) => ({ kind: 'quiz', ...OMAR, word: id, context: 'counting', counter: `order ${i + 1} / 3`, prompt: 'How many dates are in this basket?' })),
      { kind: 'line', ...OMAR, en: `You know ${p.taught} of the groves' ${p.total} words, and ${p.strong} are strong. Keep them strong in your reviews, then take my trial.` },
    ];
  }
  return [
    { kind: 'ask', ...OMAR, en: 'You are ready for the Groves trial. Every word, every number. Shall we?', options: [
      { key: 'go', label: 'Yes', then: () => trial(false) },
      { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
      { key: 'later', label: 'Not yet' },
    ] },
  ];
}

function jaddah(o) {
  const f = o.facts || {};
  if (f.returnedRing) return [{ kind: 'line', ...JADDAH, en: 'Sixty years I have worn this ring. Thank you, child. Now, help me sort these dates.' }];
  if (f.foundRing) {
    return [
      { kind: 'line', ...JADDAH, en: 'My ring! Where was it? On the table in the shade... of course it was. I took it off to wash my hands.' },
      { kind: 'lesson', ...JADDAH, word: 'khatam', context: 'groves', intro: 'Jaddah slides the ring back on her finger and holds up her hand for you to see.' },
      fact('returnedRing'),
    ];
  }
  return [{ kind: 'line', ...JADDAH, en: 'I have lost my ring, child. I walked the shaded path in the west this morning and rested at the table there. Would you look for me?' }];
}

function shining(o) {
  if (o.facts?.foundRing) return null;
  return [
    { kind: 'line', en: 'Something glints on the red runner: a small silver ring with a blue stone. Jaddah was looking for this.' },
    fact('foundRing'),
    { kind: 'line', en: 'You put it safely in your pocket.' },
  ];
}

function shafi(o) {
  const f = o.facts || {};
  if (f.channelOpen) return [{ kind: 'line', ...SHAFI, en: 'Listen to that water run! Hanan will be dancing in her beds.' }];
  return [
    { kind: 'line', ...SHAFI, en: 'This gate has swollen shut, and the east beds are dying of thirst. I cannot lift it alone.' },
    fact('askedGate'),
    { kind: 'line', ...SHAFI, en: 'Take hold of the rope on the gate with me. On three!' },
  ];
}

function waterGate(o) {
  const f = o.facts || {};
  if (f.channelOpen) return null;
  if (!f.askedGate) return [{ kind: 'line', en: 'A wooden gate, shut tight across the channel. Shafi the channel keeper is standing beside it.' }];
  return [
    { kind: 'line', ...SHAFI, en: 'One... two... three!' },
    { kind: 'line', en: 'You heave on the rope together. The swollen shutter scrapes, sticks, then jerks free, and water rushes north toward the dry beds.' },
    fact('channelOpen'),
    { kind: 'lesson', ...SHAFI, word: 'maa', context: 'groves', intro: 'Shafi laughs and scoops the running water in his hands.' },
  ];
}

function hanan(o) {
  const f = o.facts || {};
  if (!f.channelOpen) return [{ kind: 'line', ...HANAN, en: 'I carry water from the well one jar at a time, and still the beds go dry. If only that gate would open.' }];
  if (o.words?.nabta?.taughtAt) return [{ kind: 'line', ...HANAN, en: 'In a week these will be ankle high. In ten years, palms.' }];
  return [{ kind: 'lesson', ...HANAN, word: 'nabta', context: 'groves', intro: 'Hanan kneels by a seedling, its leaves lifting already in the wet soil.' }];
}

export const GROVE_STORY = {
  'palm-groves': {
    talk: { omar, jaddah, shafi, hanan },
    look: { 'something shining': shining, 'water gate': waterGate },
  },
};
