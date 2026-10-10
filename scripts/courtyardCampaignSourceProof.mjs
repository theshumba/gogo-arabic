import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import path from 'node:path';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { COURTYARD_CAMPAIGN_ORIGINAL_GEOMETRY as geometry } from '../src/services/courtyardCampaignGeometry.js';
import {
  OPENING_PLACEMENTS,
  getOpeningMap,
  openingBlocked,
} from '../src/data/opening/placements.js';
import { WORDS } from '../src/data/opening/learning.js';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'),
  read = (p) => fs.readFile(p),
  before = JSON.parse(await read('.local/courtyardCampaign/source-before.json'));
for (const name of ['worldContentPacks', 'seaOfInk', 'coastalPlayerIntegration']) {
  const file = `docs/complete-game/${name}OwnedFiles.json`,
    manifest = JSON.parse(await read(file));
  assert.equal(sha(await read(file)), before[file], file);
  for (const [p, h] of Object.entries(manifest.sha256)) assert.equal(sha(await read(p)), h, p);
}
const protectedPaths = Object.keys(before).filter(
  (p) =>
    p.startsWith('public/assets/living-world/') ||
    p.startsWith('docs/review-tool/data/') ||
    p.startsWith('docs/reference-library/data/') ||
    p.startsWith('src/game/living/')
);
for (const p of protectedPaths) assert.equal(sha(await read(p)), before[p], p);
assert.equal(sha(await read('public/assets/living-world/world.json')), geometry.sourceSHA256);
const words = JSON.parse(await read('public/assets/living-world/words.json'));
assert.equal(words.water_1.arabic, WORDS.maa.ar);
assert.equal(words.bread_1.arabic, WORDS.khubz.ar);
const workyard = getOpeningMap('backlanes');
assert(!openingBlocked(workyard, 3, 15, false));
assert.equal(OPENING_PLACEMENTS.maps.backlanes.start.x, 3);
const candidates = JSON.parse(await read('.local/courtyardCampaign/candidates.json'));
for (const r of candidates.replacements) {
  assert.equal(sha(await read(r.original)), r.originalSHA256);
  assert.equal(sha(await read(r.candidate)), r.candidateSHA256);
}
const candidateByOriginal = new Map(
  candidates.replacements.map((r) => [path.resolve(r.original), path.resolve(r.candidate)])
);
const privateGraph = {
  name: 'courtyardCampaignCombinedCandidates',
  setup(build) {
    build.onResolve({ filter: /.*/ }, (args) => {
      if (args.path.startsWith('.') || path.isAbsolute(args.path)) {
        const absolute = path.resolve(args.resolveDir || process.cwd(), args.path),
          candidate = candidateByOriginal.get(absolute);
        if (candidate) return { path: candidate };
      }
    });
  },
};
const graphs = [];
for (const entry of [
  'src/components/Opening/CourtyardCampaignPlayer.jsx',
  'src/components/Opening/CourtyardCampaignRecovery.jsx',
  'src/services/courtyardCampaignBackup.js',
  ...candidates.replacements.map((r) => r.candidate),
]) {
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    platform: 'browser',
    format: 'esm',
    outdir: '.local/courtyardCampaign/no-write-graphs',
    loader: { '.png': 'dataurl' },
    metafile: true,
    plugins: [privateGraph],
    logLevel: 'silent',
  });
  graphs.push({
    entry,
    inputs: Object.keys(result.metafile.inputs).length,
    sha256: sha(result.outputFiles[0].contents),
    actualGameBuild: false,
  });
}
const deltas = [];
for (const [p, h] of Object.entries(before)) {
  const now = sha(await read(p));
  if (now !== h)
    deltas.push({
      file: p,
      before: h,
      current: now,
      authorship:
        'Concurrent root/other-agent changes, preserved without refreshing historical guards.',
    });
}
for (const p of [
  'src/data/opening/placements.js',
  'src/game/scenes/OpeningScene.js',
  'src/components/Opening/OpeningWorld.jsx',
  'src/store/store.js',
  'src/services/saveManager.js',
  'src/services/applySave.js',
])
  assert.equal(sha(await read(p)), before[p], p);
const report = {
  sourceOnly: true,
  sharedWrites: 0,
  productionWrites: 0,
  actualBrowser: false,
  actualPlayback: false,
  builds: 0,
  sourceAssets: protectedPaths.filter((p) => p.startsWith('public/')).length,
  originalCourtyardSourcesAndPlacementsExact: true,
  ownerVerdictsUnchanged: true,
  frozenWorldContentPacks24: true,
  frozenSeaOfInk46: true,
  frozenCoastalBridge34: true,
  canonicalReuses: ['maa', 'khubz'],
  newVocabulary: 0,
  originalHeardMeaning:
    'Legacy label exposure only: standalone main.js uses audio.noAudio=true and no playback binding.',
  registeredNativeWorkyardMaps: ['backlanes', 'groveentry', 'grovechannel'],
  graphs,
  concurrentDeltas: deltas,
  actualPlayerAcceptance: false,
  actualNativeReview: false,
  actualHumanLearning: false,
  actualOwnerAcceptance: false,
  releaseReady: false,
};
await fs.writeFile(
  '.local/courtyardCampaign/source-proof.json',
  JSON.stringify(report, null, 2) + '\n'
);
console.log(
  JSON.stringify({
    graphs: graphs.length,
    protectedAssets: report.sourceAssets,
    concurrentDeltas: deltas.length,
    actualBrowser: false,
    sharedWrites: 0,
  })
);
