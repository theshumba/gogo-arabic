import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial, rememberScriptSchool } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';

// The Script School, kept from Codex's (src/data/oasis/scriptSchool.js): Tasnim needs notes for her
// learners; Najwa helps write them; the player gives them out in the class and the gardens; Yusra
// compares describing words for masculine and feminine things (Codex's four examples). Then the trial.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const TASNIM = { who: 'Tasnim', whoAr: 'تَسْنِيم' };
const NAJWA = { who: 'Najwa', whoAr: 'نَجْوَى' };
const YUSRA = { who: 'Yusra', whoAr: 'يُسْرَى' };
const DISTRICT = NATIVE_TRIALS.script;
const lesson = (who, word, intro) => ({ kind: 'lesson', ...who, word, context: 'script', intro });
const LEARNERS = { salim: { who: 'Salim', whoAr: 'سَلِيم' }, wafa: { who: 'Wafa', whoAr: 'وَفَاء' }, hamid: { who: 'Hamid', whoAr: 'حَامِد' } };
export const SCRIPT_FIND = {
  dars: 'in the class', lawha: 'at my lesson board', tabashir: 'in the west garden', mimha: 'in the west garden', nazif: 'at the practice boards',
  wasikh: 'at the practice boards', daftar: 'on the class desks', tawil: "in Najwa's workshop", qasir: "in Najwa's workshop", satr: "in Najwa's workshop",
  nuqta: "in Yusra's room", shakl: "in Yusra's room",
};
const LOOK_WORDS = Object.keys(SCRIPT_FIND);

function trial(calm) {
  return [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...DISTRICT.words].sort(() => Math.random() - 0.5), district: 'script' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...TASNIM, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...TASNIM, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...TASNIM, en: 'Clear and beautiful, every answer. The road south leads to the Observatory: Hani is waiting.' }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...TASNIM, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

function tasnim(o) {
  const f = o.facts || {};
  if (!f.metTasnim) {
    return [
      { kind: 'line', ...TASNIM, en: 'A new face! Good, I need help. Three of my learners are waiting for practice notes, and I have a lesson to teach.' },
      fact('metTasnim'),
      { kind: 'line', ...TASNIM, en: 'Najwa in the letter workshop will help you write them. Then give one to Salim and Wafa in the gardens, and one to Hamid in the class.' },
    ];
  }
  if (f.scriptPassed) return [{ kind: 'line', ...TASNIM, en: 'The Observatory is south. Hani will show you the stars.' }];
  const given = Object.keys(LEARNERS).filter((k) => f[`note_${k}`]);
  if (!f.notesWritten) return [{ kind: 'line', ...TASNIM, en: "Najwa's workshop first, for the notes." }];
  if (given.length < 3) return [{ kind: 'line', ...TASNIM, en: `${3 - given.length} learner${given.length === 2 ? '' : 's'} still waiting for a note.` }];
  if (!f.studiedAgreement) return [{ kind: 'line', ...TASNIM, en: 'Now see Yusra in the vowel room. She will show you how describing words change.' }];
  if (!f.scriptReady) return [{ kind: 'line', ...TASNIM, en: 'Notes given, and the describing words studied. Well done.' }, { kind: 'run', run: () => store.dispatch(rememberScriptSchool()) }];
  const w = o.words || {};
  const teach = LOOK_WORDS.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3);
  if (teach.length) return [{ kind: 'line', ...TASNIM, en: 'What have you found in the school? I will teach it to you.' }, ...teach.map((id) => lesson(TASNIM, id, `Tasnim chalks the ${WORDS[id].en} on her board.`))];
  const unheard = LOOK_WORDS.filter((id) => !w[id]?.heardAt);
  const p = openingProgress(o, Date.now(), DISTRICT);
  if (!p.ready && unheard.length) return [{ kind: 'line', ...TASNIM, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} here you have not found yet. Look ${unheard.slice(0, 2).map((id) => SCRIPT_FIND[id]).join(', and ')}.` }];
  if (!p.ready) return [{ kind: 'line', ...TASNIM, en: `You know ${p.taught} of the school's ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return [{ kind: 'ask', ...TASNIM, en: 'You are ready for the Script School trial. Shall we?', options: [
    { key: 'go', label: 'Yes', then: () => trial(false) },
    { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
    { key: 'later', label: 'Not yet' },
  ] }];
}

function najwa(o) {
  const f = o.facts || {};
  if (!f.metTasnim) return [{ kind: 'line', ...NAJWA, en: 'Every line straight, every letter clear. That is the rule here.' }];
  if (f.notesWritten) return [{ kind: 'line', ...NAJWA, en: 'Clear notes, easy to read. The learners will be glad of them.' }];
  return [
    { kind: 'line', ...NAJWA, en: "Tasnim's notes? Sit with me. We write them clear, so they are easy to read." },
    lesson(NAJWA, 'wadih', 'Najwa holds up the first note: clear.'),
    lesson(NAJWA, 'sahl', 'Easy to read, she says, tapping it.'),
    lesson(NAJWA, 'jamil', 'And the last one she decorates with a little border: beautiful.'),
    fact('notesWritten'),
  ];
}

function learner(key) {
  const L = LEARNERS[key];
  return (o) => {
    const f = o.facts || {};
    if (f[`note_${key}`]) return [{ kind: 'line', ...L, en: 'I have practised it three times already.' }];
    if (!f.notesWritten) return [{ kind: 'line', ...L, en: 'Teacher Tasnim said someone would bring me a practice note.' }];
    return [
      { kind: 'line', ...L, en: key === 'hamid' ? 'For me? This one looks difficult.' : 'My practice note! Thank you.' },
      ...(key === 'hamid' && !o.words?.saab?.taughtAt ? [lesson(L, 'saab', 'Hamid frowns at the long word on his note: difficult.')] : []),
      fact(`note_${key}`),
    ];
  };
}

function yusra(o) {
  const f = o.facts || {};
  if (!f.metTasnim) return [{ kind: 'line', ...YUSRA, en: 'Masculine, feminine. The describing word always follows the thing it describes.' }];
  if (f.studiedAgreement) return [{ kind: 'line', ...YUSRA, en: 'Remember: the describing word follows its noun.' }];
  return [
    { kind: 'line', ...YUSRA, en: 'A big book: book is masculine, so its adjective here is kabīr.' },
    { kind: 'line', ...YUSRA, en: 'A small card: card is feminine, so its adjective here ends in ta marbuta.' },
    { kind: 'line', ...YUSRA, en: 'A new book: compare the whole noun phrase with a new card.' },
    { kind: 'line', ...YUSRA, en: 'A new card: the feminine ending belongs on this adjective too.' },
    fact('studiedAgreement'),
  ];
}

export const SCRIPT_STORY = {
  'script-court': { talk: { tasnim, najwa: (o) => (o.facts?.notesWritten ? null : najwa(o)), yusra, salim: learner('salim'), wafa: learner('wafa') } },
  'letter-workshop': { talk: { 'najwa-in': najwa } },
  'vowel-room': { talk: { 'yusra-in': yusra } },
  'script-class': { talk: { 'pupil-in': learner('hamid') } },
};
