import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial, rememberObservatory } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';

// The Observatory, kept from Codex's (src/data/oasis/observatory.js): Hani compares the recorded views
// of the sky at four times of day, the player answers his questions and the checked observations are
// published; Codex's hamza examples are studied first. Then Hani's trial.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const HANI = { who: 'Hani', whoAr: 'هَانِي' };
const DISTRICT = NATIVE_TRIALS.observatory;
const lesson = (who, word, intro) => ({ kind: 'lesson', ...who, word, context: 'observatory', intro });
const VIEWS = [['masa', 'the orange sky with the sun going down'], ['sabahTime', 'the pink sky with the sun just up'], ['layl', 'the dark sky with the moon'], ['nahar', 'the blue sky with the sun high']];
export const OBSERVATORY_FIND = {
  marsad: 'at the tower', samaa: 'on the roof', shams: 'on the roof', qamar: 'on the roof', daraj: 'at the stairs', sath: 'on the roof',
  najm: 'at the telescope', sahab: 'on the roof', rih: 'at the weather vane', rasm: 'on the roof', mulahaza: 'in the record room',
  misbah: 'by the lamps', daw: 'in the instrument workshop', zalam: 'in the instrument workshop', nahar: 'at the sundial',
};
const LOOK_WORDS = Object.keys(OBSERVATORY_FIND);

function trial(calm) {
  return [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...DISTRICT.words].sort(() => Math.random() - 0.5), district: 'observatory' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...HANI, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...HANI, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...HANI, en: 'Every observation correct. The Archives are south of here: Latif keeps the oldest records of all.' }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...HANI, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

function hani(o) {
  const f = o.facts || {};
  const w = o.words || {};
  if (!f.metHani) {
    return [
      { kind: 'line', ...HANI, en: 'A new observer! I need help checking my records before they are published. Four drawings of the sky, four times of day.' },
      fact('metHani'),
      { kind: 'line', ...HANI, en: 'Look at them in the record room, then come and answer my questions.' },
    ];
  }
  if (f.observatoryPassed) return [{ kind: 'line', ...HANI, en: 'The Archives are south. Go well.' }];
  if (!f.publishedViews) {
    const unseen = VIEWS.filter(([id]) => !w[id]?.heardAt);
    if (unseen.length) return [{ kind: 'line', ...HANI, en: 'Look at all four drawings in the record room first.' }];
    const steps = [lesson(HANI, 'sual', 'Hani raises a finger: a question.')];
    for (const [id, desc] of VIEWS) {
      const ask = () => ({
        kind: 'ask', ...HANI, en: `Which time of day is ${desc}?`, keepOrder: false,
        options: VIEWS.map(([k]) => ({ key: k, ar: WORDS[k].ar, tr: WORDS[k].en, then: () => (k === id ? [] : [{ kind: 'line', ...HANI, en: 'Look again at the colour of the sky.' }, ask()]) })),
      });
      steps.push(ask());
    }
    steps.push(lesson(HANI, 'jawab', 'Hani writes your answers beside each drawing.'));
    steps.push({ kind: 'line', ...HANI, en: 'Sky and evening end in hamza on the line. Find sky after hearing both complete words.' });
    steps.push({ kind: 'line', ...HANI, en: 'Question has hamza on a wāw-shaped seat: ؤ. Answer has no hamza. The seat is not an extra wāw sound.' });
    steps.push({ kind: 'line', ...HANI, en: 'Well has hamza on a dotless yā-shaped seat: ئ. Water ends in hamza on the line.' });
    steps.push(fact('publishedViews'));
    steps.push({ kind: 'line', ...HANI, en: 'Checked, and ready to publish. Thank you.' });
    steps.push({ kind: 'run', run: () => store.dispatch(rememberObservatory()) });
    return steps;
  }
  const teach = LOOK_WORDS.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3);
  if (teach.length) return [{ kind: 'line', ...HANI, en: 'What have you observed? Tell me, and I will teach you.' }, ...teach.map((id) => lesson(HANI, id, `Hani points out the ${WORDS[id].en}.`))];
  const unheard = LOOK_WORDS.filter((id) => !w[id]?.heardAt);
  const p = openingProgress(o, Date.now(), DISTRICT);
  if (!p.ready && unheard.length) return [{ kind: 'line', ...HANI, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} here you have not observed yet. Look ${unheard.slice(0, 2).map((id) => OBSERVATORY_FIND[id]).join(', and ')}.` }];
  if (!p.ready) return [{ kind: 'line', ...HANI, en: `You know ${p.taught} of the Observatory's ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return [{ kind: 'ask', ...HANI, en: 'You are ready for the Observatory trial. Shall we?', options: [
    { key: 'go', label: 'Yes', then: () => trial(false) },
    { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
    { key: 'later', label: 'Not yet' },
  ] }];
}

export const OBSERVATORY_STORY = {
  'observatory-court': { talk: { hani } },
  'observation-records': { talk: { 'hani-in': hani } },
};
