// Hash-pinned, read-only integration proposal, never an applicator.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { seaOfInkSHA } from './seaOfInkWordGuard.mjs';
import {
  SEA_OF_INK_IDS,
  SEA_OF_INK_CAST,
  SEA_OF_INK_ART,
} from '../src/data/oasis/seaOfInkPlaces.js';
const shared = [
  'src/data/oasis/roadCurriculum.js',
  'src/data/oasis/journey.js',
  'src/data/opening/placements.js',
  'src/store/store.js',
  'src/store/slices/oasisJourneySlice.js',
  'src/store/slices/openingSlice.js',
  'src/store/slices/demoSlice.js',
  'src/components/Opening/OpeningWorld.jsx',
  'src/components/Opening/NativeWord.jsx',
  'src/components/Opening/OpeningLesson.jsx',
  'src/data/opening/learning.js',
  'src/game/scenes/OpeningScene.js',
  'src/services/saveManager.js',
  'src/services/openingAudio.js',
];
const guards = Object.fromEntries(shared.map((p) => [p, seaOfInkSHA(fs.readFileSync(p))])),
  frozen = {},
  deltas = [],
  allowed = {
    'scripts/coastalTravelStudy.py':
      '2ca0e5ff2d1e5be7bffc7250fc9158c2e08537a2b74ca1e5d808066b988ab76b',
    'scripts/coastalBoatyardWordArt.py':
      'ed28256e9ea9e7345411f0b15332ccd9511a9fe69796465c618d5b1c00788115',
  },
  allowlists = [];
