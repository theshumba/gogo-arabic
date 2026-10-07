import { ZONES, ZONE_ORDER } from '../data/zones.js';
import { INTERIORS } from '../data/interiors.js';
import quests from '../data/quests.json';
import { BOSSES } from '../data/bosses.js';
import { WORLD_STATE_KEYS, questCompleteKey, npcMetKey } from '../data/worldStateKeys.js';

const prefixes = {
  oasis_village: 'oasis_', ancient_library: 'library_', desert_marketplace: 'marketplace_',
  farmland: 'farmland_', bedouin_camp: 'bedouin_', mountain_village: 'mountain_',
  coastal_port: 'coastal_', royal_palace: 'palace_',
};
const aliases = {
  oasis_village: ['met_scholar_yusuf'], ancient_library: ['library_access_granted'],
  desert_marketplace: ['warehouse_key_obtained'], royal_palace: ['palace_audience_granted'],
};
const withoutKeys = (record, keys) => Object.fromEntries(Object.entries(record || {}).filter(([key]) => !keys.has(key)));
const withoutValues = (values, ids) => (values || []).filter((id) => !ids.has(id));

// Immutable save replacement, scoped to an existing place and its story dependencies.
// Expanded district definitions will supply smaller scopes when those maps become playable.
export function buildDemoPlaceReset(state, zoneId) {
  if (!ZONE_ORDER.slice(0, 8).includes(zoneId)) return null;
  const zone = ZONES[zoneId];
  const interiorIds = new Set((zone.interactables || []).filter((door) => INTERIORS[door.interiorId]).map((door) => door.interiorId));
  const maps = [zone, ...[...interiorIds].map((id) => INTERIORS[id])];
  const npcIds = new Set(maps.flatMap((map) => (map.npcs || []).map((npc) => npc.id)));
  // Old interior definitions share exit-door. It is an exit control, not saved place progress.
  const objectIds = new Set(maps.flatMap((map) => (map.interactables || []).filter((object) => !object.isExit).map((object) => object.id)));
  const questIds = new Set(quests.filter((quest) => quest.zone === zoneId).map((quest) => quest.id));
  let changed = true;
  while (changed) {
    changed = false;
    for (const quest of quests) {
      if (!questIds.has(quest.id) && (quest.prerequisites || []).some((id) => questIds.has(id))) {
        questIds.add(quest.id);
        changed = true;
      }
    }
  }
  const flagIds = new Set([
    ...Object.values(WORLD_STATE_KEYS).filter((key) => key.startsWith(prefixes[zoneId])),
    ...[state.worldState.flags, state.worldState.counters, state.narrative.storyFlags].flatMap((record) => Object.keys(record || {}).filter((key) => key.startsWith(prefixes[zoneId]))),
    ...(aliases[zoneId] || []), ...[...questIds].map(questCompleteKey), ...[...npcIds].map(npcMetKey),
    ...quests.filter((quest) => questIds.has(quest.id)).map((quest) => quest.storyFlag).filter(Boolean),
    ...maps.flatMap((map) => (map.interactables || []).map((object) => object.unlockFlag).filter(Boolean)),
  ]);
  const entries = { ...state.quests.quests };
  for (const definition of quests.filter((quest) => questIds.has(quest.id))) {
    entries[definition.id] = { status: definition.autoStart && !(definition.prerequisites || []).length ? 'active' : 'locked', progress: 0, rewardClaimed: false };
  }
  const current = state.quests.activeQuestId;
  const bossIds = new Set(BOSSES.filter((boss) => boss.zone === zoneId).map((boss) => boss.id));
  const checkIds = new Set([
    ...[...questIds].map((id) => `quest:${id}`), ...[...bossIds].map((id) => `battle:${id}`),
    `moment:${zoneId}`,
  ]);
  const payload = {
    player: { ...state.player, currentZone: zoneId, position: { x: zone.spawnPoint.x * 64 + 32, y: zone.spawnPoint.y * 64 + 32 }, openedChests: withoutValues(state.player.openedChests, objectIds), readBooks: withoutValues(state.player.readBooks, objectIds) },
    quests: {
      ...state.quests, quests: entries,
      activeQuestId: questIds.has(current) ? Object.keys(entries).find((id) => entries[id].status === 'active') || null : current,
      npcsVisited: withoutValues(state.quests.npcsVisited, npcIds),
      zonesVisited: withoutValues(state.quests.zonesVisited, new Set([zoneId])),
      chestsOpened: withoutValues(state.quests.chestsOpened, objectIds),
      dialoguesCompleted: (state.quests.dialoguesCompleted || []).filter((id) => ![...npcIds].some((npc) => id === npc || id.startsWith(`${npc}:`) || id.startsWith(`${npc}_`))),
    },
    npc: { ...state.npc, dialogueState: withoutKeys(state.npc.dialogueState, npcIds), friendship: withoutKeys(state.npc.friendship, npcIds), giftsGiven: withoutKeys(state.npc.giftsGiven, npcIds) },
    narrative: {
      ...state.narrative, storyFlags: withoutKeys(state.narrative.storyFlags, flagIds),
      npcRelationships: withoutKeys(state.narrative.npcRelationships, npcIds), worldObjectStates: withoutKeys(state.narrative.worldObjectStates, objectIds),
      choiceHistory: state.narrative.choiceHistory.filter((choice) => !npcIds.has(choice.npcId)),
      visitedBuildings: withoutValues(state.narrative.visitedBuildings, interiorIds),
    },
    worldState: { ...state.worldState, flags: withoutKeys(state.worldState.flags, flagIds), counters: withoutKeys(state.worldState.counters, flagIds) },
    battle: { ...state.battle, bossesDefeated: withoutValues(state.battle.bossesDefeated, bossIds) },
    demo: { ...state.demo, completedChecks: withoutKeys(state.demo.completedChecks, checkIds) },
  };
  return { payload, questIds: [...questIds], zoneId };
}
