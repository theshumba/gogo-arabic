"""Record one terminal normal Harvest journey, excluding disposable player saves."""
import hashlib,json,subprocess,sys
from pathlib import Path

profile,log_path,handle=sys.argv[1:]
assert profile in ('reader','letters','beginner')
root=Path(__file__).resolve().parents[1]
folder=Path('/tmp')/('gogo-harvest-'+profile)
files={name:folder/(name+'.json') for name in ('taught-state','story-state','trial-state','result')}
taught,story,trial,result=(json.loads(p.read_text()) for p in files.values())
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
assert result['profile']==profile and result['errors']==[]
assert not result['actualLessonInspectionCheckpointResumed'] and not result['actualReportedStoryCheckpointResumed']
assert result['perfectTwentyWordTrialWithPartialReload'] and result['actualEarlierWorkshopPassRetained']
assert result['demoSkipsResetAndFailedArtPreserveAllNormalLocalAndIndexedDbBytes']
assert result['optionalMicrophone']=='configured denial, not invoked'
for name,digest in result['sourceHashes'].items():assert sha(root/name)==digest,name
source=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {FARM_HARVEST_DISTRICT as d,FARM_HARVEST_WORDS as w} from './src/data/oasis/harvestCurriculum.js';import {harvestStock} from './src/data/oasis/harvest.js';import fs from 'node:fs';const s=JSON.parse(fs.readFileSync(process.argv[1])).oasisJourney.harvest;console.log(JSON.stringify({bank:d.words,newDefinitions:Object.keys(w).length,stock:harvestStock(s)}));",str(files['story-state'])],cwd=root,text=True))
bank=source['bank'];assert len(bank)==len(set(bank))==20
mode='listen' if profile=='beginner' else 'read'
for id in bank:
 lesson=taught['opening']['words'][id];recall=trial['opening']['words'][id]['modalities'][mode]
 assert lesson['taughtAt'] and lesson['modalities'][mode]['assisted']>=1
 assert recall['delayedRecallAt'] and recall['independent']>=2 and recall['lastKind']=='trial' and recall['lastCorrect']
assert trial['opening']['facts']['harvestPassed'] and trial['opening']['trial'] is None
history=[h for h in trial['opening']['trialHistory'] if h['district']=='harvest']
assert history[-1]['status']=='passed' and history[-1]['missed']==[]
s=story['oasisJourney']['harvest']
assert s['phase']=='reported' and s['reported'] and s['repetitions']==2
assert len(s['inspected'])==6 and len(s['readings'])==len(s['returns'])==4
assert len(s['attempts'])==20 and sum(a['correct'] for a in s['attempts'])==17
assert sum(a['correct'] and a['mode']=='written' for a in s['attempts'])==2
assert s['prepareProgress']==2 and s['personal']=='prepare' and s['discovery']
assert source['stock']['barnReserve']==1 and source['stock']['sharedMeal']==2 and sum(source['stock'].values())==3
assert len(result['production'])==1
work=result['production'][0];assert work['partialMinute']==work['placedMinute']+1 and work['finishedMinute']==work['partialMinute']+1
assert len(result['restores'])==5 and len(result['turns'])==17
for key in ('words','letters','trialHistory'):assert story['opening'][key]==taught['opening'][key]
prior_path=Path(result['earlierWorkshopSource']);prior=json.loads(prior_path.read_text())
for key,value in prior['oasisJourney'].items():
 if key!='harvest':assert trial['oasisJourney'][key]==value,key
phone_images=[{'id':p['id'],'privateImageSha256':sha(p['path'])} for p in result.pop('shots')]
result.update(
 sourceCheckpoint=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 driver={'terminalHandle':int(handle),'exitCode':0},
 scope='One fresh disposable normal Harvest profile retains its actual same-profile Workshop pass and third page, with twenty lesson visits, delayed recalls, the shared work and perfect trial. Earlier campaign/letter fixtures are inherited. Normal model ends and recall time are controlled; actual native worker walking and world-clock preparation are retained. Public real-audio proof is separate. No human language, scene, duration, speech or unfamiliar transfer outcome.',
 wordBank={'words':20,'newDefinitions':14,'unchangedReuses':6},
 canonicalStorySummary={'phase':s['phase'],'attempts':20,'correctReplies':17,'familiarWrittenReplies':2,'stock':source['stock'],**{k:s[k] for k in ('inspected','assignments','prepareProgress','preparationMinute','repetitions','readings','returns','personal','discovery')}},
 privateCheckpointHashes={name:sha(p) for name,p in files.items()},
 inheritedActualWorkshopCheckpointSha256=sha(prior_path),
 driverLog={'path':log_path,'sha256':sha(log_path)},
 phoneImageHashes=phone_images,
 normalEvidenceUsesDevelopmentHooks=True,optionalMicrophoneDenialExercised=False,
 publicBuildEvidenceSeparate='docs/complete-game/harvest-build-evidence.json',
 recorderSha256=sha(__file__),releaseReady=False)
(root/'docs/complete-game'/('harvest-'+profile+'-evidence.json')).write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'profile':profile,'lessonsRecallsAndTrial':20,'correctReplies':17,'sharedMeal':2,'barnReserve':1,'normalModelEnds':'controlled','releaseReady':False}))
