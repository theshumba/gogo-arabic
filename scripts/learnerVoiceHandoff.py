#!/usr/bin/env python3
"""Freeze owned unapplied preparation. Never changes runtime, media, owner records or build."""
import hashlib
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
PRIVATE = ROOT / '.local/learnerVoice'
DOCS = ROOT / 'docs/complete-game'
def sha(p): return hashlib.sha256((ROOT / p).read_bytes()).hexdigest()
def read(p): return json.loads((ROOT / p).read_text())
def write(p, data): (ROOT / p).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
checks = read('.local/learnerVoice/check-tools.json')
assert len(checks) == 3 and all(r['actualExit'] == 0 for r in checks)
for r in checks: assert sha(r['output']) == r['sha256']
assert '34 passed (34)' in (ROOT / checks[1]['output']).read_text()
proof = read('.local/learnerVoice/source-proof.json')
assert proof['registeredModels'] == proof['registeredMediaFiles'] == 1816
candidate = read('.local/learnerVoice/candidates.json')
for r in candidate['replacements']:
    assert sha(r['original']) == r['originalSHA256']
    assert sha(r['candidate']) == r['candidateSHA256']
    assert r['applied'] is False
before = read('.local/learnerVoice/before-pins.json')
unchanged_prior = [p for p, h in before['prior'].items() if sha(p) == h]
assert len(unchanged_prior) == len(before['prior'])
protected = {p: h for p, h in before['pins'].items() if p.startswith(('public/assets/opening/', 'docs/review-tool/data/', 'docs/reference-library/data/'))}
assert all(sha(p) == h for p, h in protected.items())
write('docs/complete-game/learnerVoiceIntegration.json', {
    'namespace': 'learnerVoice', 'frozen': True, 'applied': False, 'sourceOnly': True,
    'replacements': candidate['replacements'], 'canonicalSourceGuards': proof['sources'],
    'canonicalFileGuardsReceipt': '.local/learnerVoice/source-proof.json',
    'canonicalFileGuardsReceiptSHA256': sha('.local/learnerVoice/source-proof.json'),
    'normalDatabase': 'learnerVoice-v1-normal', 'demoDatabase': 'learnerVoice-v1-demo',
    'gameSaveMigration': 'none; clips never enter campaign/courtyard/FSRS/localStorage/save slots/public game backups',
    'applicationOrder': [
        'Retain this exact unapplied source/media/owner cohort and all failed logs. Register no model or media rows.',
        'Add only the frozen new LearnerVoice/learnerVoice source. Verify installed library versions, all seven actual model manifests and all 1816 file guards.',
        'Apply only the relative-import semantic OpeningSpeech replacement after its exact original hash matches. Keep every actual caller, canonical openingAudio and existing unassessed callbacks.',
        'Compose the guarded applySave import and learnerVoiceSuspendAll call before the existing store replacement. Preserve any other explicitly announced source delta; re-prove a composed candidate rather than copying private absolute imports.',
        'Run affected source checks. Retain pending actual Firefox permission denial, hidden/pause/recovery, recording, replay, offline persistence and device storage quota journeys until separately authorized.',
    ],
    'pauseInterfaces': ['explicit Cancel/Continue', 'paused prop', 'visibilitychange hidden', 'window blur', 'pagehide', 'learnerVoice:suspend event', 'learnerVoiceSuspendAll registry', 'component unmount/model-mode change'],
    'runtimeFixturesAreNotAcceptance': True, 'actualDeviceEvidence': False,
    'actualNativeQualifiedHumanOwnerAcceptance': False,
})
resources = [
    'docs/COMPLETE-GAME-EXECUTION-PROMPT.md', 'docs/complete-game/progress.md', 'docs/complete-game/coverage.json',
    'src/components/Opening/OpeningSpeech.jsx', 'src/services/openingAudio.js', 'src/services/playMode.js',
    'src/services/applySave.js', 'src/store/loadSave.js', 'src/store/slices/openingSlice.js', 'src/store/slices/oasisJourneySlice.js',
    'src/services/audio.js', 'src/hooks/useAudio.js',
    'node_modules/react/README.md', 'node_modules/react/cjs/react.development.js',
    'node_modules/react-redux/src/hooks/useStore.ts', 'node_modules/fake-indexeddb/README.md',
    'node_modules/fake-indexeddb/package.json', 'node_modules/fake-indexeddb/build/esm/FDBFactory.js',
    'node_modules/jsdom/lib/jsdom/living/generated/Blob.js', 'node_modules/jsdom/lib/jsdom/living/file-api/Blob-impl.js',
    'node_modules/jsdom/lib/jsdom/living/nodes/HTMLMediaElement-impl.js',
    'node_modules/@testing-library/react/README.md', 'node_modules/esbuild/lib/main.d.ts',
]
write('docs/complete-game/learnerVoiceResources.json', {
    'namespace': 'learnerVoice', 'sourceOnly': True, 'resourceSHA256': {p: sha(p) for p in resources},
    'featureResources': {
        'canonicalModelAndFamiliarReuse': 'actual openingAudio plus unchanged seven manifests and 1816 exact local file bytes',
        'recordStopReplay': 'existing OpeningSpeech behavior retained, bounded lifecycle/race handling added',
        'normalDemoIsolation': 'actual fixed playMode, new database per mode; no shared persistence change',
        'unassessedEvidence': 'actual Opening/Grove/Spring recording callbacks remain separate from strength and independent spoken assessment',
        'transactionalBounds': 'installed fake-indexeddb primary README and FDBFactory, real API source fixtures',
        'components': 'installed React and Testing Library docs; existing OpeningWorld semantic CSS reused unchanged',
        'mediaAPILimits': 'installed jsdom media implementation explicitly lacks real playback; recorder/playback tests use silent named fixtures, no actual device proof',
    },
    'actualToolReceipts': checks, 'ownedTestsPassed': 34,
    'sourceGraphs': proof['graphs'], 'sourceProofSHA256': sha('.local/learnerVoice/source-proof.json'),
    'protectedOpeningMediaOwnerFiles': len(protected), 'protectedPriorOwnedFiles': len(unchanged_prior),
    'concurrentSourceDeltas': proof['deltas'],
    'bounds': {'captureMs': 15000, 'captureBytes': 2097152, 'stopWatchdogMs': 2000,
               'savedBytesPerMode': 8388608, 'savedClipsPerMode': 24, 'automaticEvictions': 0},
    'retainedFailures': [
        {'log': '.local/learnerVoice/tests-first.log', 'sha256': sha('.local/learnerVoice/tests-first.log'), 'actualExit': 1,
         'output': '14 failed | 18 passed (32)', 'cause': 'Cross-realm ArrayBuffer instanceof rejected valid Node Blob/fake-indexeddb bytes. Corrected with the native ArrayBuffer byteLength getter and spoof/cross-realm regression.'},
        {'log': '.local/learnerVoice/source-final.log', 'sha256': sha('.local/learnerVoice/source-final.log'), 'actualExit': 1,
         'cause': 'Strict binder initially excluded 42 existing M4A rows without source fields. Corrected by retaining exact existing filenames/Arabic and citing their real current registry path. No invented source or replacement audio.'},
        {'log': '.local/learnerVoice/corrected-source-final.log', 'sha256': sha('.local/learnerVoice/corrected-source-final.log'), 'actualExit': 1,
         'cause': 'Source compiler needed an output directory for CSS. Corrected with an in-memory virtual outdir and write:false. No game or production build.'},
    ],
    'browserLaunches': 0, 'microphoneRequests': 0, 'actualRecordings': 0, 'actualPlayback': 0,
    'generatedVoice': 0, 'networkCalls': 0, 'paidCalls': 0, 'gameBuilds': 0,
    'sharedApplication': False, 'cloudChanges': False,
    'actualFirefoxDeviceOfflineQuotaNativeQualifiedHumanOwnerAcceptance': False,
})
(DOCS / 'learnerVoiceHandoff.md').write_text('''The frozen addition hardens the existing optional recording and replay moment. The original already offers Record, Stop and replay followed by its canonical model, with a 15-second limit. Those behaviors and unassessed normal callbacks are retained. Permission requests are now single-flight and cancellable. Late streams, stale data/end callbacks, hidden windows, pause, navigation and save recovery release tracks and playback resources. Failed or oversized takes retain the previous usable clip.

An explicit consent checkbox precedes Record. Stop finishes a bounded take. Replay waits for the learner clip to end before using the exact existing canonical model. Cancellation and failure never synthesize a successful model end. Continue always works without recording. Model hearing is blocked while the microphone is active. No transcript, score, mastery, independent spoken assessment or FSRS grant is added.

Practice stays moment-only unless the player chooses Keep on this device. Separate normal/demo databases allow up to 24 saved clips and 8 MiB each, with one clip per exact model binding. Takes are capped at 15 seconds and 2 MiB. Serialized transactions reject overflow without evicting earlier clips. Only an explicit Forget action removes a practice clip. Clips never enter game saves, public game backups, courtyard saves, cloud services or learning state. Load is explicit and produces no new practice callback. Demo produces no normal recording callback.

Three scoped commands ended 0, including 34 silent source/component/transaction tests and three in-memory component/host graphs. The actual canonical source check covers all 1,816 currently registered media rows and exact local file hashes, including 42 earlier M4A rows and the unchanged caUnderstood to mhUnderstood reuse. No new model row, alias or recording was generated. These are file/source checks, not actual microphone, media decoding or learner evidence.

The first test failure and two source-tool failures are retained with their output and hashes. All earlier owned handoffs, protected opening assets and owner records remain exact. Concurrent falconryJourney and worldSoundscapes edits are recorded separately. Nothing was applied to existing runtime, persistence, public assets or dist. No browser, microphone, recording, playback, game build, publication or spending occurred.

Use learnerVoiceIntegration.json for the two guarded, unapplied host changes and their application order. Private absolute-import candidates are source-proof inputs, not files to copy directly into production. Refresh guards only through a new explicit cohort when later model registries are applied. Actual Firefox/device permission, recording/replay, codec behavior, hidden/recovery, offline retention, quota and accessibility journeys remain pending, along with native, qualified, human and owner acceptance.
''')
owned = sorted(str(p.relative_to(ROOT)) for base in ['src/services', 'src/components/Opening', 'scripts', 'docs/complete-game'] for p in (ROOT / base).iterdir() if p.is_file() and p.name.startswith(('learnerVoice', 'LearnerVoice')))
manifest = 'docs/complete-game/learnerVoiceOwnedFiles.json'
if manifest not in owned: owned.append(manifest); owned.sort()
write(manifest, {'namespace': 'learnerVoice', 'frozen': True, 'sourceOnly': True, 'fileCount': len(owned), 'allowlist': owned,
                 'sha256': {p: sha(p) for p in owned if p != manifest}, 'selfHash': 'external hash, avoids recursive self-hash'})
inventory = '.local/learnerVoice/frozen-private-artifacts.json'
write(inventory, {'namespace': 'learnerVoice', 'frozen': True, 'files': {str(p.relative_to(ROOT)): sha(str(p.relative_to(ROOT))) for p in PRIVATE.rglob('*') if p.is_file() and str(p.relative_to(ROOT)) != inventory}})
print(json.dumps({'fileCount': len(owned), 'allowlistSHA256': sha(manifest), 'integrationSHA256': sha('docs/complete-game/learnerVoiceIntegration.json'),
                  'resourcesSHA256': sha('docs/complete-game/learnerVoiceResources.json'), 'privateInventorySHA256': sha(inventory)}))
