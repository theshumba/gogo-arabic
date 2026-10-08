import {freshHarvestWorkers,validateHarvestWorkers} from './harvestWork.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';

// Original fictional coordination, not agricultural or food-processing instructions.
// Original development models remain pending qualified/native review.
const line = (ar, en) => ({ar, en, source: 'original fictional shared Harvest plan', review: 'pending-native-review'});
export const FARM_HARVEST_LINES = {
  hlWhatPlan: line('مَا خُطَّتُكِ؟', 'What is your plan?'),
  hlHelpTeam: line('أُسَاعِدُ الْفَرِيقَ.', 'I help the team.'),
  hlRest: line('أَرْتَاحُ.', 'I rest.'),
  hlFirst: line('مَاذَا تَفْعَلِينَ أَوَّلًا؟', 'What do you do first?'),
  hlCollectFirst: line('أَوَّلًا أَجْمَعُ الْحَصَادَ.', 'First I collect the harvest.'),
  hlPrepareFirst: line('أَوَّلًا أُجَهِّزُ اللِّقَاءَ.', 'First I prepare the gathering.'),
  hlWhere: line('إِلَى أَيْنَ يَذْهَبُ الْحَصَادُ؟', 'Where does the harvest go?'),
  hlToBarn: line('إِلَى الْمُسْتَوْدَعِ.', 'To the barn store.'),
  hlToKitchen: line('إِلَى الْمَطْبَخِ.', 'To the kitchen.'),
  hlTogether: line('كَيْفَ يَعْمَلُ الْفَرِيقُ؟', 'How does the team work?'),
  hlCooperate: line('نَتَعَاوَنُ.', 'We cooperate.'),
  hlAllRest: line('نَرْتَاحُ.', 'We rest.'),
  hlAllocation: line('كَيْفَ تُقَسِّمِينَ الْحَصَادَ؟', 'How do you divide the harvest?'),
  hlTwoAndOne: line('قِسْمَانِ لِلْمَطْبَخِ وَقِسْمٌ لِلْمُسْتَوْدَعِ.', 'Two portions for the kitchen and one for the barn store.'),
  hlAllKitchen: line('ثَلَاثَةُ أَقْسَامٍ لِلْمَطْبَخِ.', 'Three portions for the kitchen.'),
  hlWhatCarry: line('مَاذَا أَحْمِلُ؟', 'What do I carry?'),
  hlCarryHarvest: line('تَحْمِلُ الْحَصَادَ.', 'You carry the harvest.'),
  hlCarryBoards: line('تَحْمِلُ اللَّوْحَيْنِ.', 'You carry the two planks.'),
  hlAfterBarn: line('مَاذَا تَفْعَلِينَ بَعْدَ ذَلِكَ؟', 'What do you do after that?'),
  hlParticipate: line('ثُمَّ أُشَارِكُ فِي تَقْسِيمِ الْحَصَادِ.', 'Then I participate in dividing the harvest.'),
  hlSow: line('ثُمَّ أَزْرَعُ الْبُذُورَ.', 'Then I sow the seeds.'),
  hlPrepareMeeting: line('أُجَهِّزُ اللِّقَاءَ.', 'I prepare the gathering.'),
  hlCollectHarvest: line('أَجْمَعُ الْحَصَادَ.', 'I collect the harvest.'),
  hlFinally: line('مَاذَا تَفْعَلِينَ أَخِيرًا؟', 'What do you do finally?'),
  hlFinish: line('أَخِيرًا أَنْتَهِي مِنَ الْعَمَلِ.', 'Finally I finish the work.'),
  hlStart: line('أَخِيرًا أَبْدَأُ الْعَمَلَ.', 'Finally I begin the work.'),
  hlCooperationNoun: line('هَذَا تَعَاوُنٌ.', 'This is cooperation.'),
  hlCooperationAction: line('أَتَعَاوَنُ مَعَ الْفَرِيقِ.', 'I cooperate with the team.'),
  hlBefore: line('أَجْمَعُ الْحَصَادَ قَبْلَ اللِّقَاءِ.', 'I collect the harvest before the gathering.'),
  hlAfter: line('أَنْتَهِي مِنَ الْعَمَلِ بَعْدَ اللِّقَاءِ.', 'I finish the work after the gathering.'),
  hlSpring: line('هَذَا رَبِيعٌ.', 'This is spring.'),
  hlAutumn: line('هَذَا خَرِيفٌ.', 'This is autumn.'),
  hlSummer: line('هَذَا صَيْفٌ.', 'This is summer.'),
  hlWinter: line('هَذَا شِتَاءٌ.', 'This is winter.'),
};
const turn = (prompt, answer, other, extra = {}) => ({prompt, answer, choices: [answer, other], ...extra});
export const FARM_HARVEST_CONVERSATIONS = [
  {id: 'plan', role: 'coordinator', map: 'harvestgreen', phase: 'plan-talk', after: 'assigning', stage: 'planAgreed', turns: [
    turn('hlWhatPlan', 'hlHelpTeam', 'hlRest'),
    turn('hlFirst', 'hlCollectFirst', 'hlPrepareFirst'),
    turn('hlWhere', 'hlToBarn', 'hlToKitchen'),
    turn('hlCollectFirst', 'dpRepeat', 'shukran', {repeat: 'hlCollectFirst'}),
    turn('hlTogether', 'hlCooperate', 'hlAllRest'),
    turn('hlAllocation', 'hlTwoAndOne', 'hlAllKitchen'),
    turn('hlFirst', 'hlCollectFirst', 'hlPrepareFirst', {familiarWrite: true}),
  ]},
  {id: 'carrier', role: 'carrier', map: 'harvestfieldroute', phase: 'carrier-talk', after: 'barn-collect', stage: 'carrierAgreed', turns: [
    turn('hlWhatCarry', 'hlCarryHarvest', 'hlCarryBoards'),
    turn('hlWhere', 'hlToBarn', 'hlToKitchen'),
    turn('hlToBarn', 'dpRepeat', 'shukran', {repeat: 'hlToBarn'}),
    turn('hlAfterBarn', 'hlParticipate', 'hlSow'),
    turn('hlWhere', 'hlToBarn', 'hlToKitchen'),
  ]},
  {id: 'kitchen', role: 'cook', map: 'harvestkitchen', phase: 'kitchen-talk', after: 'kitchen-collect', stage: 'kitchenAgreed', turns: [
    turn('hlWhatPlan', 'hlHelpTeam', 'hlRest'),
    turn('hlFirst', 'hlPrepareMeeting', 'hlCollectHarvest'),
    turn('hlAllocation', 'hlTwoAndOne', 'hlAllKitchen'),
    turn('hlFinally', 'hlFinish', 'hlStart'),
    turn('hlAllocation', 'hlTwoAndOne', 'hlAllKitchen', {familiarWrite: true}),
  ]},
];
export const FARM_HARVEST_INSPECTIONS = [
  {id: 'plan-table', map: 'harvestgreen'}, {id: 'ready-stock', map: 'harvestfieldroute'},
  {id: 'barn-counter', map: 'harvestbarn'}, {id: 'reserve-shelf', map: 'harvestbarn'},
  {id: 'kitchen-preparation', map: 'harvestkitchen'}, {id: 'serving-table', map: 'harvestkitchen'},
];
export const FARM_HARVEST_ASSIGNMENTS = [
  {id: 'grower', task: 'gather'}, {id: 'carrier', task: 'carry'}, {id: 'cook', task: 'prepare'},
];
export const FARM_HARVEST_READING = [
  {id: 'cooperation-noun', hint: 'Which complete model names cooperation?', models: ['hlCooperationNoun', 'hlCooperationAction'], answer: 'hlCooperationNoun', words: ['taawun', 'ataawan', 'fariq']},
  {id: 'cooperation-action', hint: 'Which complete model says that I cooperate with the team?', models: ['hlCooperationNoun', 'hlCooperationAction'], answer: 'hlCooperationAction', words: ['taawun', 'ataawan', 'fariq']},
  {id: 'before-gathering', hint: 'Which complete model puts gathering before the meeting?', models: ['hlBefore', 'hlAfter'], answer: 'hlBefore', words: ['ajma', 'hasad', 'antahi', 'qabl', 'baad', 'liqa']},
  {id: 'after-gathering', hint: 'Which complete model puts finishing after the meeting?', models: ['hlBefore', 'hlAfter'], answer: 'hlAfter', words: ['ajma', 'hasad', 'antahi', 'qabl', 'baad', 'liqa']},
];
export const FARM_HARVEST_TALK_WORDS = ['hasad', 'khutta', 'fariq', 'taawun', 'taqsim', 'usaaid', 'usharik', 'antahi', 'ataawan', 'awwalan', 'thumma', 'akhiran', 'ahmil', 'ajma', 'tartib', 'mustawda', 'liqa', 'ujahhiz', 'artah', 'abda', 'azra', 'badhra', 'lawh'];
const STAGES = ['planAgreed', 'assigned', 'gathered', 'carrierAgreed', 'collectedBarn', 'placedBarn', 'allocated', 'kitchenAgreed', 'collectedMeal', 'placedMeal', 'prepared', 'served', 'checked', 'reported'];
const PHASE_COUNTS = {idle: 0, inspecting: 0, 'plan-talk': 0, assigning: 1, 'field-work': 2, 'field-ready': 3, 'carrier-talk': 3, 'barn-collect': 4, 'barn-carrying': 5, allocating: 6, 'kitchen-talk': 7, 'kitchen-collect': 8, 'kitchen-carrying': 9, preparing: 10, 'ready-to-serve': 11, served: 12, returning: 13, reported: 14};
const PHASES = Object.keys(PHASE_COUNTS);
const RETURNS = ['grower', 'carrier', 'cook', 'coordinator'];
const add = (items, id) => {if (!items.includes(id)) items.push(id);};
const clearTurn = s => {s.heard = false; s.models = []; s.supported = false; s.replayed = false;};
const phase = (s, next) => {s.phase = next; s.turn = 0; clearTurn(s);};
export const freshHarvest = () => ({phase: 'idle', workers:freshHarvestWorkers(), preparationMinute:null, inspected: [], assignments: [], ...Object.fromEntries(STAGES.map(k => [k, false])), prepareProgress: 0, turn: 0, heard: false, models: [], supported: false, replayed: false, repetitions: 0, practised: [], attempts: [], readings: [], readingModels: {}, returns: [], personal: null, discovery: false});
export const harvestConversation = s => FARM_HARVEST_CONVERSATIONS.find(c => c.phase === s.phase) || null;
export const harvestTurn = s => harvestConversation(s)?.turns[s.turn] || null;
export const harvestLine = (id, words) => FARM_HARVEST_LINES[id] || DEPARTURE_LINES[id] || words?.[id];
export const writtenHarvestReply = (s, text, words) => harvestTurn(s)?.choices.find(id => normalizeModelReply(harvestLine(id, words)?.ar) === normalizeModelReply(text)) || null;
// Every portion has one location. The reserve remains stock, distinct from the shared meal.
export function harvestStock(s = freshHarvest()) {
  return {atField: s.gathered ? 0 : 3, fieldCounter: s.gathered && !s.collectedBarn ? 3 : 0,
    carriedToBarn: s.collectedBarn && !s.placedBarn ? 3 : 0, barnCounter: s.placedBarn && !s.allocated ? 3 : 0,
    barnReserve: s.allocated ? 1 : 0, mealCounter: s.allocated && !s.collectedMeal ? 2 : 0,
    carriedToKitchen: s.collectedMeal && !s.placedMeal ? 2 : 0, rawAtKitchen: s.placedMeal && !s.prepared ? 2 : 0,
    preparedAtKitchen: s.prepared && !s.served ? 2 : 0, sharedMeal: s.served ? 2 : 0};
}
export const harvestCargo = s => s.collectedBarn && !s.placedBarn ? {role: 'carrier', item: 'harvest-produce', quantity: 3} : s.collectedMeal && !s.placedMeal ? {role: 'carrier', item: 'harvest-produce', quantity: 2} : null;
export function applyHarvestEvent(s, e, demo = false) {
  if (!e) return;
  if(e.type==='worker-position'&&Object.hasOwn(freshHarvestWorkers(),e.role)){
    const positions={...(s.workers||freshHarvestWorkers()),[e.role]:{map:e.map,x:e.x,y:e.y,dir:e.dir}};
    try{s.workers=validateHarvestWorkers(positions);}catch{return;}
    return;
  }
  if (e.type === 'start' && s.phase === 'idle') phase(s, 'inspecting');
  if (e.type === 'inspect' && s.phase === 'inspecting' && FARM_HARVEST_INSPECTIONS.some(i => i.id === e.id && i.map === e.map)) {
    add(s.inspected, e.id); if (s.inspected.length === 6) phase(s, 'plan-talk');
  }
  const c = harvestConversation(s), t = harvestTurn(s);
  if (c && t) {
    if (e.type === 'hear' && e.id === c.id && e.turn === s.turn) s.heard = true;
    if (e.type === 'help' && s.heard) s.supported = true;
    if (e.type === 'model' && s.heard && t.choices.includes(e.id)) {s.supported = true; add(s.models, e.id); if (!demo) add(s.practised, e.id);}
    if (e.type === 'replay' && s.heard && t.repeat) {s.replayed = true; s.repetitions = Math.min(30, s.repetitions + 1);}
    if (e.type === 'answer' && e.id === c.id && e.turn === s.turn && s.heard && t.choices.includes(e.selected) && ['selected', 'written'].includes(e.mode)) {
      if (e.mode === 'selected' && s.models.length !== 2 || e.mode === 'written' && (!t.familiarWrite || !demo && !t.choices.every(id => s.practised.includes(id))) || t.repeat && e.selected === t.answer && !s.replayed) return;
      if (typeof e.token !== 'string' || !e.token || e.token.length > 160 || s.attempts.some(a => a.token === e.token) || !Number.isFinite(e.at) || e.at <= 0) return;
      const correct = e.selected === t.answer;
      if (!demo) s.attempts = [...s.attempts, {id: c.id, turn: s.turn, selected: e.selected, mode: e.mode, correct, supported: e.mode === 'selected' || s.supported, token: e.token, at: e.at, task: 'familiar-harvest-team-plan'}].slice(-60);
      if (correct) {s.turn++; clearTurn(s); if (s.turn === c.turns.length) {s[c.stage] = true; phase(s, c.after);}} else s.supported = true;
    }
  }
  if (e.type === 'assign' && s.phase === 'assigning' && e.map === 'harvestgreen' && FARM_HARVEST_ASSIGNMENTS.some(a => a.id === e.id && a.task === e.task)) {
    add(s.assignments, e.id); if (s.assignments.length === 3) {s.assigned = true; phase(s, 'field-work');}
  }
  const work = (type, current, role, map, quantity, stage, next) => {
    if (e.type === type && s.phase === current && e.role === role && e.map === map && e.item === 'harvest-produce' && e.quantity === quantity) {s[stage] = true; phase(s, next);return true;}
  };
  work('gather', 'field-work', 'grower', 'harvestfieldroute', 3, 'gathered', 'field-ready');
  if (e.type === 'begin-carrier' && s.phase === 'field-ready' && e.map === 'harvestfieldroute') phase(s, 'carrier-talk');
  work('collect-barn', 'barn-collect', 'carrier', 'harvestfieldroute', 3, 'collectedBarn', 'barn-carrying');
  work('place-barn', 'barn-carrying', 'carrier', 'harvestbarn', 3, 'placedBarn', 'allocating');
  if (e.type === 'allocate' && s.phase === 'allocating' && e.map === 'harvestbarn' && e.meal === 2 && e.reserve === 1) {s.allocated = true; phase(s, 'kitchen-talk');}
  work('collect-meal', 'kitchen-collect', 'carrier', 'harvestbarn', 2, 'collectedMeal', 'kitchen-carrying');
  if(work('place-meal', 'kitchen-carrying', 'carrier', 'harvestkitchen', 2, 'placedMeal', 'preparing'))s.preparationMinute=Number.isSafeInteger(e.minute)&&e.minute>=0?e.minute:null;
  if(e.type==='preparation-clock'&&s.phase==='preparing'&&Number.isSafeInteger(e.minute)&&e.minute>=0&&(s.preparationMinute==null||e.minute<s.preparationMinute))s.preparationMinute=e.minute;
  if (e.type === 'prepare' && s.phase === 'preparing' && e.role === 'cook' && e.map === 'harvestkitchen' && e.step === s.prepareProgress + 1 && e.step <= 2) {
    const last=s.preparationMinute??null;
    if(e.minute===undefined?last!==null:!Number.isSafeInteger(e.minute)||e.minute<0||last===null||e.minute<=last)return;
    if(e.minute!==undefined)s.preparationMinute=e.minute;
    s.prepareProgress = e.step; if (e.step === 2) {s.prepared = true; phase(s, 'ready-to-serve');}
  }
  work('serve', 'ready-to-serve', 'cook', 'harvestkitchen', 2, 'served', 'served');
  if (e.type === 'check' && s.phase === 'served' && e.map === 'harvestkitchen' && e.condition === 'two-shared-one-reserved') {s.checked = true; phase(s, 'returning');}
  if (e.type === 'report' && s.phase === 'returning' && e.map === 'harvestgreen') {s.reported = true; phase(s, 'reported');}
  const r = FARM_HARVEST_READING.find(r => r.id === e.id);
  if (e.type === 'reading-model' && s.reported && r && r.models.includes(e.line)) {s.readingModels[e.id] ??= []; add(s.readingModels[e.id], e.line);}
  if (e.type === 'reading' && s.reported && r && s.readingModels[e.id]?.length === 2 && e.selected === r.answer) add(s.readings, e.id);
  if (e.type === 'return' && s.reported && RETURNS.includes(e.id)) add(s.returns, e.id);
  if (e.type === 'personal' && ['gather', 'carry', 'prepare'].includes(e.id)) s.personal = e.id;
  if (e.type === 'discover') s.discovery = true;
  if (e.type === 'skip' && demo) {
    const target = {inspect: 'plan-talk', plan: 'assigning', gather: 'carrier-talk', barn: 'allocating', allocation: 'kitchen-talk', 'kitchen-plan': 'kitchen-collect', work: 'reported', reading: 'reported'}[e.id];
    if (!target) return;
    if (PHASES.indexOf(s.phase) < PHASES.indexOf(target)) {
      s.inspected = FARM_HARVEST_INSPECTIONS.map(i => i.id);
      STAGES.forEach((k, i) => {if (i < PHASE_COUNTS[target]) s[k] = true;});
      if (s.assigned) s.assignments = FARM_HARVEST_ASSIGNMENTS.map(a => a.id);
      if (s.prepared) s.prepareProgress = 2;
      phase(s, target);
    }
    if (e.id === 'reading') s.readings = FARM_HARVEST_READING.map(r => r.id);
  }
}
export function validateHarvest(v) {
  if (v === undefined) return freshHarvest();
  const fail = () => {throw new Error('This Harvest record is invalid. Your current game has not changed.');};
  if (!v || !Object.hasOwn(PHASE_COUNTS, v.phase) || STAGES.some(k => typeof v[k] !== 'boolean') || ['heard', 'supported', 'replayed', 'discovery'].some(k => typeof v[k] !== 'boolean') || !Number.isInteger(v.turn) || !Number.isInteger(v.repetitions) || v.repetitions < 0 || v.repetitions > 30 || ![null, 'gather', 'carry', 'prepare'].includes(v.personal)) fail();
  const list = (a, allowed) => {if (!Array.isArray(a) || new Set(a).size !== a.length || a.some(id => !allowed.includes(id))) fail(); return [...a];};
  const inspected = list(v.inspected, FARM_HARVEST_INSPECTIONS.map(i => i.id));
  if (v.phase === 'idle' && inspected.length || v.phase === 'inspecting' && inspected.length === 6 || !['idle', 'inspecting'].includes(v.phase) && inspected.length !== 6) fail();
  const n = PHASE_COUNTS[v.phase];
  if (STAGES.some((k, i) => v[k] !== (i < n))) fail();
  const assignments = list(v.assignments, FARM_HARVEST_ASSIGNMENTS.map(a => a.id));
  if (v.assigned ? assignments.length !== 3 : v.phase === 'assigning' ? assignments.length > 2 : assignments.length) fail();
  if (!Number.isInteger(v.prepareProgress) || v.prepareProgress < 0 || v.prepareProgress > 2 || !v.placedMeal && v.prepareProgress || v.prepared && v.prepareProgress !== 2 || !v.prepared && v.prepareProgress === 2) fail();
  const c = harvestConversation(v), t = harvestTurn(v);
  if (c ? !t : v.turn !== 0 || v.heard || v.models?.length || v.supported || v.replayed) fail();
  const models = list(v.models, t?.choices || []), choices = [...new Set(FARM_HARVEST_CONVERSATIONS.flatMap(c => c.turns.flatMap(t => t.choices)))], practised = list(v.practised, choices);
  if (models.length && !v.supported || v.supported && !v.heard || v.replayed && (!t?.repeat || !v.heard || !v.repetitions) || ['idle', 'inspecting'].includes(v.phase) && (practised.length || v.repetitions)) fail();
  const readings = list(v.readings, FARM_HARVEST_READING.map(r => r.id)), returns = list(v.returns, RETURNS);
  if ((readings.length || returns.length) && !v.reported) fail();
  if (!v.readingModels || typeof v.readingModels !== 'object' || Array.isArray(v.readingModels) || Object.keys(v.readingModels).some(id => !FARM_HARVEST_READING.some(r => r.id === id))) fail();
  const readingModels = Object.fromEntries(Object.entries(v.readingModels).map(([id, a]) => [id, list(a, FARM_HARVEST_READING.find(r => r.id === id).models)]));
  if (Object.keys(readingModels).length && !v.reported) fail();
  if (!Array.isArray(v.attempts) || v.attempts.length > 60 || ['idle', 'inspecting'].includes(v.phase) && v.attempts.length) fail();
  const tokens = new Set(), attempts = v.attempts.map(a => {
    const spec = FARM_HARVEST_CONVERSATIONS.find(c => c.id === a?.id), step = spec?.turns[a.turn];
    if (!step || !Number.isInteger(a.turn) || PHASES.indexOf(v.phase) < PHASES.indexOf(spec.phase) || v.phase === spec.phase && a.turn > v.turn || !step.choices.includes(a.selected) || !['selected', 'written'].includes(a.mode) || a.mode === 'written' && !step.familiarWrite || a.correct !== (a.selected === step.answer) || typeof a.supported !== 'boolean' || a.mode === 'selected' && !a.supported || typeof a.token !== 'string' || !a.token || a.token.length > 160 || tokens.has(a.token) || !Number.isFinite(a.at) || a.at <= 0) fail();
    tokens.add(a.token); return {id: a.id, turn: a.turn, selected: a.selected, mode: a.mode, correct: a.correct, supported: a.supported, token: a.token, at: a.at, task: 'familiar-harvest-team-plan'};
  });
  const preparationMinute=v.preparationMinute??null;
  if(preparationMinute!==null&&(!Number.isSafeInteger(preparationMinute)||preparationMinute<0||!v.placedMeal))fail();
  return {phase: v.phase, workers:validateHarvestWorkers(v.workers),preparationMinute, inspected, assignments, ...Object.fromEntries(STAGES.map(k => [k, v[k]])), prepareProgress: v.prepareProgress, turn: v.turn, heard: v.heard, models, supported: v.supported, replayed: v.replayed, repetitions: v.repetitions, practised, attempts, readings, readingModels, returns, personal: v.personal, discovery: v.discovery};
}
export function harvestObjective(map, s = freshHarvest(), facts = {}) {
  if (!['harvestgreen', 'harvestfieldroute', 'harvestbarn', 'harvestkitchen', 'seedlibrary', 'camproad'].includes(map)) return null;
  if (facts.harvestPassed) return 'The shared plan, two meal portions and barn reserve are remembered. Return to the team or meet the regional scholar.';
  const actions = {idle: 'Meet the coordinator at the shaded team-plan table.', inspecting: 'Inspect the plan, ready stock, barn counter/reserve and both kitchen surfaces.', 'plan-talk': 'Agree the shared order with the coordinator and ask to hear the first instruction again.', assigning: 'Assign gathering to the grower, carrying to the carrier and preparation to the cook.', 'field-work': 'The assigned grower gathers three ready portions at the field stock.', 'field-ready': 'Meet the carrier beside the gathered portions.', 'carrier-talk': 'Explain the carrier’s destination and repeat the actual instruction.', 'barn-collect': 'The carrier collects all three ready portions.', 'barn-carrying': 'Follow the carrier to the barn receiving counter.', allocating: 'Allocate two portions to the gathering and one to the barn reserve.', 'kitchen-talk': 'Confirm the kitchen plan with the cook.', 'kitchen-collect': 'The carrier collects the two meal portions from the barn.', 'kitchen-carrying': 'Follow the carrier to the kitchen preparation counter.', preparing: 'The cook prepares the two placed portions. The reserve remains in the barn.', 'ready-to-serve': 'The cook places the prepared portions on the serving table.', served: 'Check the shared meal and the retained barn reserve.', returning: 'Report the checked shared plan to the coordinator.'};
  return actions[s.phase] || (s.readings.length < 4 ? 'Compare the four supported cooperation and before/after examples in the seed library.' : 'Meet the coordinator for the Harvest word trial.');
}
