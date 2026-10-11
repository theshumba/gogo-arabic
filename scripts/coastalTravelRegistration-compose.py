"""Apply retained Travel line edits to the explicit newer Boatyard source, privately."""
from pathlib import Path
import json,hashlib,difflib
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/coastalTravelRegistration/source-v6'
OLD='.local/coastalPlayerIntegration/stages/Travel/stage.json'
NEW='.local/complete-game-evidence/coastalBoatyard-document-ready-native-application/application-candidates.json'
def sha(b):return hashlib.sha256(b).hexdigest()
def checked(file,digest):
 b=(ROOT/file).read_bytes();assert sha(b)==digest,file;return b

def merge(base,travel,new):
 if base==travel:return new,[]
 old=base.splitlines(True);target=travel.splitlines(True);ops=[]
 for tag,i,j,a,b in difflib.SequenceMatcher(None,old,target,autojunk=False).get_opcodes():
  if tag=='equal':continue
  found=None
  for context in range(6,-1,-1):
   lo=max(0,i-context);hi=min(len(old),j+context)
   before=''.join(old[lo:hi]);after=''.join(old[lo:i]+target[a:b]+old[j:hi])
   if before and new.count(before)==1:found=(before,after,new.index(before)+len(''.join(old[lo:i])),''.join(old[i:j]),''.join(target[a:b]));break
  assert found,'Newer source conflicts with retained semantic edit '+repr(old[i:j])
  ops.append(found)
 for before,after,offset,removed,added in sorted(ops,key=lambda row:row[2],reverse=True):
  assert new[offset:offset+len(removed)]==removed,'Overlapping semantic edit';new=new[:offset]+added+new[offset+len(removed):]
 return new,[dict(before=b,after=a) for b,a,*_ in ops]

def main():
 assert not OUT.exists(),'Retain prior composition and failures'
 old=json.loads((ROOT/OLD).read_text());new=json.loads((ROOT/NEW).read_text());bases={};pins={OLD:sha((ROOT/OLD).read_bytes()),NEW:sha((ROOT/NEW).read_bytes())}
 for row in old['baseInputs']:
  data=json.loads(checked(row['file'],row['sha256']));pins[row['file']]=row['sha256']
  for r in data.get('files',[])+data.get('generatedJsonCandidates',[]):bases[r['file']]=r
 rows={r['file']:dict(r) for r in new['rows']};result=[]
 # Newer candidates remain byte exact unless Travel changes their semantics.
 for r in new['rows']:checked(r['candidate'],r['afterSHA256'])
 for r in old['files']:
  if r['file'] in ['docs/stills/sprites.py','scripts/build-opening-assets.py']:continue
  travel=checked(r['candidate'],r['afterSHA256']).decode();prior=bases.get(r['file'])
  if prior:
   base=checked(prior['candidate'],r['baseSHA256']).decode()
  elif r['beforeSHA256'] is None:base=''
  elif r.get('prerequisite'):
   base=checked(r['candidate'],r['afterSHA256']).decode();checked(r['file'],r['afterSHA256']);pins[r['file']]=r['afterSHA256']
  else:base=checked(r['file'],r['beforeSHA256']).decode()
  newer=rows.get(r['file']);nextBase=checked(newer['candidate'],newer['afterSHA256']).decode() if newer else base
  text,edits=merge(base,travel,nextBase) if base else (travel,[{'newFile':True}])
  if r['file']=='src/data/opening/placements.js':
   travelAssign='Object.assign(castKeys,Object.fromEntries(COASTAL_PLAYER_INTEGRATION_CAST.map(([id,,key])=>[id,key])));'
   boatAssign='Object.assign(castKeys,Object.fromEntries(COASTAL_BOATYARD_CAST.map(([id,,key])=>[id,key])));'
   before=travelAssign+'\n'+boatAssign;after=boatAssign+'\n'+travelAssign
   assert text.count(before)==1,'Preserve the actual 223 native row prefix before appending Travel'
   text=text.replace(before,after);edits.append(dict(before=before,after=after,reason='Correct retained old-stage cast insertion order without changing its guards'))
   before='id: `${object.id}:${map.sprites.length}`, objectId: object.id'
   after="id: `${object.id}:${map.sprites.length-(id==='coastalBoatyardLaunch'&&object.id==='boundary'&&definition.objects.some(o=>o.id==='coastalBoatyard-coastalTravel-passage')?1:0)}`, objectId: object.id"
   assert text.count(before)==1,'Exact compiler sprite counter anchor'
   text=text.replace(before,after);edits.append(dict(before=before,after=after,reason='Preserve original launch-boundary identities beside the one appended passage sprite'))
  if text==nextBase:continue
  row=dict(file=r['file'],beforeSHA256=newer['afterSHA256'] if newer else (sha(base.encode()) if base else None),afterSHA256=sha(text.encode()),retainedOldTravelSHA256=r['afterSHA256'],retainedOldBaseSHA256=sha(base.encode()) if base else None,edits=edits)
  file=OUT/'candidates'/r['file'];file.parent.mkdir(parents=True,exist_ok=True);file.write_text(text);row['candidate']=file.relative_to(ROOT).as_posix();rows[r['file']]=row;result.append(row)
 for r in new['rows']:
  if not any(x['file']==r['file'] for x in result):
   file=OUT/'candidates'/r['file'];file.parent.mkdir(parents=True,exist_ok=True);file.write_bytes(checked(r['candidate'],r['afterSHA256']));rows[r['file']]={**r,'candidate':file.relative_to(ROOT).as_posix(),'beforeSHA256':r['afterSHA256'],'unchangedNewerBoatyard':True}
 receipt=dict(sourceOnly=True,applied=False,through='Travel',previousStage='Boatyard',baseInputs=[dict(file=k,sha256=v) for k,v in pins.items()],files=list(rows.values()),applicationRows=result,audioCopies=old['audioCopies'],newerMediaReceipt=new['mediaReceipt'],newerMediaReceiptSHA256=new['mediaReceiptSHA256'],ownerMixedFilePins=new['ownerMixedFilePins'],actualPlayedParents=0,actualJourneys=0,sharedWrites=0,productionWrites=0,oldGuardRefreshes=0,excludedRetainedOldRows=[dict(file=r['file'],afterSHA256=r['afterSHA256'],reason='Use independently prepared additive media instead of changing the bulk original art generator') for r in old['files'] if r['file'] in ['docs/stills/sprites.py','scripts/build-opening-assets.py']])
 (OUT/'proposal.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps(dict(composedApplicationRows=len(result),graphRows=len(rows),newAudioCopies=len(old['audioCopies']),sharedWrites=0)))
if __name__=='__main__':main()
