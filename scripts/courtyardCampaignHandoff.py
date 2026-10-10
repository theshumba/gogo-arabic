#!/usr/bin/env python3
"""Freeze only courtyardCampaign preparation; no shared application or acceptance claim."""
import hashlib
import json
from pathlib import Path
R = Path(__file__).resolve().parents[1]
P = R / '.local/courtyardCampaign'
D = R / 'docs/complete-game'
def sha(p): return hashlib.sha256((R / p).read_bytes()).hexdigest()
def read(p): return json.loads((R / p).read_text())
def write(p, value): (R / p).write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')
checks = read('.local/courtyardCampaign/check-tools.json')
assert len(checks) == 3 and all(c['actualExit'] == 0 for c in checks)
for c in checks: assert sha(c['output']) == c['sha256']
assert 'Tests  34 passed (34)' in (P / 'check-tests.log').read_text()
proof = read('.local/courtyardCampaign/source-proof.json')
assert len(proof['graphs']) == 7 and proof['sourceAssets'] == 45
assert proof['ownerVerdictsUnchanged'] and not proof['actualBrowser'] and proof['sharedWrites'] == 0
before = read('.local/courtyardCampaign/source-before.json')
guard_paths = ['src/game/living/main.js', 'src/game/living/persistence.js', 'src/game/living/simulation.js',
 'src/game/living/navigation.js', 'src/game/living/CourtyardScene.js', 'courtyard.html',
 'public/assets/living-world/world.json', 'public/assets/living-world/words.json',
 'src/store/store.js', 'src/store/loadSave.js', 'src/store/demoGuard.js', 'src/store/slices/oasisLifeSlice.js',
 'src/components/Opening/OpeningWorld.jsx', 'src/components/Opening/OasisImport.jsx',
 'src/components/SaveLoad/SaveLoadMenu.jsx', 'src/data/oasis/life.js', 'src/data/oasis/save.js',
 'src/services/saveManager.js', 'src/services/applySave.js', 'src/services/playMode.js',
 'src/game/scenes/OpeningScene.js', 'src/data/opening/placements.js', 'vite.config.js']
guards = {p: sha(p) for p in guard_paths}
for p,h in guards.items(): assert h == before[p],p
for namespace in ['worldContentPacks','seaOfInk','coastalPlayerIntegration']:
 path = f'docs/complete-game/{namespace}OwnedFiles.json'
 m = read(path)
 assert sha(path) == before[path],path
 for p,h in m['sha256'].items(): assert sha(p) == h,p
candidates = read('.local/courtyardCampaign/candidates.json')
assert len(candidates['replacements']) == 4
for c in candidates['replacements']:
 assert sha(c['original']) == c['originalSHA256']
 assert sha(c['candidate']) == c['candidateSHA256']
write('docs/complete-game/courtyardCampaignIntegration.json', {
 'schema':1,'status':'frozen-unapplied-source-preparation','sharedWrites':0,'productionWrites':0,
 'builds':0,'actualBrowser':False,'guards':guards,
 'candidates':'.local/courtyardCampaign/candidates.json','candidatesSHA256':sha('.local/courtyardCampaign/candidates.json'),
 'applicationOrder':[
  'Wait for current real journeys to finish. Retain their original source, asset and played-parent cohorts; do not infer new acceptance from this package.',
  'Check every exact shared guard and all frozen handoffs. A changed guard requires an explicit retained delta and new candidate/source receipts.',
  'Apply the store candidate semantic delta: mode-scoped courtyardCampaign leaf, persistence whitelist, outer courtyard wrapper around withLoadSave, and the unreadable-byte-preserving storage guard. Keep actual demoGuard and normal opening evidence unchanged.',
  'Apply the saveManager validation delta before returning migrated backups. Actual applySave continues receiving decoded slice data, using the existing atomic save/load and scoped persistence. Old saves without the new leaf get a fresh empty leaf, never the prior loaded courtyard visit.',
  'Apply the SaveLoadMenu recovery embed with the same storage-guard instance. Unreadable root bytes remain unwritable until explicitly exported and a valid same-mode backup is selected; keep the original courtyard source separate.',
  'Replace both OpeningWorld OasisImport embeds with the native CourtyardCampaignPlayer and remove the two old direct undo buttons. Capture the actual OpeningScene instance through a stable ref and callback. Route only to the existing backlanes workyard and the captured prior place after genuine access checks.',
  'Retain OpeningScene geometry, original courtyard renderer/save keys, original standalone normal/demo routes, all original assets and owner review bytes. The event adapter waits for the real native OPENING_READY emitted after drawing and savePosition, and checks reservations and saved pose.',
  'Run actual silent Firefox normal/demo import/export, partial reload, rejected/corrupt/oversized/conflicting files, route recovery and public save restoration after integration. Native/qualified/learner/owner judgements remain separate.'],
 'originalStorageKeys':{'normal':'gogo-living-courtyard-v1','demo':'gogo-demo:gogo-living-courtyard-v1'},
 'newPersistentLeaf':'courtyardCampaign','newSaveGrants':False,
 'migrationMeaning':'Explicit physical stock/work-history copy to the already connected workyard. No campaign facts, trial passes, pages, FSRS, teaching, independent recall or speech are awarded.',
 'legacyEvidence':'The actual standalone renderer has audio.noAudio:true. Its water_1 and bread_1 heard flags remain legacy-label-exposed provenance only; they map to canonical maa and khubz without becoming actual hearing.',
 'nativeRoutes':['backlanes','captured prior actual place'],
 'limits':['Private candidates use absolute imports for source checks. Apply their semantic deltas, never copy them directly.',
  'Host actual safe-arrival and storage/download behaviour require real Firefox proof. Current tests inject explicit events and memory storage.',
  'Preserved original courtyard visuals remain owner-rejected; this package neither redraws nor reverses that verdict.',
  'The copied raw history is bounded to 100,000 UTF-8 bytes; public campaign backup and persistence boundaries are bounded to 4 MiB.',
  'The one previous connected workyard is retained, rebased on explicit undo without time-away production. No wall-clock reward or spoken competence is inferred.'],
 'actualPlayerAcceptance':False,'actualOwnerAcceptance':False,'releaseReady':False})
