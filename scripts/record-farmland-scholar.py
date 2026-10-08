"""Record terminal Farmland scholar proofs without copying disposable saves."""
import hashlib,json,subprocess,sys
from pathlib import Path

kind,log_path,handle=sys.argv[1:]
assert kind in ('public','reader','letters','beginner')
root=Path(__file__).resolve().parents[1]
sha=lambda path:hashlib.sha256(Path(path).read_bytes()).hexdigest()
log=Path(log_path)
folder=Path('/tmp')/('gogo-farmland-scholar-'+kind)
raw=Path('/tmp/gogo-farmland-scholar-build-evidence.json') if kind=='public' else folder/'result.json'
v=json.loads(raw.read_text())
assert json.loads(log.read_text().splitlines()[-1])==v
assert v['browser']=='Firefox' and v['errors']==[] and not v['releaseReady']
for name,digest in v['sourceHashes'].items():assert sha(root/name)==digest,name
v.update(sourceCheckpoint=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),driver={'terminalHandle':int(handle),'exitCode':0},driverLog={'path':log_path,'sha256':sha(log)},rawEvidenceSha256=sha(raw),recorderSha256=sha(__file__))
if kind=='public':
 assert v['publicControlsOnly'] and not v['developmentHooks'] and v['noNormalLearningLeafOrSave']
 assert v['fourthPageSkipAndRevealIndependentOfAllSixPassesAndLearning'] and v['scopedResetPreservesEarlierPagesHarvestStockAndChecks']
 before=json.loads(Path('/tmp/gogo-before-farmland-scholar-media.json').read_text())
 assert all(sha(root/name)==digest for name,digest in before.items())
 assert len(list((root/'docs/stills-complete-opening/png').glob('*.png')))==856
 assert v['buildVersion']=='33035c10cfbf'
 v.update(sourceScope={'places':152,'registeredDevelopmentDefinitions':343,'modelEntries':813,'castRows':137,'artEntries':778,'mainStills':856,'districtTrials':24,'masterChallengesAndPages':4,'newWordsClipsCastOrSceneGeometry':0},
  inspectedSourceViews={'separateConstructionBeforeAfterPhoneLaptopMonitor':6,'runtimeClosedPassedOwnedLaptop':3,'ownerApproval':False},
  earlierAudioStillsAndFullCastSheet={'checkedFiles':len(before),'byteIdentical':True,'baselineManifestSha256':sha('/tmp/gogo-before-farmland-scholar-media.json')},
  sourceChecks={'narrow':{'checks':74,'files':8,'terminalHandle':46147,'exitCode':0,'logSha256':sha('/tmp/gogo-farmland-scholar-final-tests.log')},'broad':{'checks':1798,'files':111,'terminalHandle':61656,'exitCode':0,'logSha256':sha('/tmp/gogo-farmland-scholar-broad-corrected-tests.log')}},
  build={'version':'33035c10cfbf','precacheFiles':4024,'terminalHandle':79539,'exitCode':0,'logSha256':sha('/tmp/gogo-farmland-scholar-final-build.log')},
  render={'stills':856,'terminalHandle':19938,'exitCode':0,'logSha256':sha('/tmp/gogo-farmland-scholar-final-stills.log')},
  scope='Akram and the fourth-page public demo controls, collection, reload and scoped reset in the existing seed library. The six-bank 120-word master uses existing definitions and recordings; no new world geometry or model audio. Human review and the complete regional story remain unfinished.',fullRegression='pending')
 for name in ('farm-scholar-closed','farm-scholar-passed','farm-scholar-page-owned'):
  assert (root/'docs/stills-complete-opening/png'/(name+'-laptop.png')).exists()
 image=Path('/tmp/gogo-farmland-scholar-public-phone.png')
 target=root/'docs/complete-game/farmland-scholar-public-phone.png';target.write_bytes(image.read_bytes())
 v['phoneImage']={'path':str(target.relative_to(root)),'sha256':sha(target),'inspected':True,'ownerApproval':False}
 v['normalProfiles']={profile:('recorded' if (root/'docs/complete-game'/('farmland-scholar-'+profile+'-evidence.json')).exists() else 'pending') for profile in ('reader','letters','beginner')}
 output='farmland-scholar-build-evidence.json'
