"""Check actual exports and complete source coverage, independently of drawing logic."""
from pathlib import Path
from collections import Counter
import json,hashlib,zipfile
from PIL import Image
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[1];OUT=HERE/'out'
rows=json.loads((OUT/'original-manifest.json').read_text());assert len(rows)==448
assert sum(d['animated'] for d in rows)==98
assert len({d['id'] for d in rows})==448
assert all(d['family'] not in ('animal','waterlife') and d['id'] not in ('effect-fireflies','effect-butterfly-flutter') for d in rows)
seen={};structural={};frame_count=0
for d in rows:
 w,h=d['nativeSize'];p=OUT/'originals'/(d['id']+'.png');im=Image.open(p);assert im.mode=='RGBA';assert im.size==(w*d['frameCount'],h)
 assert im.getextrema()[3][0]==0 and im.getextrema()[3][1]>0
 assert 0<=d['anchor'][0]<w and 0<=d['anchor'][1]<h
 fs=[]
 for f in d['frames']:
  assert f['w']==w and f['h']==h and f['duration']>0
  assert 0<=f['x']<=im.width-w and 0<=f['y']<=im.height-h
  fs.append(im.crop((f['x'],f['y'],f['x']+w,f['y']+h)))
 assert len(fs)==d['frameCount'];assert (len({f.tobytes() for f in fs})>1)==d['animated']
 assert fs[0].tobytes()==Image.open(OUT/'originals'/(d['id']+'-still.png')).tobytes()
 assert fs[0].tobytes()==Image.open(OUT/'originals'/(d['id']+'.webp')).convert('RGBA').tobytes()
 # Ignore RGB in fully transparent pixels when checking recolour-only designs.
 palette={};code=[]
 for px in fs[0].getdata():
  px=px if px[3] else (0,0,0,0);palette.setdefault(px,len(palette));code.append(palette[px])
 key=(w,h,hashlib.sha256(bytes(code)).hexdigest());assert key not in structural,(d['id'],structural.get(key));structural[key]=d['id']
 key=(w,h,hashlib.sha256(fs[0].tobytes()).hexdigest());assert key not in seen;seen[key]=d['id'];frame_count+=len(fs)
with zipfile.ZipFile(OUT/'gogo-original-assets.zip') as z:
 assert len(z.namelist())==1793
 assert all(name.startswith('gogo-original-assets/') for name in z.namelist())
 assert z.testzip() is None
inventory=json.loads((OUT/'file-inventory.json').read_text());catalogue=json.loads((OUT/'catalogue.json').read_text());paths={x['path'] for x in inventory};represented=set()
for e in catalogue['entries']:
 if e['era']=='existing':represented.add(e['path']);represented.update(a['path'] for a in e['aliases'])
 if e['licenceStatus'] in ('prohibited','non-commercial','unverified'):assert e['fit']!='usable'
assert paths==represented,(len(paths-represented),len(represented-paths))
assert len({e['id'] for e in catalogue['entries']})==len(catalogue['entries'])
assert sum(e['era']=='new' for e in catalogue['entries'])==448
for e in catalogue['entries']:
 if e['era']=='new':assert e['nativeSize']==list(Image.open(OUT/'originals'/(e['id']+'-still.png')).size)
# Scene metadata must name exactly the placements used by each study.
things=json.loads((OUT/'scenes/things.json').read_text())['screens'];assert len(things)==6
for name,data in things.items():
 w,h=Image.open(OUT/'scenes'/name).size
 for p in data['things']:assert p['x']>=0 and p['y']>=0 and (p['x']+p['w'])*16<=w and (p['y']+p['h'])*16<=h,(name,p)
result=dict(designs=len(rows),animated=98,frames=frame_count,uniqueColourIndependentDrawings=len(structural),sourceFilesCovered=len(paths),catalogueEntries=len(catalogue['entries']),archiveFiles=1793,scenes=6)
(OUT/'validation.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result))
