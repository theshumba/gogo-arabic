"""Private optional-path and malformed metadata exercises, no production import."""
from pathlib import Path
import importlib.util,json,hashlib,copy,subprocess
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
spec=importlib.util.spec_from_file_location('palaceAudience_private_art',ROOT/'scripts/palaceAudienceStudy.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
data=json.loads(subprocess.check_output(['node','scripts/palaceAudienceConstruction.mjs'],cwd=ROOT,text=True))['data'];data['assets']={k:v for k,v in data['assets'].items()if k.startswith('palaceAudience-')}
protected={str(p.relative_to(ROOT)):sha(p)for p in(ROOT/'public/assets/opening').rglob('*')if p.is_file()}
out=ROOT/'.local/palaceAudience/media-guards';out.mkdir(parents=True,exist_ok=True)
for shape in ('without-path','canonical-path'):
 m.ART=out/shape;m.ART.mkdir(exist_ok=True);d=copy.deepcopy(data)
 for k,v in d['assets'].items():
  if shape=='without-path':v.pop('path',None)
  else:v['path']='assets/opening/'+k+'.png'
 m.draw_assets(d)
assert all(sha(out/'without-path'/(k+'.png'))==sha(out/'canonical-path'/(k+'.png'))for k in data['assets'])
mutations=[lambda v:v.update(w=33),lambda v:v.update(h=25),lambda v:v.update(original='other.py'),lambda v:v.update(path='assets/opening/other.png'),lambda v:v.update(path='../public/other.png'),lambda v:v.update(extra=True),lambda v:v.pop('w'),lambda v:v.pop('original'),lambda v:v.update(path=None)]
for i,mutate in enumerate(mutations):
 d=copy.deepcopy(data);mutate(d['assets']['palaceAudience-blank']);m.ART=out/('invalid-'+str(i));m.ART.mkdir(exist_ok=True)
 try:m.draw_assets(d)
 except (AssertionError,KeyError):pass
 else:raise AssertionError('Malformed metadata accepted: '+str(i))
changed=[p for p,h in protected.items()if sha(ROOT/p)!=h];assert not changed
result={'privateOnly':True,'exactAssets':len(data['assets']),'optionalExactCanonicalPathPixelEquivalent':True,'malformedRejected':len(mutations),'protectedPublicFiles':len(protected),'protectedChanged':changed,'productionWrites':0,'ownerReview':'pending'}
(out/'evidence.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result))
