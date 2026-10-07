import { describe, it, expect } from 'vitest';
import { buildDemoPlaceReset } from '../demoPlaceReset.js';
import questsReducer, { initializeQuests, checkPrerequisites } from '../../store/slices/questSlice.js';
import playerReducer from '../../store/slices/playerSlice.js';
import npcReducer from '../../store/slices/npcSlice.js';
import narrativeReducer from '../../store/slices/narrativeSlice.js';
import worldStateReducer from '../../store/slices/worldStateSlice.js';
import battleReducer from '../../store/slices/battleSlice.js';
import demoReducer from '../../store/slices/demoSlice.js';
import definitions from '../../data/quests.json';
import { questCompleteKey } from '../../data/worldStateKeys.js';

const initial = (reducer) => reducer(undefined, { type: 'init' });
function sample() {
  return {
    player: { ...initial(playerReducer), openedChests: ['chest-ruins', 'chest-mountain'], readBooks: ['bookshelf-scholar', 'mountain-book'] },
    npc: { ...initial(npcReducer), dialogueState: { 'scholar-yusuf': { met: true }, 'mountain-sage': { met: true } } },
    narrative: { ...initial(narrativeReducer), storyFlags: { met_scholar_yusuf: true, mountain_unrelated: true }, worldObjectStates: { 'barrel-oasis-1': 'inspected', 'mountain-crate': 'inspected' }, choiceHistory: [{ npcId: 'scholar-yusuf', choiceId: 'one' }, { npcId: 'mountain-sage', choiceId: 'two' }], visitedBuildings: ['scholar_house_interior', 'mountain_house'] },
    worldState: { ...initial(worldStateReducer), flags: { oasis_visited: true, mountain_visited: true, [questCompleteKey('words_of_oasis')]: true } },
    quests: questsReducer(undefined, initializeQuests(definitions)),
    battle: { ...initial(battleReducer), bossesDefeated: ['oasis_spirit', 'mountain_sage'] },
    demo: { ...initial(demoReducer), initialized: true, profile: 'reader', completedChecks: { 'quest:words_of_oasis': { evidence: 'demo-only' }, 'battle:oasis_spirit': {}, 'battle:mountain_sage': {}, 'reading:b2_001': {}, 'moment:oasis_village': {} } },
  };
}

describe('demo place reset', () => {
  it('clears owned people, doors, objects and story checks while preserving unrelated progress', () => {
    const state = sample();
    const before = JSON.stringify(state);
    const { payload } = buildDemoPlaceReset(state, 'oasis_village');
    expect(JSON.stringify(state)).toBe(before);
    expect(payload.player.openedChests).toEqual(['chest-mountain']);
    expect(payload.player.readBooks).toEqual(['mountain-book']);
    expect(payload.npc.dialogueState).toEqual({ 'mountain-sage': { met: true } });
    expect(payload.narrative.worldObjectStates).toEqual({ 'mountain-crate': 'inspected' });
    expect(payload.narrative.choiceHistory).toEqual([{ npcId: 'mountain-sage', choiceId: 'two' }]);
    expect(payload.narrative.visitedBuildings).toEqual(['mountain_house']);
    expect(payload.worldState.flags).toEqual({ mountain_visited: true });
    expect(payload.battle.bossesDefeated).toEqual(['mountain_sage']);
    expect(payload.demo.completedChecks).toEqual({ 'battle:mountain_sage': {}, 'reading:b2_001': {} });
    expect(payload.demo.profile).toBe('reader');
    expect(payload).not.toHaveProperty('vocabulary');
    expect(payload).not.toHaveProperty('crafting');
  });

  it('reopens downstream quests transitively, with no stale claim, timer or branch', () => {
    const state = structuredClone(sample());
    const { questIds } = buildDemoPlaceReset(state, 'oasis_village');
    for (const id of questIds) state.quests.quests[id] = { status: 'completed', progress: 99, rewardClaimed: true, timerStartedAt: 1, currentBranch: 'old' };
    const { payload } = buildDemoPlaceReset(state, 'oasis_village');
    const updated = questsReducer(payload.quests, checkPrerequisites(definitions));
    for (const id of questIds) expect(updated.quests[id]).toMatchObject({ progress: 0, rewardClaimed: false });
    expect(updated.quests.words_of_oasis).not.toHaveProperty('timerStartedAt');
    expect(updated.quests.words_of_oasis).not.toHaveProperty('currentBranch');
    for (const definition of definitions.filter((entry) => !questIds.includes(entry.id))) {
      expect(payload.quests.quests[definition.id]).toEqual(state.quests.quests[definition.id]);
    }
    expect(buildDemoPlaceReset({ ...state, ...payload }, 'oasis_village').payload).toEqual(payload);
  });

  it('refuses placeholder destinations and does not invent a reset scope', () => {
    expect(buildDemoPlaceReset(sample(), 'baghdad')).toBeNull();
    expect(buildDemoPlaceReset(sample(), 'not_a_place')).toBeNull();
  });
});
