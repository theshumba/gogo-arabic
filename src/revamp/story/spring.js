import { backToLane } from './morning.js';
import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { SPRING_DISTRICT, SPRING_COLOURS } from '../../data/oasis/springCurriculum.js';
import { SPRING_ROUTE_LINES as L } from '../../data/oasis/springRoute.js';

// The colours remain part of the later lessons. Navigation and recall use positions.
// The route lines and pronunciations still need review.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const KHADIJA = { who: 'Khadija', whoAr: 'خَدِيجَة' };
const say = (line) => ({ kind: 'line', ...KHADIJA, ar: line.ar, en: line.en, sound:Object.keys(L).find(key=>L[key]===line) });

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
        { key: 'where', voice:'springRouteWhere', ar: L.springRouteWhere.ar, tr: L.springRouteWhere.en, label: L.springRouteWhere.en, then: () => [
          say(L.springRouteBehind),
          {kind:'page', page:{demo:true,ar:WORDS.khalf.ar,tr:WORDS.khalf.tr,sound:'khalf',who:'Khadija',en:'Behind. Watch the pot disappear behind the basket.'}},
          { kind: 'ask', ...KHADIJA, en: 'Did you catch that?', keepOrder: true, options: [
            { key: 'repeat', ar: L.springRouteRepeat.ar, tr: L.springRouteRepeat.en, label: L.springRouteRepeat.en, voice:'springRouteRepeat', then: () => [fact('askedAgain'),say(L.springRouteBehind), ...plan()] },
            { key: 'go', label: 'I understood', then: () => plan() },
          ] },
        ] },
        {key:'later', label:'I’ll come back later.'},
      ] },
    ];
    const plan = () => [
      fact('metKhadija'),
      { kind: 'line', ...KHADIJA, en: 'Follow the water’s edge to the left. One of the three outlets is blocked. Bring me a little water when you find it.' },
    ];
    return [
      say(L.springRouteProblem),
      { kind: 'ask', ...KHADIJA, en: 'Answer Khadija', keepOrder: true, options: [
        { key: 'help', voice:'springRouteHelp', ar: L.springRouteHelp.ar, tr: L.springRouteHelp.en, label: L.springRouteHelp.en, then: where },
        ...(f.springVisit ? [{key:'leave',label:'Go home',then:()=>[backToLane()]}] : []),
        { key: 'no', voice:'springRouteThanks', ar: L.springRouteThanks.ar, tr: L.springRouteThanks.en, label: L.springRouteThanks.en, then: () => [{ kind: 'line', ...KHADIJA, en: 'Then I will keep carrying water by hand. Come back if you change your mind.' }] },
      ] },
    ];
  }
  if (f.springFlowing && !f.gaveWater && !f.springPassed) return [
    {kind:'line',...KHADIJA,en:'You brought water! Look, the leaves have lifted.'},
    say(L.springRouteReport),
    {kind:'choice',step:{activity:'spring.report',en:'Tell Khadija where you found the water.',hint:'The stepping stones lead behind the waterfall.',options:
      ['springRouteBehindFalls','springRouteBelowStones','springRouteAbovePool'].map((id,i)=>({
        key:id,ar:L[id].ar,tr:['khalfa sh-shallāl','taḥta l-ḥijāra','fawqa l-birka'][i],voice:id,correct:i===0,
        gentle:i===1?'Below the stones? That channel is dry. Think of the cave.':'Above the pool? That ledge is dry. Think of the cave.'}))}},
    fact('gaveWater'),{kind:'line',...KHADIJA,en:'The wheel will be turning by now. Sami was looking for you by the washing line.'},
    ...(!f.grovesPassed ? [] : colourLesson(o)), ...homeChoice()
  ];
  if (f.gaveWater && !f.grovesPassed) return [{kind:'line',...KHADIJA,en:'The roots are wet again. Take the short path home or stay by the water.'},...homeChoice()];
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
  if (!f.springFlowing) return [say(L.springRouteBehind), ...homeChoice()];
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

function homeChoice() {
  return [{kind:'ask', en:'Where next?', options:[
    {key:'home',label:'Back to the washing line',then:()=>[backToLane()]},
    {key:'stay',label:'Stay at the Spring'}
  ]}];
}

function colourLesson(o) {
  return springTeaching(o).colours.slice(0,3).map(id=>({kind:'lesson',...KHADIJA,word:id,context:'spring',intro:'Khadija holds up the cloth in the sunlight.'}));
}

function wrongBank(id,phrase) {
  return o => !o.facts.metKhadija || o.facts.springFlowing ? null : [
    fact('checkedBank'), {kind:'line',ar:L[phrase].ar,en:L[phrase].en,sound:phrase},
    {kind:'lesson',word:id,context:'spring',intro:id==='taht'?'A dry channel below the stones. The spray is coming from further up.':'Only dry reeds above the pool. Look towards the falling water.'},
    say(L.springRouteBehind)
  ];
}

function blueOutlet(o) {
  const f = o.facts || {};
  if (f.springFlowing) return null;
  if (!f.metKhadija) return [{ kind: 'line', en: 'An outlet choked with fallen stones. Somebody must depend on this water.' }];
  return [
    { kind: 'line', en: 'Fallen stones choke the outlet. You lift them away one by one.' },
    { kind: 'line', en: 'With the last stone the water bursts free and runs out through the falls toward Khadija\'s bank.' },
    fact('springFlowing'),
    { kind: 'lesson', word: 'khalf', context: 'spring', intro: 'Behind the waterfall. You fill a cup for Khadija.' },
  ];
}

function plant(o) {
  if (o.facts?.springFlowing || !o.facts?.metKhadija) return null;
  return [{ kind: 'line', ...KHADIJA, en: 'Still drooping. Follow the spray across the stepping stones.' }];
}

export const SPRING_STORY = {
  spring: { talk: { khadija }, look: { 'wilting plant': plant, 'red outlet':wrongBank('taht','springRouteBelowStones'), 'green outlet':wrongBank('fawq','springRouteAbovePool') } },
  'spring-cave': { look: { 'blue outlet': blueOutlet } },
};