else:
 assert v['profile']==kind and v['currentDelayedIndependentRecalls']==v['perfectTrialAnswers']==120
 assert v['freshDisposableProfile'] and v['publicBackupRestores73Answers'] and v['partialReloadAfter48']
 assert v['controlledModelEndsAndRecallClock'] and v['optionalMicrophone']=='configured denial, not invoked'
 checkpoints={name:folder/(name+'.json') for name in ('initial-state','recalled-state','partial-state','page-state')}
 initial,recalled,partial,page=(json.loads(path.read_text()) for path in checkpoints.values())
 prior_path=Path(v['actualEarlierHarvestCheckpoint']);prior=json.loads(prior_path.read_text())
 assert sha(prior_path)==v['actualEarlierHarvestCheckpointSha256']
 source=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {FARMLAND_WORLD_WORDS as words,FARMLAND_WORLD_FACTS as facts} from './src/data/oasis/farmlandWorldCurriculum.js';console.log(JSON.stringify({words,facts}));"],cwd=root,text=True))
 bank=source['words'];assert len(set(bank))==120
 mode='listen' if kind=='beginner' else 'read'
 assert initial['opening']['words']==prior['opening']['words']
 for id in bank:
  base=initial['opening']['words'][id]['modalities'][mode];recall=recalled['opening']['words'][id]['modalities'][mode];final=page['opening']['words'][id]['modalities'][mode]
  assert recall['independent']==base['independent']+1 and recall['delayedRecallAt']>base.get('lastIndependentAt',0)
  assert final['independent']==recall['independent']+1 and final['lastCorrect'] and final['lastKind']=='trial'
 for id,record in prior['opening']['words'].items():
  if id not in bank:assert page['opening']['words'][id]==record,id
 assert partial['opening']['trial']['index']==48 and partial['opening']['trial']['district']=='farmlandMaster'
 assert partial['opening']['trial']['missed']==[]
 assert page['opening']['facts']['farmlandMasterPassed'] and page['opening']['trial'] is None
 assert all(page['opening']['facts'][fact] for fact in source['facts'])
 history=page['opening']['trialHistory'];assert history[:-1]==prior['opening']['trialHistory'] and history[-1]['district']=='farmlandMaster' and history[-1]['status']=='passed' and not history[-1]['missed']
 assert page['opening']['letters']==prior['opening']['letters']
 assert page['oasisJourney']['campaign']['pages']==['oasis_village','ancient_library','desert_marketplace','farmland']
 assert page['oasisJourney']['campaign']['arrivals']==prior['oasisJourney']['campaign']['arrivals']
 for key,value in prior['oasisJourney'].items():
  if key!='campaign':assert page['oasisJourney'][key]==value,key
 image=folder/'fourth-page-phone.png';target=root/'docs/complete-game'/('farmland-scholar-'+kind+'-phone.png');target.write_bytes(image.read_bytes())
 v.update(scope='Fresh disposable normal Farmland scholar profile inherits its actual same-profile Harvest checkpoint and earlier campaign/letter fixtures. Current controls make 120 delayed recalls and a perfect 120-answer trial, restore at 48 and 73 answers, collect/reload/backup/read page four and physically return through Harvest to the Workshop. Normal model ends and recall time are controlled; no new lesson, real microphone use, native review or unfamiliar transfer outcome is claimed.',
  normalEvidenceUsesDevelopmentHooks=True,optionalMicrophoneDenialExercised=False,
  privateCheckpointHashes={name:sha(path) for name,path in checkpoints.items()},
  phoneImage={'path':str(target.relative_to(root)),'sha256':sha(target),'inspected':True,'ownerApproval':False},
  publicBuildEvidenceSeparate='docs/complete-game/farmland-scholar-build-evidence.json')
 output='farmland-scholar-'+kind+'-evidence.json'
(root/'docs/complete-game'/output).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'kind':kind,'output':output,'releaseReady':False}))
