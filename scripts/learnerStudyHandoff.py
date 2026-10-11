#!/usr/bin/env python3
"""Freeze only the new study namespace and retained private preparation."""
import json
import hashlib
from pathlib import Path
R=Path(__file__).resolve().parents[1]
P=R/'.local/learnerStudy'
D=R/'docs/complete-game'
def sha(p):return hashlib.sha256((R/p).read_bytes()).hexdigest()
def read(p):return json.loads((R/p).read_text())
def write(p,v):(R/p).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
checks=read('.local/learnerStudy/check-tools.json')
assert len(checks)==3 and all(c['actualExit']==0 and sha(c['output'])==c['sha256'] for c in checks)
assert '39 passed (39)' in (R/checks[1]['output']).read_text()
proof=read('.local/learnerStudy/source-proof.json')
assert len(proof['authoredTrialIDs'])==43 and proof['registeredMaps']==231
candidates=read('.local/learnerStudy/candidates.json')
assert len(candidates['replacements'])==5 and len(proof['graphs'])==6
for c in candidates['replacements']:
 assert sha(c['original'])==c['originalSHA256'] and sha(c['candidate'])==c['candidateSHA256'] and not c['applied']
for p,h in {**proof['sourcePins'],**proof['instrumentationPins']}.items():assert sha(p)==h
before=read('.local/learnerStudy/before-pins.json')
assert all(sha(p)==h for p,h in before['prior'].items())
protected={p:h for p,h in before['pins'].items() if p.startswith(('public/assets/opening/','docs/review-tool/data/','docs/reference-library/data/'))}
assert all(sha(p)==h for p,h in protected.items())
write('docs/complete-game/learnerStudyIntegration.json',{
 'namespace':'learnerStudy','frozen':True,'sourceOnly':True,'applied':False,'cohortSHA256':proof['cohortSHA256'],
 'sourceGuards':proof['sourcePins'],'instrumentationGuards':proof['instrumentationPins'],'replacements':candidates['replacements'],
 'normalDatabase':'learnerStudy-v1-normal','demoDatabase':'learnerStudy-v1-demo','gameSaveMigration':'none',
 'learnerVoicePrerequisite':{'manifest':'docs/complete-game/learnerVoiceOwnedFiles.json','sha256':sha('docs/complete-game/learnerVoiceOwnedFiles.json'),'originalFilesPreserved':True,'recordingAndReplayNotDuplicated':True},
 'applicationOrder':[
  'Retain the old source cohort, owner/media pins, all existing saves and both failed proof logs. Add only the exact new study allowlist.',
  'Match the five original host hashes and actual registered 43-trial/231-map source cohort. Preserve the current GameplayStats, devicePerformance, world clock and all normal/demo/FSRS data.',
  'Append the read-only study middleware and optional panel after rehydration. Capture starts only by explicit opt-in; development/known automation remains labelled separately.',
  'Apply the guarded OpeningWorld reading/tools context and legacy WorldScene entry/shutdown context, preserving every original scene placement and counter.',
  'Compose the guarded applySave interruption with the separately frozen LearnerVoice interruption. Stop before replacing a save; routine persistence flush remains active. Never count imported progress as newly played.',
  'Prove the composed source cohort explicitly after application. Keep older study cohorts and failures. Actual Firefox/device, interrupted storage, human study, teacher qualification and player acceptance remain pending.'
 ],
 'noNewLearningOrStoryEvidence':True,'noAutomaticHumanOutcome':True,'actualAcceptance':False,
 'measurementLimits':[
  'Visible play/reading intervals are observations, not verified attention or comprehension. Long visible gaps and very long unacknowledged reading stay uncertain.',
  'Monotonic time never spans document reloads. Closed or interrupted sessions are separate; no automatic wall-clock away duration or cross-document total is invented.',
  'First observed perfect authored pass is distinct from repeated variation and existing-save repeats. Missing start is explicit; old pass history alone is not an observed complete journey.',
  'Teacher labels are separately user-supplied claims, with qualification/identity unverified and no CEFR or global speaking outcome. Empty/pending is the default.',
  'Participant source is declared, not human identity verification. Known webdriver automation and development override that declaration.',
  'Capture observes the actual canonical opening word evidence categories. It copies no raw answer, recording, personal game profile, world-clock or FSRS card.'
 ]})