resources = [
 'docs/COMPLETE-GAME-EXECUTION-PROMPT.md','AGENTS.md','docs/GAME-QUALITY-AND-HIRING.md',
 'docs/handoffs/2026-10-01-courtyard-quality-correction.md','docs/handoffs/2026-10-01-living-courtyard.md',
 'docs/complete-game/oasis-work-evidence.json','docs/complete-game/oasis-work-normal-evidence.json',
 'docs/asset-catalogue/README.md','scripts/asset-library/licences.json',
 'node_modules/react/README.md','node_modules/react-redux/src/hooks/useStore.ts',
 'node_modules/@reduxjs/toolkit/README.md','node_modules/redux-persist/lib/persistReducer.js',
 'node_modules/redux-persist/lib/createMigrate.js','node_modules/phaser/src/core/Game.js',
 'node_modules/phaser/src/scene/Systems.js','node_modules/vite/README.md','node_modules/esbuild/lib/main.d.ts']
ledger = [
 {'feature':'Physical copy and no windfall undo','sources':['src/game/living/simulation.js','src/data/oasis/life.js','src/data/oasis/save.js'],'meaning':'Reuse the existing bounded work and history; no duplicate renderer or authored production task.'},
 {'feature':'Normal/demo isolation','sources':['src/services/playMode.js','src/store/slices/demoSlice.js','src/store/demoGuard.js'],'meaning':'Use actual separate demo opening/profile and source key; no demo changes to normal learning.'},
 {'feature':'Public recovery and strict saved leaf','sources':['src/services/saveManager.js','src/services/applySave.js','src/store/loadSave.js','node_modules/redux-persist/lib/persistReducer.js'],'meaning':'Exact public backup string, actual applySave data interface and original-byte storage protection.'},
 {'feature':'Native entry and return','sources':['src/game/scenes/OpeningScene.js','src/data/opening/placements.js','src/utils/eventBus.js'],'meaning':'Actual safe scene event and reserved square checks; original placements and frame addressing remain unchanged.'},
 {'feature':'Evidence separation','sources':['src/game/living/main.js','public/assets/living-world/words.json','src/data/opening/learning.js'],'meaning':'NoAudio renderer label exposures reuse canonical forms only; no heard/taught/assisted/independent/spoken upgrade.'},
 {'feature':'Visual preservation','sources':['docs/GAME-QUALITY-AND-HIRING.md','docs/review-tool/data/taste.md','docs/review-tool/data/fix-list.md'],'meaning':'Keep the rejection, original pixel assets and owner records; no art or ownership verdict changes.'}]
write('docs/complete-game/courtyardCampaignResources.json', {
 'schema':1,'ledger':ledger,'resourceSHA256':{p:sha(p) for p in resources},
 'installedVersions':{n:read('node_modules/'+n+'/package.json')['version'] for n in ['react','react-redux','@reduxjs/toolkit','redux-persist','phaser','vite','esbuild','vitest']},
 'actualToolReceipts':checks,'ownedTestsPassed':34,'privateCombinedSourceGraphs':proof['graphs'],
 'retainedFailures':{'tests-first.log':{'actualExit':1,'reason':'Canonical null backup assertion and fake-timer UI waits; corrected test conditions, source warnings removed.'},
  'source-first-failure.log':{'actualExit':1,'reason':'A private combined candidate imported the still-unapplied original storage export; exact candidate graph resolution now consumes the four private candidates together.'}},
 'failureSHA256':{'.local/courtyardCampaign/'+p:sha('.local/courtyardCampaign/'+p) for p in ['tests-first.log','source-first-failure.log','check-first-failed-tools.json']},
 'sourceProofSHA256':sha('.local/courtyardCampaign/source-proof.json'),
 'concurrentDeltas':proof['concurrentDeltas'],'originalCourtyardAssetFiles':45,
 'newAssets':0,'newWords':0,'newVoices':0,'networkCalls':0,'paidCalls':0,'browserLaunches':0,
 'actualPlayback':False,'microphone':False,'builds':0,'sharedWrites':0,'commits':0,'publication':False,
 'evidenceLimits':'All new journeys, safe arrivals, clock values, import files and storage interactions are explicit source fixtures. Existing referenced browser records were read, not rerun. No player, native, qualified, learner, hardware or owner acceptance follows.'})
