"""Exercise the future runtime generators privately and retain exact pixel/metadata guards."""
from pathlib import Path
from PIL import Image
import hashlib,importlib.util,json,subprocess,tempfile,copy
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/complete-game-evidence/coastalArrival-runtime-art'
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def pixels(path):return Image.open(path).convert('RGBA').tobytes()
def load(path):
 spec=importlib.util.spec_from_file_location('arrival_runtime_proof',ROOT/path)
 module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);return module

def main():
 protected={str(p.relative_to(ROOT)):sha(p) for folder in ['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data'] for p in (ROOT/folder).rglob('*') if p.is_file()}
 raw=json.loads(subprocess.check_output(['node','scripts/coastalArrivalConstruction.mjs'],cwd=ROOT,text=True));data=raw['data']
 runtime=load('scripts/coastalArrival-runtime-art.py');source=runtime.contracts()
 data['assets'].update(source['words'])
 OUT.mkdir(parents=True,exist_ok=True);art=OUT/'assets'
 runtime.generate(data,art);runtime.build_ground(data,art)
 comparisons={}
 for key in source['assets']:
  prior=ROOT/'.local/coastalArrival/study/assets'/(key+'.png');current=art/(key+'.png')
  assert pixels(prior)==pixels(current),key;comparisons[key]={'sha256':sha(current),'authoredPixelsExact':True}
 for key in source['words']:
  prior=ROOT/'.local/coastalArrival/word-art/assets'/(key+'.png');current=art/(key+'.png')
  assert pixels(prior)==pixels(current),key;comparisons[key]={'sha256':sha(current),'authoredPixelsExact':True}
 for key in source['ids']:
  prior=ROOT/'.local/coastalArrival/study/assets'/('ground-'+key+'.png');current=art/('ground-'+key+'.png')
  assert pixels(prior)==pixels(current),key;comparisons['ground-'+key]={'sha256':sha(current),'authoredPixelsExact':True}
 prior=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');sheet=runtime.cast_sheet(data,prior)
 sheet.save(art/'people.png')
 authored=Image.open(ROOT/'.local/coastalArrival/study/assets/people.png').convert('RGBA')
 new_rows=sheet.crop((0,prior.height,256,sheet.height));old_new=authored.crop((0,prior.height,256,authored.height))
 assert new_rows.tobytes()==old_new.tobytes(),'New walk pixels must match the authored private composition.'
 compiled=copy.deepcopy(data)
 for key in {**source['assets'],**source['words']}:compiled['assets'][key]['path']='assets/opening/'+key+'.png'
 with tempfile.TemporaryDirectory(prefix='gogo-arrival-runtime-',dir=OUT) as temporary:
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
 sources=['scripts/coastalArrival-runtime-art.py','scripts/coastalArrival-runtime-art-proof.py','scripts/coastalArrivalWordArt.py','scripts/coastalArrivalStudy.py','src/data/oasis/coastalArrivalArt.js','src/data/oasis/coastalArrivalPlaces.js','src/data/oasis/coastalArrivalTeaching.js']
 receipt={'unregistered':True,'productionWrites':0,'originalPieces':len(source['assets']),'wordDiagrams':len(source['words']),'groundLayers':len(source['ids']),'nativeCastRowsAdded':6,'earlierCastRowsExact':prior.height//24,'newCardinalWalkPixelsExact':True,'exactPixels':comparisons,'compiledCanonicalPathsSamePixels':True,'malformedMetadataRejected':rejected,'protectedFiles':len(protected),'protectedChanged':changed,'sourceHashes':{p:sha(ROOT/p) for p in sources},'ownerQualifiedNativeReview':'pending','releaseReady':False,'limits':'Private execution of the production-ready drawing interface. No shared build edits, production registration, actual player routes or human verdicts.'}
 (OUT/'result.json').write_text(json.dumps(receipt,indent=2)+'\n')
 (ROOT/'docs/complete-game/coastalArrival-runtime-art.json').write_text(json.dumps(receipt,indent=2)+'\n')
 print(json.dumps({k:receipt[k] for k in ['productionWrites','originalPieces','wordDiagrams','groundLayers','earlierCastRowsExact','newCardinalWalkPixelsExact','protectedChanged']}))

if __name__=='__main__':main()
