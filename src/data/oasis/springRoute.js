const line = (ar, en) => ({ ar, en, review: 'pending-native-review', source: 'Original Go-Go Spring route dialogue, pending qualified/native review; grammar references docs/complete-game/spring-route-addition.md' });
export const SPRING_ROUTE_LINES = {
  springRouteProblem: line('الْمَاءُ لَا يَصِلُ إِلَى النَّبْتَةِ.', 'The water does not reach the plant.'),
  springRouteHelp: line('أُسَاعِدُكِ.', 'I’ll help you.'),
  springRouteThanks: line('لَا، شُكْرًا.', 'No, thank you.'),
  springRouteLook: line('اِبْحَثِي عَنِ الْمَاءِ.', 'Look for the water.'),
  springRouteWhere: line('أَيْنَ أَبْحَثُ؟', 'Where should I look?'),
  springRouteBehind: line('اِبْحَثِي خَلْفَ الشَّلَّالِ.', 'Look behind the waterfall.'),
  springRouteRepeat: line('أَعِيدِي، مِنْ فَضْلِكِ.', 'Repeat, please.'),
  springRouteBlue: line('اللَّوْنُ أَزْرَقُ.', 'The colour is blue.'),
  springRouteBelowStones: line('تَحْتَ الْحِجَارَةِ.', 'Below the stones.'),
  springRouteAbovePool: line('فَوْقَ الْبِرْكَةِ.', 'Above the pool.'),
  springRouteBehindFalls: line('خَلْفَ الشَّلَّالِ.', 'Behind the waterfall.'),
  springRouteReport: line('أَيْنَ وَجَدْتِ الْمَاءَ؟', 'Where did you find the water?'),
};
export const SPRING_ROUTE_AUDIO = SPRING_ROUTE_LINES;
export const SPRING_ROUTE_TALK = [
  { prompt: 'springRouteProblem', choices: ['springRouteHelp','springRouteThanks'], answer: 'springRouteHelp', purpose: 'Offer to help Khadija.' },
  { prompt: 'springRouteLook', choices: ['springRouteWhere','springRouteThanks'], answer: 'springRouteWhere', purpose: 'Ask a follow-up question about the place.' },
  { prompt: 'springRouteBehind', choices: ['springRouteRepeat','springRouteThanks'], answer: 'springRouteRepeat', purpose: 'Ask for clarification by hearing the instruction again.', repeat: 'springRouteBehind' },
  { prompt: 'springRouteBlue', choices: ['color_blue','color_green'], answer: 'color_blue', purpose: 'Confirm the colour she described.' },
];
export const SPRING_OUTLETS = [
  { id: 'stones', map: 'springpool', x: 38, y: 20, colour: 'red', word: 'color_red', position: 'taht', description: 'springRouteBelowStones' },
  { id: 'ledge', map: 'waterfallledge', x: 24, y: 14, colour: 'green', word: 'color_green', position: 'fawq', description: 'springRouteAbovePool' },
  { id: 'cave', map: 'cavepool', x: 7, y: 7, colour: 'blue', word: 'color_blue', position: 'khalf', description: 'springRouteBehindFalls' },
];
export const SPRING_ROUTE_WORDS = ['maa','nabta','taht','fawq','khalf','color_red','color_green','color_blue'];
export const springRouteReady = (opening) => SPRING_ROUTE_WORDS.every((id) => opening.words[id]?.taughtAt);
export const freshSpringRoute = () => ({ phase: 'idle', talkIndex: 0, heard: false, repliesHeard: [], supported: false, surveyed: [], attempts: [], repetitions: 0, recorded: {}, reportHeard: false, openedAt: null });
export function routeAnswer(kind, id) {
  if (kind === 'talk' && ['0','1','2','3'].includes(id)) return SPRING_ROUTE_TALK[Number(id)];
  if (kind === 'outlet' && id === 'source') return { choices: SPRING_OUTLETS.map((o) => o.id), answer: 'cave' };
  if (kind === 'report' && id === 'place') return { choices: ['khalf','fawq'], answer: 'khalf' };
  return null;
}
export function validateSpringRoute(value) {
  if (value === undefined) return freshSpringRoute();
  const fail = () => { throw new Error('This Spring route record is invalid. Your current game has not changed.'); };
  const unique = (v, known, max) => Array.isArray(v) && v.length <= max && new Set(v).size === v.length && v.every((id) => known.includes(id));
  if (!value || !['idle','talking','searching','opened','returned'].includes(value.phase) || !Number.isInteger(value.talkIndex) || value.talkIndex < 0 || value.talkIndex > 4 || ['heard','supported','reportHeard'].some((id) => typeof value[id] !== 'boolean') || !Number.isInteger(value.repetitions) || value.repetitions < 0 || value.repetitions > 20 || !unique(value.surveyed, SPRING_OUTLETS.map((o) => o.id),3) || !unique(value.repliesHeard, SPRING_ROUTE_TALK[value.talkIndex]?.choices || [],2) || !Array.isArray(value.attempts) || value.attempts.length > 24 || !value.recorded || typeof value.recorded !== 'object' || Array.isArray(value.recorded)) fail();
  if (value.openedAt !== null && (!Number.isFinite(value.openedAt) || value.openedAt <= 0) || ['opened','returned'].includes(value.phase) !== (value.openedAt !== null) || value.phase === 'idle' && (value.talkIndex || value.heard) || value.phase === 'talking' && value.talkIndex === 4 || value.phase === 'searching' && value.talkIndex !== 4) fail();
  if (Object.entries(value.recorded).some(([id,at]) => !['springRouteHelp','springRouteWhere','springRouteRepeat'].includes(id) || !Number.isFinite(at) || at <= 0)) fail();
  const tokens = new Set(), attempts = value.attempts.map((a) => {
    const spec = routeAnswer(a?.kind,a?.id);
    if (!spec || !spec.choices.includes(a.selected) || a.correct !== (a.selected === spec.answer) || typeof a.token !== 'string' || !a.token || tokens.has(a.token) || typeof a.supported !== 'boolean' || !Number.isFinite(a.at) || a.at <= 0) fail();
    tokens.add(a.token); return { kind: a.kind, id: a.id, selected: a.selected, correct: a.correct, token: a.token, at: a.at, supported: a.supported, task: 'modelled-spring-context' };
  });
  return { phase: value.phase, talkIndex: value.talkIndex, heard: value.heard, repliesHeard: [...value.repliesHeard], supported: value.supported, surveyed: [...value.surveyed], attempts, repetitions: value.repetitions, recorded: { ...value.recorded }, reportHeard: value.reportHeard, openedAt: value.openedAt };
}
