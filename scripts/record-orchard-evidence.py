"""Record a completed disposable Orchard journey without copying player saves."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys

profile = sys.argv[1]
assert profile in ('beginner', 'letters', 'reader')
folder = Path('/tmp') / ('gogo-orchard-' + profile)
files = {name: folder / (name + '.json') for name in ('taught-state', 'story-state', 'trial-state', 'result')}
taught, story, trial, result = (json.loads(files[name].read_text()) for name in files)
assert not result['errors'] and not result['actualLessonInspectionCheckpointResumed']
assert result['perfectTwentyWordTrialWithPartialReload']
assert result['demoSkipsResetAndFailedArtPreserveAllNormalLocalAndIndexedDbBytes']
assert result['actualEarlierCanalPassRetained']
assert trial['opening']['facts']['orchardPassed'] and trial['opening']['trial'] is None
history = [entry for entry in trial['opening']['trialHistory'] if entry['district'] == 'orchard']
assert history[-1]['status'] == 'passed' and not history[-1]['missed']
source = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {ORCHARD_DISTRICT as d,ORCHARD_WORDS as w} from './src/data/oasis/orchardCurriculum.js';import {NATIVE_WORDS as n} from './src/data/oasis/roadCurriculum.js';console.log(JSON.stringify({bank:d.words,newDefinitions:Object.keys(w).length,nativeDefinitions:Object.keys(n).length}))"], text=True))
bank, mode = source['bank'], 'listen' if profile == 'beginner' else 'read'
assert len(bank) == len(set(bank)) == 20
for word in bank:
    lesson, final = taught['opening']['words'][word], trial['opening']['words'][word]
    assert lesson['taughtAt'] and lesson['modalities'][mode]['assisted'] >= 1
    recall = final['modalities'][mode]
    assert recall['delayedRecallAt'] and recall['independent'] >= 2
    assert recall['lastKind'] == 'trial' and recall['lastCorrect']
orchard = story['oasisJourney']['orchard']
assert orchard['reported'] and len(orchard['readings']) == len(orchard['returns']) == 4
assert orchard['repetitions'] == 2 and orchard['delivered'] == ['store', 'kitchen']
assert orchard['carried'] is None and orchard['reports'] == ['store', 'kitchen']
assert orchard['allocations'] == [dict(id='store', lot='firm-apples', quantity=2), dict(id='kitchen', lot='sweet-grapes', quantity=3)]
assert story['oasisJourney']['water'] == taught['oasisJourney']['water']
assert story['oasisJourney']['farmVillage'] == taught['oasisJourney']['farmVillage']
assert sum(a['correct'] for a in orchard['attempts']) == 14
assert sum(a['correct'] and a['mode'] == 'written' for a in orchard['attempts']) == 2
result.update(
    sourceCheckpoint=subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip(), driverExitCode=0,
    wordBank={'newDefinitions': source['newDefinitions'], 'reusedWords': 20-source['newDefinitions'], 'distinctNativeDefinitions': source['nativeDefinitions']},
    scope='One fresh disposable Orchard journey inheriting the actual same-profile Canal pass: twenty actual lessons, two conserved sorting requests, delayed recalls and perfect trial, backup/reloads, return and storage/art recovery. Earlier campaign fixtures are retained from that Canal proof. Beginner/letter-aware retain earlier thirty letter-recognition fixtures; reader uses none. Media ends and recall time are controlled. No human duration, speech or transfer outcome.',
    privateCheckpointHashes={name: hashlib.sha256(path.read_bytes()).hexdigest() for name, path in files.items()},
    sourceHashes={name: hashlib.sha256(Path(name).read_bytes()).hexdigest() for name in (
        'scripts/verify-orchard.mjs', 'scripts/orchard-production-journey.mjs',
        'src/components/Opening/OrchardMoment.jsx', 'src/components/Opening/OpeningWorld.jsx',
        'src/game/scenes/OpeningScene.js', 'src/store/slices/oasisJourneySlice.js', 'src/store/slices/openingSlice.js',
        'src/store/slices/demoSlice.js', 'src/data/oasis/orchard.js', 'src/data/oasis/orchardCurriculum.js',
        'src/data/oasis/districtTrials.js', 'src/data/opening/placements.js', 'public/assets/opening/placements.json')},
    canonicalStorySummary={'attempts': len(orchard['attempts']), 'correct': sum(a['correct'] for a in orchard['attempts']),
        'writtenCorrect': sum(a['correct'] and a['mode'] == 'written' for a in orchard['attempts']),
        'remainingBasketStock': [1, 2, 1, 2], 'remainingPlusAllocated': 11,
        **{key: orchard[key] for key in ('phase', 'reported', 'repetitions', 'allocations', 'carried', 'delivered', 'reports', 'returns', 'readings', 'personal', 'discovery')}},
    normalEvidenceUsesDevelopmentHooks=True, optionalMicrophoneDenialExercised=False,
    publicBuildEvidenceSeparate='docs/complete-game/orchard-build-evidence.json')
Path('docs/complete-game/orchard-' + profile + '-evidence.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'profile': profile, 'actualLessonsRecallsAndTrial': len(bank), 'correctReplies': result['canonicalStorySummary']['correct']}))
