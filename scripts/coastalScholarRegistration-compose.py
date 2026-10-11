"""Minimal retained Scholar semantic edits onto the exact signed Voyage graph, privately."""
from pathlib import Path
import os,json,hashlib,importlib.util,sys
sys.dont_write_bytecode=True
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalScholarRegistration/source-v2'
OLD_PREV='.local/coastalPlayerIntegration/stages/Voyage/stage.json';OLD_NEXT='.local/coastalPlayerIntegration/stages/Scholar/stage.json'
NEW='.local/coastalVoyageRegistration/source-v1/proposal.json';SIGNED='.local/coastalVoyageRegistration/coastalVoyageRegistration-ready-source-hashes.json'
def sha(b):return hashlib.sha256(b).hexdigest()
def checked(file,h):
 b=(ROOT/file).read_bytes();assert sha(b)==h,file;return b

def main():
 v=os.statvfs(ROOT);assert v.f_bavail*v.f_frsize>=1610612736,'Keep the1.5GiB root reserve';assert not OUT.exists(),'Retain every earlier candidate/failure'
 signedBytes=checked(SIGNED,'e5444a0500b8a80afb7ff230781cf0a25c78e1a2599c484e8f60d891fc657952');signed=json.loads(signedBytes)
 for f,h in {**signed['files'],**signed['privateArtifactPins']}.items():checked(f,h)
 old=json.loads((ROOT/OLD_PREV).read_text());nxt=json.loads((ROOT/OLD_NEXT).read_text());new=json.loads((ROOT/NEW).read_text());previous={r['file']:r for r in old['files']}
 spec=importlib.util.spec_from_file_location('signed_scholar_merge',ROOT/'scripts/coastalTravelRegistration-compose.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
 pins={f:sha((ROOT/f).read_bytes()) for f in [SIGNED,OLD_PREV,OLD_NEXT,NEW]};rows={r['file']:dict(r,beforeSHA256=r['afterSHA256'],unchangedSignedVoyage=True) for r in new['files']};changed=[];omitted=[]
 for r in nxt['files']:
  oldrow=previous[r['file']];assert r['expectedCurrentSHA256']==oldrow['afterSHA256'];base=checked(oldrow['candidate'],oldrow['afterSHA256']).decode();delta=checked(r['candidate'],r['afterSHA256']).decode()
  if r['file'].endswith('.py'):
   omitted.append(dict(file=r['file'],candidate=r['candidate'],beforeSHA256=oldrow['afterSHA256'],afterSHA256=r['afterSHA256'],reason='Retained global writer evidence, never applied'));continue
  if base==delta:continue
  if r['file'] not in rows:
   actual=checked(r['file'],oldrow['afterSHA256']);pins[r['file']]=sha(actual);rows[r['file']]=dict(file=r['file'],candidate=oldrow['candidate'],beforeSHA256=oldrow['afterSHA256'],afterSHA256=oldrow['afterSHA256'],newlyGuardedEarlierUnchangedHost=True)
  current=rows[r['file']];text,edits=m.merge(base,delta,checked(current['candidate'],current['afterSHA256']).decode())
  if r['file']=='src/data/opening/placements.js':
   beforeText="||(id==='coastalDeliveriesLane'&&definition.objects.some(o=>o.id==='coastalDeliveries-coastalVoyage-passage')))"
   afterText="||(id==='coastalDeliveriesLane'&&definition.objects.some(o=>o.id==='coastalDeliveries-coastalVoyage-passage'))||(id==='coastalVoyageCouncil'&&definition.objects.some(o=>o.id==='coastalScholar-door-frame')))"
   assert text.count(beforeText)==1;text=text.replace(beforeText,afterText);edits.append(dict(before=beforeText,after=afterText,reason='Preserve the original Voyage Council boundary IDs beside its declared forward doormat'))
  target=OUT/'candidates'/r['file'];target.parent.mkdir(parents=True,exist_ok=True);target.write_text(text)
  row=dict(file=r['file'],candidate=target.relative_to(ROOT).as_posix(),beforeSHA256=current['afterSHA256'],afterSHA256=sha(text.encode()),retainedOldPredecessorSHA256=oldrow['afterSHA256'],retainedOldScholarSHA256=r['afterSHA256'],edits=edits);rows[r['file']]=row;changed.append(row)
 assert changed
 ownMedia='.local/coastalVoyageRegistration/media-v1/media-candidates.json'
 receipt=dict(sourceOnly=True,applied=False,through='Scholar',previousStage='Voyage',baseInputs=[dict(file=f,sha256=h)for f,h in pins.items()],files=list(rows.values()),applicationRows=changed,audioCopies=nxt['audioCopies'],predecessorMediaReceipts=[*new['predecessorMediaReceipts'],dict(file=ownMedia,sha256=sha((ROOT/ownMedia).read_bytes()))],ownerMixedFilePins=new['ownerMixedFilePins'],retainedOmittedGlobalDeltas=omitted,oldGuardRefreshes=0,actualPlayedParents=0,actualJourneys=0,productionWrites=0,sharedWrites=0,unchangedRowsReferencePriorExactCandidates=True)
 (OUT/'proposal.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps(dict(graphRows=len(rows),applicationRows=len(changed),audioCopies=len(nxt['audioCopies']),omittedGlobalRows=len(omitted),duplicateUnchangedSourceFiles=0,actualJourneys=0)))
if __name__=='__main__':main()
