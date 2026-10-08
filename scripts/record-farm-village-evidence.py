"""Record a completed fresh disposable Farm Village driver, without copying player saves."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys

profile = sys.argv[1]
assert profile in ('beginner', 'letters', 'reader')
folder = Path('/tmp') / ('gogo-farm-village-' + profile)
files = {name: folder / (name + '.json') for name in ('taught-state', 'story-state', 'trial-state', 'result')}
taught, story, trial, result = (json.loads(files[name].read_text()) for name in files)
assert not result['errors'] and not result['actualLessonInspectionCheckpointResumed']
assert result['perfectTwentyWordTrialWithPartialReload'] and result['demoSkipsResetAndFailedArtPreserveAllNormalLocalAndIndexedDbBytes']
assert trial['opening']['facts']['farmVillagePassed'] and trial['opening']['trial'] is None
history = [entry for entry in trial['opening']['trialHistory'] if entry['district'] == 'farmVillage']
assert history[-1]['status'] == 'passed' and not history[-1]['missed']
source = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {FARM_VILLAGE_DISTRICT as d,FARM_VILLAGE_WORDS as w} from './src/data/oasis/farmVillageCurriculum.js';import {NATIVE_WORDS as n} from './src/data/oasis/roadCurriculum.js';console.log(JSON.stringify({bank:d.words,newDefinitions:Object.keys(w).length,nativeDefinitions:Object.keys(n).length}))"], text=True))
bank, mode = source['bank'], 'listen' if profile == 'beginner' else 'read'
assert len(bank) == len(set(bank)) == 20 and 'adah' in bank and 'adaa' not in bank
for word in bank:
    lesson = taught['opening']['words'][word]
    final = trial['opening']['words'][word]
    assert lesson['taughtAt'] and lesson['modalities'][mode]['assisted'] >= 1
    recall = final['modalities'][mode]
    assert recall['delayedRecallAt'] and recall['independent'] >= 2 and recall['lastKind'] == 'trial' and recall['lastCorrect']
farm = story['oasisJourney']['farmVillage']
assert farm['phase'] == 'reported' and len(farm['readings']) == len(farm['returns']) == 4 and farm['repetitions'] == 2
result.update(sourceCheckpoint=subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip(),
    wordBank={'newDefinitions': source['newDefinitions'], 'reusedWords': 20-source['newDefinitions'], 'toolId': 'adah', 'distinctNativeDefinitions': source['nativeDefinitions']},
    currentSharedToolBankJourney='fresh ' + profile + ' passed', driverExitCode=0,
    scope='One fresh disposable normal Firefox journey through twenty actual lessons, the physical routine, delayed recalls and perfect trial, backup/reload and storage/art recovery. Earlier campaign passes/pages/teaching are explicit fixtures; letter-aware/beginner use thirty earlier letter-recognition fixtures, reader uses none. Media ends and recall time are controlled. No human duration, speech or transfer outcome.',
    privateCheckpointHashes={name: hashlib.sha256(path.read_bytes()).hexdigest() for name, path in files.items()},
    canonicalStorySummary={'phase': farm['phase'], 'attempts': len(farm['attempts']), 'correct': sum(a['correct'] for a in farm['attempts']), 'writtenCorrect': sum(a['correct'] and a['mode'] == 'written' for a in farm['attempts']), 'repetitions': farm['repetitions'], **{key: farm[key] for key in ('sown', 'harvested', 'stocked', 'prepared', 'returns', 'readings', 'personal', 'discovery')}},
    normalEvidenceUsesDevelopmentHooks=True, optionalMicrophoneDenialExercised=False,
    publicBuildEvidenceSeparate='docs/complete-game/farm-village-build-evidence.json')
Path('docs/complete-game/farm-village-' + profile + '-evidence.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'profile': profile, 'actualBankLessonsRecallsAndTrial': len(bank), 'correctRoutineReplies': result['canonicalStorySummary']['correct']}))
