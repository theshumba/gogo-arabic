import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial, rememberArchives } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';

// The Archives, kept from Codex's (src/data/oasis/archives.js): restore a torn document's date edge,
// read and file two accounts of the same event, match the blue and red seals, and study four short
// records of time. Then Latif's trial, and Ilyas's challenge for the whole Library world.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const LATIF = { who: 'Latif', whoAr: 'لَطِيف' };
const ILYAS = { who: 'Ilyas', whoAr: 'إِلْيَاس' };
const DISTRICT = NATIVE_TRIALS.archives;
const MASTER = NATIVE_TRIALS.libraryMaster;
const lesson = (who, word, intro) => ({ kind: 'lesson', ...who, word, context: 'archives', intro });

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

function teacher(o, words) {
  const w = o.words || {};
  return { teach: words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3), unheard: words.filter((id) => !w[id]?.heardAt) };
}

function latif(o) {
  const f = o.facts || {};
  if (!f.metLatif) {
    return [
      { kind: 'line', ...LATIF, en: 'Welcome to the Archives. Everything here is preserved: every letter, every register, every seal.' },
      lesson(LATIF, 'hifz', 'Latif lays his hand flat on a box: kept safe.'),
      fact('metLatif'),
      { kind: 'line', ...LATIF, en: 'Three jobs before my trial: mend the torn document at the conservation bench, file the two accounts, and match the seals. Then read the four short records on the wall.' },
    ];
  }
  if (f.archivesPassed) return [{ kind: 'line', ...LATIF, en: 'Ilyas is waiting on the steps.' }];
  const jobs = [['dateRestored', 'mend the torn document'], ['accountsFiled', 'file the two accounts'], ['sealsMatched', 'match the seals'], ['recordsStudied', 'read the short records']];
  const left = jobs.filter(([k]) => !f[k]);
  if (left.length) return [{ kind: 'line', ...LATIF, en: `Still to do: ${left.map(([, t]) => t).join(', ')}.` }];
  if (!f.archivesReady) return [{ kind: 'line', ...LATIF, en: 'Everything in its place. The Archives thank you.' }, { kind: 'run', run: () => store.dispatch(rememberArchives()) }];
  const { teach, unheard } = teacher(o, DISTRICT.words);
  if (teach.length) return [{ kind: 'line', ...LATIF, en: 'What have you found? I will teach you.' }, ...teach.map((id) => lesson(LATIF, id, `Latif writes the ${WORDS[id].en} in his register.`))];
  const p = openingProgress(o, Date.now(), DISTRICT);
  if (!p.ready && unheard.length) return [{ kind: 'line', ...LATIF, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} here you have not met yet: ${unheard.slice(0, 3).map((id) => WORDS[id]?.en).join(', ')}.` }];
  if (!p.ready) return [{ kind: 'line', ...LATIF, en: `You know ${p.taught} of the Archives' ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return askTrial(LATIF, 'You are ready for the Archives trial. Shall we?', trialFor('archives', DISTRICT.words, LATIF, 'Correct and complete. Ilyas will want to see you now.'));
}

function bench(o) {
  const f = o.facts || {};
  if (!f.metLatif) return [{ kind: 'line', en: 'A torn document and a scrap of old paper.' }];
  if (f.dateRestored) return [{ kind: 'line', en: 'The document is whole again, its date edge in place.' }];
  return [
    { kind: 'line', en: 'The original document is missing its corner: the corner with the date.' },
    lesson(LATIF, 'asl', 'Latif lifts the old page carefully: the original.'),
    lesson(LATIF, 'naqis', 'He shows you the torn edge: incomplete.'),
    { kind: 'line', en: 'You find the matching scrap, fit its edge to the tear and press it flat with paste.' },
    lesson(LATIF, 'tarikh', 'The date can be read again.'),
    lesson(LATIF, 'kamil', 'Latif nods: complete.'),
    fact('dateRestored'),
  ];
}

function accounts(o) {
  const f = o.facts || {};
  if (!f.metLatif || f.accountsFiled) return f.accountsFiled ? [{ kind: 'line', en: 'Both accounts are filed, the correct one first.' }] : [{ kind: 'line', en: 'Two papers describing the same day.' }];
  const ask = () => ({
    kind: 'ask', en: 'Two reports of the same caravan arriving. One says three camels, with the register as its source; one says thirty, with no source at all. Which is correct?',
    options: [
      { key: 'first', label: 'Three camels, with a source', then: () => [
        lesson(LATIF, 'khabar', 'Latif holds up both papers: two reports.'),
        lesson(LATIF, 'masdar', 'He taps the register named on the first: its source.'),
        lesson(LATIF, 'dalil', 'The register entry is the evidence.'),
        lesson(LATIF, 'sahih', 'So the first report is correct.'),
        lesson(LATIF, 'khata', 'And thirty camels was an error.'),
        lesson(LATIF, 'haqiqa', 'He files the correct one on top: the fact.'),
        fact('accountsFiled')] },
      { key: 'second', label: 'Thirty camels, with no source', then: () => [{ kind: 'line', ...LATIF, en: 'Where does it say so? Look for the source.' }, ask()] },
    ],
  });
  return [ask()];
}

function seals(o) {
  const f = o.facts || {};
  if (!f.metLatif || f.sealsMatched) return f.sealsMatched ? [{ kind: 'line', en: 'Each document lies with its seal.' }] : [{ kind: 'line', en: 'Two documents with coloured seals.' }];
  return [
    { kind: 'line', ...LATIF, en: 'This is a blue seal.' },
    { kind: 'line', ...LATIF, en: 'This is a red seal.' },
    lesson(LATIF, 'khatm', 'Latif presses the blue seal into soft wax to show you.'),
    lesson(LATIF, 'tawqi', 'Beside it, the writer has signed in ink.'),
    lesson(LATIF, 'wathiqa', 'A sealed and signed document.'),
    fact('sealsMatched'),
  ];
}

function records(o) {
  const f = o.facts || {};
  if (!f.metLatif || f.recordsStudied) return f.recordsStudied ? [{ kind: 'line', en: 'The four short records: yesterday, the day, before and after.' }] : [{ kind: 'line', en: 'Four short records pinned up in a row.' }];
  return [
    lesson(LATIF, 'ams', 'The first record: what happened yesterday.'),
    lesson(LATIF, 'yawm', 'The second: what happened on this day.'),
    lesson(LATIF, 'qabl', 'The third: what came before.'),
    lesson(LATIF, 'baad', 'The fourth: what came after.'),
    lesson(LATIF, 'sijill', 'Each one copied into the register.'),
    fact('recordsStudied'),
  ];
}

function ilyas(o) {
  const f = o.facts || {};
  if (!f.archivesPassed) return [{ kind: 'line', ...ILYAS, en: 'I am the scholar of the Library. When Latif is satisfied, come to me.' }];
  if (f.libraryMasterPassed) return [{ kind: 'line', ...ILYAS, en: 'Your second manuscript page. The Desert Marketplace lies beyond, when its road is open.' }];
  const { teach, unheard } = teacher(o, MASTER.words);
  if (teach.length) return [{ kind: 'line', ...ILYAS, en: 'Words of the Library you have found but not yet learned. Let me teach them.' }, ...teach.map((id) => lesson(ILYAS, id, `Ilyas writes the word for ${WORDS[id].en} in a fine hand.`))];
  const p = openingProgress(o, Date.now(), MASTER);
  if (!p.ready && unheard.length) return [{ kind: 'line', ...ILYAS, en: `My challenge covers every word of the Library. You have not yet met ${unheard.length}: ${unheard.slice(0, 3).map((id) => WORDS[id]?.en).join(', ')}.` }];
  if (!p.ready) return [{ kind: 'line', ...ILYAS, en: `You know ${p.taught} of the Library's ${p.total} words, and ${p.strong} are strong. When every one is strong, take my challenge.` }];
  return askTrial(ILYAS, 'Every word of the Library. Are you ready?', trialFor('libraryMaster', MASTER.words, ILYAS, 'Not one word missed. This second manuscript page is yours.'));
}

export const ARCHIVES_STORY = {
  'archive-gate': { talk: { latif, ilyas } },
  'archive-hall': { talk: { 'latif-in': latif }, look: { 'conservation bench': bench, 'accounts table': accounts, 'seal table': seals, 'short records': records } },
};
