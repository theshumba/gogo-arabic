"""Record a completed disposable normal Workshop journey without player saves."""
import hashlib, json, subprocess, sys
from pathlib import Path

profile = sys.argv[1]
assert profile in ('reader', 'letters', 'beginner')
folder = Path('/tmp') / ('gogo-farm-workshops-' + profile)
files = {name: folder / (name + '.json') for name in ('taught-state', 'story-state', 'trial-state', 'result')}
taught, story, trial, result = (json.loads(p.read_text()) for p in files.values())
assert result['profile'] == profile and not result['errors']
assert not result['actualLessonInspectionCheckpointResumed'] and not result['actualReportedStoryCheckpointResumed']
assert result['perfectTwentyWordTrialWithPartialReload'] and result['actualEarlierAnimalCarePassRetained']
assert result['demoSkipsResetAndFailedArtPreserveAllNormalLocalAndIndexedDbBytes']
assert trial['opening']['facts']['farmWorkshopsPassed'] and trial['opening']['trial'] is None
history = [h for h in trial['opening']['trialHistory'] if h['district'] == 'farmWorkshops']
assert history[-1]['status'] == 'passed' and not history[-1]['missed']
source = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {FARM_WORKSHOPS_DISTRICT as d,FARM_WORKSHOPS_WORDS as w} from './src/data/oasis/farmWorkshopsCurriculum.js';import {NATIVE_WORDS as n} from './src/data/oasis/roadCurriculum.js';import {farmWorkshopsStock as stock,farmWorkshopsCargo as cargo,farmWorkshopsOutput as output} from './src/data/oasis/farmWorkshops.js';import fs from 'node:fs';const s=JSON.parse(fs.readFileSync(process.argv[1],'utf8')).oasisJourney.farmWorkshops;console.log(JSON.stringify({bank:d.words,newDefinitions:Object.keys(w).length,nativeDefinitions:Object.keys(n).length,stock:{mill:stock(s,'mill'),joinery:stock(s,'joinery')},cargo:cargo(s),outputs:[output(s,'mill'),output(s,'joinery')]}));", str(files['story-state'])], text=True))
bank = source['bank']
mode = 'listen' if profile == 'beginner' else 'read'
assert len(bank) == len(set(bank)) == 20
for id in bank:
 lesson, final = taught['opening']['words'][id], trial['opening']['words'][id]
 assert lesson['taughtAt'] and lesson['modalities'][mode]['assisted'] >= 1
 recall = final['modalities'][mode]
 assert recall['delayedRecallAt'] and recall['independent'] >= 2 and recall['lastKind'] == 'trial' and recall['lastCorrect']
s = story['oasisJourney']['farmWorkshops']
assert s['phase'] == 'reported' and s['reported'] and s['repetitions'] == 2
assert len(s['inspected']) == 6 and len(s['readings']) == len(s['returns']) == 4
for key in ('confirmed', 'reserved', 'collected', 'placed', 'produced', 'outputCollected', 'delivered', 'reports'):
 assert s[key] == ['mill', 'joinery']
assert s['progress'] == {'mill': 3, 'joinery': 3}
assert s['personal'] == 'joinery' and s['discovery']
assert len(s['attempts']) == 16 and sum(a['correct'] for a in s['attempts']) == 14
assert sum(a['correct'] and a['mode'] == 'written' for a in s['attempts']) == 2
assert source['stock']['mill'] == {'available': 1, 'atSource': 1, 'reserved': 0, 'atStation': 0, 'consumed': 1}
assert source['stock']['joinery'] == {'available': 2, 'atSource': 2, 'reserved': 0, 'atStation': 0, 'consumed': 2}
assert source['cargo'] is None and source['outputs'] == [None, None]
assert len(result['production']) == 2
for work in result['production']:
 assert work['partialProgress'] == 1 and work['finishedMinute'] - work['placedMinute'] == 3
for key in ('animalCare', 'orchard', 'water', 'farmVillage', 'campaign'):
 assert story['oasisJourney'][key] == taught['oasisJourney'][key]
for key in ('words', 'letters', 'trialHistory'):
 assert story['opening'][key] == taught['opening'][key]
prior = Path(result['earlierAnimalCareSource'])
assert json.loads(prior.read_text())['oasisJourney']['animalCare'] == trial['oasisJourney']['animalCare']
log = Path('/tmp') / ('gogo-workshops-' + profile + '.log')
hash_file = lambda p: hashlib.sha256(Path(p).read_bytes()).hexdigest()
source_files = ('scripts/verify-farm-workshops.mjs', 'scripts/farm-workshops-production-journey.mjs', 'scripts/opening-browser-helpers.mjs', 'src/components/Opening/FarmWorkshopsMoment.jsx', 'src/components/Opening/OpeningWorld.jsx', 'src/game/scenes/OpeningScene.js', 'src/game/systems/FarmWorkshopsWorkers.js', 'src/store/slices/oasisJourneySlice.js', 'src/store/slices/openingSlice.js', 'src/store/slices/demoSlice.js', 'src/data/oasis/farmWorkshops.js', 'src/data/oasis/farmWorkshopsCurriculum.js', 'src/data/oasis/farmWorkshopsCommands.js', 'src/data/oasis/farmWorkshopsWork.js', 'src/data/oasis/farmWorkshopsPlaces.js', 'src/data/oasis/animalCarePlaces.js', 'src/data/oasis/districtTrials.js', 'src/data/opening/placements.js', 'public/assets/opening/placements.json')
result.update(
 sourceCheckpoint=subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip(), driverExitCode=0,
 wordBank={'newDefinitions': source['newDefinitions'], 'unchangedReuses': 20-source['newDefinitions'], 'distinctNativeDefinitions': source['nativeDefinitions']},
 scope='One fresh disposable Workshop profile inheriting its actual same-profile Animal-care pass and third page: twenty actual lessons, two guarded finite production orders, delayed recalls and perfect trial, physical doors, backup/reloads, pasture return and storage/art recovery. Earlier campaign fixtures remain inherited from earlier proofs. Beginner/letter-aware retain earlier thirty letter-recognition fixtures; reader uses none. Normal media ends and recall time are controlled. Shared production clock advances in the actual world. No human duration, speech or unfamiliar transfer outcome.',
 privateCheckpointHashes={name: hash_file(p) for name, p in files.items()},
 inheritedActualAnimalCareCheckpointHash=hash_file(prior),
 driverLog={'file': str(log), 'sha256': hash_file(log)},
 sourceHashes={name: hash_file(name) for name in source_files},
 canonicalStorySummary={'attempts': len(s['attempts']), 'correct': 14, 'writtenCorrect': 2, 'finiteInputStock': source['stock'], 'heldCargo': None, 'uncollectedOutputs': [], **{k: s[k] for k in ('phase', 'inspected', 'confirmed', 'reserved', 'collected', 'placed', 'produced', 'outputCollected', 'delivered', 'reports', 'reported', 'progress', 'productionMinute', 'repetitions', 'readings', 'readingModels', 'returns', 'personal', 'discovery')}},
 normalEvidenceUsesDevelopmentHooks=True, optionalMicrophoneDenialExercised=False,
 publicBuildEvidenceSeparate='docs/complete-game/farm-workshops-build-evidence.json')
Path('docs/complete-game/farm-workshops-' + profile + '-evidence.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'profile': profile, 'actualLessonsRecallsAndTrial': len(bank), 'correctReplies': 14, 'remainingWheatParcels': 1, 'remainingPlanks': 2, 'productionReloads': 2}))