(D / 'courtyardCampaignHandoff.md').write_text('''The frozen addition strengthens the existing deliberate courtyard-to-workyard integration. It creates no second bakery or renderer. The standalone courtyard, its normal and demo save keys, original placements and 45 assets remain unchanged. Its owner visual rejection remains in force.

The guided preview copies physical stock and work history only after an explicit choice. Exact schemas, UTF-8 byte limits, supply/history consistency, source-byte comparison and campaign revision checks reject corrupt, oversized, wrong-mode, duplicate and conflicting records. The original is read only; original export preserves its exact bytes. Mode-labelled copy exports cannot cross into the other mode. One prior connected workyard remains available for restoration without time-away production.

The standalone renderer disables audio. Its legacy heard flags therefore survive only as label exposure, mapping water_1 and bread_1 to canonical maa and khubz. The copy awards no facts, trials, manuscript pages, taught words, mastery, independent recall or speech. All three profiles retain their existing practice and evidence. Demo uses the actual separate demo opening/profile and guard, preserving normal learning.

A native visit remembers the actual previous place and pose, enters existing backlanes after the real opening prerequisite, and returns through the native scene interface. The adapter listens to the existing safe-arrival event after drawing and savePosition, checks saved pose and worker reservations, and retains pending returns across reload. Failed routes do not fabricate arrival. Event and scene tests remain explicit fixtures.

Public campaign backups retain the actual codec and applySave data interface. Older backups receive a fresh empty courtyard leaf rather than the previous game's visit. The persisted-storage guard preserves unreadable campaign bytes against automatic initial-state writes. Recovery requires an explicit export and validated same-mode replacement. The existing original courtyard record remains untouched through all these operations.

Three scoped commands ended 0, with 34 tests and seven private combined source graphs. WorldContentPacks24, SeaOfInk46 and CoastalPlayerIntegration34 stay hash exact. Four concurrent continuing-life changes retain their original and current hashes. Initial failed tests and the rejected private graph remain in the evidence inventory.

The four guarded private shared candidates and incremental application order are in courtyardCampaignIntegration.json. Apply semantic deltas only after root closes the live source cohort and rechecks guards. Actual Firefox imports, public downloads, offline storage, reload/error recovery, moving play, native/qualified language review and owner acceptance remain pending. No browser, recording, playback, build, shared source/art application, commit or publication occurred. Exact owned hashes are in courtyardCampaignOwnedFiles.json.
''')
manifest='docs/complete-game/courtyardCampaignOwnedFiles.json'
owned=sorted(str(p.relative_to(R)) for base in ['src/services','src/components/Opening','scripts','docs/complete-game'] for p in (R/base).iterdir() if p.is_file() and p.name.startswith(('courtyardCampaign','CourtyardCampaign')))
if manifest not in owned: owned.append(manifest)
owned.sort();assert len(owned)==22,(len(owned),owned)
write(manifest,{'namespace':'courtyardCampaign','frozen':True,'sourceOnly':True,'fileCount':len(owned),'allowlist':owned,'sha256':{p:sha(p) for p in owned if p!=manifest},'selfHash':'Reported externally to avoid a circular hash.','sharedWrites':0,'actualPlayerAcceptance':False,'releaseReady':False})
private='.local/courtyardCampaign/frozen-private-artifacts.json'
files=sorted(str(p.relative_to(R)) for p in P.rglob('*') if p.is_file() and str(p.relative_to(R))!=private)
write(private,{'files':files,'sha256':{p:sha(p) for p in files},'selfHash':'Reported externally.','historicalArtifacts':'The old RecoveryHost fragment is retained historical preparation, not the final four-candidate graph.'})
print(json.dumps({'actualExit':0,'ownedFiles':len(owned),'ownedManifestSHA256':sha(manifest),'integrationSHA256':sha('docs/complete-game/courtyardCampaignIntegration.json'),'resourcesSHA256':sha('docs/complete-game/courtyardCampaignResources.json'),'privateInventorySHA256':sha(private),'ownedTestsPassed':34,'scopedActualExit0':3,'actualBrowser':False,'sharedWrites':0}))
