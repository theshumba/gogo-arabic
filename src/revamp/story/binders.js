import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial, rememberBinders } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';

// The binders' yard, kept from Codex's Binders' Lane (src/data/oasis/binders.js): Rafiq's practice book
// has lost its order; Nasma keeps the surviving marked pages, Muna dries them, Farid binds them once the
// player has asked what he needs and confirmed the cover. The marks board compares words told apart only
// by their vowel marks (Codex's lines).
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const RAFIQ = { who: 'Rafiq', whoAr: 'رَفِيق' };
const FARID = { who: 'Farid', whoAr: 'فَرِيد' };
const NASMA = { who: 'Nasma', whoAr: 'نَسْمَة' };
const MUNA = { who: 'Muna', whoAr: 'مُنَى' };
const DISTRICT = NATIVE_TRIALS.binders;
const lesson = (who, word, intro) => ({ kind: 'lesson', ...who, word, context: 'binders', intro });
export const BINDERS_FIND = {
  safha: "in Nasma's store", ghilaf: "on Farid's cover table", tajlid: "at Farid's workshop", mumazzaq: "in Nasma's store", alam: 'at the flag',
  saff: 'among the drying racks', mikbas: 'at the great press', khayt: "on Farid's bench", ibra: "on Farid's bench", jild: 'by the leather',
  samgh: 'by the glue', mistara: "on Farid's bench", maqass: "on Farid's bench", jaaf: "in Muna's drying room", mubtall: "in Muna's drying room",
  fursha: "in Muna's drying room", hibr: "in Nasma's store",
};
const MARK_WORDS = ['jumal', 'ilm', 'tartib'];
const LOOK_WORDS = DISTRICT.words.filter((id) => !MARK_WORDS.includes(id));

function teacher(o) {
  const w = o.words || {};
  return { teach: LOOK_WORDS.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3), unheard: LOOK_WORDS.filter((id) => !w[id]?.heardAt) };
}

function trial(calm) {
  return [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...DISTRICT.words].sort(() => Math.random() - 0.5), district: 'binders' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...FARID, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...FARID, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...FARID, en: 'Bound tight and square. The Catalogue hall is west of the yard: Dima is expecting you.' }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...FARID, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

function rafiq(o) {
  const f = o.facts || {};
  if (!f.metRafiq) {
    return [
      { kind: 'line', ...RAFIQ, en: 'My practice book fell in the wind. Half the pages are torn and none of them are in order. Farid will be furious.' },
      fact('metRafiq'),
      { kind: 'line', ...RAFIQ, en: 'Nasma keeps the surviving marked pages in the western paper store. Could you fetch them?' },
    ];
  }
  if (f.boundBook) {
    if (!f.bindersReady) return [{ kind: 'line', ...RAFIQ, en: 'Bound, and every page in order! You saved me.' }, lesson(RAFIQ, 'tartib', 'Rafiq fans the pages: one, two, three, all in order.'), { kind: 'run', run: () => store.dispatch(rememberBinders()) }];
    return [{ kind: 'line', ...RAFIQ, en: 'Farid says I may bind the next one myself.' }];
  }
  if (!f.gotPages) return [{ kind: 'line', ...RAFIQ, en: "Nasma's paper store is the first door on the lane." }];
  if (!f.driedPages) return [{ kind: 'line', ...RAFIQ, en: "They are damp from the dew. Muna's drying room is east, past the workshop." }];
  return [{ kind: 'line', ...RAFIQ, en: 'Dry and in order. Take them to Farid to bind.' }];
}

function nasma(o) {
  const f = o.facts || {};
  if (!f.metRafiq) return [{ kind: 'line', ...NASMA, en: 'Paper, pages, ink. Ask if you need any.' }];
  if (f.gotPages) return [{ kind: 'line', ...NASMA, en: 'Mind those pages, they are the only ones left.' }];
  return [
    { kind: 'line', ...NASMA, en: "Rafiq's pages? Here, every one I could save. Each has its place marked in the corner." },
    lesson(NASMA, 'safha', 'Nasma hands you the little stack, one page at a time.'),
    fact('gotPages'),
    { kind: 'line', ...NASMA, en: 'They are damp. Muna will dry them for you.' },
  ];
}

