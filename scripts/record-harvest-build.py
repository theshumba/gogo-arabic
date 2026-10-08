"""Record the terminal public Firefox journey separately from historical source work."""
from pathlib import Path
import hashlib,json,re,shutil,subprocess

root=Path(__file__).resolve().parents[1]
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
raw_path=Path('/tmp/gogo-harvest-build-evidence.json')
raw=json.loads(raw_path.read_text())
assert raw['browser']=='Firefox' and raw['publicControlsOnly'] and not raw['developmentHooks']
assert raw['errors']==[] and raw['allOpeningResponsesSuccessful'] and raw['openingResponses']==7191
assert len(raw['turns'])==17 and len(raw['restores'])==5
assert len(raw['allNewClipsDecodeAndEnd'])==48
assert all(c['duration']>0 and c['ended'] for c in raw['allNewClipsDecodeAndEnd'])
assert raw['stock']['barnReserve']==1 and raw['stock']['sharedMeal']==2 and sum(raw['stock'].values())==3
assert raw['production']==[{'placedMinute':450,'partialMinute':451,'finishedMinute':452}]
assert raw['normalProfiles']=='pending' and not raw['releaseReady']
for name,digest in raw['sourceHashes'].items():assert sha(root/name)==digest,name
build=json.loads((root/'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ')[:-1])
assert build['version']==raw['buildVersion']=='84d3a8d08e5a' and len(build['files'])==4024
checks=Path('/tmp/gogo-harvest-coordinator-tests.log')
assert re.search(r'Test Files\s+4 passed \(4\)',checks.read_text()) and re.search(r'Tests\s+49 passed \(49\)',checks.read_text())
assert '✓ built in' in Path('/tmp/gogo-harvest-coordinator-build.log').read_text()
assert 'Rendered 853 opening stills' in Path('/tmp/gogo-harvest-coordinator-stills.log').read_text()
assert len(json.loads((root/'docs/stills-complete-opening/things.json').read_text())['screens'])==853
changed=subprocess.check_output(['git','diff','HEAD','--name-only','--','public/assets/opening','docs/stills-complete-opening'],cwd=root,text=True)
assert changed=='',changed
shots=[]
for shot in raw.pop('shots'):
 target=root/'docs/complete-game/harvest-public-phone'/Path(shot['path']).name
 target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(shot['path'],target)
 shots.append({'id':shot['id'],'path':str(target.relative_to(root)),'sha256':sha(target),'inspected':True,'ownerApproval':False})
evidence={
 'scope':'Public demo controls in a disposable phone-sized Firefox context with actual muted model ends, saved worker routes and shared-clock preparation. Normal learning, optional speech and all human review remain unproved.',
 'sourceCheckpoint':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 **raw,
 'publicFirefox':{'terminalHandle':71099,'exitCode':0},
 'checks':{'affected':49,'files':4,'terminalHandle':30781,'exitCode':0},
 'build':{'version':build['version'],'precacheFiles':4024,'terminalHandle':50222,'exitCode':0},
 'stills':{'total':853,'new':0,'allPriorImagesAndOpeningMediaByteIdenticalToSourceCheckpoint':True,'terminalHandle':96094,'exitCode':0},
 'phoneImages':shots,
 'corrections':['Season cards now have their own complete models; each cooperation comparison states its question.','Initial public journey exposed Fathi controls accepting only the table vicinity. The same guarded controls now accept actual adjacency to Fathi; distant, blocked and untaught commands remain refused.'],
 'firstPublicRun':{'terminalHandle':84872,'exitCode':1,'failure':'Plan start beside Fathi was refused; subsequent plan-table inspection control was absent.'},
 'freshNormalProfiles':{'reader':'pending','letters':'pending','beginner':'pending'},
 'nativeHumanRecordings':False,'qualifiedLanguageVoiceOwnerSceneLearnerDurationDeviceControllerTransferReview':'pending','fullRegression':'pending',
 'recorderSha256':sha(__file__),
 'privateLogSha256':{name:sha(path) for name,path in {'initialPublicFailure':'/tmp/gogo-harvest-public-first.log','finalPublic':'/tmp/gogo-harvest-public-coordinator.log','rawPublicEvidence':raw_path,'affectedChecks':checks,'build':'/tmp/gogo-harvest-coordinator-build.log','stills':'/tmp/gogo-harvest-coordinator-stills.log'}.items()},
}
(root/'docs/complete-game/harvest-build-evidence.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'publicFirefox':True,'clips':48,'checks':49,'build':build['version'],'stills':853,'normalProfiles':'pending','releaseReady':False}))
