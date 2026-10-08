"""Record actual source-controller work separately from player and language evidence."""
from pathlib import Path
import hashlib,json,re,subprocess

root=Path(__file__).resolve().parents[1]
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
baseline_path=Path('/tmp/gogo-harvest-before-worker-work.json')
baseline=json.loads(baseline_path.read_text())
assert len(baseline)==2906
changed=[name for name,digest in baseline.items() if sha(root/name)!=digest]
assert changed==['public/assets/opening/CREDITS.txt'],changed
prior_stills=[name for name in baseline if name.startswith('docs/stills-complete-opening/png/')]
assert len(prior_stills)==847
compiled=json.loads((root/'public/assets/opening/placements.json').read_text())
assert (len(compiled['maps']),len(compiled['assets']),len(compiled['peopleRows']))==(152,778,137)
screens=json.loads((root/'docs/stills-complete-opening/things.json').read_text())['screens']
assert len(screens)==853
recipes=json.loads((root/'docs/complete-game/harvest-worker-still-recipes.json').read_text())
new_stills=[root/'docs/stills-complete-opening/png'/f'{id}-laptop.png' for id in recipes]
assert len(new_stills)==6 and all(str(p.relative_to(root)) not in baseline for p in new_stills)
test_path=Path('/tmp/gogo-harvest-worker-tests.log');tests=test_path.read_text()
assert re.search(r'Test Files\s+13 passed \(13\)',tests) and re.search(r'Tests\s+205 passed \(205\)',tests)
assert 'harvestCommands.test.js (10 tests)' in tests and 'OpeningScene.harvest.test.js (5 tests)' in tests
build_path=Path('/tmp/gogo-harvest-worker-build.log');build_text=build_path.read_text()
build=json.loads((root/'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ')[:-1])
assert build['version']=='0a8e505fcc92' and len(build['files'])==3961 and '✓ built in' in build_text and f"build {build['version']}" in build_text
stills_path=Path('/tmp/gogo-harvest-worker-stills.log')
assert 'Rendered 853 opening stills' in stills_path.read_text()
proof_path=Path('/tmp/gogo-harvest-worker-exercise.json');proof=json.loads(proof_path.read_text())
assert len(proof['walks'])==9 and sum(w['ticks']>0 for w in proof['walks'])==7
assert proof['correctReplies']==17 and proof['familiarWritesBeforeCurrentHelp']==2 and proof['repetitions']==2
assert proof['partialCarrierJsonRestores']==2 and proof['partialPreparationJsonRestore'] and proof['timePausedHoldsWork']
assert proof['stock']['barnReserve']==1 and proof['stock']['sharedMeal']==2 and sum(proof['stock'].values())==3
assert proof['earlierJourneysWordsFactsUnchanged'] and proof['cargo'] is None
backup_path=Path('/tmp/gogo-harvest-worker-backup-migrations.json');backup=json.loads(backup_path.read_text())
assert backup['successfulRoundTrips']==12 and backup['invalidImportsRejected']==3 and len(backup['profiles'])==3
counts=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';import models from './src/data/opening/audioModels.json' with {type:'json'};import {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';console.log(JSON.stringify({words:Object.keys(NATIVE_WORDS).length,models:Object.keys(models).length,trials:Object.keys(NATIVE_TRIALS).length}));"],cwd=root,text=True))
assert counts=={'words':329,'models':765,'trials':26}
source=['src/data/oasis/harvest.js','src/data/oasis/harvestWork.js','src/data/oasis/harvestCommands.js','src/data/oasis/harvestPlaces.js','src/data/opening/placements.js','src/game/systems/HarvestWorkers.js','src/game/scenes/OpeningScene.js','src/store/slices/oasisJourneySlice.js','src/data/__tests__/harvestCommands.test.js','src/game/scenes/__tests__/OpeningScene.harvest.test.js','docs/stills/opening.py','docs/complete-game/harvest-worker-still-recipes.json','scripts/build-opening.mjs','scripts/exercise-harvest-work.mjs','scripts/exercise-harvest-backups.mjs','scripts/record-harvest-work.py']
evidence={
 'scope':proof['scope'],
 'sourceCheckpoint':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 'checks':{'affected':205,'files':13,'newCommandChecks':10,'newSceneRenderingPauseChecks':5,'terminalHandle':27530,'exitCode':0},
 'build':{'base':'GitHub Pages','version':build['version'],'precacheFiles':3961,'terminalHandle':33846,'exitCode':0,'browserJourneyOnThisBuild':False},
 'stills':{'total':853,'newActualSavedSquareViews':6,'prior847ImagesByteIdentical':True,'terminalHandle':22003,'exitCode':0,'visuallyInspectedFinalImages':{p.name:sha(p) for p in new_stills}},
 'controllerExercise':{**proof,'terminalHandle':8723,'exitCode':0,'arrivalExercises':9,'nonzeroTrackedWalks':7,'alreadyReachedArrivals':2},
 'publicBackupExercise':{**backup,'exitCode':0},
 'initialCaptureFailure':{'exitCode':1,'message':'AssertionError: true !== false at capture line36, caller line69','cause':'Proposed still camera square crossed library frontage; worker collision checks passed. Capture selection now uses clear off-portal squares.','rawLogRetained':False},
 'counts':{'sourcePlaces':152,'earlierPlayerConnectedPlaces':146,'castRows':137,'artEntries':778,'registeredDefinitions':329,'registeredDevelopmentModels':765,'districtTrials':23,'masterChallengesAndPages':3},
 'priorMediaPreserved':{'baselineFiles':2906,'unchangedFiles':2905,'expectedCreditChange':changed,'whole137RowSheetByteIdentical':True,'privateBaselineSha256':sha(baseline_path)},
 'actualWorkerWalking':True,'savedWorkerPositions':True,'physicalCommandBoundary':True,'canonicalClockPreparation':True,'openingSceneRenderingConnected':True,
 'nativeWordsRegistered':False,'newVoicesGenerated':False,'normalForwardGateConnected':False,'playerPanelsConnected':False,'newTrialConnected':False,'newScholarOrFourthPage':False,'normalAndDemoHarvestFirefoxJourney':False,
 'humanLanguageVoiceSceneLearnerDurationDeviceControllerTransferReview':'pending','fullRegression':'pending','releaseReady':False,
 'sourceSha256':{name:sha(root/name) for name in source},
 'privateLogSha256':{'tests':sha(test_path),'build':sha(build_path),'stills':sha(stills_path),'controller':sha(proof_path),'controllerLog':sha('/tmp/gogo-harvest-worker-exercise.log'),'backups':sha(backup_path),'backupLog':sha('/tmp/gogo-harvest-worker-backups.log')},
}
(root/'docs/complete-game/harvest-work-evidence.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'checks':205,'arrivalExercises':9,'nonzeroTrackedWalks':7,'build':build['version'],'stills':853,'backupRoundTrips':12,'releaseReady':False}))
