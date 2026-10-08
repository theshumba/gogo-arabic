"""Record tested source groundwork, without claiming a played Harvest district."""
from pathlib import Path
import hashlib, json, re, subprocess

root = Path(__file__).resolve().parents[1]
sha = lambda p: hashlib.sha256(Path(p).read_bytes()).hexdigest()
test_log = Path('/tmp/gogo-harvest-groundwork-tests.log')
build_log = Path('/tmp/gogo-harvest-groundwork-build.log')
tests, build_text = test_log.read_text(), build_log.read_text()
assert re.search(r'Test Files\s+8 passed \(8\)', tests)
assert re.search(r'Tests\s+170 passed \(170\)', tests)
assert re.search(r'harvest.test.js \(22 tests\)', tests)
assert '✓ built in' in build_text
build = json.loads((root / 'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ')[:-1])
assert f"build {build['version']}" in build_text and len(build['files']) == 3903
baseline_path = Path('/tmp/gogo-harvest-before-work.json')
baseline = json.loads(baseline_path.read_text())
assert len(baseline) == 2804
assert all((root / name).is_file() and sha(root / name) == digest for name, digest in baseline.items())
migration_path = Path('/tmp/gogo-harvest-backup-migration.json')
migrations = json.loads(migration_path.read_text())
assert [p['profile'] for p in migrations] == ['reader', 'letters', 'beginner']
assert all(p['actualEarlierWorkshopPassRetained'] and p['earlierJourneyAndLearningUnchanged'] and p['publicBackupAddsOnlyMissingHarvestLeaf'] for p in migrations)
compiled = json.loads((root / 'public/assets/opening/placements.json').read_text())
assert (len(compiled['maps']), len(compiled['peopleRows']), len(compiled['assets'])) == (146, 130, 726)
assert len(json.loads((root / 'docs/stills-complete-opening/things.json').read_text())['screens']) == 803
counts = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';import models from './src/data/opening/audioModels.json' with {type:'json'};import {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';import {FARM_HARVEST_LINES} from './src/data/oasis/harvest.js';console.log(JSON.stringify({words:Object.keys(NATIVE_WORDS).length,models:Object.keys(models).length,trials:Object.keys(NATIVE_TRIALS).length,harvestModels:Object.keys(FARM_HARVEST_LINES).length}));"], cwd=root, text=True))
assert counts == {'words': 329, 'models': 765, 'trials': 26, 'harvestModels': 34}
files = ['src/data/oasis/harvest.js', 'src/data/oasis/harvestCurriculum.js', 'src/data/oasis/journey.js', 'src/store/slices/oasisJourneySlice.js', 'src/data/__tests__/harvest.test.js', 'docs/complete-game/harvest-content-draft.json', 'docs/complete-game/farm-harvest-next-addition.md', 'scripts/record-harvest-groundwork.py']
evidence = {
 'scope': 'Pure shared Harvest team-plan/curriculum groundwork, additive save defaults and actual earlier-profile public-backup migration. No new played district, worker movement, audio or lesson is claimed.',
 'sourceCheckpoint': subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=root, text=True).strip(),
 'checks': {'affected': 170, 'files': 8, 'harvestStory': 22, 'terminalHandle': 86192, 'exitCode': 0},
 'initialFailure': {'terminalHandle': 64777, 'exitCode': 1, 'passed': 21, 'failed': 1, 'reason': 'Future carrier attempts were accepted at the preceding field-ready phase because equal stage counts were used. Validation now uses full phase order.', 'privateLogSha256': sha('/tmp/gogo-harvest-groundwork-tests-first.log')},
 'build': {'base': 'GitHub Pages', 'version': build['version'], 'precacheFiles': len(build['files']), 'terminalHandle': 61790, 'exitCode': 0, 'browserJourneyOnThisBuild': False},
 'candidateNewDefinitions': 14, 'unchangedDistrictReuses': 6, 'plannedDistrictWords': 20,
 'regionalBankPlan': {'existingDistinctWords': 86, 'candidateAdditions': 14, 'unchangedContextualReuses': 20, 'plannedDistinctWords': 120, 'implementedMasterOrFourthPage': False},
 'originalFullyVowelledDevelopmentModels': 34,
 'sharedPlan': {'conversationRoles': ['coordinator', 'carrier', 'cook'], 'turnsBySpeaker': [7, 5, 5], 'canonicalCorrectTurnsInSourceExercise': 17, 'actualRepeatEventsInSourceExercise': 2, 'familiarWrittenRepliesInSourceExercise': 2},
 'finiteProduce': {'initialReadyPortions': 3, 'barnReserveAfterReport': 1, 'sharedMealAfterReport': 2, 'workerCargoAfterReport': None, 'allPartialStageLocationSums': 3},
 'separateCanonicalStages': ['inspection', 'planAgreement', 'threeRoleAssignments', 'growerGathering', 'carrierConversation', 'carrierCollection', 'barnPlacement', 'twoMealOneReserveAllocation', 'cookConversation', 'mealCollection', 'kitchenPlacement', 'twoSequentialPreparationSteps', 'serving', 'playerVerification', 'coordinatorReport'],
 'partialConversationsAssignmentsCargoAndPreparationRoundTrips': True,
 'wrongRoleOrderRoomItemQuantityAllocationAndDuplicateRecovery': True,
 'rawWritingAndRedundantMutableStockExcluded': True,
 'fourSupportedComparisonsAndRememberedReturns': True,
 'discoveryAndChangeablePersonalRole': True,
 'independentMonotonicDemoStagesWithoutLearningEvidence': True,
 'actualEarlierWorkshopProfileBackupMigrations': migrations,
 'fixtures': 'Pure source events declare their maps, roles, completed models, tokens, timestamps and sequential preparation. No physical position, reserved worker route, canonical world-clock preparation, actual model end or fresh Harvest lesson is exercised. Earlier campaign and letter fixtures remain inherited in the actual Workshop checkpoints.',
 'countsUnchanged': {'connectedPlaces': 146, 'castRows': 130, 'artEntries': 726, 'stills': 803, 'registeredDefinitions': 329, 'developmentModels': 765, 'districtTrials': 23, 'masterChallengesAndPages': 3},
 'allEarlierMediaAndStillsPreserved': {'files': len(baseline), 'privateBaselineSha256': sha(baseline_path)},
 'additiveLeaf': 'oasisJourney.harvest; older normal and demo imports default this missing leaf without replacing earlier records',
 'nativeWordsRegistered': False, 'newVoicesGenerated': False, 'newSceneDefinitions': False,
 'physicalCommandBoundary': False, 'actualWorkerWalking': False, 'savedWorkerPositions': False, 'canonicalClockPreparation': False,
 'normalForwardGateConnected': False, 'playerPanelsConnected': False, 'normalAndDemoHarvestFirefoxJourney': False, 'newStillsRendered': False,
 'fullRegression': 'pending', 'qualifiedNativeVoiceSceneHumanDurationTransferReview': 'pending', 'releaseReady': False,
 'sourceSha256': {name: sha(root / name) for name in files},
 'privateLogSha256': {'tests': sha(test_log), 'build': sha(build_log), 'actualProfileBackupMigrations': sha(migration_path)},
}
(root / 'docs/complete-game/harvest-groundwork-evidence.json').write_text(json.dumps(evidence, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'checks': 170, 'build': build['version'], 'canonicalTeamTurns': 17, 'newPlayedPlaces': 0}))
