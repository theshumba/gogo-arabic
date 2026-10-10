import {describe, it, expect} from 'vitest';
import {freshOasisJourney, validateOasisJourney} from '../oasis/journey.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {FARM_HARVEST_WORDS, FARM_HARVEST_DISTRICT, FARM_HARVEST_STUDY, FARMLAND_REGIONAL_STUDY, FARMLAND_PLANNED_WORDS} from '../oasis/harvestCurriculum.js';
import {freshHarvest, applyHarvestEvent, validateHarvest, harvestStock, harvestCargo, harvestConversation, harvestTurn, writtenHarvestReply, harvestObjective, FARM_HARVEST_CONVERSATIONS, FARM_HARVEST_LINES, FARM_HARVEST_INSPECTIONS, FARM_HARVEST_ASSIGNMENTS, FARM_HARVEST_READING} from '../oasis/harvest.js';
let nonce = 0;
const emit = (s, event, demo = false) => {applyHarvestEvent(s, event, demo); expect(validateHarvest(s)).toEqual(s); expect(Object.values(harvestStock(s)).reduce((n, v) => n + v, 0)).toBe(3); return s;};
const refused = (s, event) => {const before = structuredClone(s); emit(s, event); expect(s).toEqual(before);};
const observed = () => {const s = emit(freshHarvest(), {type: 'start'}); FARM_HARVEST_INSPECTIONS.forEach(i => emit(s, {type: 'inspect', ...i})); return s;};
const answer = (s, {wrong = false, written = false} = {}) => {
  const c = harvestConversation(s), t = harvestTurn(s); emit(s, {type: 'hear', id: c.id, turn: s.turn});
  if (!written) t.choices.forEach(id => emit(s, {type: 'model', id}));
  if (t.repeat) emit(s, {type: 'replay'});
  return emit(s, {type: 'answer', id: c.id, turn: s.turn, selected: wrong ? t.choices.find(id => id !== t.answer) : t.answer, mode: written ? 'written' : 'selected', token: 'harvest:' + ++nonce, at: 1700000000000 + nonce});
};
const agree = s => {const count = harvestConversation(s).turns.length; for (let i = 0; i < count; i++) answer(s, {written: !!harvestTurn(s).familiarWrite}); return s;};
const assigned = () => {const s = agree(observed()); FARM_HARVEST_ASSIGNMENTS.forEach(a => emit(s, {type: 'assign', map: 'harvestgreen', ...a})); return s;};
const work = (s, type, role, map, quantity) => emit(s, {type, role, map, quantity, item: 'harvest-produce'});
const gathered = () => work(assigned(), 'gather', 'grower', 'harvestfieldroute', 3);
const carrierAgreed = () => agree(emit(gathered(), {type: 'begin-carrier', map: 'harvestfieldroute'}));
const placedBarn = () => {const s = carrierAgreed(); work(s, 'collect-barn', 'carrier', 'harvestfieldroute', 3); return work(s, 'place-barn', 'carrier', 'harvestbarn', 3);};
const allocated = () => emit(placedBarn(), {type: 'allocate', map: 'harvestbarn', meal: 2, reserve: 1});
const kitchenPlaced = () => {const s = agree(allocated()); work(s, 'collect-meal', 'carrier', 'harvestbarn', 2); return work(s, 'place-meal', 'carrier', 'harvestkitchen', 2);};
const prepared = () => {const s = kitchenPlaced(); for (let step = 1; step <= 2; step++) emit(s, {type: 'prepare', role: 'cook', map: 'harvestkitchen', step}); return s;};
const served = () => work(prepared(), 'serve', 'cook', 'harvestkitchen', 2);
const full = () => emit(emit(served(), {type: 'check', map: 'harvestkitchen', condition: 'two-shared-one-reserved'}), {type: 'report', map: 'harvestgreen'});

