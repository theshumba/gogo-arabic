"""Reuse existing qualified Ending references and append the one exact authored native cast row."""
from pathlib import Path
from PIL import Image
import json, hashlib, os, wave

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/palaceEndingRegistration/media-v1'
def sha(file): return hashlib.sha256(file.read_bytes()).hexdigest()
def main():
 v=os.statvfs(ROOT); assert v.f_bavail*v.f_frsize>=1610612736+4194304; assert not OUT.exists()
 proposal=json.loads((ROOT/'.local/palaceEndingRegistration/source-v4/proposal.json').read_text())
 assert proposal['scholarGraphPinned'] and proposal['sourceOnly'] and not proposal['applied']
 data=json.loads((ROOT/'.local/palaceEndingRegistration/placements-v4.json').read_text())
 assert len(data['peopleRows'])==286 and data['peopleRows'][-1]=='palaceEndingSakina'
 baseline=json.loads((ROOT/'.local/palaceEndingRegistration/composition-baseline.json').read_text())
 assert sha(ROOT/baseline['previousMedia'])==baseline['previousMediaSHA256']
 prior=json.loads((ROOT/baseline['previousMedia']).read_text())
 row=next(r for r in prior['rows'] if r['destination'].endswith('people-cohort-285.png'))
 assert sha(ROOT/row['candidate'])==row['sha256']
 old=Image.open(ROOT/row['candidate']).convert('RGBA'); assert old.size==(256,285*24)
 original=Image.open(ROOT/'.local/palaceEnding/study/assets/people.png').convert('RGBA'); assert original.size==(256,218*24)
 result=Image.new('RGBA',(256,286*24)); result.paste(old,(0,0)); result.paste(original.crop((0,217*24,256,218*24)),(0,285*24))
 assert result.crop((0,0,256,285*24)).tobytes()==old.tobytes()
 assert result.crop((0,285*24,256,286*24)).tobytes()==original.crop((0,217*24,256,218*24)).tobytes()
 OUT.mkdir(); atlas=OUT/'people-cohort-286.png'; result.save(atlas); rows=[]
 names=[key+'.png' for key in data['assets'] if key.startswith('palaceEnding-')]+['ground-palaceEndingRoom.png']
 assert len(names)==5
 for name in names:
  file=ROOT/'.local/palaceEnding/study/assets'/name; image=Image.open(file); image.load()
  rows.append(dict(destination='public/assets/opening/'+name,candidate=file.relative_to(ROOT).as_posix(),beforeSHA256=None,sha256=sha(file),width=image.width,height=image.height,sourceReusedExactly=True,ownerReview='pending'))
 rows.append(dict(destination='public/assets/opening/'+atlas.name,candidate=atlas.relative_to(ROOT).as_posix(),beforeSHA256=None,sha256=sha(atlas),width=256,height=286*24,sourceRowsReusedExactly=True,ownerReview='pending'))
 for r in proposal['audioCopies']:
  file=ROOT/r['source']; assert sha(file)==r['sha256']
  with wave.open(str(file),'rb') as wav:
   pcm=wav.readframes(wav.getnframes()); assert wav.getsampwidth()==2 and pcm and any(pcm)
   frames=wav.getnframes(); rate=wav.getframerate(); channels=wav.getnchannels()
  rows.append(dict(destination=r['destination'],candidate=r['source'],beforeSHA256=None,sha256=r['sha256'],canonicalID=r['id'],developmentPlaceholder=True,nativeHumanRecording=False,qualifiedNativeReview='pending',pcmSHA256=hashlib.sha256(pcm).hexdigest(),frames=frames,sampleRate=rate,channels=channels,decodedWithoutPlayback=True))
 assert len(rows)==17 and len({r['destination']for r in rows})==17
 for r in rows: assert not (ROOT/r['destination']).exists(),r['destination']
 for file,h in proposal['ownerMixedFilePins'].items(): assert sha(ROOT/file)==h
 receipt=dict(sourceOnly=True,applied=False,rows=rows,pngFiles=6,audioFiles=11,newPhysicalFiles=1,sparseExistingOriginalReferences=16,atlas=dict(filename=atlas.name,rowCount=286,priorRowCount=285,original217PNG_SHA256=sha(ROOT/'public/assets/opening/people.png'),prior285PNG_SHA256=row['sha256'],sha256=sha(atlas),preservedFrames=285*16,newFrames=16,allEarlierRGBAExact=True,authoredSakinaRowCopiedExactly=True,frameWidth=16,frameHeight=24),generatedAudio=0,playback=0,browser=0,productionWrites=0,actualPlayerNativeOwnerAcceptance='pending')
 (OUT/'media-candidates.json').write_text(json.dumps(receipt,indent=2)+'\n')
 print(json.dumps({k:v for k,v in receipt.items() if k!='rows'}))
if __name__=='__main__': main()
