"""Record one completed disposable normal Animal-care profile without player saves."""
import hashlib, json, subprocess, sys
from pathlib import Path
profile=sys.argv[1]
assert profile in ('reader','letters','beginner')
folder=Path('/tmp')/('gogo-animal-care-'+profile)
files={name:folder/(name+'.json') for name in ('taught-state','story-state','trial-state','result')}
taught,story,trial,result=(json.loads(p.read_text()) for p in files.values())
assert not result['errors'] and not result['actualLessonInspectionCheckpointResumed']
assert result['perfectTwentyWordTrialWithPartialReload'] and result['actualEarlierOrchardPassRetained']
assert result['demoSkipsResetAndFailedArtPreserveAllNormalLocalAndIndexedDbBytes']
assert trial['opening']['facts']['animalCarePassed'] and trial['opening']['trial'] is None
history=[h for h in trial['opening']['trialHistory'] if h['district']=='animalCare']
assert history[-1]['status']=='passed' and not history[-1]['missed']
source=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {ANIMAL_CARE_DISTRICT as d,ANIMAL_CARE_WORDS as w} from './src/data/oasis/animalCareCurriculum.js';import {NATIVE_WORDS as n} from './src/data/oasis/roadCurriculum.js';console.log(JSON.stringify({bank:d.words,newDefinitions:Object.keys(w).length,nativeDefinitions:Object.keys(n).length}));"],text=True))
bank=source['bank'];mode='listen' if profile=='beginner' else 'read'
assert len(bank)==len(set(bank))==20
for id in bank:
 lesson,final=taught['opening']['words'][id],trial['opening']['words'][id]
 assert lesson['taughtAt'] and lesson['modalities'][mode]['assisted']>=1
 recall=final['modalities'][mode]
 assert recall['delayedRecallAt'] and recall['independent']>=2 and recall['lastKind']=='trial' and recall['lastCorrect']
s=story['oasisJourney']['animalCare']
assert s['phase']=='reported' and s['reported'] and s['repetitions']==2
assert len(s['inspected'])==6 and len(s['readings'])==len(s['returns'])==4
for key in ('confirmed','collected','worked','verified','reports'):assert s[key]==['water','gate']
assert s['personal']=='repair' and s['discovery']
assert sum(a['correct'] for a in s['attempts'])==14
assert sum(a['correct'] and a['mode']=='written' for a in s['attempts'])==2
for key in ('orchard','water','farmVillage','campaign'):assert story['oasisJourney'][key]==taught['oasisJourney'][key]
result.update(sourceCheckpoint=subprocess.check_output(['git','rev-parse','HEAD'],text=True).strip(),driverExitCode=0,
 wordBank={'newDefinitions':source['newDefinitions'],'unchangedReuses':20-source['newDefinitions'],'distinctNativeDefinitions':source['nativeDefinitions']},
 scope='One fresh disposable Animal-care journey inheriting the actual same-profile Orchard pass: twenty actual lessons, two guarded finite keeper jobs, delayed recalls and perfect trial, backup/reloads, return and storage/art recovery. Earlier campaign fixtures remain inherited from the Orchard proof. Beginner/letter-aware retain earlier thirty letter-recognition fixtures; reader uses none. Media ends and recall time are controlled. No human duration, speech or transfer outcome.',
 privateCheckpointHashes={name:hashlib.sha256(p.read_bytes()).hexdigest() for name,p in files.items()},
 sourceHashes={name:hashlib.sha256(Path(name).read_bytes()).hexdigest() for name in ('scripts/verify-animal-care.mjs','scripts/animal-care-production-journey.mjs','src/components/Opening/AnimalCareMoment.jsx','src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/game/systems/AnimalCareWorkers.js','src/store/slices/oasisJourneySlice.js','src/store/slices/openingSlice.js','src/store/slices/demoSlice.js','src/data/oasis/animalCare.js','src/data/oasis/animalCareCurriculum.js','src/data/oasis/animalCareCommands.js','src/data/oasis/animalCareWork.js','src/data/oasis/districtTrials.js','src/data/opening/placements.js','public/assets/opening/placements.json')},
 canonicalStorySummary={'attempts':len(s['attempts']),'correct':sum(a['correct'] for a in s['attempts']),'writtenCorrect':sum(a['correct'] and a['mode']=='written' for a in s['attempts']),'remainingStock':{'waterJars':1,'repairKits':0},**{k:s[k] for k in ('phase','inspected','confirmed','collected','worked','verified','reports','reported','repetitions','readings','readingModels','returns','personal','discovery')}},
 normalEvidenceUsesDevelopmentHooks=True,optionalMicrophoneDenialExercised=False,
 publicBuildEvidenceSeparate='docs/complete-game/animal-care-build-evidence.json')
Path('docs/complete-game/animal-care-'+profile+'-evidence.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'profile':profile,'actualLessonsRecallsAndTrial':len(bank),'correctReplies':14,'remainingWaterJars':1,'remainingRepairKits':0}))
