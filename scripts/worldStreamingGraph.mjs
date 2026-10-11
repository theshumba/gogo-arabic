// Finite graph compiled from the existing verified content-pack selector and real registered file bytes.
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import { OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
import { WORDS } from '../src/data/opening/learning.js';
import { worldContentPacksCreate } from './worldContentPacksManifest.mjs';
import { worldContentPacksRequired } from '../src/services/worldContentPacksLoader.js';
import {
  worldStreamingCost,
  WORLD_STREAMING_LIMITS,
} from '../src/services/worldStreamingManifest.js';
import { nativePeopleAtlasFrame } from '../src/data/oasis/nativePeopleAtlas.js';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
export async function worldStreamingGraph() {
  const districts = [
      ...new Set(Object.values(OPENING_PLACEMENTS.maps).map((m) => m.districtId)),
    ].sort(),
    packs = {},
    places = {},
    worlds = {},
    models = {};
  for (const name of (await fs.readdir('src/data/opening')).filter(
    (n) => /AudioModels\.json$/.test(n) || n === 'audioModels.json'
  )) {
    const bank = JSON.parse(await fs.readFile('src/data/opening/' + name));
    for (const [id, row] of Object.entries(bank)) {
      if (models[id] && JSON.stringify(models[id].row) !== JSON.stringify(row))
        throw Error('Canonical model row collision: ' + id);
      models[id] = { row, bank: name };
    }
  }
  let castBindings = 0,
    staticBindings = 0;
  for (const district of districts) {
    const { manifest } = await worldContentPacksCreate({ district });
    packs[district] = manifest;
    (worlds[manifest.world] ??= []).push(district);
    for (const id of manifest.maps) {
      const map = OPENING_PLACEMENTS.maps[id],
        assets = worldContentPacksRequired(manifest, { mapId: id }),
        keys = new Set(assets.map((a) => a.key));
      for (const s of map.sprites) {
        if (!keys.has('opening:' + s.asset))
          throw Error('Static native binding omitted: ' + id + ':' + s.asset);
        staticBindings++;
      }
      for (const p of map.people)
        for (const direction of ['down', 'left', 'right', 'up'])
          for (let walkFrame = 0; walkFrame < 4; walkFrame++) {
            const frame = nativePeopleAtlasFrame(OPENING_PLACEMENTS.peopleRows, {
              look: p.look,
              direction,
              walkFrame,
            });
            if (frame === null) throw Error('Native cast binding changed');
            castBindings++;
          }
      const words = [
        ...new Set(
          [
            ...map.interactions.map((x) => x.word),
            ...(Array.isArray(map.review) ? map.review : Object.keys(map.review || {})),
          ].filter((x) => typeof x === 'string' && WORDS[x])
        ),
      ];
      const wordModels = words.filter((id) => models[id]),
        missingWordModels = words.filter((id) => !models[id]);
      const decodedBytes = assets.reduce((n, a) => n + worldStreamingCost(a), 0),
        encodedBytes = assets.reduce((n, a) => n + a.bytes, 0);
      if (
        decodedBytes > WORLD_STREAMING_LIMITS.residentBytes ||
        assets.length > WORLD_STREAMING_LIMITS.residentEntries ||
        encodedBytes > WORLD_STREAMING_LIMITS.encodedBytes
      )
        throw Error('Actual closure exceeds declared bound: ' + id);
      places[id] = {
        world: manifest.world,
        district,
        keys: [...keys],
        encodedBytes,
        decodedBytes,
        assets: assets.length,
        words,
        wordModels,
        missingWordModels,
        cast: map.people.map((p) => ({ id: p.id, look: p.look, poseAsset: p.poseAsset || null })),
        projectedContracts: manifest.dynamicAuthorContracts,
        wordReadinessSeparate: true,
        voicesLoadedForPlaceEntry: 0,
      };
    }
  }
  const maxEncoded = Math.max(...Object.values(places).map((p) => p.encodedBytes)),
    maxDecoded = Math.max(...Object.values(places).map((p) => p.decodedBytes));
  return {
    schema: 1,
    sourceOnly: true,
    actualBrowser: false,
    actualPerformance: false,
    actualOffline: false,
    packs,
    places,
    worlds,
    modelRows: models,
    measurements: {
      districts: districts.length,
      places: Object.keys(places).length,
      worlds: Object.keys(worlds).length,
      canonicalModels: Object.keys(models).length,
      staticBindings,
      castBindings,
      maxEncoded,
      maxDecoded,
      maxAssets: Math.max(...Object.values(places).map((p) => p.assets)),
      safeTwoPlaceDecodedUpperBound: 2 * maxDecoded,
    },
    geometrySHA256: sha(JSON.stringify(OPENING_PLACEMENTS.maps)),
    castRowsSHA256: sha(JSON.stringify(OPENING_PLACEMENTS.peopleRows)),
    assetRowsSHA256: sha(JSON.stringify(OPENING_PLACEMENTS.assets)),
    limits: WORLD_STREAMING_LIMITS,
  };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const graph = await worldStreamingGraph();
  await fs.mkdir('.local/worldStreaming', { recursive: true });
  await fs.writeFile(
    '.local/worldStreaming/worldStreaming-graph.json',
    JSON.stringify(graph, null, 2) + '\n'
  );
  console.log(JSON.stringify({ ...graph.measurements, sourceOnly: true, actualBrowser: false }));
}
