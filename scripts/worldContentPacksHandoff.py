#!/usr/bin/env python3
"""Freeze only owned preparation files. No runtime, build, browser or acceptance mutation."""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PRIVATE = ROOT / '.local/worldContentPacks'
DOCS = ROOT / 'docs/complete-game'

def sha(path):
    return hashlib.sha256((ROOT / path).read_bytes()).hexdigest()

def read(path):
    return json.loads((ROOT / path).read_text())

def write(path, data):
    (ROOT / path).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')

checks = read('.local/worldContentPacks/check-tools.json')
assert len(checks) == 5 and all(r['actualExit'] == 0 for r in checks)
for receipt in checks:
    assert sha(receipt['output']) == receipt['sha256']
proof = read('.local/worldContentPacks/source-proof.json')
assert proof['registeredMaps'] == 231 and proof['registeredDistricts'] == 38
assert not proof['actualBrowser'] and not proof['actualOffline']
assert proof['frozenSeaOfInk46'] and proof['frozenCoastalBridge34']
assert 'Tests  20 passed (20)' in (PRIVATE / 'check-owned-tests.log').read_text()
before = read('.local/worldContentPacks/source-before.json')
guard_paths = [
    'src/game/scenes/OpeningScene.js', 'src/components/Opening/OpeningWorld.jsx',
    'src/main.jsx', 'src/data/opening/placements.js', 'src/services/openingAudio.js',
    'src/services/saveManager.js', 'src/services/swRegistration.js', 'public/sw.js',
    'scripts/generate-precache.mjs', 'vite.config.js',
    'src/data/oasis/nativePeopleAtlas.js', 'src/data/oasis/nativePeopleAtlasBaseline.json',
    'public/assets/opening/people.png', 'src/services/api.js',
]
guards = {p: sha(p) for p in guard_paths}
for p, h in guards.items():
    assert h == before[p], p
for name, count in [('seaOfInk', 46), ('coastalPlayerIntegration', 34)]:
    path = f'docs/complete-game/{name}OwnedFiles.json'
    frozen = read(path)
    assert len(frozen['allowlist']) == count
    assert sha(path) == before[path]
    for p, h in frozen['sha256'].items():
        assert sha(p) == h, p
candidates = read('.local/worldContentPacks/candidates.json')
for r in candidates['receipts']:
    assert sha(r['original']) == r['originalSHA256']
    assert sha(r['candidate']) == r['candidateSHA256']
sample = read('.local/worldContentPacks/manifest.json')['manifest']
for asset in sample['assets']:
    assert sha('public/' + asset['path']) == asset['sha256']
    assert (ROOT / 'public' / asset['path']).stat().st_size == asset['bytes']
shell = read('.local/worldContentPacks/shell.json')
for asset in shell['files']:
    assert sha('dist/' + asset['path']) == asset['sha256']

