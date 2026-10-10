"""Private exact metadata/pixel checks for the owned unregistered Palace art."""
import copy,hashlib,importlib.util,json,pathlib,subprocess
ROOT=pathlib.Path(__file__).resolve().parents[1];OUT=ROOT/'.local/palaceArrival/generator-checks'
s=importlib.util.spec_from_file_location('palaceArrivalOwnedArt',ROOT/'scripts/palaceArrivalStudy.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
data=json.loads(subprocess.check_output(['node','scripts/palaceArrivalConstruction.mjs'],cwd=ROOT,text=True))['data'];owned={k:v for k,v in data['assets'].items()if k.startswith('palaceArrival-')};data={**data,'assets':owned}
protected={str(p.relative_to(ROOT)):sha(p)for p in(ROOT/'public/assets/opening').rglob('*')if p.is_file()}
first=OUT/'without-path';second=OUT/'with-path';first.mkdir(parents=True,exist_ok=True);second.mkdir(parents=True,exist_ok=True);m.ART=first;m.draw_assets(data)
canonical=copy.deepcopy(data)
for key,meta in canonical['assets'].items():meta['path']='assets/opening/'+key+'.png'
m.ART=second;m.draw_assets(canonical)
from PIL import Image
for key in owned:assert Image.open(first/(key+'.png')).tobytes()==Image.open(second/(key+'.png')).tobytes()
key='palaceArrival-facade';meta=copy.deepcopy(owned[key]);bad=[{**meta,'w':255},{**meta,'h':111},{**meta,'original':'other.py'},{**meta,'unknown':True},{**meta,'path':'assets/opening/other.png'},{k:v for k,v in meta.items()if k!='w'},{k:v for k,v in meta.items()if k!='h'},{k:v for k,v in meta.items()if k!='original'},{**meta,'w':None}]
rejects=0
for index,row in enumerate(bad):
 target=OUT/('rejected-'+str(index));target.mkdir(parents=True,exist_ok=True);m.ART=target
 try:m.draw_assets({**data,'assets':{key:row}})
 except(AssertionError,KeyError,TypeError,ValueError):rejects+=1
 else:raise AssertionError('Malformed metadata passed: '+str(index))
 assert not list(target.glob('*.png'))
changed=[p for p,h in protected.items()if sha(ROOT/p)!=h];assert not changed
proof={'privateOnly':True,'ownedPieces':len(owned),'optionalCanonicalPathIdenticalPixels':len(owned),'malformedMetadataRejected':rejects,'productionFilesPreserved':len(protected),'productionChanged':changed,'productionWrites':0};(OUT/'result.json').write_text(json.dumps(proof,indent=2)+'\n');print(json.dumps(proof))
