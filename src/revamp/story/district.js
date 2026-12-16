import { handover } from './handovers.js';
import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import * as slice from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';

// One district's story from a short description: a teacher who welcomes the player, an errand made of
// steps (each one a person to talk to or a thing to look at, which can teach words and ask a question),
// the district's "ready" action once the errand is done, the teacher teaching found words, and the trial.
// Step facts are 'step:<trial>:<n>'; the store only allows step n once step n-1 is set (step 0 needs the
// trial's gate), so a district can never be skipped or done out of order.
const stepFact = (trial, i) => `step:${trial}:${i}`;
const lessonOf = (who, trial) => ([word, intro]) => ({ kind: 'lesson', ...who, word, context: trial, intro });

function trialSteps(trialKey, who, passedLine) {
  const T = NATIVE_TRIALS[trialKey];
  return (calm) => [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...T.words].sort(() => Math.random() - 0.5), district: trialKey }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...who, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...who, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...who, en: passedLine }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).slice(0, 6).join(', ');
        return [{ kind: 'line', ...who, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

/**
 * spec = {
 *   trial: 'marketArrival', teacher: { who, whoAr, place, id }, readyAction: 'rememberMarketArrival',
 *   readyPayload?: passed to the ready action, readyFact?: when the ready fact is not '<trial>Ready',
 *   intro: ['line', ...], introLessons: [[word, intro]], passedLine, doneLine,
 *   steps: [{ place, talk?: personId, look?: thingName, who?, before?: line shown if earlier steps are not done,
 *            lines: [...], lessons: [[word, intro]], ask?: { en, options: [{ label, ar?, tr?, right: bool }] }, hint }],
 *   find: { word: 'where to look' },
 * }
 * Returns a STORY fragment: { [place]: { talk: {...}, look: {...} } }.
 */
const errands=new Map();
export function districtHint(fact,o) {
  const spec=errands.get(fact);
  if(!spec)return null;
  const f=o.facts || {};
  if(!f[stepFact(spec.trial,0)])return 'Find '+spec.teacher.who+'.';
  const next=spec.steps.find((_,i)=>!f[stepFact(spec.trial,i+1)]);
  return next?.hint || 'Go back to '+spec.teacher.who+'.';
}

export function district(spec) {
  const { trial, teacher } = spec;
  const T = NATIVE_TRIALS[trial];
  errands.set(T.fact,spec);
  const who = { who: teacher.who, whoAr: teacher.whoAr };
  const lesson = lessonOf(who, trial);
  const done = (o, i) => Boolean(o.facts?.[stepFact(trial, i)]);
  const allDone = (o) => spec.steps.every((_, i) => done(o, i + 1));
  const readyFact = spec.readyFact || `${trial}Ready`;

  function teach(o) {
    const f = o.facts || {};
    if (!f[T.gate]) return [{ kind: 'line', ...who, en: spec.notYet || 'Come back when your journey brings you here.' }];
    if (!done(o, 0)) {
      return [...spec.intro.map((en) => ({ kind: 'line', ...who, en })), ...(spec.introLessons || []).map(lesson),
        { kind: 'run', run: () => store.dispatch(setOpeningFact(stepFact(trial, 0))) },
        ...(spec.firstHint ? [{ kind: 'line', ...who, en: spec.firstHint }] : [])];
    }
    if (f[T.fact]) return [{ kind: 'line', ...who, en: spec.doneLine || 'Go well.' }];
    const next = spec.steps.findIndex((_, i) => !done(o, i + 1));
    if (next >= 0) return [{ kind: 'line', ...who, en: spec.steps[next].hint || 'There is still work to do.' }];
    if (!f[readyFact]) return [...handover(trial,o,who), { kind: 'line', ...who, en: spec.readyLine || 'All done, and done well. Thank you.' }, { kind: 'run', run: () => store.dispatch(slice[spec.readyAction](spec.readyPayload)) }];
    const w = o.words || {};
    const lookWords = T.words.filter((id) => spec.find?.[id]);
    const teachNow = T.words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3);
    if (teachNow.length) return [{ kind: 'line', ...who, en: 'Tell me what you have found, and I will teach it to you.' }, ...teachNow.map((id) => lesson([id, `${teacher.who} names the ${WORDS[id]?.en} for you, slowly.`]))];
    const unheard = lookWords.filter((id) => !w[id]?.heardAt);
    const p = openingProgress(o, Date.now(), T);
    if (!p.ready && unheard.length) return [{ kind: 'line', ...who, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} here you have not found yet. Look ${unheard.slice(0, 2).map((id) => spec.find[id]).join(', and ')}.` }];
    if (!p.ready) return [{ kind: 'line', ...who, en: `You know ${p.taught} of the ${spec.label || 'district'}'s ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
    const trialRun = trialSteps(trial, who, spec.passedLine || 'Passed, every word. Go well.');
    return [{ kind: 'ask', ...who, en: `You are ready for the ${T.label || spec.label || ''} trial. Shall we?`, options: [
      { key: 'go', label: 'Yes', then: () => trialRun(false) },
      { key: 'calm', label: 'Yes, with no timer', then: () => trialRun(true) },
      { key: 'later', label: 'Not yet' },
    ] }];
  }

  const story = {};
  const put = (place, type, key, fn) => { story[place] ??= {}; story[place][type] ??= {}; const prev = story[place][type][key]; story[place][type][key] = prev ? (o) => fn(o) ?? prev(o) : fn; };
  put(teacher.place, 'talk', teacher.id, teach);
  spec.steps.forEach((step, i) => {
    const n = i + 1;
    const speaker = step.who || {};
    const fn = (o) => {
      if (!done(o, 0)) return step.idle ? [{ kind: 'line', ...speaker, en: step.idle }] : null;
      if (done(o, n)) return step.after ? [{ kind: 'line', ...speaker, en: step.after }] : null;
      if (!done(o, n - 1)) return step.before ? [{ kind: 'line', ...speaker, en: step.before }] : null;
      const finish = [...(step.lessons || []).map(lessonOf(speaker.who ? speaker : who, trial)),
        { kind: 'run', run: () => store.dispatch(setOpeningFact(stepFact(trial, n))) },
        ...(step.end || []).map((en) => ({ kind: 'line', ...speaker, en }))];
      const opening = (step.lines || []).map((en) => (typeof en === 'string' ? { kind: 'line', ...speaker, en } : { kind: 'line', ...speaker, ...en }));
      if (!step.ask) return [...opening, ...finish];
      const ask = () => ({ kind: 'ask', ...speaker, en: step.ask.en, keepOrder: Boolean(step.ask.keepOrder),
        options: step.ask.options.map((opt,k)=>{
          const voice = opt.ar && Object.keys(WORDS).find(id=>WORDS[id].ar===opt.ar);
          return {key:'o'+k,label:opt.label,ar:opt.ar,voice,tr:voice?WORDS[voice].tr:opt.tr,
            then:()=>opt.right ? finish : [{kind:'line',...speaker,en:step.ask.wrong || 'Try again.'},ask()]};
        }) });
      return [...opening, ask()];
    };
    if (step.talk) put(step.place, 'talk', step.talk, fn);
    if (step.look) put(step.place, 'look', step.look, fn);
  });
  return story;
}

// A villager who teaches words a world challenge asks for that the errands do not, three at a time.
export function villager(who, whoAr, context, words, idle) {
  const W = { who, whoAr };
  return (o) => {
    const w = o.words || {};
    const left = words.filter(([id]) => !w[id]?.taughtAt);
    if (!left.length) return [{ kind: 'line', ...W, en: idle }];
    return [...left.slice(0, 3).map(([word, intro]) => ({ kind: 'lesson', ...W, word, context, intro })),
      ...(left.length > 3 ? [{ kind: 'line', ...W, en: 'Come back, there is more.' }] : [])];
  };
}

// A world's master scholar: teaches met-but-unlearned words, then gives the challenge for a manuscript page.
export function worldMaster({ who, whoAr, trial, world, page, notYet, after, helpers = '' }) {
  const W = { who, whoAr };
  const T = NATIVE_TRIALS[trial];
  return (o) => {
    const f = o.facts || {};
    if (!f[T.gate]) return [{ kind: 'line', ...W, en: notYet }];
    if (f[T.fact]) return [{ kind: 'line', ...W, en: after }];
    const w = o.words || {};
    const teach = T.words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3);
    if (teach.length) return [{ kind: 'line', ...W, en: `Words of the ${world} you have met but not learned. Let me teach them.` }, ...teach.map((id) => ({ kind: 'lesson', ...W, word: id, context: trial, intro: `${who} writes the word for ${WORDS[id]?.en}.` }))];
    const p = openingProgress(o, Date.now(), T);
    if (!p.ready) return [{ kind: 'line', ...W, en: `You know ${p.taught} of the ${world}'s ${p.total} words, and ${p.strong} are strong.${helpers} When every one is strong, take my challenge.` }];
    const run = (calm) => [{ kind: 'do', run: () => {
      store.dispatch(leaveOpeningTrial());
      store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...T.words].sort(() => Math.random() - 0.5), district: trial }));
      const t = store.getState().opening.trial;
      if (t?.status !== 'active') return [{ kind: 'line', ...W, en: 'Not today.' }];
      return [...t.words.map((id, i) => ({ kind: 'quiz', ...W, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
        { kind: 'do', run: () => [{ kind: 'line', ...W, en: store.getState().opening.trial?.status === 'passed' ? `Every word of the ${world}. This ${page} manuscript page is yours.` : 'Not yet, and nothing is lost. Your reviews will bring the words back.' }] }];
    } }];
    return [{ kind: 'ask', ...W, en: `Every word of the ${world}. Are you ready?`, options: [
      { key: 'go', label: 'Yes', then: () => run(false) }, { key: 'calm', label: 'Yes, with no timer', then: () => run(true) }, { key: 'later', label: 'Not yet' }] }];
  };
}

export function mergeStories(...parts) {
  const out = {};
  for (const part of parts) for (const [place, kinds] of Object.entries(part)) for (const [type, fns] of Object.entries(kinds)) Object.assign(((out[place] ??= {})[type] ??= {}), fns);
  return out;
}

export const STEP_FACT = /^step:([A-Za-z_]+):(\d+)$/;
