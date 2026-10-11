"""Compose only the retained Islets semantic delta onto the signed native Travel graph."""
from pathlib import Path
import json,hashlib,importlib.util,sys
sys.dont_write_bytecode=True
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalIsletsRegistration/source-v2'
OLD_PREV='.local/coastalPlayerIntegration/stages/Travel/stage.json';OLD_NEXT='.local/coastalPlayerIntegration/stages/Islets/stage.json'
NEW='.local/coastalTravelRegistration/source-v6/proposal.json';SIGNED='.local/coastalTravelRegistration/coastalTravelRegistration-ready-source-hashes.json'
def sha(b):return hashlib.sha256(b).hexdigest()
def checked(file,h):
 b=(ROOT/file).read_bytes();assert sha(b)==h,file;return b

def main():
 assert not OUT.exists(),'Keep every earlier proposal/failure'
 signedBytes=checked(SIGNED,'cdae20fc8e0a711842546ee92252c8165d8ecd4225df23626d206897cc23f1c1');signed=json.loads(signedBytes)
 for f,h in {**signed['files'],**signed['privateArtifactPins']}.items():checked(f,h)
 old=json.loads((ROOT/OLD_PREV).read_text());nextStage=json.loads((ROOT/OLD_NEXT).read_text());new=json.loads((ROOT/NEW).read_text());previous={r['file']:r for r in old['files']}
 spec=importlib.util.spec_from_file_location('signed_travel_semantic_merge',ROOT/'scripts/coastalTravelRegistration-compose.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
 pins={f:sha((ROOT/f).read_bytes()) for f in [SIGNED,OLD_PREV,OLD_NEXT,NEW]};rows={r['file']:r for r in new['files']};changed=[]
 for r in nextStage['files']:
  before=previous[r['file']];assert r['expectedCurrentSHA256']==before['afterSHA256'];base=checked(before['candidate'],before['afterSHA256']).decode();delta=checked(r['candidate'],r['afterSHA256']).decode()
  if base==delta:continue
  assert r['file'] not in ['docs/stills/sprites.py','scripts/build-opening-assets.py'],'Never admit old bulk art deltas'
  current=rows[r['file']];currentText=checked(current['candidate'],current['afterSHA256']).decode();text,edits=m.merge(base,delta,currentText)
  if r['file']=='src/data/opening/placements.js':
   before="id==='coastalBoatyardLaunch'&&object.id==='boundary'&&definition.objects.some(o=>o.id==='coastalBoatyard-coastalTravel-passage')"
   after="object.id==='boundary'&&((id==='coastalBoatyardLaunch'&&definition.objects.some(o=>o.id==='coastalBoatyard-coastalTravel-passage'))||(id==='coastalTravelHome'&&definition.objects.some(o=>o.id==='coastalTravel-coastalIslets-passage')))"
   assert text.count(before)==1;text=text.replace(before,after);edits.append(dict(before=before,after=after,reason='Preserve prior Travel home boundary sprite identities beside its declared forward doormat'))
  file=OUT/'candidates'/r['file'];file.parent.mkdir(parents=True,exist_ok=True);file.write_text(text)
  row=dict(file=r['file'],candidate=file.relative_to(ROOT).as_posix(),beforeSHA256=current['afterSHA256'],afterSHA256=sha(text.encode()),retainedOldPredecessorSHA256=previous[r['file']]['afterSHA256'],retainedOldIsletsSHA256=r['afterSHA256'],edits=edits);rows[r['file']]=row;changed.append(row)
 for file,r in list(rows.items()):
  if any(c['file']==file for c in changed):continue
  target=OUT/'candidates'/file;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(checked(r['candidate'],r['afterSHA256']));rows[file]={**r,'candidate':target.relative_to(ROOT).as_posix(),'beforeSHA256':r['afterSHA256'],'unchangedSignedTravel':True}
 receipt=dict(sourceOnly=True,applied=False,through='Islets',previousStage='Travel',baseInputs=[dict(file=f,sha256=h) for f,h in pins.items()],files=list(rows.values()),applicationRows=changed,audioCopies=nextStage['audioCopies'],predecessorMediaReceipts=[dict(file=new['newerMediaReceipt'],sha256=new['newerMediaReceiptSHA256']),dict(file='.local/coastalTravelRegistration/media-v3/media-candidates.json',sha256=sha((ROOT/'.local/coastalTravelRegistration/media-v3/media-candidates.json').read_bytes()))],ownerMixedFilePins=new['ownerMixedFilePins'],oldGuardRefreshes=0,actualPlayedParents=0,actualJourneys=0,productionWrites=0,sharedWrites=0)
 (OUT/'proposal.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps(dict(graphRows=len(rows),applicationRows=len(changed),audioCopies=len(nextStage['audioCopies']),actualJourneys=0)))
if __name__=='__main__':main()
