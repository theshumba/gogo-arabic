"""Original native Sea of Ink compositions, file outputs only, no production writes."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/seaOfInk/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def draw(data):
 p={k:tuple(v) for k,v in {**data['palette'],**data['coastalPalette']}.items()}
 for key in data['seaOfInkAssets']:
  m=data['assets'][key];w,h=m['w'],m['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);name=key.removeprefix('seaOfInk-')
  def box(b,t='linen',edge='coastInk'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='inkBlue',width=1):d.line(b,fill=p[t],width=width)
  def page(x,y,kind='dry',small=False):
   ww,hh=(7,10) if small else (12,12);box((x,y,x+ww-1,y+hh-1));line((x+2,y+2,x+ww-3,y+2),'linenShade')
   if kind!='blank':
    line((x+2,y+5,x+ww-3,y+5),'inkBlue');line((x+2,y+8,x+ww-4,y+8),'inkBlue')
   if kind=='wet':line((x+ww,y+5,x+ww+1,y+7),'blueCloth');d.point((x+ww+2,y+9),fill=p['blueCloth'])
   if kind=='finished':line((x+1,y,x+1,y+hh-1),'editionPlum',2);line((x+2,y+hh-2,x+ww-2,y+hh-2),'editionPlum')
  def pair(x,y,kind):
   page(x,y,kind);line((x+2,y-1,x+13,y-1),'linenShade');line((x+12,y-1,x+12,y+10),'linenShade')
  def workshop(x,y):
   box((x,y+3,x+7,y+9),'blueCloth');d.polygon([(x-1,y+3),(x+3,y),(x+8,y+3)],fill=p['roofLight']);box((x+2,y+6,x+4,y+9),'roof')
  def islet(x,y):
   d.ellipse((x,y+4,x+8,y+10),fill=p['leafCloth'],outline=p['coastInk']);box((x+2,y+1,x+6,y+7));line((x+3,y+3,x+5,y+3),'proofTeal')
  def route(kind):
   box((0,0,w-1,h-1));first='workshop' if kind.endswith('workshop-first') else 'islet';(workshop if first=='workshop' else islet)(3,3);(islet if first=='workshop' else workshop)(21,3);line((13,9,18,9),'proofTeal' if name.startswith('proof') else 'inkBlue');d.polygon([(17,7),(20,9),(17,11)],fill=p['proofTeal' if name.startswith('proof') else 'inkBlue']);line((4,19,27,19),'linenShade')
   if name.startswith('draft'):line((2,2,2,21),'editionPlum',2)
   elif name.startswith('proof'):line((23,16,25,18,29,14),'proofTeal')
   else:line((4,17,11,17),'leafShade');line((21,17,28,17),'leafShade')
  if name in ['workshop-front','chart-front']:
   box((5,19,w-6,h-8),'coastLight');box((2,12,w-3,23),'roofLight');line((4,14,w-5,14),'roof');line((6,25,w-7,25),'coastStone');line((6,36,w-7,36),'coastStone');box((26,42,43,71),'roof');box((8,40,19,53),'blueShade');box((47,40,57,53),'blueShade');line((13,42,13,51),'linen');line((51,42,51,51),'linen');box((7,h-8,w-8,h-1),'coastStone');box((23,26,43,36));line((26,29,40,29),'inkBlue');line((26,32,38,32),'proofTeal' if name=='chart-front' else 'inkBlue')
  elif name=='reader-canopy':
   for x in [5,w-10]:box((x,17,x+4,h-1),'roof')
   d.polygon([(1,17),(14,3),(w-15,3),(w-2,17),(w-3,25),(2,25)],fill=p['plumCloth'],outline=p['coastInk']);line((13,8,10,23),'linenShade');line((w-14,8,w-11,23),'linenShade');box((24,32,55,40),'roofLight');box((27,41,30,56),'roof');box((49,41,52,56),'roof');box((30,27,49,36));line((33,30,46,30),'proofTeal');line((33,33,44,33),'proofTeal')
  elif name=='rest-bench':
   box((1,7,w-2,17),'roofLight');line((3,12,w-4,12),'roof');box((4,18,8,h-1),'roof');box((w-9,18,w-5,h-1),'roof')
  elif name.startswith('held-'):
   kind=name.split('-')[1];(page if kind=='finished' else pair)(4,10,kind)
  elif name.startswith(('draft-','witness-')) or name.startswith('proof-') and name!='proof-empty':route(name)
  elif name.startswith('stock-'):
   count={'full':6,'four':4,'two':2,'empty':0}[name.split('-')[1]];box((1,2,30,21),'roofLight')
   for i in range(count):page(3+(i%3)*9,5+(i//3)*3,'blank',True)
   if count==0:d.rectangle((5,6,26,17),outline=p['linenShade'])
  elif name.startswith('copy-'):
   box((1,15,30,21),'roofLight');box((2,3,5,14),'roof');box((26,3,29,14),'roof');line((4,3,27,3),'roofLight',3);line((16,3,16,8),'coastInk',2);box((9,8,22,11),'inkBlue');pair(10,10,'wet' if name=='copy-wet' else 'blank')
   if name=='copy-empty':d.rectangle((10,11,21,20),fill=p['roofLight'],outline=p['coastInk'])
  elif name.startswith('dry-'):
   box((1,18,30,22),'roofLight');line((3,4,3,18),'roof',2);line((28,4,28,18),'roof',2);line((3,5,28,5),'roofLight',2)
   if name!='dry-empty':pair(9,7,'wet' if name=='dry-wet' else 'dry')
  elif name.startswith('bind-'):
   box((1,16,30,22),'roofLight');d.arc((2,2,12,12),0,320,fill=p['editionPlum'],width=2);line((6,12,15,14),'editionPlum')
   if name=='bind-ready':d.rectangle((16,3,27,14),outline=p['proofTeal']);line((17,15,29,15),'editionPlum');line((24,12,27,15,30,12),'editionPlum')
   else:d.rectangle((16,3,27,14),outline=p['linenShade'])
  elif name.startswith('edition-'):
   count={'zero':0,'one':1,'two':2,'three':3}[name.split('-')[1]];box((1,17,30,22),'roofLight')
   for i in range(count):page(2+i*10,5,'finished',True)
   if count==0:d.rectangle((5,6,26,16),outline=p['linenShade'])
  elif name=='proof-empty':
   box((0,0,w-1,h-1));d.rectangle((4,4,27,19),outline=p['proofTeal']);line((7,9,23,9),'linenShade')
  elif name.startswith('reading-'):
   box((0,0,w-1,h-1));kind=name.split('-')[1]
   if kind=='draft':page(3,5);line((2,3,2,20),'editionPlum',2);line((18,6,28,6),'inkBlue');line((18,12,27,12),'inkBlue')
   elif kind=='proof':route('workshop-first');line((24,17,26,19,30,14),'proofTeal')
   elif kind=='dry':page(4,5);line((20,5,20,15),'dryOchre');line((24,3,24,13),'dryOchre');line((28,5,28,15),'dryOchre')
   elif kind=='edition':
    for i in range(3):page(2+i*10,5,'finished',True)
  elif name.startswith('discovery-'):
   box((0,0,w-1,h-1));page(2,5);page(19,5,'finished');line((2,3,2,20),'editionPlum',2)
   if name=='discovery-found':line((12,17,16,20,21,14),'proofTeal',2)
   else:line((14,10,17,10),'linenShade')
  elif name=='word-tibaa':
   box((1,17,30,22),'roofLight');box((2,2,5,16),'roof');box((26,2,29,16),'roof');line((4,3,27,3),'roofLight',2);line((16,3,16,9),'coastInk',2);box((9,9,22,12),'inkBlue');page(10,13);d.rectangle((13,15,18,16),fill=p['inkBlue'])
  elif name=='word-tabaa':
   for i in range(3):page(2+i*10,8,'finished',True)
   line((4,4,28,4),'editionPlum');line((4,3,4,6),'editionPlum');line((28,3,28,6),'editionPlum')
  elif name=='word-matbaa':
   box((1,4,30,22),'coastLight');d.polygon([(0,5),(7,0),(24,0),(31,5)],fill=p['roofLight']);box((3,8,7,12),'blueShade');box((24,8,28,12),'blueShade');box((11,10,20,22),'roof');line((12,14,19,14),'linen');line((12,18,18,18),'linen')
  else:raise AssertionError(name)
  assert im.getbbox(),key;im.save(ART/(key+'.png'))
 for kind,asset,x,y in [('wet','copy-wet',10,10),('wet','dry-wet',9,7),('dry','dry-dry',9,7)]:
  held=Image.open(ART/('seaOfInk-held-'+kind+'-down.png')).convert('RGBA');supported=Image.open(ART/('seaOfInk-'+asset+'.png')).convert('RGBA')
  for yy in range(held.height):
   for xx in range(held.width):
    if held.getpixel((xx,yy))[3]:assert held.getpixel((xx,yy))==supported.getpixel((xx+x-4,yy+y-10)),(kind,xx,yy)
 assert len({sha(ART/('seaOfInk-word-'+id+'.png')) for id in ['tibaa','tabaa','matbaa']})==3
 for kind in ['blank','wet','dry','finished']:
  hashes={sha(ART/('seaOfInk-held-'+kind+'-'+dir+'.png')) for dir in ['left','right','up','down']};assert len(hashes)==1,'The same physical pair/booklet uses cardinal native grips, without shape substitution.'
def main():
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()};ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/seaOfInkConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw(data)
 common=load('sea_common','scripts/coastalArrivalStudy.py');common.ART=ART;common.ground(data);base=common.cast(data)
 for name in {sprite['asset'] for state in states.values() for sprite in state['map']['sprites']}:
  target=ART/(name+'.png')
  if not target.exists():target.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 renderer=load('sea_renderer','docs/stills/opening.py');renderer.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data);screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():
  renderer.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n');changed=[p for p,h in before.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 proof={'sourceFixtureOnly':True,'maps':5,'states':len(states),'views':len(screens),'nativeOriginalPieces':len(data['seaOfInkAssets']),'contextualDiagrams':3,'newSeaCastRows':6,'explicitEndingSourceCastRows':1,'nativeCastSize':[16,24],'originalRowsRetained':base,'protectedFiles':len(before),'protectedChanged':changed,'carryDirections':4,'walkFrames':4,'supportedHeldPixelMasksExact':3,'bindingSupportDuplicatesHeldPair':False,'finiteWorkActions':24,'editions':3,'sheets':6,'inkPortions':3,'cords':3,'actualFirefoxJourneys':0,'qualifiedNativeOwnerReview':'pending','releaseReady':False};(OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()
