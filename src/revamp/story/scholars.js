import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { CATALOGUE_LABELS } from '../../data/oasis/scholars.js';
import { SCHOLARS_QURAN } from '../../data/oasis/scholarsQuran.js';

// The Scholars' Quarter, kept from Codex's (src/data/oasis/scholars.js): Ibrahim's catalogue has lost
// three labels (book, pen, gold), Samira gives paper, and Ibrahim's verse notebook connects familiar
// world words to their Quran pages. The verses are verbatim from the local Quran text (checked against
// asset-library/data/quran/quran-uthmani.txt) and shown with no translation or count.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const IBRAHIM = { who: 'Ibrahim', whoAr: 'إِبْرَاهِيم' };
const SAMIRA = { who: 'Samira', whoAr: 'سَمِيرَة' };
const DISTRICT = NATIVE_TRIALS.scholars;
const LABELS = CATALOGUE_LABELS.filter((l) => ['kitab', 'qalam', 'dhahab'].includes(l.word));
const labelFact = (w) => `label_${w}`;

export const SCHOLARS_FIND = {
  masjid: 'at the mosque', madrasa: 'in the kuttab', maktaba: 'at my library', ghazal: 'in the garden', ard: 'at my globe',
  ism: "on the kuttab's name pad", zill: 'in the shade by the mosque wall', tariq: 'on the road from the Souk', kitab: 'on the reading stands',
};
const LOOK_WORDS = DISTRICT.words.filter((id) => !['num_3', 'waraqa', 'qalam', 'dhahab'].includes(id));

export function scholarsTeaching(o) {
  const words = o.words || {};
  return {
    teach: LOOK_WORDS.filter((id) => words[id]?.heardAt && !words[id]?.taughtAt).slice(0, 3),
    unheard: LOOK_WORDS.filter((id) => !words[id]?.heardAt),
  };
}

function trial(calm) {
  return [{ kind: 'do', run: () => {
    const words = [...DISTRICT.words].sort(() => Math.random() - 0.5);
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words, district: 'scholars' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...IBRAHIM, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...IBRAHIM, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...IBRAHIM, en: 'Every word in its place, like a well-kept catalogue. I am proud of you.' }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...IBRAHIM, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

function ibrahim(o) {
  const f = o.facts || {};
  if (!f.metIbrahim) {
    return [
      { kind: 'line', ...IBRAHIM, en: 'Peace be with you. Hassan sent word that a careful young reader was coming. Come into my library.' },
      { kind: 'line', ...IBRAHIM, en: 'Three of my catalogue desks have lost their labels: the book, the pen and the gold leaf. Will you put the right word on each?' },
      fact('metIbrahim'),
    ];
  }
  if (f.scholarsPassed) return [{ kind: 'line', ...IBRAHIM, en: 'The Caravan Road waits beyond the Souk, and the master scholar at its end. You are ready for it.' }];
  const left = LABELS.filter((l) => !f[labelFact(l.word)]);
  if (left.length) return [{ kind: 'line', ...IBRAHIM, en: `${left.length === 3 ? 'Three' : left.length === 2 ? 'Two' : 'One'} desk${left.length === 1 ? '' : 's'} still without a label, in my library.` }];
  if (!f.catalogueDone) {
    return [
      { kind: 'line', ...IBRAHIM, en: 'All three, in their places. Three labels, three desks.' },
      { kind: 'lesson', ...IBRAHIM, word: 'num_3', context: 'scholars', intro: 'Ibrahim holds up three fingers.' },
      fact('catalogueDone'),
      { kind: 'line', ...IBRAHIM, en: 'Now let me show you my notebook. Words you already know from the Oasis are found in the Quran too.' },
      ...SCHOLARS_QURAN.map((v) => ({ kind: 'line', ...IBRAHIM, ar: v.text, en: `${WORDS[v.word]?.en}: Surah ${v.surah}, verse ${v.ayah}.` })),
    ];
  }
  const { teach, unheard } = scholarsTeaching(o);
  if (teach.length) {
    return [
      { kind: 'line', ...IBRAHIM, en: 'Tell me what you have found in the quarter, and I will teach it to you.' },
      ...teach.map((id) => ({ kind: 'lesson', ...IBRAHIM, word: id, context: 'scholars', intro: `Ibrahim writes the word for ${WORDS[id].en} slowly, then reads it aloud.` })),
    ];
  }
  const p = openingProgress(o, Date.now(), DISTRICT);
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => SCHOLARS_FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...IBRAHIM, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} in the quarter you have not found yet. Look ${hints}.` }];
  }
  if (!p.ready) return [{ kind: 'line', ...IBRAHIM, en: `You know ${p.taught} of the quarter's ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return [{ kind: 'ask', ...IBRAHIM, en: "You are ready for the Scholars' trial. Shall we?", options: [
    { key: 'go', label: 'Yes', then: () => trial(false) },
    { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
    { key: 'later', label: 'Not yet' },
  ] }];
}

// A catalogue desk: the object is there, its label is gone. Choose the word for it.
function catalogueDesk(o) {
  const f = o.facts || {};
  if (!f.metIbrahim) return [{ kind: 'line', en: 'A catalogue desk with an empty label holder.' }];
  const next = LABELS.find((l) => !f[labelFact(l.word)]);
  if (!next) return [{ kind: 'line', en: 'Every desk has its label again.' }];
  // the three labels in a turning order, so the right one is never always first
  const all = LABELS.map((l) => l.word), turn = LABELS.indexOf(next) + 1;
  const choices = [...all.slice(turn), ...all.slice(0, turn)];
  const ask = () => ({
    kind: 'ask', en: `On this desk: ${next.object}. Which label belongs here?`,
    options: choices.map((w) => ({
      key: w, ar: WORDS[w].ar, tr: WORDS[w].tr,
      then: () => (w === next.word
        ? [fact(labelFact(w)), { kind: 'lesson', ...IBRAHIM, word: w, context: 'scholars', intro: `Ibrahim nods and fixes the label to the desk: ${next.object}.` }]
        : [{ kind: 'line', en: `That label belongs on another desk. Look again at ${next.object}.` }, ask()]),
    })),
  });
  return [ask()];
}

function samira(o) {
  const f = o.facts || {};
  if (!f.metIbrahim) return [{ kind: 'line', ...SAMIRA, en: 'Welcome to the kuttab. Ibrahim is expecting you at his library, across the courtyard.' }];
  if (o.words?.waraqa?.taughtAt) return [{ kind: 'line', ...SAMIRA, en: 'Write a little every day and the letters will come to you.' }];
  return [
    { kind: 'line', ...SAMIRA, en: 'Ibrahim sent you? Then you will need paper for his catalogue. Take a sheet.' },
    { kind: 'lesson', ...SAMIRA, word: 'waraqa', context: 'scholars', intro: 'Samira lays a clean sheet of paper in your hands.' },
  ];
}

export const SCHOLARS_STORY = {
  scholars: { talk: { ibrahim, samira } },
  library: { talk: { 'ibrahim-in': ibrahim }, look: { 'catalogue desk': catalogueDesk } },
};
