#!/usr/bin/env python3
"""Silent private PCM generation/decoding. No devices, music, speech or runtime synthesis."""
import json, pathlib, subprocess, wave, struct, math, random, hashlib
OUT=pathlib.Path('.local/worldSoundscapes/media');OUT.mkdir(parents=True,exist_ok=True)
RATE=24000
sources={
 'birds':('asset-library/audio/ambient/oga-bird-chirping/birdchirping071414.wav','asset-library/audio/ambient/oga-bird-chirping/SOURCE.txt'),
 'sand':('asset-library/audio/sfx/oga-fantozzi-footsteps/Fantozzi-footsteps/ogg/Fantozzi-SandL1.ogg','asset-library/audio/sfx/oga-fantozzi-footsteps/SOURCE.txt'),
 'stone':('asset-library/audio/sfx/oga-fantozzi-footsteps/Fantozzi-footsteps/ogg/Fantozzi-StoneL1.ogg','asset-library/audio/sfx/oga-fantozzi-footsteps/SOURCE.txt'),
 'carpet':('asset-library/audio/sfx/kenney/impact-sounds/Audio/footstep_carpet_000.ogg','asset-library/audio/sfx/kenney/impact-sounds/License.txt'),
 'book':('asset-library/audio/sfx/kenney/rpg-audio/Audio/bookFlip1.ogg','asset-library/audio/sfx/kenney/rpg-audio/License.txt'),
 'door':('asset-library/audio/sfx/kenney/rpg-audio/Audio/doorOpen_1.ogg','asset-library/audio/sfx/kenney/rpg-audio/License.txt'),
 'cloth':('asset-library/audio/sfx/kenney/rpg-audio/Audio/cloth1.ogg','asset-library/audio/sfx/kenney/rpg-audio/License.txt'),
 'wood':('asset-library/audio/sfx/kenney/impact-sounds/Audio/impactWood_light_000.ogg','asset-library/audio/sfx/kenney/impact-sounds/License.txt')}
hashfile=lambda p:hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def texture(kind):
 rng=random.Random({'wind':91201,'water':91202,'waves':91203,'fire':91204}[kind]);size=RATE*8;out=[];low=0;slow=0
 for i in range(size):
  noise=rng.uniform(-1,1);low=low*.94+noise*.06;slow=slow*.999+noise*.001
  # Non-tonal amplitude swell and broadband noise, never pitched notes or melodies.
  envelope=.45+.15*math.sin(2*math.pi*i/size) if kind=='waves' else .65
  v=(low+slow*5)*envelope if kind in ('wind','waves') else (noise*.17+low*.8) if kind=='water' else low*.2+(noise if rng.random()<.001 else 0)*.5
  out.append(v)
 return out
rows=[]
for key in ['wind','water','waves','fire',*sources]:
 provenance={}
 if key in sources:
  src,licence=sources[key];limit='8' if key=='birds' else '2'
  raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',src,'-t',limit,'-ac','1','-ar',str(RATE),'-f','f32le','pipe:1'],check=True,capture_output=True).stdout
  assert raw and len(raw)%4==0
  values=list(struct.unpack('<'+'f'*(len(raw)//4),raw));provenance={'source':src,'sourceSHA256':hashfile(src),'licence':'CC0 per exact local source record','licencePath':licence,'licenceSHA256':hashfile(licence),'transform':'decode mono 24kHz, bounded excerpt, scale and zero-edge fade; original unchanged'}
 else:
  values=texture(key);provenance={'source':'scripts/worldSoundscapesPCM.py','sourceSHA256':hashfile(__file__),'licence':'original procedural file, project-owned candidate','transform':'deterministic seeded broadband texture, no music/voice/recitation'}
 assert all(math.isfinite(v) for v in values)
 maximum=max(abs(v) for v in values);assert maximum>0
 target=.10 if key in ('sand','stone','carpet','door','wood') else .065
 values=[v*target/maximum for v in values];fade=min(int(RATE*(.12 if key in ('wind','waves','fire','water','birds') else .012)),len(values)//4)
 for i in range(fade):
  gain=math.sin(math.pi*.5*i/max(1,fade-1))**2;values[i]*=gain;values[-1-i]*=gain
 pcm=[max(-32767,min(32767,round(v*32767))) for v in values];path=OUT/(key+'.wav')
 with wave.open(str(path),'wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(RATE);f.writeframes(struct.pack('<'+'h'*len(pcm),*pcm))
 with wave.open(str(path),'rb') as f:assert f.getnframes()==len(pcm) and f.getsampwidth()==2 and f.getframerate()==RATE
 peak=max(abs(v) for v in pcm)/32767;rms=math.sqrt(sum((v/32767)**2 for v in pcm)/len(pcm));assert 0<peak<=.101 and rms<.07 and pcm[0]==pcm[-1]==0
 rows.append({'id':key,'path':'assets/opening/worldSoundscapes/'+key+'.wav','privatePath':str(path),'bytes':path.stat().st_size,'sha256':hashfile(path),'duration':len(pcm)/RATE,'sampleRate':RATE,'channels':1,'bits':16,'peak':peak,'rms':rms,'firstLast':[pcm[0],pcm[-1]],'provenance':provenance,'qualityAcceptance':'no audible/native/owner audition','actualPlayback':False})
path=pathlib.Path('.local/worldSoundscapes/pcm-evidence.json');path.write_text(json.dumps({'fileOnly':True,'decodedReused':8,'originalProcedural':4,'runtimeGeneration':False,'music':False,'voice':False,'recitation':False,'entries':rows},indent=2));print(json.dumps({'files':len(rows),'decodedReused':8,'originalProcedural':4,'bytes':sum(r['bytes'] for r in rows),'zeroDevicePlayback':True}))
