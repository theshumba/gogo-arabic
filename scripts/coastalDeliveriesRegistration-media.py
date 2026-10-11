"""Generate only private Deliveries media. Copy the exact 235-row prefix, never redraw it."""
from pathlib import Path
from PIL import Image
import os
import json,hashlib,importlib.util,sys,shutil,wave,struct
sys.dont_write_bytecode=True
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalDeliveriesRegistration/media-v1'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,file):
 spec=importlib.util.spec_from_file_location(name,ROOT/file);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def main():
 v=os.statvfs(ROOT);assert v.f_bavail*v.f_frsize>=1610612736,'Stop allocation below the1.5GiB root evidence reserve'
 assert not OUT.exists(),'Preserve all earlier media candidates'
 source=json.loads((ROOT/'.local/coastalDeliveriesRegistration/source-v2/proposal.json').read_text());data=json.loads((ROOT/'.local/coastalDeliveriesRegistration/placements.json').read_text());priorReceipt=source['predecessorMediaReceipts'][-1];old=json.loads((ROOT/priorReceipt['file']).read_text());assert sha(ROOT/priorReceipt['file'])==priorReceipt['sha256']
 for file,h in source['ownerMixedFilePins'].items():assert sha(ROOT/file)==h,file
 priorRow=next(r for r in old['rows'] if r['destination'].endswith('/people-cohort-235.png'));priorFile=ROOT/priorRow['candidate'];assert sha(priorFile)==priorRow['sha256'];prior=Image.open(priorFile).convert('RGBA');original=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');assert prior.size==(256,235*24);assert prior.crop((0,0,256,217*24)).tobytes()==original.tobytes()
 contracts=json.loads((ROOT/'docs/complete-game/coastalPlayerIntegrationArtContracts.json').read_text());prefix='coastalDeliveries';contracts={**contracts,'assets':{k:v for k,v in contracts['assets'].items() if k.startswith(prefix)},'words':{k:v for k,v in contracts['words'].items() if k.startswith(prefix)},'wordPixels':{k:v for k,v in contracts['wordPixels'].items() if k.startswith(prefix)},'ids':{k:v for k,v in contracts['ids'].items() if k.startswith(prefix)},'cast':[r for r in contracts['cast'] if r[0].startswith(prefix)],'registeredNames':['Deliveries']}
 for file,h in contracts['sourceHashes'].items():assert sha(ROOT/file)==h,file
 runtime=load('coastalDeliveriesRegistration_original_drawings','scripts/coastalPlayerIntegration-runtime-art.py');runtime.contracts=lambda:contracts;dest=OUT/'candidates/public/assets/opening';dest.mkdir(parents=True);runtime.generate(data,dest);runtime.build_ground(data,dest)
 for key,row in contracts['wordPixels'].items():
  im=Image.open(ROOT/row['source']).convert('RGBA');im.save(dest/('word-'+key.split('-word-')[1]+'.png'))
 sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
 runtime.register_cast(sprites);boat=load('coastalDeliveriesRegistration_native_sheet','scripts/coastalBoatyard-runtime-art.py');sheet=boat.cast_sheet(data,prior);atlas='people-cohort-'+str(len(data['peopleRows']))+'.png';sheet.save(dest/atlas)
 assert sheet.crop((0,0,256,prior.height)).tobytes()==prior.tobytes();assert sheet.crop((0,0,256,original.height)).tobytes()==original.tobytes()
 rows=[]
 for p in sorted(dest.glob('*.png')):
  im=Image.open(p);im.load();rows.append(dict(destination=p.relative_to(OUT/'candidates').as_posix(),candidate=p.relative_to(ROOT).as_posix(),beforeSHA256=None,sha256=sha(p),width=im.width,height=im.height,originalAuthoredSource=True,ownerNativeAcceptance='pending'))
 for r in source['audioCopies']:
  p=Path(r['source']);assert sha(p)==r['sha256'];target=OUT/'candidates'/r['destination'];target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,target)
  with wave.open(str(target),'rb') as w:
   pcm=w.readframes(w.getnframes());assert pcm and any(pcm),'Nonempty nonzero decoded development PCM';frames=w.getnframes();channels=w.getnchannels();width=w.getsampwidth();rate=w.getframerate()
  rows.append(dict(destination=r['destination'],candidate=target.relative_to(ROOT).as_posix(),beforeSHA256=None,sha256=sha(target),canonicalID=r['id'],developmentPlaceholder=True,nativeReview='pending',decodedPCM_SHA256=hashlib.sha256(pcm).hexdigest(),frames=frames,channels=channels,sampleWidth=width,sampleRate=rate))
 for r in rows:assert not (ROOT/r['destination']).exists(),'Additive destination only '+r['destination']
 for file,h in source['ownerMixedFilePins'].items():assert sha(ROOT/file)==h,file
 result=dict(sourceOnly=True,applied=False,rows=rows,files=len(rows),pngFiles=sum(r['destination'].endswith('.png') for r in rows),audioFiles=len(source['audioCopies']),atlas=dict(filename=atlas,width=sheet.width,height=sheet.height,rows=len(data['peopleRows']),original217FileSHA256=sha(ROOT/'public/assets/opening/people.png'),prior235FileSHA256=sha(priorFile),candidateSHA256=sha(dest/atlas),original217RGBAExact=True,prior235RGBAExact=True,preservedPrefixFrames=235*16,newFrames=(len(data['peopleRows'])-235)*16),originalDrawingsOnly=True,generatedVoiceCalls=0,playback=0,browserLaunches=0,productionWrites=0,actualPlayerNativeHumanOwnerAcceptance='pending')
 (OUT/'media-candidates.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({k:v for k,v in result.items() if k!='rows'}))
if __name__=='__main__':main()
