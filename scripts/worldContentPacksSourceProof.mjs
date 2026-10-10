// Registered-byte and actual source-graph preparation. No browser, build or performance claim.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { build } from 'esbuild';
import { OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
import {
  nativePeopleAtlasFrame,
  nativePeopleAtlasInfo,
} from '../src/data/oasis/nativePeopleAtlas.js';
import { worldContentPacksCreate } from './worldContentPacksManifest.mjs';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'),
  before = JSON.parse(await fs.readFile('.local/worldContentPacks/source-before.json')),
  districts = [...new Set(Object.values(OPENING_PLACEMENTS.maps).map((m) => m.districtId))].sort(),
  packs = [];
let pictures = 0,
  frameChecks = 0;
for (const district of districts) {
  const p = await worldContentPacksCreate({ district });
  assert.equal(p.manifest.models.length, 0);
  for (const mapId of p.manifest.maps) {
    const map = OPENING_PLACEMENTS.maps[mapId];
    for (const s of map.sprites)
      assert(
        p.manifest.assets.some(
          (a) => a.key === 'opening:' + s.asset && a.maps.some((id) => id === '*' || id === mapId)
        )
      );
    for (const person of map.people) {
      for (const direction of ['down', 'left', 'right', 'up'])
        for (let walkFrame = 0; walkFrame < 4; walkFrame++) {
          const frame = nativePeopleAtlasFrame(OPENING_PLACEMENTS.peopleRows, {
            look: person.look,
            direction,
            walkFrame,
          });
          assert(Number.isInteger(frame) && frame >= 0);
          frameChecks++;
        }
    }
    pictures += map.sprites.length;
  }
  packs.push({
    district,
    maps: p.manifest.maps,
    version: p.manifest.version,
    actualAssets: p.manifest.assets.length,
    actualBytes: p.manifest.bytes,
    dynamicAuthorContracts: p.manifest.dynamicAuthorContracts,
  });
}
const aliasSelection = await worldContentPacksCreate({
  district: 'coastal_port:arrival_quay',
  modelIds: ['caUnderstood'],
});
assert.deepEqual(
  aliasSelection.manifest.models.map((m) => m.id),
  ['mhUnderstood']
);
const graph = [];
for (const entry of [
  'src/services/worldContentPacksWorker.js',
  'src/services/worldContentPacksSceneGate.js',
  'src/components/Opening/WorldContentPacksDownload.jsx',
  'src/components/Opening/WorldContentPacksConnectedDownload.jsx',
  '.local/worldContentPacks/candidate/OpeningScene.js',
]) {
  const r = await build({
    entryPoints: [entry],
    bundle: true,
    platform: 'browser',
    format: 'esm',
    write: false,
    outdir: '.local/worldContentPacks/source-graph-no-write',
    metafile: true,
    loader: { '.png': 'dataurl' },
    logLevel: 'silent',
  });
  graph.push({
    entry,
    inputs: Object.keys(r.metafile.inputs).length,
    sha256: sha(r.outputFiles[0].contents),
    actualGameBuild: false,
  });
}
const sharedDeltas = [];
for (const [p, h] of Object.entries(before)) {
  const current = sha(await fs.readFile(p));
  if (current !== h)
    sharedDeltas.push({
      file: p,
      before: h,
      current,
      authorship: 'Concurrent owner/root/other-agent work, never silently refreshed',
    });
}
// Explicit frozen handoffs must remain byte exact, including manifest self bytes.
for (const name of ['seaOfInk', 'coastalPlayerIntegration']) {
  const file = 'docs/complete-game/' + name + 'OwnedFiles.json',
    r = JSON.parse(await fs.readFile(file));
  for (const [p, h] of Object.entries(r.sha256)) assert.equal(sha(await fs.readFile(p)), h, p);
  assert.equal(sha(await fs.readFile(file)), before[file], file);
}
for (const file of [
  'src/data/oasis/nativePeopleAtlas.js',
  'src/data/oasis/nativePeopleAtlasBaseline.json',
  'public/assets/opening/people.png',
])
  assert.equal(sha(await fs.readFile(file)), before[file], file);
await fs.writeFile(
  '.local/worldContentPacks/catalogue.json',
  JSON.stringify(
    {
      sourceOnly: true,
      registeredDistricts: packs.length,
      registeredMaps: Object.keys(OPENING_PLACEMENTS.maps).length,
      packs,
    },
    null,
    2
  ) + '\n'
);
const result = {
  sourceOnly: true,
  actualBrowser: false,
  actualOffline: false,
  actualCacheAPI: false,
  actualHardware: false,
  performanceMeasured: false,
  registeredDistricts: packs.length,
  registeredMaps: Object.keys(OPENING_PLACEMENTS.maps).length,
  actualRegisteredSpriteBindings: pictures,
  actualNativeFrameBindings: frameChecks,
  nativeAtlas: nativePeopleAtlasInfo(OPENING_PLACEMENTS.peopleRows),
  graphs: graph,
  frozenSeaOfInk46: true,
  frozenCoastalBridge34: true,
  nativeAtlasHelperAndOriginalPixelsUnchanged: true,
  sharedDeltas,
  sharedWrites: 0,
  productionWrites: 0,
  builds: 0,
  cloudConfigurationChanged: false,
  cloudServiceVerified: false,
  releaseReady: false,
};
await fs.writeFile(
  '.local/worldContentPacks/source-proof.json',
  JSON.stringify(result, null, 2) + '\n'
);
console.log(
  JSON.stringify({
    registeredDistricts: packs.length,
    registeredMaps: result.registeredMaps,
    spriteBindings: pictures,
    nativeFrameBindings: frameChecks,
    sourceGraphs: graph.length,
    sharedDeltas: sharedDeltas.length,
    actualBrowser: false,
  })
);
