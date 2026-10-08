"""Record a completed disposable Canal journey without copying player saves."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys

profile = sys.argv[1]
assert profile in ('beginner', 'letters', 'reader')
folder = Path('/tmp') / ('gogo-canal-junction-' + profile)
files = {name: folder / (name + '.json') for name in ('taught-state', 'story-state', 'trial-state', 'result')}
taught, story, trial, result = (json.loads(files[name].read_text()) for name in files)
assert not result['errors'] and not result['actualLessonInspectionCheckpointResumed']
assert result['perfectTwentyWordTrialWithPartialReload']
assert result['demoSkipsResetAndFailedArtPreserveAllNormalLocalAndIndexedDbBytes']
assert trial['opening']['facts']['canalPassed'] and trial['opening']['trial'] is None
history = [entry for entry in trial['opening']['trialHistory'] if entry['district'] == 'canal']
assert history[-1]['status'] == 'passed' and not history[-1]['missed']
source = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {CANAL_DISTRICT as d,CANAL_WORDS as w} from './src/data/oasis/canalJunctionCurriculum.js';import {NATIVE_WORDS as n} from './src/data/oasis/roadCurriculum.js';console.log(JSON.stringify({bank:d.words,newDefinitions:Object.keys(w).length,nativeDefinitions:Object.keys(n).length}))"], text=True))
bank, mode = source['bank'], 'listen' if profile == 'beginner' else 'read'
assert len(bank) == len(set(bank)) == 20
for word in bank:
    lesson, final = taught['opening']['words'][word], trial['opening']['words'][word]
    assert lesson['taughtAt'] and lesson['modalities'][mode]['assisted'] >= 1
    recall = final['modalities'][mode]
    assert recall['delayedRecallAt'] and recall['independent'] >= 2
    assert recall['lastKind'] == 'trial' and recall['lastCorrect']
water = story['oasisJourney']['water']
assert water['reported'] and len(water['readings']) == len(water['returns']) == 4
assert water['repetitions'] == 2 and water['delivered'] == ['garden', 'store']
assert len(water['operations']) == 5 and water['direction'] == water['open'] == 'right'
assert story['oasisJourney']['farmVillage'] == taught['oasisJourney']['farmVillage']
result.update(
    sourceCheckpoint=subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip(),
    driverExitCode=0,
    wordBank={'newDefinitions': source['newDefinitions'], 'reusedWords': 20-source['newDefinitions'], 'distinctNativeDefinitions': source['nativeDefinitions']},
    scope='One fresh disposable Canal journey inheriting the actual same-profile Farm Village pass: twenty actual lessons, two water routes, delayed recalls and perfect trial, backup/reloads, return and storage/art recovery. Earlier campaign fixtures are retained from that Farm proof. Beginner/letter-aware retain earlier thirty letter-recognition fixtures; reader uses none. Media ends and recall time are controlled. No human duration, speech or transfer outcome.',
    privateCheckpointHashes={name: hashlib.sha256(path.read_bytes()).hexdigest() for name, path in files.items()},
    sourceHashes={name: hashlib.sha256(Path(name).read_bytes()).hexdigest() for name in (
        'scripts/verify-canal.mjs', 'scripts/canal-production-journey.mjs',
        'src/components/Opening/CanalJunctionMoment.jsx',
        'src/store/slices/oasisJourneySlice.js', 'src/store/slices/openingSlice.js',
        'src/store/slices/demoSlice.js', 'src/data/oasis/canalJunction.js',
        'src/data/oasis/canalJunctionCurriculum.js', 'src/data/oasis/districtTrials.js',
        'src/data/opening/placements.js', 'public/assets/opening/placements.json')},
    canonicalStorySummary={
        'attempts': len(water['attempts']),
        'correct': sum(a['correct'] for a in water['attempts']),
        'writtenCorrect': sum(a['correct'] and a['mode'] == 'written' for a in water['attempts']),
        **{key: water[key] for key in ('phase', 'reported', 'repetitions', 'operations', 'direction', 'open', 'delivered', 'reports', 'returns', 'readings', 'personal', 'discovery')}},
    normalEvidenceUsesDevelopmentHooks=True,
    optionalMicrophoneDenialExercised=False,
    publicBuildEvidenceSeparate='docs/complete-game/canal-junction-build-evidence.json')
Path('docs/complete-game/canal-junction-' + profile + '-evidence.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'profile': profile, 'actualLessonsRecallsAndTrial': len(bank), 'correctReplies': result['canonicalStorySummary']['correct']}))
