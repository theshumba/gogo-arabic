"""Apply retained authored Deliveries semantic edits to the exact signed Islets graph, privately."""
from pathlib import Path
import os
import json,hashlib,importlib.util,sys
sys.dont_write_bytecode=True
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalDeliveriesRegistration/source-v2'
OLD_PREV='.local/coastalPlayerIntegration/stages/Islets/stage.json';OLD_NEXT='.local/coastalPlayerIntegration/stages/Deliveries/stage.json'
NEW='.local/coastalIsletsRegistration/source-v2/proposal.json';SIGNED='.local/coastalIsletsRegistration/coastalIsletsRegistration-ready-source-hashes.json'
def sha(b):return hashlib.sha256(b).hexdigest()
def checked(file,h):
 b=(ROOT/file).read_bytes();assert sha(b)==h,file;return b

def main():
 v=os.statvfs(ROOT);assert v.f_bavail*v.f_frsize>=1610612736,'Stop allocation below the1.5GiB root evidence reserve'
 assert not OUT.exists(),'Keep every earlier proposal and failure'
 signedBytes=checked(SIGNED,'0e7f6b9d32b5e1d7dff3fb80c17724fa56a78091d05480dc684cea5e9c80dbf6');signed=json.loads(signedBytes)
 for f,h in {**signed['files'],**signed['privateArtifactPins']}.items():checked(f,h)
 old=json.loads((ROOT/OLD_PREV).read_text());nxt=json.loads((ROOT/OLD_NEXT).read_text());new=json.loads((ROOT/NEW).read_text());previous={r['file']:r for r in old['files']}
 spec=importlib.util.spec_from_file_location('signed_deliveries_merge',ROOT/'scripts/coastalTravelRegistration-compose.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
 pins={f:sha((ROOT/f).read_bytes()) for f in [SIGNED,OLD_PREV,OLD_NEXT,NEW]};rows={r['file']:r for r in new['files']};changed=[];omitted=[]
 for r in nxt['files']:
  oldrow=previous[r['file']];assert r['expectedCurrentSHA256']==oldrow['afterSHA256'];base=checked(oldrow['candidate'],oldrow['afterSHA256']).decode();delta=checked(r['candidate'],r['afterSHA256']).decode()
  if base==delta:continue
  if r['file'] in ['docs/stills/sprites.py','scripts/build-opening-assets.py']:
   omitted.append(dict(file=r['file'],candidate=r['candidate'],beforeSHA256=oldrow['afterSHA256'],afterSHA256=r['afterSHA256'],reason='Retained old global asset writer, never applied'));continue
  current=rows[r['file']];text,edits=m.merge(base,delta,checked(current['candidate'],current['afterSHA256']).decode())
  if r['file']=='src/data/opening/placements.js':
   before="||(id==='coastalTravelHome'&&definition.objects.some(o=>o.id==='coastalTravel-coastalIslets-passage')))"
   after="||(id==='coastalTravelHome'&&definition.objects.some(o=>o.id==='coastalTravel-coastalIslets-passage'))||(id==='coastalIsletsPath'&&definition.objects.some(o=>o.id==='coastalIslets-coastalDeliveries-passage')))"
   assert text.count(before)==1;text=text.replace(before,after);edits.append(dict(before=before,after=after,reason='Preserve the original Islets Path boundary sprite IDs beside its declared forward doormat'))
  target=OUT/'candidates'/r['file'];target.parent.mkdir(parents=True,exist_ok=True);target.write_text(text)
  row=dict(file=r['file'],candidate=target.relative_to(ROOT).as_posix(),beforeSHA256=current['afterSHA256'],afterSHA256=sha(text.encode()),retainedOldPredecessorSHA256=oldrow['afterSHA256'],retainedOldDeliveriesSHA256=r['afterSHA256'],edits=edits);rows[r['file']]=row;changed.append(row)
 for f,r in list(rows.items()):
  if any(c['file']==f for c in changed):continue
  target=OUT/'candidates'/f;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(checked(r['candidate'],r['afterSHA256']));rows[f]={**r,'candidate':target.relative_to(ROOT).as_posix(),'beforeSHA256':r['afterSHA256'],'unchangedSignedIslets':True}
 ownMedia='.local/coastalIsletsRegistration/media-v1/media-candidates.json'
 receipt=dict(sourceOnly=True,applied=False,through='Deliveries',previousStage='Islets',baseInputs=[dict(file=f,sha256=h) for f,h in pins.items()],files=list(rows.values()),applicationRows=changed,audioCopies=nxt['audioCopies'],predecessorMediaReceipts=[*new['predecessorMediaReceipts'],dict(file=ownMedia,sha256=sha((ROOT/ownMedia).read_bytes()))],ownerMixedFilePins=new['ownerMixedFilePins'],retainedOmittedGlobalDeltas=omitted,oldGuardRefreshes=0,actualPlayedParents=0,actualJourneys=0,productionWrites=0,sharedWrites=0)
 (OUT/'proposal.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps(dict(graphRows=len(rows),applicationRows=len(changed),audioCopies=len(nxt['audioCopies']),omittedOldGlobalDeltas=len(omitted),actualJourneys=0)))
if __name__=='__main__':main()
