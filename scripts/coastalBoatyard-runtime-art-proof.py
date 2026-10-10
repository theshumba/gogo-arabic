"""Exercise the future runtime generators privately and retain exact pixel/metadata guards."""
from pathlib import Path
from PIL import Image
import hashlib,importlib.util,json,subprocess,tempfile,copy
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/complete-game-evidence/coastalBoatyard-runtime-art'
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def pixels(path):return Image.open(path).convert('RGBA').tobytes()
def load(path):
 spec=importlib.util.spec_from_file_location('boatyard_runtime_proof',ROOT/path)
 module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);return module

def main():
 protected={str(p.relative_to(ROOT)):sha(p) for folder in ['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data'] for p in (ROOT/folder).rglob('*') if p.is_file()}
 raw=json.loads(subprocess.check_output(['node','scripts/coastalBoatyardConstruction.mjs'],cwd=ROOT,text=True));data=raw['data']
 runtime=load('scripts/coastalBoatyard-runtime-art.py');source=runtime.contracts()
 data['assets'].update(source['words'])
 OUT.mkdir(parents=True,exist_ok=True);art=OUT/'assets'
 runtime.generate(data,art);runtime.build_ground(data,art)
 comparisons={}
 for key in source['assets']:
  prior=ROOT/'.local/coastalBoatyard/study/assets'/(key+'.png');current=art/(key+'.png')
  assert pixels(prior)==pixels(current),key;comparisons[key]={'sha256':sha(current),'authoredPixelsExact':True}
 for key in source['words']:
  prior=ROOT/'.local/coastalBoatyard/word-art/assets'/(key+'.png');current=art/(key+'.png')
  assert pixels(prior)==pixels(current),key;comparisons[key]={'sha256':sha(current),'authoredPixelsExact':True}
 for key in source['ids']:
  prior=ROOT/'.local/coastalBoatyard/study/assets'/('ground-'+key+'.png');current=art/('ground-'+key+'.png')
  assert pixels(prior)==pixels(current),key;comparisons['ground-'+key]={'sha256':sha(current),'authoredPixelsExact':True}
 prior=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');sheet=runtime.cast_sheet(data,prior)
 sheet.save(art/'people.png')
 authored=Image.open(ROOT/'.local/coastalBoatyard/study/assets/people.png').convert('RGBA')
 authored_data=json.loads((ROOT/'.local/coastalBoatyard/study/placements.json').read_text())
 cast_ids=[row[0] for row in source['cast']];authored_start=authored_data['peopleRows'].index(cast_ids[0])
 assert authored_data['peopleRows'][authored_start:]==cast_ids
 assert authored.height==len(authored_data['peopleRows'])*24
 new_rows=sheet.crop((0,prior.height,256,sheet.height));old_new=authored.crop((0,authored_start*24,256,authored.height))
 # The current production foot outline is the shared INK. The retained private
 # image used a different outline for 18 stepping pixels per character row.
 # Retain the bounded outline/shadow delta instead of claiming identical cast.
 import sys
 sprites=sys.modules['sprites'];production_outline=tuple(sprites.INK)
 authored_outline=tuple(sprites.FIXED['f']);authored_shadow=tuple(sprites.FIXED['d']);hem_delta=[]
 for y in range(new_rows.height):
  for x in range(new_rows.width):
   old_pixel=old_new.getpixel((x,y));new_pixel=new_rows.getpixel((x,y))
   if old_pixel==new_pixel:continue
   assert y%24==22 and (x//16)%4 in (1,3)
   assert old_pixel in (authored_outline,authored_shadow) and new_pixel==production_outline
   hem_delta.append({'cast':cast_ids[y//24],'x':x,'rowY':22,'before':old_pixel,'after':new_pixel})
 assert len(hem_delta)==108
 assert sum(tuple(row['before'])==authored_outline for row in hem_delta)==84
 assert sum(tuple(row['before'])==authored_shadow for row in hem_delta)==24
 compiled=copy.deepcopy(data)
 for key in {**source['assets'],**source['words']}:compiled['assets'][key]['path']='assets/opening/'+key+'.png'
 with tempfile.TemporaryDirectory(prefix='gogo-boatyard-runtime-',dir=OUT) as temporary:
  temp=Path(temporary);runtime.generate(compiled,temp)
  assert all(pixels(art/(key+'.png'))==pixels(temp/(key+'.png')) for key in {**source['assets'],**source['words']})
  rejected=[]
  keys=[next(iter(source['assets'])),next(iter(source['words']))]
  for key in keys:
   for field,value in [('path','assets/opening/wrong.png'),('w',999),('original','scripts/wrong.py'),('unexpected',True)]:
    malformed=copy.deepcopy(compiled);malformed['assets'][key][field]=value
    try:runtime.generate(malformed,temp)
    except (AssertionError,KeyError):rejected.append(key+':'+field)
    else:raise AssertionError('Accepted malformed metadata '+key+':'+field)
  malformed=copy.deepcopy(compiled);del malformed['assets'][keys[0]]
  try:runtime.generate(malformed,temp)
  except KeyError:rejected.append('missing-world-asset')
  else:raise AssertionError('Accepted missing asset')
 changed=[p for p,h in protected.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 sources=['scripts/coastalBoatyard-runtime-art.py','scripts/coastalBoatyard-runtime-art-proof.py','scripts/coastalBoatyardWordArt.py','scripts/coastalBoatyardStudy.py','src/data/oasis/coastalBoatyardArt.js','src/data/oasis/coastalBoatyardPlaces.js','src/data/oasis/coastalBoatyardTeaching.js']
 receipt={'wordGeneratorDelta':json.loads((ROOT/'.local/complete-game-evidence/coastalBoatyard-word-generator-delta/delta.json').read_text()),'unregistered':True,'productionWrites':0,'originalPieces':len(source['assets']),'wordDiagrams':len(source['words']),'groundLayers':len(source['ids']),'nativeCastRowsAdded':6,'earlierCastRowsExact':prior.height//24,'newCardinalWalkPixelsExact':False,'authoredCastBodyAndGeometryExact':True,'outlinedWalkHemDelta':hem_delta,'exactPixels':comparisons,'compiledCanonicalPathsSamePixels':True,'malformedMetadataRejected':rejected,'protectedFiles':len(protected),'protectedChanged':changed,'sourceHashes':{p:sha(ROOT/p) for p in sources},'ownerQualifiedNativeReview':'pending','releaseReady':False,'limits':'Private execution of the drawing interface. The current shared walking outline differs from the earlier private cast by 18 stepping pixels per character; all other body/pose pixels and current 217 rows are exact. No shared build edits, production registration, actual player routes or human verdicts.'}
 (OUT/'result.json').write_text(json.dumps(receipt,indent=2)+'\n')
 (ROOT/'docs/complete-game/coastalBoatyard-runtime-art.json').write_text(json.dumps(receipt,indent=2)+'\n')
 print(json.dumps({k:receipt[k] for k in ['productionWrites','originalPieces','wordDiagrams','groundLayers','earlierCastRowsExact','newCardinalWalkPixelsExact','protectedChanged']}))

if __name__=='__main__':main()
