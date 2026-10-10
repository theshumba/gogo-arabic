"""Exact private owned metadata exercises, no production import."""
from pathlib import Path
import json,hashlib,copy,subprocess,sys
sys.dont_write_bytecode=True
from palaceScholarStudy import ROOT,draw_assets
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def run(ns):
 data=json.loads(subprocess.check_output(['node','scripts/'+ns+'Construction.mjs'],cwd=ROOT,text=True))['data'];data['assets']={k:v for k,v in data['assets'].items()if k.startswith(ns+'-')}
 before={str(p.relative_to(ROOT)):sha(p)for p in(ROOT/'public/assets/opening').rglob('*')if p.is_file()};out=ROOT/'.local'/ns/'media-guards';out.mkdir(parents=True,exist_ok=True)
 for shape in('without-path','canonical-path'):
  target=out/shape;target.mkdir(exist_ok=True);d=copy.deepcopy(data)
  for k,v in d['assets'].items():
   if shape=='without-path':v.pop('path',None)
   else:v['path']='assets/opening/'+k+'.png'
  draw_assets(d,target,ns)
 assert all(sha(out/'without-path'/(k+'.png'))==sha(out/'canonical-path'/(k+'.png'))for k in data['assets'])
 mutations=[lambda v:v.update(w=33),lambda v:v.update(h=25),lambda v:v.update(original='other.py'),lambda v:v.update(path='assets/opening/other.png'),lambda v:v.update(path='../public/other.png'),lambda v:v.update(extra=True),lambda v:v.pop('w'),lambda v:v.pop('original'),lambda v:v.update(path=None)]
 for i,mutate in enumerate(mutations):
  d=copy.deepcopy(data);mutate(next(iter(d['assets'].values())));target=out/('malformed-'+str(i));target.mkdir(exist_ok=True)
  try:draw_assets(d,target,ns)
  except(AssertionError,KeyError):continue
  raise AssertionError('Malformed metadata was accepted')
 changed=[p for p,h in before.items()if not(ROOT/p).is_file()or sha(ROOT/p)!=h];assert not changed
 proof={'privateOnly':True,'exactAssets':len(data['assets']),'malformedRejected':len(mutations),'optionalCanonicalPathIdenticalPixels':True,'protectedPublicFiles':len(before),'protectedChanged':changed,'productionWrites':0}
 (out/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':run('palaceScholar')
