"""Retain the connected Workshop public checkpoint, without storing player saves."""
from pathlib import Path
import hashlib,json,re,subprocess,wave,array,sys
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
hash_file=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
proof=json.loads(Path('/tmp/gogo-workshops-build-evidence.json').read_text())
assert proof['browser']=='Firefox' and proof['publicControlsOnly'] and not proof['developmentHooks']
assert proof['actualPhoneMillReturn'] and proof['normalSaveAbsent'] and not proof['errors']
assert proof['allOpeningRequestsSuccessful'] and proof['normalLearningLeafNotPersistedInDemo']
assert len(proof['turns'])==14 and len(proof['allNewClipsDecodeAndEnd'])==36
assert all(p['partialProgress'] in (1,2) and p['finishedMinute']>=p['placedMinute']+3 for p in proof['production'])
for p,digest in proof['sourceHashes'].items():assert hash_file(ROOT/p)==digest,p
manifest=json.loads((ROOT/'public/assets/opening/audio/farm-workshops-manifest.json').read_text());assert len(manifest)==36
clips={}
for id,meta in manifest.items():
 p=ROOT/'public/assets/opening/audio'/meta['file']
 with wave.open(str(p)) as w:
  assert w.getnframes()>0 and w.getsampwidth()==2
  samples=array.array('h',w.readframes(w.getnframes()))
  if sys.byteorder!='little':samples.byteswap()
  peak=max(abs(x) for x in samples);assert peak>0
  clips[id]={'file':meta['file'],'frames':w.getnframes(),'sampleRate':w.getframerate(),'peak':peak,'sha256':hash_file(p)}
prior=json.loads(Path('/tmp/gogo-workshops-before-work.json').read_text())
changed=[p for p,digest in prior.items() if hash_file(ROOT/p)!=digest]
assert set(changed)=={'public/assets/opening/placements.json','public/assets/opening/ground-pastureroute.png','docs/stills-complete-opening/png/pastureroute-full.png'}
# The immediately preceding commit additionally holds the four maker-position stills.
tracked=subprocess.check_output(['git','ls-files','public/assets/opening/audio','public/assets/opening','docs/stills-complete-opening/png'],cwd=ROOT,text=True).splitlines()
actual_changes=[]
for p in tracked:
 if (ROOT/p).read_bytes()!=subprocess.check_output(['git','show','HEAD:'+p],cwd=ROOT):actual_changes.append(p)
assert set(actual_changes)==set(changed)
prior_audio=[p for p in tracked if p.startswith('public/assets/opening/audio/')];prior_stills=[p for p in tracked if p.startswith('docs/stills-complete-opening/png/')]
assert len(prior_audio)==756 and len(prior_stills)==803
compiled=json.loads((ROOT/'public/assets/opening/placements.json').read_text())
assert len(compiled['maps'])==146 and len(compiled['peopleRows'])==130 and len(compiled['assets'])==726
counts=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';import models from './src/data/opening/audioModels.json' with {type:'json'};import {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';console.log(JSON.stringify({words:Object.keys(NATIVE_WORDS).length,models:Object.keys(models).length,trials:Object.keys(NATIVE_TRIALS).length}));"],cwd=ROOT,text=True))
assert counts=={'words':329,'models':765,'trials':26}
screens=json.loads((ROOT/'docs/stills-complete-opening/things.json').read_text())['screens'];assert len(screens)==803
stills={}
for name in screens:
 p=ROOT/'docs/stills-complete-opening/png'/name
 with Image.open(p) as im:im.load();assert im.width>0 and im.height>0
 if name.startswith(('farm-workshops-','workshopcourt-','millroute-','farmmill-','farmjoinery-','workshopseedstore-','apprenticehome-')) or name=='pastureroute-full.png':stills[name]=hash_file(p)