resources=['docs/COMPLETE-GAME-EXECUTION-PROMPT.md','docs/complete-game/progress.md','docs/complete-game/coverage.json',
 'src/services/devicePerformance.js','src/game/systems/GameplayStats.js','src/game/systems/TimeSystem.js','src/store/slices/statsSlice.js','src/store/slices/timeSlice.js','src/data/oasis/life.js',
 'src/services/playMode.js','src/services/applySave.js','src/store/loadSave.js','src/data/opening/learning.js','src/data/opening/trialHistory.js','src/data/oasis/districtTrials.js',
 'src/data/opening/placements.js','src/data/oasis/coastalArrivalPlaces.js','src/components/Opening/CoastalArrivalConnectedMoment.jsx','src/components/Opening/LearnerVoiceConnected.jsx','src/services/learnerVoiceBoundary.js',
 'node_modules/react/README.md','node_modules/react/cjs/react.development.js','node_modules/react-redux/src/hooks/useStore.ts','node_modules/redux/src/applyMiddleware.ts','node_modules/fake-indexeddb/README.md','node_modules/fake-indexeddb/build/esm/FDBFactory.js','node_modules/phaser/src/scene/Systems.js','node_modules/esbuild/lib/main.d.ts']
write('docs/complete-game/learnerStudyResources.json',{
 'namespace':'learnerStudy','sourceOnly':True,'resourceSHA256':{p:sha(p)for p in resources},
 'featureResources':{
  'elapsedClock':'actual GameplayStats Date.now/minute counters remain untouched; separate performance.now document clock excludes uncertain gaps',
  'simulationIsolation':'actual TimeSystem/timeSlice/life world-clock interfaces, never converted into study elapsed time',
  'canonicalEvidence':'actual opening learning and trial history, exact NATIVE_TRIALS and registered placements, unchanged heard/taught/assisted/independent/delayed/recorded distinctions',
  'learnerVoice':'frozen LearnerVoice18 interfaces retained, no duplicate microphone, recording, replay or media storage',
  'modeAndSave':'actual playMode and applySave/loadSave routes, separate per-mode study stores and old-save completion baselines',
  'storageAndFramework':'installed React/React Redux/Redux/fake-indexeddb/Phaser source docs; real source APIs exercised with explicitly silent fixtures',
 },
 'actualToolReceipts':checks,'ownedTestsPassed':39,'sourceGraphs':proof['graphs'],'sourceProofSHA256':sha('.local/learnerStudy/source-proof.json'),
 'sourceCohortSHA256':proof['cohortSHA256'],'registeredSource':{'trials':43,'maps':231},
 'protectedEarlierOwnedFiles':len(before['prior']),'protectedOpeningMediaOwnerFiles':len(protected),'concurrentSourceDeltas':proof['deltas'],
 'bounds':{'savedSessionsPerMode':64,'savedBytesPerMode':2097152,'sessionBytes':65536,'eventsPerSession':256,'outcomesPerSession':128,'teacherClaimsPerSession':12,'maxSessionMs':43200000,'heartbeatMs':5000,'uncertainVisibleGapMs':30000,'awayIdleMs':300000,'readingAcknowledgementMs':900000,'automaticStoredSessionEvictions':0},
 'retainedFailures':[
  {'path':'.local/learnerStudy/final-source.log','sha256':sha('.local/learnerStudy/final-source.log'),'actualExit':1,'output':'AssertionError [ERR_ASSERTION]: coastalArrival','cause':'Generic current NATIVE_TRIAL_MOMENTS omits Arrival. Corrected with the actual registered Arrival cast/placement teacher map, without modifying that registry.'},
  {'path':'.local/learnerStudy/corrected-source.log','sha256':sha('.local/learnerStudy/corrected-source.log'),'actualExit':1,'output':'Could not resolve /assets/backgrounds/pixel-fishes.gif','cause':'Source compiler needed the real Vite-style public path resolver. Corrected by verifying existing bytes and retaining its unchanged absolute URL. No asset or game build changed.'}
 ],
 'publicSourceReferences':proof['publicReferences'],'actualBrowser':False,'actualMicrophone':False,'actualPlayback':False,'actualDevicePerformance':False,'actualLearnerStudy':False,'actualHumanAssessment':False,'actualNativeQualifiedOwnerAcceptance':False,
 'networkCalls':0,'paidCalls':0,'sharedWrites':0,'gameBuilds':0,'cloudConfigurationChanges':0,
 'retainedSourceFixturesAreNotLearners':True})