order = [
    'Wait for root to close actual browser cohorts; retain their original bytes/results and this historical guarded source snapshot.',
    'Recheck every shared guard. If source changes, create an explicit new delta and regenerate source manifests and private candidates without rewriting old receipts.',
    'Keep root nativePeopleAtlas and full original frame rows. Select registered map pictures, projected dynamic/held/support/teaching pictures and exact canonical teaching models; reject missing paths, duplicate model IDs and changed SHA bytes.',
    'Connect the guided download screen and public account-free backup/restore callbacks before Phaser scene.start; pass the gate explicitly in scene data. Check actual normal guards before and after loading; keep demo isolation.',
    'Apply the guarded OpeningScene semantic delta, retaining the exact original enter body, geometry, pose/save logic and native frame addressing. Pin the old scene until verified new textures are ready.',
    'Bundle the module worker with the matching verified shell/source cohort. Replace the eager BUILD.files install through an explicit precache-generator/Vite delta; retain the exact existing review queue/message tail and cloud configuration.',
    'Retain the old usable shell and legacy caches. Adopt only selected SHA-verified legacy bytes. Make waiting updates explicit after complete verification; cancel or retry unfinished changes without replacing active downloads.',
    'Run root-owned actual silent Firefox integration, offline/reload/update/quota/cancel/resume/save restoration and device checks. Keep native, qualified, player and owner acceptance pending until actually observed.',
]
write('docs/complete-game/worldContentPacksIntegration.json', {
    'schema': 1, 'status': 'frozen-unapplied-source-preparation', 'automaticallyApplied': False,
    'sharedWrites': 0, 'productionWrites': 0, 'builds': 0, 'actualBrowser': False,
    'guards': guards, 'candidatesReceipt': '.local/worldContentPacks/candidates.json',
    'candidatesReceiptSHA256': sha('.local/worldContentPacks/candidates.json'),
    'requiredHostBindings': candidates['requiredHostBindings'], 'applicationOrder': order,
    'legacyCaches': 'Retained read-only, outside the new managed bound. No global deletion or automatic migration.',
    'scopeLimits': ['Current app content definitions remain statically imported in compiled JavaScript.',
                    'Existing compiled HTML references remote Google Fonts. Local shell fonts are included, but actual offline typography remains unaccepted.',
                    'Web Locks are required for safe cross-document downloads; absence rejects changes and preserves active content.',
                    'A source-cohort change requires the matching shell, not mixing previous pictures with new scene code.',
                    'Existing cloud setup is untouched and is not verified as a working service.'],
    'actualPlayerAcceptance': False, 'actualOfflineAcceptance': False, 'performanceMeasured': False,
})
doc_paths = [
    'node_modules/phaser/package.json', 'node_modules/phaser/src/textures/TextureManager.js',
    'node_modules/phaser/src/loader/LoaderPlugin.js', 'node_modules/vite/package.json',
    'node_modules/vite/README.md', 'node_modules/react/package.json', 'node_modules/react/README.md',
    'node_modules/react/cjs/react.development.js', 'node_modules/fake-indexeddb/package.json',
    'node_modules/fake-indexeddb/README.md', 'node_modules/fake-indexeddb/build/esm/FDBFactory.js',
]
failed = [p for p in ['tests-first.log', 'tests-second.log', 'tests-final.log', 'tests-final-second.log', 'format.log'] if (PRIVATE / p).exists()]
write('docs/complete-game/worldContentPacksResources.json', {
    'schema': 1, 'installedPrimaryResources': {p: sha(p) for p in doc_paths},
    'networkCalls': 0, 'paidCalls': 0, 'voiceGeneration': 0, 'playback': 0, 'browserLaunches': 0,
    'actualToolReceipts': checks, 'ownedTestsPassed': 20,
    'registeredSource': {'groups': 38, 'maps': 231, 'spriteBindings': 13482, 'nativeFrameBindings': 3648},
    'sourceProof': '.local/worldContentPacks/source-proof.json', 'sourceProofSHA256': sha('.local/worldContentPacks/source-proof.json'),
    'concurrentDeltas': proof['sharedDeltas'],
    'retainedFailureLogs': {'.local/worldContentPacks/' + p: sha('.local/worldContentPacks/' + p) for p in failed},
    'failureMeaning': {'tests-first.log': 'Fake timers blocked fake-indexeddb; manually stopped, actual exit 130.',
                      'tests-second.log': 'Undefined shell signal reference; actual failure retained and source corrected.',
                      'tests-final.log': 'Invalid test JSX brace; actual failure retained and corrected.',
                      'tests-final-second.log': 'Fresh backup timestamp compared across separate calls; actual failure retained, exact captured real backup bytes now tested.',
                      'format.log': 'Formatter rejected the invalid test JSX; retained.'},
    'sampleSelectedPack': {'district': sample['district'], 'assets': len(sample['assets']), 'bytes': sample['bytes'], 'models': [m['id'] for m in sample['models']]},
    'readOnlyCurrentShell': {'files': len(shell['files']), 'bytes': shell['bytes'], 'version': shell['version'], 'actualGameBuild': False},
    'bounds': {'contentBytes': 192 * 1024 * 1024, 'contentFiles': 4096, 'packs': 64,
               'perPackBytes': 64 * 1024 * 1024, 'perPackFiles': 512, 'perFileBytes': 16 * 1024 * 1024,
               'shellCohorts': 3, 'perShellBytes': 32 * 1024 * 1024, 'perShellFiles': 256,
               'legacyCachesCounted': False},
    'actualEvidenceLimits': {'browser': False, 'CacheStorage': False, 'offline': False, 'hardware': False,
                            'performance': False, 'nativeReview': False, 'qualifiedReview': False,
                            'humanLearning': False, 'ownerAcceptance': False, 'cloudService': False},
})
(DOCS / 'worldContentPacksHandoff.md').write_text('''The frozen addition prepares a guided download for the current district and selected canonical teaching models. It preserves picture meanings, the full original native cast atlas and scene geometry. Nothing is registered or applied to the shared game.

Verified file bytes persist in a separate IndexedDB store. One transaction commits verified data and progress; an active edition changes only after every file is complete. Pause, resume, retry and explicit cancellation keep the old complete edition. Web Locks coordinate concurrent documents. Bounded managed storage and explicit unused-pack removal preserve saves and unrelated legacy caches.

The loader selects actual current-map, dynamic, supported, held and teaching pictures. It stages decoded textures before scene entry, pins the previous scene and rejects stale gates, unknown pictures and wrong source cohorts. The prepared model player resolves only a real media ended event; no actual playback occurred here. Existing account-free public backup bytes and restore interfaces are reused.

All five scoped commands ended 0, including 20 source/component/cache-transaction fixture tests. Actual registered-byte checks cover 38 source groups, 231 maps, 13,482 sprite bindings and 3,648 native frame bindings. These counts are source coverage, not accepted journeys. Sea of Ink 46 and Coastal bridge 34 remain byte exact. Concurrent root/other-agent deltas remain explicit in the resource receipt.

The read-only compiled shell currently contains 217 selected JavaScript, CSS and font files, 13,824,487 bytes. Its current static content imports remain. The Arrival sample contains 40 picture/audio assets, 369,956 bytes and two selected canonical models. These are measured file inventories, not performance improvements. Existing remote Google Font references remain an offline typography gap. Legacy caches stay outside the new managed bound.

Earlier failed test and formatter logs are retained. Real Firefox, service worker, offline, interruption, quota, device, performance, native, qualified, player and owner acceptance remain pending. Existing cloud configuration is unchanged and has no new service proof. No browser, playback, build, shared application, publication or spending occurred.

Use worldContentPacksIntegration.json for exact source guards and incremental application order. The private scene candidate uses absolute imports for source-only compilation; apply its semantic delta through root integration, never copy it directly into production. worldContentPacksOwnedFiles.json pins the exact owned allowlist; the private artifact inventory retains all source snapshots, candidates, logs and tool receipts.
''')
owned = sorted(str(p.relative_to(ROOT)) for base in ['src/services', 'src/components/Opening', 'scripts', 'docs/complete-game'] for p in (ROOT / base).iterdir() if p.is_file() and p.name.startswith(('worldContentPacks', 'WorldContentPacks')))
manifest_path = 'docs/complete-game/worldContentPacksOwnedFiles.json'
if manifest_path not in owned:
    owned.append(manifest_path)
