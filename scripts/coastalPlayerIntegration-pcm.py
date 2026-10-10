"""Independently read every appended WAV into nonempty PCM, without playback or generation."""
from pathlib import Path
import json,hashlib,wave,array,sys,math
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalPlayerIntegration';proposal=json.loads((OUT/'proposals.json').read_text());rows={}
for row in proposal['copies']:
 file=Path(row['source']);raw=file.read_bytes();assert hashlib.sha256(raw).hexdigest()==row['sha256'],row['id']
 with wave.open(str(file),'rb') as decoded:
  assert decoded.getcomptype()=='NONE';assert decoded.getsampwidth()==2
  channels=decoded.getnchannels();rate=decoded.getframerate();frames=decoded.getnframes();pcm=decoded.readframes(frames);assert frames>0 and channels>0 and rate>0 and len(pcm)==frames*channels*2
 samples=array.array('h',pcm)
 if sys.byteorder!='little':samples.byteswap()
 peak=max(abs(v) for v in samples);assert peak>0;energy=sum(v*v for v in samples);assert energy>0
 rows[row['id']]={'sourceSHA256':row['sha256'],'decodedPCMSHA256':hashlib.sha256(pcm).hexdigest(),'sampleRate':rate,'channels':channels,'frames':frames,'seconds':frames/rate,'peak':peak,'rms':math.sqrt(energy/len(samples)),'actualFileDecode':True,'playback':False}
assert len(rows)==281
receipt={'sourceOnly':True,'actualIndependentFilePCMDecodes':len(rows),'newRecordings':0,'audiblePlayback':0,'actualFirefoxDecodes':0,'reusedBindingsRemainCanonical':True,'nativeVoiceReview':'pending','releaseReady':False,'rows':rows};(OUT/'pcm-proof.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({k:v for k,v in receipt.items() if k!='rows'}))