function muna(o) {
  const f = o.facts || {};
  if (!f.gotPages) return [{ kind: 'line', ...MUNA, en: 'Wet pages in, dry pages out. That is my whole day.' }];
  if (f.driedPages) return [{ kind: 'line', ...MUNA, en: 'Dry as a desert. Off you go to Farid.' }];
  return [
    { kind: 'line', ...MUNA, en: 'Damp pages! Let me hang them by the warm wall.' },
    lesson(MUNA, 'mubtall', 'Muna holds a dripping page up to the light.'),
    { kind: 'line', en: 'You wait while the warm air does its work.' },
    lesson(MUNA, 'jaaf', 'She takes the same page down, crisp and flat.'),
    fact('driedPages'),
  ];
}

function farid(o) {
  const f = o.facts || {};
  if (!f.driedPages) return [{ kind: 'line', ...FARID, en: 'Every book is pages, thread and patience. Come back when you have pages.' }];
  if (!f.boundBook) {
    return [
      { kind: 'ask', ...FARID, en: "Rafiq's pages, dry and in order. I can bind them. Will you help?", options: [
        { key: 'help', label: 'Yes, I will help', then: () => [
          { kind: 'ask', ...FARID, en: 'Then bring me what I need.', options: [
            { key: 'what', label: 'What do you need?', then: () => [
              { kind: 'line', ...FARID, en: 'Thread to sew the pages, and a cover to hold them.' },
              lesson(FARID, 'khayt', 'Farid holds up a spool of red thread.'),
              lesson(FARID, 'ghilaf', 'Then he lifts the new leather cover from the table.'),
              { kind: 'line', en: 'Farid sews the pages, glues the spine and presses the cover on.' },
              fact('boundBook'),
              lesson(FARID, 'tajlid', 'He turns the finished book over in his hands: binding.'),
              { kind: 'line', ...FARID, en: 'Take it back to Rafiq.' },
            ] },
          ] },
        ] },
        { key: 'later', label: 'Not yet' },
      ] },
    ];
  }
  if (!f.bindersReady) return [{ kind: 'line', ...FARID, en: 'Take the book to Rafiq at his table.' }];
  if (f.bindersPassed) return [{ kind: 'line', ...FARID, en: 'The Catalogue hall is west. Go well.' }];
  const { teach, unheard } = teacher(o);
  if (teach.length) return [{ kind: 'line', ...FARID, en: 'What have you found in the yard? I will teach you.' }, ...teach.map((id) => lesson(FARID, id, `Farid names the ${WORDS[id].en} the way binders say it.`))];
  const w = o.words || {};
  if (MARK_WORDS.some((id) => !w[id]?.taughtAt)) return [{ kind: 'line', ...FARID, en: 'Study the marks board in my workshop before my trial. The little marks matter.' }];
  const p = openingProgress(o, Date.now(), DISTRICT);
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => BINDERS_FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...FARID, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} here you have not found yet. Look ${hints}.` }];
  }
  if (!p.ready) return [{ kind: 'line', ...FARID, en: `You know ${p.taught} of the yard's ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return [{ kind: 'ask', ...FARID, en: "You are ready for the Binders' trial. Shall we?", options: [
    { key: 'go', label: 'Yes', then: () => trial(false) },
    { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
    { key: 'later', label: 'Not yet' },
  ] }];
}

function marksBoard(o) {
  const w = o.words || {};
  return [
    { kind: 'line', en: 'Fatḥa gives the short a in camel. Ḍamma gives the short u in sentences. The consonant letters are the same; read their marks too.' },
    ...(w.jumal?.taughtAt ? [] : [lesson(FARID, 'jumal', 'Farid taps the second word on the board.')]),
    { kind: 'line', en: 'Flag and knowledge use the same consonant letters. Knowledge begins with kasra and has sukūn on lām; flag has two fatḥas.' },
    ...(w.ilm?.taughtAt ? [] : [lesson(FARID, 'ilm', 'Farid points to the word that begins with kasra.')]),
    { kind: 'line', en: 'Shadda marks a doubled consonant: the final f in dry and the final ṣ in scissors. Hear the complete words, with their marks.' },
  ];
}

export const BINDERS_STORY = {
  'binders-yard': { talk: { rafiq, farid } },
  'paper-store': { talk: { nasma } },
  'drying-room': { talk: { 'muna-in': muna } },
  'binding-workshop': { talk: { 'farid-in': farid }, look: { 'marks board': marksBoard } },
};
