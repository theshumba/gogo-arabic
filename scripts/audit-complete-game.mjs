import fs from 'node:fs/promises';
import { createServer } from 'vite';

// Records source coverage. Runtime results and human review stay separate.
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false } });
try {
  const { ZONES, ZONE_ORDER } = await server.ssrLoadModule('/src/data/zones.js');
  const { INTERIORS } = await server.ssrLoadModule('/src/data/interiors.js');
  const { MAIN_QUESTLINE } = await server.ssrLoadModule('/src/data/mainQuestline.js');
  const quests = JSON.parse(await fs.readFile('src/data/quests.json', 'utf8'));
  const campaign = ZONE_ORDER.slice(0, 8);
  const coverage = {
    scope: { campaignWorlds: 8, campaignDistricts: 48, campaignMaps: [240, 360], postStoryDestinations: 16, postStoryMaps: [64, 96], reviewedCampaignWords: [800, 1200] },
    worlds: ZONE_ORDER.map((id) => {
      const zone = ZONES[id];
      const doors = (zone.interactables || []).filter((door) => INTERIORS[door.interiorId]);
      return { id, name: zone.name, kind: campaign.includes(id) ? 'campaign' : 'post-story',
        sourceStatus: campaign.includes(id) ? 'legacy-exterior-and-interiors' : 'placeholder',
        exteriorsPresent: 1, connectedInteriorIds: doors.map((door) => door.interiorId),
        authoredNPCsInExterior: zone.npcs?.length || 0,
        expandedDistrictsComplete: 0, expandedMapsComplete: 0, releaseReady: false,
        humanLanguageReview: 'not recorded', humanSceneReview: 'not inferred from source',
      };
    }),
    story: {
      runtimeQuestSource: 'src/data/quests.json', runtimeQuestCount: quests.length,
      authoredMainQuestSource: 'src/data/mainQuestline.js', authoredMainQuestCount: MAIN_QUESTLINE.length,
      authoredMainQuestWired: false,
      routeDependencies: campaign.map((id) => ({ zoneId: id, unlock: ZONES[id].unlock, exits: ZONES[id].exitTriggers || ZONES[id].exits || [] })),
      runtimeQuestDependencies: quests.map((q) => ({ id: q.id, zone: q.zone, prerequisites: q.prerequisites || [] })),
      authoredMainQuestDependencies: MAIN_QUESTLINE.map((q) => ({ id: q.id, zone: q.zone, prerequisites: q.prerequisites || [] })),
    },
    learning: { approvedOpening: 'experiments/five/shared/core.js', campaignIntegration: 'pending', qualifiedReview: 'pending', measuredPlaytime: 'pending' },
  };
  await fs.mkdir('docs/complete-game', { recursive: true });
  await fs.writeFile('docs/complete-game/coverage.json', JSON.stringify(coverage, null, 2) + '\n');
  console.log(JSON.stringify({ worlds: coverage.worlds.length, runtimeQuests: quests.length, authoredMainQuests: MAIN_QUESTLINE.length, connectedInteriors: coverage.worlds.reduce((n, w) => n + w.connectedInteriorIds.length, 0), generatedRegistryInteriors: Object.keys(INTERIORS).length }));
} finally { await server.close(); }