if(fs.existsSync('docs/complete-game/seaOfInkIntegration.json')){const retained=JSON.parse(fs.readFileSync('docs/complete-game/seaOfInkIntegration.json'));assert.deepEqual(guards,retained.currentSourceGuards,'Current shared cohort changed. Retain this receipt and prepare an explicit separate root guard delta, never quietly regenerate the historical proposal.');}
for (const n of [
  'Boatyard',
  'Travel',
  'Islets',
  'Deliveries',
  'Voyage',
  'Scholar',
  'PlayerIntegration',
]) {
  const file = 'docs/complete-game/coastal' + n + 'OwnedFiles.json',
    bytes = fs.readFileSync(file),
    r = JSON.parse(bytes);
  allowlists.push({ file, sha256: seaOfInkSHA(bytes), files: r.allowlist.length });
  frozen[file] = seaOfInkSHA(bytes);
  for (const [p, h] of Object.entries(r.sha256)) {
    const current = seaOfInkSHA(fs.readFileSync(p));
    if (current !== h) {
      assert.equal(current, allowed[p], 'Preserve frozen Coastal source: ' + p);
      deltas.push({ file: p, originalSHA256: h, currentSHA256: current });
    }
    frozen[p] = current;
  }
}
assert.equal(
  allowlists.reduce((n, r) => n + r.files, 0),
  269
);
assert.equal(
  seaOfInkSHA(fs.readFileSync('src/data/oasis/coastalArrivalPlaces.js')),
  'cf43d6162b8608cae52340687469c4eedb236f07a31e0b370ebc002208b09509',
  'Root actually applied Arrival activity prerequisite'
);
const refs = [
  'src/data/oasis/palacePlayerIntegrationStore.js',
  'src/data/oasis/palacePlayerIntegrationRegistry.js',
  'docs/complete-game/palacePlayerIntegrationGuardedShared.json',
  '.local/palacePlayerIntegration/candidate-source.json',
  'docs/complete-game/coastalPlayerIntegrationIntegration.json',
  'docs/complete-game/coastalPlayerIntegrationOwnedFiles.json',
];
const baseReceipts = Object.fromEntries(refs.map((p) => [p, seaOfInkSHA(fs.readFileSync(p))]));
const proposal = {
  sourceOnly: true,
  applyAutomatically: false,
  sharedWrites: 0,
  productionWrites: 0,
  currentSourceGuards: guards,
  priorCoastalAllowlists: allowlists,
  priorCoastalFiles: 269,
  documentedEarlierRootDeltas: deltas,
  frozenCurrentHashes: frozen,
  prerequisiteReceiptHashes: baseReceipts,
  arrivalPrerequisite: {
    actuallyApplied: true,
    file: 'src/data/oasis/coastalArrivalPlaces.js',
    priorSHA256: '8b5ad6948bc571ef932de8ed0cb194c0cf0bc24009de05c7a41cb82559224ffc',
    currentSHA256: 'cf43d6162b8608cae52340687469c4eedb236f07a31e0b370ebc002208b09509',
    actualArrivalAcceptance: 'pending, separate from source registration',
  },
  currentAcceptance: {
    districts: 36,
    pages: 6,
    source:
      'Root actual Pass/Scholar acceptance reported this session, no new district or page accepted by this task',
  },
  stableIds: SEA_OF_INK_IDS,
  newCast: SEA_OF_INK_CAST,
  nativeArt: SEA_OF_INK_ART,
  newOptionalDefinitions: 3,
  campaignAllocation: 0,
  coastalNewUnion: 140,
  newModels: 53,
  newWordClips: 3,
  aliasAudioRows: 0,
  entryContract:
    'seaOfInkPreflight: genuinely completed same-profile normal Palace ending, eight actual page receipts, real public backups, actual exit 0 and retained exact source/media cohort; all source fixtures rejected before browser',
  unappliedInterfaces: [
    {
      target: 'roadCurriculum / learning',
      candidate: 'src/data/oasis/seaOfInkCurriculum.js',
      append:
        'Append seaOfInkDefinitions directly to the actual future word bank, exactly three optional definitions, no aliases or campaign requirement. seaOfInkPlayerRegistry is private source-copy preparation only and must not become a production import.',
    },
    {
      target: 'places / compiler',
      candidate: 'src/data/oasis/seaOfInkIntegration.js',
      append:
        'seaOfInkConnectedSpaces requires an already registered real Palace ending room; five own maps, six own original cast rows, preserve old assets/rows; explicit ending source fixture is never a production input',
    },
    {
      target: 'journey / reducers / public demo',
      candidate: 'src/data/oasis/seaOfInkPlayer.js',
      append:
        'freshSeaOfInk / seaOfInkValidateJourney / seaOfInkPlayerReduce, normal/demo mode fixed; every command centrally validates current physical evidence; preserve all earlier leaves/pages/learning',
    },
    {
      target: 'OpeningWorld, before generic activity / Look closely',
      candidate: 'src/components/Opening/SeaOfInkNativeConnectedMoment.jsx',
      append:
        'Normalize every seaOfInk- support/person via seaOfInkPlayerMoment, pass actual current audio bank and exact manifest, call seaOfInkPlayerPhysical freshly from current OpeningScene; connect demo controls only to fixed demo reducer',
    },
    {
      target: 'OpeningScene / getOpeningMap',
      candidate: 'src/data/oasis/seaOfInkPlayer.js',
      append:
        'Preload all 51 own art keys and five grounds, project current leaf before object draw; enforce seaOfInkPlayerWarpAllowed before departure and arbitrary normal travel; actual source carry sprite at scale one, observed renderer assets and person frames, reservations and stale revision guards',
    },
    {
      target: 'audio source bank',
      candidate: '.local/seaOfInk/audio/overlay.json',
      append:
        'Copy exactly 56 hash-pinned new WAVs, no overwrite or aliases. Preserve 1816 actual registered rows and all separately prepared banks; actual end events only',
    },
    {
      target: 'NativeWord / saveManager',
      candidate: '.local/seaOfInk/candidate-source.json',
      append:
        'Eight guarded actual-native source copies plus one exact prepared bank with only local import rebind, optional bank/map append and pure root validation. seaOfInkValidateJourney composes the guarded Palace schema without importing its private store. These are source preparations, not a production patch over the future Palace cohort.',
    },
  ],
  applicationOrder: [
    'Retain current original Arrival activity delta and all actual played source/driver cohorts and failures.',
    'Root completes guarded incremental Coastal registration, then its full Palace/scholar/separate eighth-page/ending source integration, preserving each genuine parent cohort. These remain prerequisites; this task declares none played.',
    'On that explicit future registered ending base, record an explicit guard refresh rather than replacing these historical guards; append Sea of Ink source, five places, six cast rows, optional three definitions, fixed-mode reducers/save/scene/player hooks and exact media.',
    'Root reproduces own original private art against that registered compiler, retaining all old cast/owner/public pixels. Source maps require no invented ending room or actual parent.',
    'Before a normal journey, run seaOfInkPreflight with real same-profile eight-page and played-ending result/state/public backup/exit-0 evidence, verified against each actual retained cohort. No forged fixtures, skipped page claim or current-source substitution.',
    'Only root may allocate a silent Firefox slot. Future actual playback uses process media.volume_scale string 0.0, muted volume 0 elements and zero WebAudio gain. Native/qualified/human/owner acceptance remains separate and pending.',
  ],
  actualJourneys: 0,
  actualFirefoxJobs: 0,
  nativeQualifiedOwnerAcceptance: 'pending',
  releaseReady: false,
};
fs.writeFileSync(
  'docs/complete-game/seaOfInkIntegration.json',
  JSON.stringify(proposal, null, 2) + '\n'
);
fs.writeFileSync(
  '.local/seaOfInk/source-interval-before.json',
  JSON.stringify(
    {
      scope:
        'Final private preparation interval; earlier file-only audio and art intervals are separately retained',
      guards,
      frozen,
      baseReceipts,
    },
    null,
    2
  ) + '\n'
);
console.log(
  JSON.stringify({
    guardedSharedInputs: shared.length,
    frozenCoastalFiles: 269,
    rootDeltas: deltas.length,
    privateOnly: true,
    actualJourneys: 0,
  })
);