assets={}
for name in compiled['assets']:
 if name.startswith('farm-workshops-'):
  p=ROOT/'public/assets/opening'/f'{name}.png'
  with Image.open(p) as im:im.load();assets[name]={'dimensions':list(im.size),'sha256':hash_file(p)}
for id in list(manifest)[:10]:
 p=ROOT/'public/assets/opening'/f'word-{id}.png'
 with Image.open(p) as im:im.load();assets['word-'+id]={'dimensions':list(im.size),'sha256':hash_file(p)}
tests=Path('/tmp/gogo-workshops-connected-tests-final.log').read_text();extra=Path('/tmp/gogo-workshops-connected-learning-regression.log').read_text();build=Path('/tmp/gogo-workshops-connected-build.log').read_text();render=Path('/tmp/gogo-workshops-connected-stills.log').read_text()
assert '184 passed (184)' in tests and '14 passed (14)' in tests
assert '36 passed (36)' in extra and '5 passed (5)' in extra
assert 'Rendered 803 opening stills' in render
m=re.search(r'precache: (\d+) files, build ([a-f0-9]+)',build);assert m and int(m[1])==3903 and m[2]==proof['buildVersion']
proof.update(parentCheckpoint=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip(),
 counts={**counts,'nativeDistrictTrials':23,'masterChallengesAndPages':3,'connectedSourcePlaces':146,'cast':130,'art':726,'stills':803},
 wordBank={'newDefinitions':10,'unchangedReuses':10,'districtWords':20,'qualifiedReview':'pending'},generatedLocalDevelopmentClips=clips,
 priorMediaPreservation={'priorAudioFiles':756,'priorWavClips':688,'priorM4aClips':42,'allUnchanged':True,'priorStills':803,'unchangedStills':802,'expectedChangedFiles':changed},
 checks={'total':220,'files':19,'primary':{'total':184,'files':14,'exitCode':0,'handle':51454,'logSha256':hash_file('/tmp/gogo-workshops-connected-tests-final.log')},'earlierLearningAudio':{'total':36,'files':5,'exitCode':0,'handle':72690,'logSha256':hash_file('/tmp/gogo-workshops-connected-learning-regression.log')}},
 pagesBuild={'id':m[2],'precacheFiles':3903,'exitCode':0,'handle':3438,'logSha256':hash_file('/tmp/gogo-workshops-connected-build.log')},
 finalRender={'count':803,'exitCode':0,'handle':38077,'afterBuildConfirmedTerminal':True,'logSha256':hash_file('/tmp/gogo-workshops-connected-stills.log')},
 voiceGeneration={'initialSandboxExit':1,'initialError':'qamh: generated voice contains zero audio samples; existing file preserved','authorizedLocalVoiceHandle':54421,'exitCode':0,'logSha256':hash_file('/tmp/gogo-workshops-connected-audio.log')},
 assetDimensionsAndHashes=assets,stillHashes=stills,
 additionalSourceHashes={p:hash_file(ROOT/p) for p in ['public/assets/opening/placements.json','public/assets/opening/ground-pastureroute.png','src/data/opening/audioModels.json','scripts/build-road-audio.mjs','scripts/opening-audio-manifest.mjs','src/components/Opening/FarmWorkshopsMoment.test.jsx','src/data/__tests__/farmWorkshopsCommands.test.js','src/services/__tests__/farmWorkshopsDemo.test.js','scripts/record-farm-workshops-build.py']},
 publicDriverLogSha256=hash_file('/tmp/gogo-workshops-public-final3.log'),normalProfiles={'reader':'pending','letters':'pending','beginner':'pending'},
 fullRegression='pending',humanDurationSpeechAndTransfer='pending',ownerSceneReview='pending',nativeLanguageAndVoiceReview='pending',kenmiWebUseConfirmation='pending per existing licence record',releaseReady=False)
(ROOT/'docs/complete-game/farm-workshops-build-evidence.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'checks':220,'pagesBuild':m[2],'publicClips':36,'stills':803,'normalProfiles':'pending'}))