(D/'learnerStudyHandoff.md').write_text('''The frozen addition prepares one optional local study panel, separate from game statistics and saves. Existing GameplayStats, devicePerformance and world-clock counters remain unchanged. Opt-in capture uses monotonic document intervals, keeping play, visible reading, explicit pause, hidden, away and uncertain intervals separate. Date.now is calendar metadata only; FSRS dates and world minutes are never converted into play duration.

Reading is retained without ordinary inactivity taps. Long visible scheduler gaps and more than fifteen minutes of unacknowledged reading are uncertain. The player can acknowledge reading, pause, stop, export or erase through explicit controls. Cancelling a pending opt-in prevents later capture. Known automation and development override a participant declaration. A declaration does not verify human identity or attention. Separate sessions and source cohorts must not be summed as a single verified learner, especially across overlapping documents.

The source observer preserves actual word evidence categories and observes perfect authored trial transitions. Existing saved completions form an excluded baseline. First observed outcomes, repeat variations and existing-save repeats remain distinct. An observed idle-to-story start is retained; missing starts are explicit. Imported or rehydrated saves stop capture instead of manufacturing journeys. Routine persistence flush does not interrupt study. No story, mastery, FSRS, speaking, CEFR or native-review evidence is granted.

Teacher new-prompt and later-retention fields stay empty by default. Only an explicitly supplied human-teacher claim can fill them in participant-declared normal capture. The record labels qualification and identity unverified and creates no global spoken outcome. Study data contains no audio, raw game answers, player names or saved game slices. Teacher text is optional; the panel asks the contributor to omit names.

Normal and demo each have a separate bounded study database: 64 sessions and 2 MiB, up to 64 KiB per session. Event and repeated-outcome loss counts are explicit. No stored session is silently evicted. An explicit Erase affects only this mode’s study and increments a generation so stale writes cannot restore erased records. Export remains account-free and marks an unsaved current snapshot when storage fails. Originals and LearnerVoice18 remain intact.

Three scoped commands ended 0, with 39 owned source/component/transaction tests. Six private graphs compile in memory, covering five guarded host candidates. The real registered source contains 43 authored trial IDs and 231 registered place sources. The source and study instrumentation have exact cohort pins. Two failed source proofs are retained: Arrival’s teacher moment is absent from the generic registry, and the source compiler initially lacked a public CSS asset resolver. Both were corrected without shared application or asset changes.

The five shared candidates remain unapplied. Use learnerStudyIntegration.json for exact guards and incremental application; compose its save boundary explicitly with LearnerVoice’s separate frozen proposal. Private absolute imports are source-proof inputs, not production files to copy verbatim. Actual Firefox, device/offline storage, interrupted final flushing, accessibility, human learner study, qualified assessment, native and owner acceptance remain pending. No browser, microphone, playback, game build, shared/public/dist write, publication or spending occurred.
''')
owned=sorted(str(p.relative_to(R))for base in ['src/services','src/components/Opening','scripts','docs/complete-game']for p in(R/base).iterdir()if p.is_file()and p.name.startswith(('learnerStudy','LearnerStudy')))
manifest='docs/complete-game/learnerStudyOwnedFiles.json'
if manifest not in owned:owned.append(manifest);owned.sort()
write(manifest,{'namespace':'learnerStudy','frozen':True,'sourceOnly':True,'fileCount':len(owned),'allowlist':owned,'sha256':{p:sha(p)for p in owned if p!=manifest},'selfHash':'external, avoids recursive self-hash'})
inventory='.local/learnerStudy/frozen-private-artifacts.json'
write(inventory,{'namespace':'learnerStudy','frozen':True,'files':{str(p.relative_to(R)):sha(str(p.relative_to(R)))for p in P.rglob('*')if p.is_file()and str(p.relative_to(R))!=inventory}})
print(json.dumps({'fileCount':len(owned),'allowlistSHA256':sha(manifest),'integrationSHA256':sha('docs/complete-game/learnerStudyIntegration.json'),'resourcesSHA256':sha('docs/complete-game/learnerStudyResources.json'),'privateInventorySHA256':sha(inventory)}))