describe('Harvest shared-team saved groundwork', () => {
  it('registers fourteen inspected development forms and plans a distinct 120-word region', () => {
    expect((Object.keys(NATIVE_WORDS)).length).toBeGreaterThanOrEqual(478); expect(Object.keys(FARM_HARVEST_WORDS)).toHaveLength(14);
    expect(FARM_HARVEST_DISTRICT.strong).toBe(.97); expect(new Set(FARM_HARVEST_DISTRICT.words).size).toBe(20);
    for (const [id, word] of Object.entries(FARM_HARVEST_WORDS)) {expect(NATIVE_WORDS[id]).toEqual(word); expect(word.review).toBe('pending-native-review');}
    expect(new Set(Object.values(FARM_HARVEST_STUDY).flatMap(s => s.words))).toEqual(new Set(FARM_HARVEST_DISTRICT.words));
    expect(new Set(FARMLAND_PLANNED_WORDS).size).toBe(120); expect(Object.values(FARMLAND_REGIONAL_STUDY).flat()).toHaveLength(20);
    expect(FARMLAND_PLANNED_WORDS.every(id => FARM_HARVEST_WORDS[id] || NATIVE_WORDS[id])).toBe(true);
    expect(FARM_HARVEST_CONVERSATIONS.map(c => c.turns.length)).toEqual([7, 5, 5]);
    for (const c of FARM_HARVEST_CONVERSATIONS) for (const t of c.turns) for (const id of [t.prompt, ...t.choices]) expect(FARM_HARVEST_LINES[id] || ['dpRepeat', 'shukran'].includes(id)).toBeTruthy();
  });
  it('defaults only the new missing leaf while preserving every previous journey', () => {
    const j = freshOasisJourney(); j.farmWorkshops.personal = 'joinery'; j.animalCare.personal = 'repair'; j.orchard.personal = 'grapes';
    const old = structuredClone(j); delete old.harvest; expect(validateOasisJourney(old)).toEqual(j);
    const restored = validateOasisJourney({...old, harvest: full()}); for (const [key, value] of Object.entries(old)) expect(restored[key]).toEqual(value);
  });
  it('requires the six supported places before agreeing a plan and ignores duplicate observations', () => {
    const s = emit(freshHarvest(), {type: 'start'}); refused(s, {type: 'inspect', id: 'ready-stock', map: 'harvestbarn'});
    FARM_HARVEST_INSPECTIONS.slice(0, 5).forEach(i => emit(s, {type: 'inspect', ...i})); expect(s.phase).toBe('inspecting');
    refused(s, {type: 'inspect', ...FARM_HARVEST_INSPECTIONS[0]}); refused(s, {type: 'hear', id: 'plan', turn: 0});
    emit(s, {type: 'inspect', ...FARM_HARVEST_INSPECTIONS[5]}); expect(s.phase).toBe('plan-talk');
  });
  it('refuses unheard, partly modelled, unpractised and out-of-context writing', () => {
    const s = observed(), event = {type: 'answer', id: 'plan', turn: 0, selected: 'hlHelpTeam', mode: 'selected', token: 'early', at: 1};
    refused(s, event); emit(s, {type: 'hear', id: 'plan', turn: 0}); refused(s, event); emit(s, {type: 'model', id: 'hlHelpTeam'}); refused(s, event);
    refused(s, {...event, mode: 'written'}); emit(s, {type: 'model', id: 'hlRest'}); refused(s, {...event, mode: 'written'});
  });
  it('requires the actual repeated first instruction before clarification can advance', () => {
    const s = observed(); for (let i = 0; i < 3; i++) answer(s); const t = harvestTurn(s);
    emit(s, {type: 'hear', id: 'plan', turn: 3}); t.choices.forEach(id => emit(s, {type: 'model', id}));
    refused(s, {type: 'answer', id: 'plan', turn: 3, selected: 'dpRepeat', mode: 'selected', token: 'before-repeat', at: 1});
    emit(s, {type: 'replay'}); emit(s, {type: 'answer', id: 'plan', turn: 3, selected: 'dpRepeat', mode: 'selected', token: 'after-repeat', at: 1}); expect(s.turn).toBe(4);
  });
  it('recovers from a wrong reply without moving produce or silently assigning workers', () => {
    const s = observed(); answer(s, {wrong: true}); expect(s.turn).toBe(0); expect(s.assignments).toEqual([]); expect(harvestStock(s).atField).toBe(3);
    agree(s); expect(s.planAgreed).toBe(true); expect(s.attempts.filter(a => a.correct)).toHaveLength(7); expect(s.attempts.at(-1)).toMatchObject({mode: 'written', supported: false, task: 'familiar-harvest-team-plan'});
    expect(writtenHarvestReply(observed(), 'أساعد الفريق', NATIVE_WORDS)).toBe('hlHelpTeam'); expect(s.attempts.some(a => 'text' in a)).toBe(false);
  });
  it('assigns distinct roles without treating agreement as gathering or allowing a swapped role', () => {
    const s = agree(observed()); refused(s, {type: 'assign', id: 'carrier', task: 'prepare', map: 'harvestgreen'}); refused(s, {type: 'assign', id: 'cook', task: 'prepare', map: 'harvestkitchen'});
    emit(s, {type: 'assign', id: 'carrier', task: 'carry', map: 'harvestgreen'}); refused(s, {type: 'gather', role: 'grower', item: 'harvest-produce', quantity: 3, map: 'harvestfieldroute'});
    refused(s, {type: 'assign', id: 'carrier', task: 'carry', map: 'harvestgreen'}); emit(s, {type: 'assign', id: 'grower', task: 'gather', map: 'harvestgreen'}); emit(s, {type: 'assign', id: 'cook', task: 'prepare', map: 'harvestgreen'});
    expect(s.phase).toBe('field-work'); expect(harvestStock(s).atField).toBe(3);
  });
  it('requires the grower, source, exact ready quantity and item before field collection', () => {
    const s = assigned(), event = {type: 'gather', role: 'grower', map: 'harvestfieldroute', item: 'harvest-produce', quantity: 3};
    for (const change of [{role: 'carrier'}, {map: 'harvestgreen'}, {quantity: 2}, {item: 'new-seeds'}]) refused(s, {...event, ...change});
    emit(s, event); expect(harvestStock(s)).toMatchObject({atField: 0, fieldCounter: 3}); expect(harvestCargo(s)).toBeNull(); refused(s, event);
  });
  it('keeps the carrier conversation separate from the coordinator agreement and gatherer work', () => {
    const s = assigned(); refused(s, {type: 'begin-carrier', map: 'harvestfieldroute'}); work(s, 'gather', 'grower', 'harvestfieldroute', 3);
    refused(s, {type: 'begin-carrier', map: 'harvestbarn'}); refused(s, {type: 'collect-barn', role: 'carrier', map: 'harvestfieldroute', item: 'harvest-produce', quantity: 3});
    emit(s, {type: 'begin-carrier', map: 'harvestfieldroute'}); expect(harvestConversation(s).role).toBe('carrier'); agree(s); expect(s.carrierAgreed).toBe(true);
  });
  it('keeps field counter, carrier cargo and barn counter mutually exclusive', () => {
    const s = carrierAgreed(); work(s, 'collect-barn', 'carrier', 'harvestfieldroute', 3); expect(harvestCargo(s)).toEqual({role: 'carrier', item: 'harvest-produce', quantity: 3});
    refused(s, {type: 'place-barn', role: 'carrier', map: 'harvestkitchen', item: 'harvest-produce', quantity: 3}); work(s, 'place-barn', 'carrier', 'harvestbarn', 3);
    expect(harvestCargo(s)).toBeNull(); expect(harvestStock(s)).toMatchObject({fieldCounter: 0, carriedToBarn: 0, barnCounter: 3, barnReserve: 0});
  });
  it('rejects changed allocation counts and retains one barn portion without inventing stock', () => {
    const s = placedBarn(); for (const change of [{meal: 3, reserve: 0}, {meal: 2, reserve: 2}, {map: 'harvestkitchen'}]) refused(s, {type: 'allocate', map: 'harvestbarn', meal: 2, reserve: 1, ...change});
    emit(s, {type: 'allocate', map: 'harvestbarn', meal: 2, reserve: 1}); expect(harvestStock(s)).toMatchObject({barnCounter: 0, barnReserve: 1, mealCounter: 2});
    refused(s, {type: 'allocate', map: 'harvestbarn', meal: 2, reserve: 1});
  });
  it('requires the cook’s separate plan before the carrier takes exactly the two meal portions', () => {
    const s = allocated(), event = {type: 'collect-meal', role: 'carrier', map: 'harvestbarn', item: 'harvest-produce', quantity: 2}; refused(s, event);
    expect(harvestConversation(s).role).toBe('cook'); agree(s); for (const change of [{role: 'grower'}, {map: 'harvestfieldroute'}, {quantity: 3}]) refused(s, {...event, ...change});
    emit(s, event); expect(harvestCargo(s).quantity).toBe(2); expect(harvestStock(s).barnReserve).toBe(1);
  });
  it('never treats elapsed time or skipped preparation steps as cooked food', () => {
    const s = kitchenPlaced(); for (const e of [{type: 'tick', elapsed: 999999}, {type: 'prepare', role: 'cook', map: 'harvestkitchen', step: 2}, {type: 'prepare', role: 'carrier', map: 'harvestkitchen', step: 1}, {type: 'prepare', role: 'cook', map: 'harvestbarn', step: 1}]) refused(s, e);
    emit(s, {type: 'prepare', role: 'cook', map: 'harvestkitchen', step: 1}); expect(harvestStock(s).rawAtKitchen).toBe(2); refused(s, {type: 'prepare', role: 'cook', map: 'harvestkitchen', step: 1});
    emit(s, {type: 'prepare', role: 'cook', map: 'harvestkitchen', step: 2}); expect(harvestStock(s)).toMatchObject({rawAtKitchen: 0, preparedAtKitchen: 2, sharedMeal: 0, barnReserve: 1});
  });
  it('requires serving, the player check and the coordinator report as separate consequences', () => {
    const s = prepared(); refused(s, {type: 'check', map: 'harvestkitchen', condition: 'two-shared-one-reserved'});
    refused(s, {type: 'serve', role: 'cook', map: 'harvestkitchen', item: 'harvest-produce', quantity: 3}); work(s, 'serve', 'cook', 'harvestkitchen', 2);
    refused(s, {type: 'report', map: 'harvestgreen'}); refused(s, {type: 'check', map: 'harvestkitchen', condition: 'all-shared'});
    emit(s, {type: 'check', map: 'harvestkitchen', condition: 'two-shared-one-reserved'}); refused(s, {type: 'report', map: 'harvestbarn'}); emit(s, {type: 'report', map: 'harvestgreen'}); expect(s.reported).toBe(true);
  });
  it('completes seventeen heard turns with two repetitions and familiar writes, preserving the reserve', () => {
    const s = full(); expect(s.attempts.filter(a => a.correct)).toHaveLength(17); expect(s.attempts.filter(a => a.mode === 'written')).toHaveLength(2); expect(s.repetitions).toBe(2);
    expect(harvestStock(s)).toMatchObject({barnReserve: 1, sharedMeal: 2}); expect(harvestCargo(s)).toBeNull();
    for (const event of [{type: 'gather', role: 'grower', map: 'harvestfieldroute', item: 'harvest-produce', quantity: 3}, {type: 'serve', role: 'cook', map: 'harvestkitchen', item: 'harvest-produce', quantity: 2}, {type: 'report', map: 'harvestgreen'}]) refused(s, event);
  });
  it('round-trips every conversation turn, assignment, carried portion and partial preparation', () => {
    let s = observed(); const reload = () => {s = validateHarvest(JSON.parse(JSON.stringify(s))); expect(Object.values(harvestStock(s)).reduce((a, b) => a + b, 0)).toBe(3);};
    const talk = () => {const n = harvestConversation(s).turns.length; for (let i = 0; i < n; i++) {answer(s, {written: !!harvestTurn(s).familiarWrite}); reload();}};
    talk(); for (const a of FARM_HARVEST_ASSIGNMENTS) {emit(s, {type: 'assign', map: 'harvestgreen', ...a}); reload();}
    work(s, 'gather', 'grower', 'harvestfieldroute', 3); reload(); emit(s, {type: 'begin-carrier', map: 'harvestfieldroute'}); talk();
    work(s, 'collect-barn', 'carrier', 'harvestfieldroute', 3); reload(); work(s, 'place-barn', 'carrier', 'harvestbarn', 3); reload();
    emit(s, {type: 'allocate', map: 'harvestbarn', meal: 2, reserve: 1}); reload(); talk();
    work(s, 'collect-meal', 'carrier', 'harvestbarn', 2); reload(); work(s, 'place-meal', 'carrier', 'harvestkitchen', 2); reload();
    for (let step = 1; step <= 2; step++) {emit(s, {type: 'prepare', role: 'cook', map: 'harvestkitchen', step}); reload();}
    work(s, 'serve', 'cook', 'harvestkitchen', 2); reload(); emit(s, {type: 'check', map: 'harvestkitchen', condition: 'two-shared-one-reserved'}); reload(); emit(s, {type: 'report', map: 'harvestgreen'}); reload(); expect(s.reported).toBe(true);
  });
  it('rejects contradictory stock chronology, assignments, preparation and forged future conversations', () => {
    const s = full(); for (const change of [{gathered: false}, {allocated: false}, {served: false}, {checked: false}, {reported: false}, {assignments: ['grower', 'carrier']}, {prepareProgress: 1}, {phase: 'preparing'}, {turn: 1}, {repetitions: 31}]) expect(() => validateHarvest({...s, ...change})).toThrow('invalid');
    expect(() => validateHarvest({...s, attempts: [s.attempts[0], s.attempts[0]]})).toThrow('invalid'); expect(() => validateHarvest({...s, attempts: [{...s.attempts[0], correct: false}]})).toThrow('invalid');
    const carrier = s.attempts.find(a => a.id === 'carrier'); expect(() => validateHarvest({...gathered(), attempts: [carrier]})).toThrow('invalid');
  });
  it('requires both completed reading models and a correct contextual comparison after the report', () => {
    const early = observed(); refused(early, {type: 'reading-model', id: 'cooperation-noun', line: 'hlCooperationNoun'});
    const s = full(); for (const r of FARM_HARVEST_READING) {refused(s, {type: 'reading', id: r.id, selected: r.answer}); r.models.forEach(line => emit(s, {type: 'reading-model', id: r.id, line})); refused(s, {type: 'reading', id: r.id, selected: r.models.find(id => id !== r.answer)}); emit(s, {type: 'reading', id: r.id, selected: r.answer});}
    expect(s.readings).toHaveLength(4); for (const key of ['words', 'fsrs', 'speech']) expect(s).not.toHaveProperty(key);
  });
  it('gives independent monotonic demo stages without attempts or learning, and conserves all three portions', () => {
    const ids = ['inspect', 'plan', 'gather', 'barn', 'allocation', 'kitchen-plan', 'work', 'reading'];
    for (const id of ids) {const s = emit(freshHarvest(), {type: 'skip', id}, true), before = structuredClone(s); emit(s, {type: 'skip', id}, true); expect(s).toEqual(before); expect(s.attempts).toEqual([]); expect(s.practised).toEqual([]);}
    const s = emit(freshHarvest(), {type: 'skip', id: 'reading'}, true); for (const id of ids) {const before = structuredClone(s); emit(s, {type: 'skip', id}, true); expect(s).toEqual(before);}
    expect(harvestStock(s)).toMatchObject({barnReserve: 1, sharedMeal: 2});
  });
  it('keeps every demo skip inert in normal play', () => {
    const s = freshHarvest(); for (const id of ['inspect', 'plan', 'gather', 'barn', 'allocation', 'kitchen-plan', 'work', 'reading']) refused(s, {type: 'skip', id});
  });
  it('remembers returns and allows a changeable personal role without learning claims', () => {
    const early = observed(); refused(early, {type: 'return', id: 'cook'}); const s = full(); for (const id of ['grower', 'carrier', 'cook', 'coordinator']) emit(s, {type: 'return', id});
    emit(s, {type: 'personal', id: 'gather'}); emit(s, {type: 'personal', id: 'prepare'}); emit(s, {type: 'discover'}); expect(s.returns).toHaveLength(4); expect(s.personal).toBe('prepare'); expect(s.discovery).toBe(true); refused(s, {type: 'personal', id: 'advice'});
  });
  it('strips raw writing and invented mutable stocks and provides the next story action', () => {
    const s = full(); expect(validateHarvest({...s, text: 'private writing', stock: {produce: 99}, crew: {teleported: true}})).toEqual(s);
    expect(harvestObjective('workshopcourt', s)).toBeNull(); expect(harvestObjective('harvestgreen', observed())).toContain('coordinator'); expect(harvestObjective('harvestgreen', s, {harvestPassed: true})).toContain('remembered');
  });
});
