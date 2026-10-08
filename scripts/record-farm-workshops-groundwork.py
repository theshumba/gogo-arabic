"""Public source checkpoint only. Raw saves, dictionary records and logs stay private."""
from pathlib import Path
import hashlib
import json
import re

root = Path(__file__).resolve().parents[1]
def sha(path):
    return hashlib.sha256((root / path).read_bytes()).hexdigest()

log = Path('/tmp/gogo-farm-workshops-groundwork-tests-final.log')
build_log = Path('/tmp/gogo-farm-workshops-groundwork-build.log')
tests = log.read_text()
assert re.search(r'Test Files\s+7 passed \(7\)', tests)
assert re.search(r'Tests\s+128 passed \(128\)', tests)
assert re.search(r'farmWorkshops.test.js \(20 tests\)', tests)
assert '✓ built in' in build_log.read_text()
first = (root / 'dist/sw.js').read_text().splitlines()[0]
build = json.loads(first.removeprefix('self.__GOGO_BUILD__ = ')[:-1])
assert f"build {build['version']}" in build_log.read_text()
files = [
    'src/data/oasis/farmWorkshops.js',
    'src/data/oasis/farmWorkshopsCurriculum.js',
    'src/data/oasis/journey.js',
    'src/data/__tests__/farmWorkshops.test.js',
    'docs/complete-game/farm-workshops-content-draft.json',
    'docs/complete-game/farm-workshops-preparation-evidence.json',
]
evidence = {
    'scope': 'Pure Workshop story/curriculum groundwork and additive save validation only, no played Workshop district',
    'checks': {'affected': 128, 'files': 7, 'workshopStory': 20, 'terminalHandle': 4001, 'exitCode': 0},
    'build': {'base': 'GitHub Pages', 'version': build['version'], 'precacheFiles': len(build['files']), 'terminalHandle': 91777, 'exitCode': 0, 'browserJourneyOnThisBuild': False},
    'newCandidateDefinitions': 10, 'unchangedReuses': 10, 'districtWords': 20,
    'originalFullyVowelledModels': 26,
    'finiteInputs': {'mill': {'initialWheatParcels': 2, 'consumed': 1, 'remaining': 1}, 'joinery': {'initialPlanks': 4, 'consumed': 2, 'remaining': 2}},
    'singleOutputs': ['flour-parcel', 'empty-seed-tray'],
    'separateCanonicalStages': ['agreement', 'reservation', 'inputCollection', 'inputCarrying', 'supportedPlacement', 'threeSequentialProductionBeats', 'visibleOutput', 'outputCollection', 'outputCarrying', 'matchingDelivery', 'report'],
    'partialDialogInputProductionOutputRoundTrips': True,
    'wrongMaterialQuantitySourceOrderWorkplaceDestinationAndDuplicatesPreserveStock': True,
    'rawWritingAndRedundantStockExcludedFromCanonicalSave': True,
    'fourSupportedBeforeAfterComparisons': True,
    'fourReturnsDiscoveryAndChangeableWorkNote': True,
    'independentMonotonicDemoEventsWithoutLearningEvidence': True,
    'additiveLeaf': 'oasisJourney.farmWorkshops, missing earlier leaves default only this record',
    'registeredWordsUnchanged': 319, 'developmentModelsUnchanged': 729, 'connectedPlacesUnchanged': 140,
    'castRowsUnchanged': 124, 'artEntriesUnchanged': 679, 'stillsUnchanged': 743,
    'nativeWordsRegistered': False, 'voicesGenerated': False, 'newSceneDefinitions': False,
    'guardedPlayerCommands': False, 'nativeMakerWalkingAndArrivalEvidence': False,
    'normalForwardGateConnected': False, 'playerPanelsConnected': False,
    'normalAndDemoFirefoxJourney': False, 'newStillsRendered': False,
    'fullRegression': 'pending', 'qualifiedNativeVoiceSceneHumanDurationTransferReview': 'pending',
    'releaseReady': False,
    'sourceSha256': {path: sha(path) for path in files},
    'privateTestLogSha256': hashlib.sha256(log.read_bytes()).hexdigest(),
    'privateBuildLogSha256': hashlib.sha256(build_log.read_bytes()).hexdigest(),
}
(root / 'docs/complete-game/farm-workshops-groundwork-evidence.json').write_text(json.dumps(evidence, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'checks': 128, 'build': build['version'], 'newPlayedPlaces': 0}))
