"""Record the unconnected native construction, preserving the earlier groundwork snapshot."""
from pathlib import Path
from PIL import Image
import json,hashlib,subprocess,re
ROOT=Path(__file__).resolve().parents[1]
TARGET=ROOT/'docs/complete-game/animal-care-construction-evidence.json'
assert not TARGET.exists(),'This historical construction snapshot already exists.'
hash_file=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
data=json.loads((ROOT/'public/assets/opening/placements.json').read_text())
assets={k:v for k,v in data['assets'].items() if k.startswith('animal-care-')}
assert len(data['maps'])==140 and len(data['assets'])==679 and len(data['peopleRows'])==124
assert len(assets)==35 and len([v for v in assets.values() if v.get('original')])==31
old=Image.open('/tmp/gogo-animal-prior-people.png').convert('RGBA')
now=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA')
assert old.tobytes()==now.crop((0,0,old.width,old.height)).tobytes()
assert data['peopleRows'][:118]==json.loads(Path('/tmp/gogo-animal-prior-rows.json').read_text())
for p,digest in json.loads(Path('/tmp/gogo-animal-prior-art-hashes.json').read_text()).items():
 if p!='public/assets/opening/people.png':assert hash_file(ROOT/p)==digest,p
for key,meta in assets.items():
 im=Image.open(ROOT/'public/assets/opening'/f'{key}.png').convert('RGBA')
 assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
 if meta.get('existing'):
  source=Image.open(ROOT/meta['existing']).convert('RGBA')
  for i,(x,y,w,h) in enumerate(meta['nativeCells']):
   cell=source.crop((x,y,x+w,y+h));actual=im.crop((i*w,0,(i+1)*w,h))
   if key.endswith('-idle'):assert cell.tobytes()==actual.tobytes(),key
   else:
    assert all(cell.getpixel((xx,yy))==actual.getpixel((xx,yy)) for yy in range(h) for xx in range(w) if cell.getpixel((xx,yy))[3]==255),key
# Native opaque fence pixels must actually be present in the indoor ground.
fence=Image.open(ROOT/'public/assets/kenmi/base/outdoor-decoration/fences.png').convert('RGBA').crop((32,0,48,16))
stable=Image.open(ROOT/'public/assets/opening/ground-animalstable.png').convert('RGBA').crop((5*16,4*16,6*16,5*16))
assert all(fence.getpixel((x,y))==stable.getpixel((x,y)) for y in range(16) for x in range(16) if fence.getpixel((x,y))[3]==255)
meta=json.loads((ROOT/'docs/stills-complete-opening/things.json').read_text())['screens']
new_maps=[k for k,m in data['maps'].items() if m['districtId']=='farmland:animals']
new_stills=[k for k in meta if any(k.startswith(m+'-') for m in new_maps) or k.startswith('animal-care-')]
assert len(meta)==743 and len(new_stills)==35
for p in new_stills:
 im=Image.open(ROOT/'docs/stills-complete-opening/png'/p);im.load();assert im.width>0
states=json.loads((ROOT/'docs/stills-complete-opening/states.json').read_text());state_ids=[k for k in states if k.startswith('animal-care-')];assert len(state_ids)==11
result=subprocess.run(['node','--input-type=module','-e',"import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';import models from './src/data/opening/audioModels.json' with {type:'json'};console.log(JSON.stringify({words:Object.keys(NATIVE_WORDS).length,models:Object.keys(models).length}));"],cwd=ROOT,capture_output=True,text=True,check=True)
counts=json.loads(result.stdout);assert counts=={'words':309,'models':691}
tests=Path('/tmp/gogo-animal-care-construction-tests.log').read_text();build=Path('/tmp/gogo-animal-care-construction-build.log').read_text();stills=Path('/tmp/gogo-animal-care-stills.log').read_text()
assert '127 passed (127)' in tests and '26 tests' in tests and '8 passed (8)' in tests
assert 'Rendered 743 opening stills' in stills
match=re.search(r'precache: (\d+) files, build ([a-f0-9]+)',build);assert match and int(match[1])==3754
sources=['src/data/oasis/animalCare.js','src/data/oasis/animalCareCurriculum.js','src/data/oasis/animalCarePlaces.js','src/data/oasis/journey.js','src/data/opening/placements.js','src/data/__tests__/animalCare.test.js','scripts/build-animal-care-assets.py','scripts/build-opening-assets.py','scripts/build-opening.mjs','docs/stills/sprites.py','public/assets/opening/placements.json','docs/stills-complete-opening/states.json']
proof={'scope':'Native construction and rendered saved-stage projections only, not a playable animal-care district','parentCheckpoint':subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip(),'sourceHashes':{p:hash_file(ROOT/p) for p in sources},'registeredWordsUnchanged':309,'developmentModelsUnchanged':691,'nativeTrialCountUnchanged':21,'connectedPriorPlaces':134,'nativeSceneDefinitions':140,'newDistrictSceneIds':[data['maps'][k]['mapId'] for k in new_maps],'newArtEntries':35,'originalGeneratedEntries':31,'derivedKenmiEntries':4,'newCastRows':6,'prior118RowsAndPixelsUnchanged':True,'earlierArtHashesUnchanged':True,'newNativeCellsPreserved':True,'interiorFenceOpaquePixelsMatchNativeSource':True,'actualMapAndArtDimensions':{k:[data['maps'][k]['width'],data['maps'][k]['height']] for k in new_maps},'artDimensionsAndHashes':{k:{'dimensions':[v['w'],v['h']],'sha256':hash_file(ROOT/'public/assets/opening'/f'{k}.png'),'existing':v.get('existing'),'original':v.get('original')} for k,v in assets.items()},'sharedStillCount':743,'newSharedStills':35,'validatedStateRecipes':state_ids,'stillHashes':{p:hash_file(ROOT/'docs/stills-complete-opening/png'/p) for p in new_stills},'checks':{'animalCare':26,'total':127,'files':8,'exitCode':0,'logSha256':hash_file('/tmp/gogo-animal-care-construction-tests.log')},'rootBuild':{'id':match[2],'precacheFiles':int(match[1]),'exitCode':0,'logSha256':hash_file('/tmp/gogo-animal-care-construction-build.log'),'publicBrowserProof':False},'finalRender':{'exitCode':0,'afterBuildConfirmedTerminal':True,'logSha256':hash_file('/tmp/gogo-animal-care-stills.log')},'stageProjectionsAreNotWalkingEvidence':True,'sceneAndVoiceHumanReview':'pending','kenmiWebUseConfirmation':'pending per existing licence record','candidateDefinitionsUnregistered':10,'unchangedReusedDefinitions':10,'originalModelsUnvoiced':28,'controlsConnected':False,'normalForwardGateConnected':False,'normalAndDemoBrowserJourney':'not run','newDownloadPurchasePaidVoice':False,'releaseReady':False}
TARGET.write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'newScenes':len(new_maps),'newArtEntries':len(assets),'newStills':len(new_stills),'checks':127,'rootBuild':match[2]}))
