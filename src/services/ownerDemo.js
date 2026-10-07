import { IS_DEMO, modeURL } from './playMode.js';
import { initializeDemo, completeDemoCheck } from '../store/slices/demoSlice.js';
import { setName, completeOnboarding, setTutorialPhase, unlockZone, addDirhams } from '../store/slices/playerSlice.js';
import { activateQuest, completeQuest, checkPrerequisites, initializeQuests, claimReward } from '../store/slices/questSlice.js';
import { setStoryFlag } from '../store/slices/narrativeSlice.js';
import { setFlag } from '../store/slices/worldStateSlice.js';
import { WORLD_STATE_KEYS } from '../data/worldStateKeys.js';
import { ZONES, ZONE_ORDER } from '../data/zones.js';
import quests from '../data/quests.json';
import { loadSave } from '../store/loadSave.js';
import { createFreshGameState } from '../store/store.js';
import { addResource } from '../store/slices/craftingSlice.js';
import { RESOURCES } from '../data/resources.js';
import { buildDemoPlaceReset } from './demoPlaceReset.js';

export const BUILT_WORLDS = ZONE_ORDER.slice(0, 8);
export const DEMO_MOMENTS = BUILT_WORLDS.map((id) => ({
  id, label: `${ZONES[id].name} route`, requiredQuest: ZONES[id].unlock?.quest || null,
}));

export function initializeOwnerDemo(store) {
  if (!IS_DEMO || store.getState().demo.initialized) return;
  store.dispatch(setName('Owner explorer'));
  store.dispatch(completeOnboarding());
  store.dispatch(setTutorialPhase('complete'));
  store.dispatch(setFlag({ key: WORLD_STATE_KEYS.ONBOARDING_PATH_CHOSEN, value: true }));
  for (const id of BUILT_WORLDS) store.dispatch(unlockZone(id));
  replenishDemo(store);
  store.dispatch(initializeDemo());
}

export function replenishDemo(store) {
  if (!IS_DEMO) return;
  const amount = Math.max(0, 10000 - store.getState().player.dirhams);
  if (amount) store.dispatch(addDirhams(amount));
  for (const resourceId of Object.keys(RESOURCES)) {
    const owned = store.getState().crafting.resources.find((entry) => entry.resourceId === resourceId && entry.quality === 'common')?.quantity || 0;
    if (owned < 99) store.dispatch(addResource({ resourceId, quantity: 99 - owned, quality: 'common' }));
  }
}

// Use the actual quest transition and world-state middleware, once. No quiz-pass or FSRS action.
export function completeQuestForDemo(store, id, visiting = new Set()) {
  if (!IS_DEMO) return false;
  const definition = quests.find((q) => q.id === id);
  if (!definition || visiting.has(id)) return false;
  if (store.getState().quests.quests[id]?.status === 'completed') return false;
  visiting.add(id);
  for (const prior of definition.prerequisites || []) completeQuestForDemo(store, prior, visiting);
  store.dispatch(activateQuest(id));
  store.dispatch(completeQuest(id));
  store.dispatch(completeDemoCheck(`quest:${id}`));
  // Mark the bypass as claimed so repeated visits cannot farm a reward for learning.
  store.dispatch(claimReward(id));
  store.dispatch(checkPrerequisites(quests));
  return true;
}

export function applyDemoMoment(store, id) {
  if (!IS_DEMO) return false;
  const moment = DEMO_MOMENTS.find((m) => m.id === id);
  if (!moment) return false;
  // Route presets affect story only. They never move the player or invent language evidence.
  if (moment.requiredQuest) completeQuestForDemo(store, moment.requiredQuest);
  const met = {
    oasis_village: 'met_scholar_yusuf', ancient_library: 'library_access_granted',
    desert_marketplace: 'warehouse_key_obtained', royal_palace: 'palace_audience_granted',
  }[id];
  if (met) store.dispatch(setStoryFlag({ flag: met, value: true }));
  store.dispatch(completeDemoCheck(`moment:${id}`));
  return true;
}

export async function resetOwnerDemo(store, persistor) {
  if (!IS_DEMO) return;
  store.dispatch(loadSave(createFreshGameState()));
  store.dispatch(initializeQuests(quests));
  store.dispatch(checkPrerequisites(quests));
  initializeOwnerDemo(store);
  await persistor.flush();
  window.location.assign(modeURL('demo'));
}

export async function recoverOwnerDemo(store, persistor) {
  if (!IS_DEMO) return;
  // Keep completed moments and supplies, move only to a known built arrival on next boot.
  store.dispatch(loadSave({ player: {
    ...store.getState().player, currentZone: 'oasis_village',
    position: { x: ZONES.oasis_village.spawnPoint.x * 64 + 32, y: ZONES.oasis_village.spawnPoint.y * 64 + 32 },
  } }));
  await persistor.flush();
  window.location.assign(modeURL('demo', 'game'));
}

export async function resetDemoPlace(store, persistor, zoneId) {
  if (!IS_DEMO) return false;
  const reset = buildDemoPlaceReset(store.getState(), zoneId);
  if (!reset) return false;
  store.dispatch(loadSave(reset.payload));
  store.dispatch(checkPrerequisites(quests));
  store.dispatch(initializeQuests(quests));
  await persistor.flush();
  // Rebuild the scene so chests, people and objects agree with the reset save.
  window.location.assign(modeURL('demo', 'game'));
  return true;
}
