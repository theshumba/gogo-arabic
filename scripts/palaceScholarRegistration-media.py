"""Sparse references to existing Scholar art and PCM, with one exact appended cast row."""
from pathlib import Path
from PIL import Image
import hashlib,json,os,wave
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/palaceScholarRegistration/media-v1'
def sha(file):return hashlib.sha256(file.read_bytes()).hexdigest()
def main():
 free=os.statvfs(ROOT);assert free.f_bavail*free.f_frsize>=1610612736+1048576
 assert not OUT.exists()
 proposal=json.loads((ROOT/'.local/palaceScholarRegistration/source-v4/proposal.json').read_text())
 for r in proposal['baseInputs']:assert sha(ROOT/r['file'])==r['sha256']
 baseline=json.loads((ROOT/'.local/palaceScholarRegistration/baseline.json').read_text())
 for f,h in baseline['pins'].items():assert sha(ROOT/f)==h,f
 prior=json.loads((ROOT/'.local/palaceAudienceRegistration/media-v1/media-candidates.json').read_text())
 oldrow=next(r for r in prior['rows'] if r['destination'].endswith('people-cohort-284.png'))
 assert sha(ROOT/oldrow['candidate'])==oldrow['sha256']
 old=Image.open(ROOT/oldrow['candidate']).convert('RGBA');assert old.size==(256,284*24)
 authored_file=ROOT/'.local/palaceScholar/study/assets/people.png'
 authored=Image.open(authored_file).convert('RGBA');assert authored.size==(256,218*24)
 result=Image.new('RGBA',(256,285*24));result.paste(old,(0,0));result.paste(authored.crop((0,217*24,256,218*24)),(0,284*24))
 assert result.crop((0,0,256,284*24)).tobytes()==old.tobytes()
 assert result.crop((0,284*24,256,285*24)).tobytes()==authored.crop((0,217*24,256,218*24)).tobytes()
 OUT.mkdir();atlas=OUT/'people-cohort-285.png';result.save(atlas);rows=[]
 for name in ['palaceScholar-folio-closed.png','palaceScholar-folio-open.png','palaceScholar-recap.png','ground-palaceScholarRoom.png']:
  file=ROOT/'.local/palaceScholar/study/assets'/name;image=Image.open(file);image.load()
  rows.append(dict(destination='public/assets/opening/'+name,candidate=file.relative_to(ROOT).as_posix(),beforeSHA256=None,sha256=sha(file),width=image.width,height=image.height,sourceReusedExactly=True,ownerReview='pending'))
 rows.append(dict(destination='public/assets/opening/'+atlas.name,candidate=atlas.relative_to(ROOT).as_posix(),beforeSHA256=None,sha256=sha(atlas),width=256,height=285*24,sourceRowsReusedExactly=True,ownerReview='pending'))
 for r in proposal['audioCopies']:
  file=ROOT/r['source'];assert sha(file)==r['sha256']
  with wave.open(str(file),'rb') as clip:
   pcm=clip.readframes(clip.getnframes());assert clip.getsampwidth()==2 and clip.getcomptype()=='NONE' and pcm and any(pcm)
   frames=clip.getnframes();rate=clip.getframerate();channels=clip.getnchannels();assert rate==22050 and channels==1
  rows.append(dict(destination=r['destination'],candidate=r['source'],beforeSHA256=None,sha256=r['sha256'],canonicalID=r['id'],developmentPlaceholder=True,nativeHumanRecording=False,qualifiedNativeReview='pending',pcmSHA256=hashlib.sha256(pcm).hexdigest(),frames=frames,sampleRate=rate,channels=channels,decodedWithoutPlayback=True))
 assert len(rows)==23 and len({r['destination'] for r in rows})==23
 for r in rows:assert not (ROOT/r['destination']).exists(),r['destination']
 for f,h in proposal['ownerMixedFilePins'].items():assert sha(ROOT/f)==h
 receipt=dict(sourceOnly=True,applied=False,sourceProposalSHA256=sha(ROOT/'.local/palaceScholarRegistration/source-v4/proposal.json'),rows=rows,pngFiles=5,audioFiles=18,newPhysicalFiles=1,sparseExistingOriginalReferences=22,atlas=dict(filename=atlas.name,rowCount=285,priorRowCount=284,prior284PNG_SHA256=oldrow['sha256'],originalAuthoredPNG_SHA256=sha(authored_file),original217PNG_SHA256=sha(ROOT/'public/assets/opening/people.png'),sha256=sha(atlas),preservedFrames=284*16,newFrames=16,allEarlierRGBAExact=True,authoredScholarRowCopiedExactly=True,frameWidth=16,frameHeight=24),generatedAudio=0,playback=0,browser=0,productionWrites=0,actualPlayerNativeOwnerAcceptance='pending')
 (OUT/'media-candidates.json').write_text(json.dumps(receipt,indent=2)+'\n')
 print(json.dumps({k:v for k,v in receipt.items() if k!='rows'}))
if __name__=='__main__':main()
