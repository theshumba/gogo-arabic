"""Record the final public Animal-care build without retaining player saves."""
from pathlib import Path
import hashlib, json, re, subprocess, wave
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
hash_file=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
proof=json.loads(Path('/tmp/gogo-animal-care-build-evidence.json').read_text())
assert proof['browser']=='Firefox' and proof['publicControlsOnly'] and not proof['developmentHooks']
assert proof['actualPhoneStableReturn']
assert proof['normalSaveAbsent'] and not proof['errors'] and proof['allOpeningRequestsSuccessful']
assert len(proof['turns'])==14 and len(proof['allNewClipsDecodeAndEnd'])==38
for p,digest in proof['sourceHashes'].items():assert hash_file(ROOT/p)==digest,p
manifest=json.loads((ROOT/'public/assets/opening/audio/animal-care-manifest.json').read_text())
assert len(manifest)==38
clips={}
for id,meta in manifest.items():
 p=ROOT/'public/assets/opening/audio'/meta['file']
 with wave.open(str(p)) as w:
  assert w.getnframes()>0
  clips[id]={'file':meta['file'],'frames':w.getnframes(),'sampleRate':w.getframerate(),'sha256':hash_file(p)}
prior=json.loads(Path('/tmp/gogo-animal-connected-prior-audio.json').read_text())
assert len(prior)==717
for p,digest in prior.items():assert hash_file(ROOT/p)==digest,p
compiled=json.loads((ROOT/'public/assets/opening/placements.json').read_text())
assert len(compiled['maps'])==140 and len(compiled['peopleRows'])==124 and len(compiled['assets'])==679
counts=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';import models from './src/data/opening/audioModels.json' with {type:'json'};import {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';console.log(JSON.stringify({words:Object.keys(NATIVE_WORDS).length,models:Object.keys(models).length,trials:Object.keys(NATIVE_TRIALS).length}));"],cwd=ROOT,text=True))
assert counts=={'words':319,'models':729,'trials':25}
screens=json.loads((ROOT/'docs/stills-complete-opening/things.json').read_text())['screens']
assert len(screens)==743
stills={}
for name in screens:
 p=ROOT/'docs/stills-complete-opening/png'/name
 with Image.open(p) as im:im.load();assert im.width>0 and im.height>0
 if name.startswith(('animal-care-','keepersyard-','pastureroute-','animalfeedstore-','animalstable-','animalcareroom-','keeperhome-')) or name=='fruitpath-full.png':stills[name]=hash_file(p)
assets={}
for name in compiled['assets']:
 if name.startswith('animal-care-'):
  p=ROOT/'public/assets/opening'/f'{name}.png'
  with Image.open(p) as im:im.load();assets[name]={'dimensions':list(im.size),'sha256':hash_file(p)}
for id in list(manifest)[:10]:
 p=ROOT/'public/assets/opening'/f'word-{id}.png'
 with Image.open(p) as im:im.load();assets['word-'+id]={'dimensions':list(im.size),'sha256':hash_file(p)}
tests=Path('/tmp/gogo-animal-care-connected-tests.log').read_text();build=Path('/tmp/gogo-animal-care-connected-build.log').read_text();render=Path('/tmp/gogo-animal-care-connected-stills.log').read_text()
assert '148 passed (148)' in tests and '12 passed (12)' in tests
assert 'Rendered 743 opening stills' in render
m=re.search(r'precache: (\d+) files, build ([a-f0-9]+)',build);assert m and int(m[1])==3803 and m[2]==proof['buildVersion']
proof.update(parentCheckpoint=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip(),
 counts={**counts,'nativeDistrictTrials':22,'masterChallengesAndPages':3,'connectedSourcePlaces':140,'cast':124,'art':679,'stills':743},
 wordBank={'newDefinitions':10,'unchangedReuses':10,'districtWords':20,'qualifiedReview':'pending'},
 generatedLocalDevelopmentClips=clips,prior717AudioFilesUnchanged=True,
 checks={'total':148,'files':12,'exitCode':0,'logSha256':hash_file('/tmp/gogo-animal-care-connected-tests.log')},
 pagesBuild={'id':m[2],'precacheFiles':3803,'exitCode':0,'logSha256':hash_file('/tmp/gogo-animal-care-connected-build.log')},
 finalRender={'count':743,'exitCode':0,'afterBuildConfirmedTerminal':True,'logSha256':hash_file('/tmp/gogo-animal-care-connected-stills.log')},
 assetDimensionsAndHashes=assets,stillHashes=stills,
 additionalSourceHashes={p:hash_file(ROOT/p) for p in ['public/assets/opening/placements.json','public/assets/opening/ground-fruitpath.png','src/data/opening/audioModels.json','scripts/build-road-audio.mjs','scripts/opening-audio-manifest.mjs','src/components/Opening/AnimalCareMoment.test.jsx','src/data/__tests__/animalCareCommands.test.js','src/data/__tests__/animalCare.test.js']},
 publicDriverLogSha256=hash_file('/tmp/gogo-animal-care-public.log'),normalProfiles={'reader':'pending','letters':'pending','beginner':'pending'},
 fullRegression='pending',humanDurationSpeechAndTransfer='pending',ownerSceneReview='pending',nativeLanguageAndVoiceReview='pending',kenmiWebUseConfirmation='pending per existing licence record',releaseReady=False)
(ROOT/'docs/complete-game/animal-care-build-evidence.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'checks':148,'pagesBuild':m[2],'publicClips':38,'stills':743,'normalProfiles':'pending'}))
