"""Record the corrected garden arrival, excluding the disposable normal save."""
from pathlib import Path
import hashlib,json,subprocess,sys
root=Path(__file__).resolve().parents[1]
log_path,handle=sys.argv[1:]
sha=lambda path:hashlib.sha256(Path(path).read_bytes()).hexdigest()
raw=Path('/tmp/gogo-canal-garden-arrival-evidence.json');v=json.loads(raw.read_text())
assert v==json.loads(Path(log_path).read_text().splitlines()[-1])
assert v['browser']=='Firefox' and v['errors']==[] and v['buildVersion']=='d13468dc6ea3'
assert v['publicDemo']['publicControlsOnly'] and not v['publicDemo']['developmentHooks']
assert v['normalReader']['allFourPagesAndEarlierJourneysWordsLettersTrialHistoryFactsUnchanged']
assert v['publicDemo']['arrival']==v['normalReader']['actualPointerArrival']=={'x':57,'y':27,'dir':'left'}
for name,digest in v['sourceHashes'].items():assert sha(root/name)==digest,name
before=json.loads(Path('/tmp/gogo-before-canal-arrival-media.json').read_text())
assert len(before)==2976 and all(sha(root/name)==digest for name,digest in before.items())
image=Path('/tmp/gogo-canal-garden-arrival-public-phone.png');target=root/'docs/complete-game/canal-garden-arrival-public-phone.png';target.write_bytes(image.read_bytes())
v.update(sourceCheckpoint=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 driver={'terminalHandle':int(handle),'exitCode':0,'logSha256':sha(log_path)},
 checks={'count':58,'files':4,'terminalHandle':35878,'exitCode':0,'logSha256':sha('/tmp/gogo-canal-arrival-tests.log')},
 build={'version':'d13468dc6ea3','precacheFiles':4024,'terminalHandle':93431,'exitCode':0,'logSha256':sha('/tmp/gogo-canal-arrival-build.log')},
 render={'stills':856,'terminalHandle':12721,'exitCode':0,'logSha256':sha('/tmp/gogo-canal-arrival-stills.log')},
 unchangedMediaAndStills={'files':2976,'byteIdentical':True,'baselineManifestSha256':sha('/tmp/gogo-before-canal-arrival-media.json')},
 nativeRouteAudit={'directedFarmlandPortals':72,'allCollisionClearAndOutsideReturnPortals':True,'logSha256':sha('/tmp/gogo-canal-arrival-route.log')},
 phoneImage={'path':str(target.relative_to(root)),'sha256':sha(target),'inspected':True,'ownerApproval':False},
 scope='One older Canal garden arrival moves from the return-portal square to a clear square two cells inside the same path. Public demo uses ordinary controls without hooks; normal reader imports its actual four-page checkpoint with an explicit initial Canal position and controlled recall clock, closes any automatic review without answering, then uses actual pointer movement. Reload and half-second idle checks preserve the garden, physical return works, and all earlier journey, word, letter, trial and page records remain intact. No new scene art, recording, lesson, scholar trial or human review is claimed.',
 masterProofsSeparate='docs/complete-game/farmland-scholar-build-evidence.json and the three normal profile evidence files, recorded before this coordinate-only correction',
 recorderSha256=sha(__file__),releaseReady=False)
(root/'docs/complete-game/canal-garden-arrival-evidence.json').write_text(json.dumps(v,indent=2)+'\n')
print(json.dumps({'arrival':[57,27],'normalAndDemoPassed':True,'unchangedMediaAndStills':2976,'releaseReady':False}))