owned.sort()
assert len(owned) == 24, (len(owned), owned)
write(manifest_path, {'schema': 1, 'status': 'frozen-preparation', 'count': len(owned), 'files': owned,
                      'sha256': {p: sha(p) for p in owned if p != manifest_path},
                      'selfHash': 'Reported externally to avoid a circular hash.',
                      'sharedWrites': 0, 'productionWrites': 0, 'actualBrowser': False})
private_manifest = '.local/worldContentPacks/frozen-private-artifacts.json'
private_files = sorted(str(p.relative_to(ROOT)) for p in PRIVATE.rglob('*') if p.is_file() and str(p.relative_to(ROOT)) != private_manifest)
write(private_manifest, {'schema': 1, 'files': private_files, 'sha256': {p: sha(p) for p in private_files}, 'selfHash': 'Reported externally.'})
print(json.dumps({'actualExit': 0, 'ownedFiles': len(owned), 'ownedManifestSHA256': sha(manifest_path),
                  'integrationSHA256': sha('docs/complete-game/worldContentPacksIntegration.json'),
                  'resourcesSHA256': sha('docs/complete-game/worldContentPacksResources.json'),
                  'privateInventorySHA256': sha(private_manifest), 'ownedTestsPassed': 20,
                  'scopedCommandsActualExit0': 5, 'actualBrowser': False, 'sharedWrites': 0}))
