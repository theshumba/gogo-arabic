"""Reference existing original Palace art/audio sparsely; append the actual six authored rows."""
from pathlib import Path
from PIL import Image
import json,hashlib,os,wave
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/palaceArrivalRegistration/media-v2'
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
def main():
 v=os.statvfs(ROOT);assert v.f_bavail*v.f_frsize>=1610612736;assert not OUT.exists()
 proposal=json.loads((ROOT/'.local/palaceArrivalRegistration/source-v6/proposal.json').read_text());data=json.loads((ROOT/'.local/palaceArrivalRegistration/placements.json').read_text());prior=json.loads((ROOT/'.local/coastalScholarRegistration/media-v1/media-candidates.json').read_text());row=next(r for r in prior['rows'] if r['destination'].endswith('people-cohort-248.png'));old=Image.open(ROOT/row['candidate']).convert('RGBA');assert sha(ROOT/row['candidate'])==row['sha256'];assert old.size==(256,248*24)
 original=Image.open(ROOT/'.local/palaceArrival/study/assets/people.png').convert('RGBA');assert original.size==(256,217*24);ownrows=data['peopleRows'][-6:];assert ownrows==['palaceArrivalNadir','palaceArrivalLayla','palaceArrivalRima','palaceArrivalSalim','palaceArrivalHana','palaceArrivalSami'];assert len(data['peopleRows'])==254
 result=Image.new('RGBA',(256,254*24));result.paste(old,(0,0));result.paste(original.crop((0,211*24,256,217*24)),(0,248*24));assert result.crop((0,0,256,248*24)).tobytes()==old.tobytes();assert result.crop((0,248*24,256,254*24)).tobytes()==original.crop((0,211*24,256,217*24)).tobytes()
 OUT.mkdir();atlas=OUT/'people-cohort-254.png';result.save(atlas);rows=[]
 names=[key+'.png' for key in data['assets'] if key.startswith('palaceArrival-')]+['ground-'+id+'.png' for id in data['maps'] if id.startswith('palaceArrival')]
 for name in names:
  file=ROOT/'.local/palaceArrival/study/assets'/name;im=Image.open(file);im.load();rows.append(dict(destination='public/assets/opening/'+name,candidate=file.relative_to(ROOT).as_posix(),beforeSHA256=None,sha256=sha(file),width=im.width,height=im.height,sourceReusedExactly=True,ownerReview='pending'))
 rows.append(dict(destination='public/assets/opening/people-cohort-254.png',candidate=atlas.relative_to(ROOT).as_posix(),beforeSHA256=None,sha256=sha(atlas),width=256,height=254*24,sourceRowsReusedExactly=True,ownerReview='pending'))
 for r in proposal['audioCopies']:
  file=ROOT/r['source'];assert sha(file)==r['sha256']
  with wave.open(str(file),'rb') as w:pcm=w.readframes(w.getnframes());assert w.getsampwidth()==2 and pcm and any(pcm);frames=w.getnframes();rate=w.getframerate();channels=w.getnchannels()
  rows.append(dict(destination=r['destination'],candidate=r['source'],beforeSHA256=None,sha256=r['sha256'],canonicalID=r['id'],developmentPlaceholder=True,nativeHumanRecording=False,qualifiedNativeReview='pending',pcmSHA256=hashlib.sha256(pcm).hexdigest(),frames=frames,sampleRate=rate,channels=channels,decodedWithoutPlayback=True))
 assert len({r['destination'] for r in rows})==len(rows)
 for r in rows:assert not (ROOT/r['destination']).exists(),r['destination']
 for f,h in proposal['ownerMixedFilePins'].items():assert sha(ROOT/f)==h
 receipt=dict(sourceOnly=True,applied=False,rows=rows,pngFiles=len(names)+1,audioFiles=len(proposal['audioCopies']),newPhysicalFiles=1,sparseExistingOriginalReferences=len(rows)-1,atlas=dict(filename=atlas.name,rowCount=254,priorRowCount=248,original217PNG_SHA256=sha(ROOT/'public/assets/opening/people.png'),prior248PNG_SHA256=row['sha256'],sha256=sha(atlas),preservedFrames=248*16,newFrames=6*16,allEarlierRGBAExact=True,authoredSixRowsCopiedExactly=True,frameWidth=16,frameHeight=24),generatedAudio=0,playback=0,browser=0,productionWrites=0,actualPlayerNativeOwnerAcceptance='pending');(OUT/'media-candidates.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({k:v for k,v in receipt.items() if k!='rows'}))
if __name__=='__main__':main()
