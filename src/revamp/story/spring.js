import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { SPRING_DISTRICT, SPRING_COLOURS } from '../../data/oasis/springCurriculum.js';
import { SPRING_ROUTE_LINES as L } from '../../data/oasis/springRoute.js';

// The Spring, kept from Codex's Spring route (src/data/oasis/springRoute.js): Khadija's plant gets no
// water; the player offers help, asks where to look and asks her to repeat; three outlets marked red
// (below the stones), green (above the pool) and blue (behind the falls); the blue one is blocked.
// Arabic lines are Codex's, pending native review.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const KHADIJA = { who: 'Khadija', whoAr: 'خَدِيجَة' };
const say = (line) => ({ kind: 'line', ...KHADIJA, ar: line.ar, en: line.en });

const COLOURS = ['color_red', 'color_blue', 'color_green', 'color_yellow', 'color_white', 'color_black'].filter((id) => !SPRING_COLOURS || SPRING_DISTRICT.words.includes(id));
const LOOK_WORDS = SPRING_DISTRICT.words.filter((id) => !COLOURS.includes(id));
export const SPRING_FIND = {
  samaka: 'by the stepping stones', taht: 'below the stepping stones', fawq: 'on the ledge above the pool', khalf: 'behind the falls',
  qamar: 'on the cave wall', lawn: 'at my line of cloths', birka: 'at the pool', sakhra: 'on the stepping stones', jamal: 'on the west bank',
  nabta: 'at my herb beds', jarra: 'by my table', tawila: 'at my table', nakhla: 'under the palms', maa: 'at the falls',
};

export function springTeaching(o) {
  const words = o.words || {};
  return {
    teach: LOOK_WORDS.filter((id) => words[id]?.heardAt && !words[id]?.taughtAt).slice(0, 3),
    unheard: LOOK_WORDS.filter((id) => !words[id]?.heardAt),
    colours: COLOURS.filter((id) => !words[id]?.taughtAt),
  };
}

function trial(calm) {
  return [{ kind: 'do', run: () => {
    const words = [...SPRING_DISTRICT.words].sort(() => Math.random() - 0.5);
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words, district: 'spring' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...KHADIJA, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...KHADIJA, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...KHADIJA, en: 'Every word, every colour, every place. The Spring will remember you.' }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...KHADIJA, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

function khadija(o) {
  const f = o.facts || {};
  if (!f.metKhadija) {
    const where = () => [
      say(L.springRouteLook),
      { kind: 'ask', ...KHADIJA, en: 'Ask her where', keepOrder: true, options: [
        { key: 'where', ar: L.springRouteWhere.ar, tr: L.springRouteWhere.en, label: L.springRouteWhere.en, then: () => [
          say(L.springRouteBehind),
          { kind: 'ask', ...KHADIJA, en: 'Did you catch that?', keepOrder: true, options: [
            { key: 'repeat', ar: L.springRouteRepeat.ar, tr: L.springRouteRepeat.en, label: L.springRouteRepeat.en, then: () => [say(L.springRouteBehindFalls), ...plan()] },
            { key: 'go', label: 'I understood', then: () => plan() },
          ] },
        ] },
      ] },
    ];
    const plan = () => [
      fact('metKhadija'),
      { kind: 'line', ...KHADIJA, en: 'Three outlets feed this bank. Red below the stepping stones, green on the ledge above the pool, blue behind the falls. One of them is choked. Find it, and my plant will drink again.' },
    ];
    return [
      say(L.springRouteProblem),
      { kind: 'ask', ...KHADIJA, en: 'Answer Khadija', keepOrder: true, options: [
        { key: 'help', ar: L.springRouteHelp.ar, tr: L.springRouteHelp.en, label: L.springRouteHelp.en, then: where },
        { key: 'no', ar: L.springRouteThanks.ar, tr: L.springRouteThanks.en, label: L.springRouteThanks.en, then: () => [{ kind: 'line', ...KHADIJA, en: 'Then I will keep carrying water by hand. Come back if you change your mind.' }] },
      ] },
    ];
  }
  if (f.springPassed) return [{ kind: 'line', ...KHADIJA, en: 'The water runs and the plant is well. Go gently, and come back to the Spring whenever you are tired.' }];
  const { teach, unheard, colours } = springTeaching(o);
  if (teach.length) {
    return [
      { kind: 'line', ...KHADIJA, en: 'You have been exploring. Sit by the water and I will teach you what you found.' },
      ...teach.map((id) => ({ kind: 'lesson', ...KHADIJA, word: id, context: 'spring', intro: `Khadija points to the ${WORDS[id].en} and says its name over the sound of the falls.` })),
    ];
  }
  if (f.springFlowing && colours.length) {
    return [
      { kind: 'line', ...KHADIJA, en: colours.length === COLOURS.length ? 'My cloths mark the water so nobody gets lost. Learn their colours with me.' : 'More colours. Here is the next cloth.' },
      ...colours.slice(0, 3).map((id) => ({ kind: 'lesson', ...KHADIJA, word: id, context: 'spring', intro: `Khadija holds up the ${WORDS[id].en} cloth from her line.` })),
    ];
  }
  if (!f.springFlowing) return [{ kind: 'line', ...KHADIJA, en: 'Red below the stones, green above the pool, blue behind the falls. One of them is choked.' }];
  const p = openingProgress(o, Date.now(), SPRING_DISTRICT);
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => SPRING_FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...KHADIJA, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} here you have not found yet. Look ${hints}.` }];
  }
  if (!p.ready) return [{ kind: 'line', ...KHADIJA, en: `You know ${p.taught} of the Spring's ${p.total} words, and ${p.strong} are strong. Keep them strong in your reviews, then take my trial.` }];
  return [{ kind: 'ask', ...KHADIJA, en: 'You are ready for the Spring trial. Shall we?', options: [
    { key: 'go', label: 'Yes', then: () => trial(false) },
    { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
    { key: 'later', label: 'Not yet' },
  ] }];
}

function blueOutlet(o) {
  const f = o.facts || {};
  if (f.springFlowing) return null;
  if (!f.metKhadija) return [{ kind: 'line', en: 'An outlet marked with a blue cloth, choked with fallen stones. Somebody must depend on this water.' }];
  return [
    { kind: 'line', en: 'Fallen stones choke the outlet with the blue cloth. You lift them away one by one.' },
    { kind: 'line', en: 'With the last stone the water bursts free and runs out through the falls toward Khadija\'s bank.' },
    fact('springFlowing'),
    { kind: 'lesson', word: 'khalf', context: 'spring', intro: 'Behind the waterfall. That is where the water was hiding.' },
  ];
}

function plant(o) {
  if (o.facts?.springFlowing || !o.facts?.metKhadija) return null;
  return [{ kind: 'line', ...KHADIJA, en: 'Still drooping. Red below the stones, green above the pool, blue behind the falls: one of them is choked.' }];
}

export const SPRING_STORY = {
  spring: { talk: { khadija }, look: { 'wilting plant': plant } },
  'spring-cave': { look: { 'blue outlet': blueOutlet } },
};
