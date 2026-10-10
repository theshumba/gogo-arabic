"""Independent Python wave decoder, private development clips only."""
from pathlib import Path
import wave,array,json,hashlib
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/seaOfInk/audio'
def main():
 manifest=json.loads((OUT/'manifest.json').read_text());rows={}
 for id,c in manifest['clips'].items():
  file=OUT/c['file'];data=file.read_bytes();assert hashlib.sha256(data).hexdigest()==c['sha256']
  with wave.open(str(file),'rb') as w:
   assert w.getsampwidth()==2 and w.getnframes()>0
   pcm=w.readframes(w.getnframes());samples=array.array('h',pcm);peak=max(abs(x) for x in samples);assert peak>0 and len(pcm)==c['sampleBytes']
   rows[id]={'frames':w.getnframes(),'channels':w.getnchannels(),'sampleRate':w.getframerate(),'sampleBytes':len(pcm),'peak':peak,'sha256':c['sha256'],'nonemptyPCM':True}
 receipt={'independentDecoder':'Python standard-library wave plus signed 16-bit sample inspection','decoded':len(rows),'words':3,'models':53,'actualFirefoxPlayback':0,'speakerPlayback':0,'review':'pending-native-review','releaseReady':False,'rows':rows}
 (OUT/'python-pcm.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({k:v for k,v in receipt.items() if k!='rows'}))
if __name__=='__main__':main()
