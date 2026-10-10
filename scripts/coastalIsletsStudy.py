"""Original native islets composition, strictly private outputs and preserved source media."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalIslets/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def draw_assets(data):
 p={k:tuple(v) for k,v in {**data['palette'],**data['coastalIsletsPalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith('coastalIslets-'):continue
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);name=key.removeprefix('coastalIslets-')
  def box(b,t='linen',edge='coastInk'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='coastInk',width=1):d.line(b,fill=p[t],width=width)
  def arrow(x,y,left=False,t='blueCloth'):
   line((x,y,x+12,y),t,2);d.polygon([(x if left else x+12,y),(x+4 if left else x+8,y-3),(x+4 if left else x+8,y+3)],fill=p[t])
  def feature(kind,x,y):
   if kind=='watch':
    d.polygon([(x,y+8),(x+2,y+1),(x+8,y),(x+12,y+5),(x+11,y+10),(x,y+10)],fill=p['coastStone'],outline=p['coastInk']);box((x+4,y+3,x+8,y+6),'blueShade');line((x+1,y+9,x+3,y+8),'coastShade')
   else:
    line((x+2,y,x+2,y+11),'roof',2);line((x+11,y,x+11,y+11),'roof',2);line((x+2,y+2,x+11,y+2),'roofLight',2)
    for xx in [4,7,10]:line((x+xx,y+3,x+xx,y+9),'blueCloth')
    for yy in [5,8]:line((x+3,y+yy,x+10,y+yy),'blueCloth')
    box((x+2,y+2,x+4,y+4),'clayShade')
  def card():box((0,0,w-1,h-1));line((2,h-3,w-3,h-3),'linenShade')
  if name=='jetty':
   # Stationary moored ferry; dry jetty and supported cabin facade. No voyage frames.
   box((3,61,w-4,83),'blueShade');line((4,68,w-6,68),'blueCloth');line((12,78,w-16,78),'blueCloth');d.polygon([(14,46),(w-12,46),(w-22,66),(28,66)],fill=p['roofLight'],outline=p['coastInk']);line((29,58,w-24,58),'roof')
   box((41,18,82,46),'coastLight');box((37,14,86,20),'roofLight');box((54,29,66,46),'roof');box((70,26,78,35),'blueShade');box((0,77,51,h-1),'roofLight');[line((x,78,x,h-1),'roof') for x in range(9,50,10)];line((39,81,27,59),'linenShade',2);box((37,77,42,85),'roof')
  elif name=='shelter-front':
   box((7,21,w-8,h-10),'coastLight');box((3,14,w-4,25),'coastShade');box((12,4,w-13,14),'roofLight');line((13,8,w-14,8),'roof');box((39,38,57,69),'roof');d.arc((39,30,57,47),180,360,fill=p['coastInk']);line((48,39,48,68),'roofLight');box((15,35,28,48),'blueShade');line((21,36,21,47),'linen');box((67,35,80,48),'blueShade');line((73,36,73,47),'linen');[line((9,y,w-10,y),'coastShade') for y in [29,53,63]];box((4,h-10,w-5,h-1),'coastStone')
  elif name=='bench':box((1,6,w-2,15),'roofLight');line((4,10,w-5,10),'roof');box((4,16,7,23),'roof');box((w-8,16,w-5,23),'roof')
  elif name.startswith('pointer-'):
   box((14,10,18,h-3),'roof');box((7,h-7,25,h-1),'coastStone');box((1,2,w-2,17),'linen');
   if name!='pointer-unset':arrow(9,10,name.endswith('left'))
   else:line((8,10,24,10),'linenShade');box((15,7,18,13),'linenShade',None)
  elif name in ['notch-landmark','stone-ledge']:
   d.polygon([(3,h-3),(7,14),(w//2,2),(w-8,10),(w-2,h-4)],fill=p['coastStone'],outline=p['coastInk']);line((9,17,w//2,7,w-10,14),'coastLight',2)
   if name=='notch-landmark':box((w//2-7,17,w//2+8,31),'blueShade');line((w//2-7,17,w//2+8,17),'roof',2);d.ellipse((7,h-15,17,h-8),fill=p['coastShade'],outline=p['coastInk'])
  elif name=='net-landmark':
   for x in [13,w-14]:box((x-2,6,x+2,h-4),'roof');line((x-1,8,x-1,h-5),'roofLight')
   box((10,11,w-11,16),'roofLight');
   for x in range(18,w-12,7):line((x,17,x,h-16),'blueCloth')
   for y in range(22,h-14,7):line((15,y,w-16,y),'blueCloth')
   box((11,13,17,19),'clayShade');box((w-18,13,w-12,19),'clayShade');line((14,17,21,20),'linenShade')
  elif name=='record-shelf':
   box((1,1,w-2,h-1),'roofLight')
   for y in [4,22]:
    for i,x in enumerate(range(5,w-8,9)):box((x,y,x+5,y+14),['linen','blueCloth','leafCloth','clayCloth'][i%4]);line((x+1,y+3,x+4,y+3),'roofLight')
    line((3,y+17,w-4,y+17),'roof',2)
  elif name=='route-wall':
   box((0,0,w-1,h-1),'roofLight');box((3,3,w-4,h-4));line((37,7,37,h-8),'linenShade');feature('watch',9,10);feature('fisher',49,10);arrow(13,31,True);arrow(52,31,False,'leafShade');line((10,39,31,39),'blueShade');line((48,39,70,39),'leafShade')
  else:
   card();kind='watch' if name.endswith('watch') or name.startswith('watch-') else 'fisher'
   if name=='trace-ready':
    d.rectangle((4,4,27,18),outline=p['linenShade']);box((12,8,20,12),'coastLight');line((13,9,19,9),'linen',2)
   elif name.startswith('chalk-'):
    box((5,6,26,17),'roofLight');
    if name=='chalk-full':box((12,8,20,12),'coastLight');line((13,9,19,9),'linen',2)
    else:line((8,11,11,14,17,7),'leafShade',2);d.rectangle((19,8,23,12),outline=p['linenShade'])
   elif name.endswith('blank'):d.rectangle((4,4,27,18),outline=p['linenShade']);line((8,11,24,11),'linenShade')
   elif name in ['direction-board','comparison','study-card']:
    feature('watch',2,4);feature('fisher',17,4);line((15,3,15,18),'linenShade');
    if name=='comparison':line((4,17,8,20,13,14),'leafShade');line((19,17,23,20,29,14),'leafShade')
    else:arrow(6,19,True);line((23,18,28,18),'blueShade')
   elif name.startswith('direction-'):arrow(3,8,kind=='watch');feature(kind,18,5);line((4,17,15,17),'blueShade')
   elif name.startswith('trace-'):feature(kind,9,4);line((3,17,7,20,13,14),'leafShade');line((22,17,28,17),'blueCloth')
   elif name.startswith('observation-'):feature(kind,3,4);line((18,6,28,6),'blueCloth');line((18,11,28,11),'blueCloth');line((18,16,22,20,28,13),'leafShade')
   elif name.startswith('outcome-') or name.startswith('return-'):feature(kind,2,4);arrow(17,8,kind!='watch','leafShade');line((4,17,8,20,13,14),'leafShade');line((19,17,28,17),'blueShade')
   elif name in ['watch-account','fisher-account']:feature(kind,4,4);line((20,6,28,6),'blueCloth');line((20,11,28,11),'blueCloth');line((20,16,28,16),'blueCloth')
   elif name=='shore-account':d.polygon([(2,3),(17,3),(12,8),(15,12),(8,18),(2,18)],fill=p['coastStone']);line((17,3,12,8,15,12,8,18),'blueShade',2);line((19,6,28,6),'blueCloth');line((19,12,28,12),'blueCloth')
   else:raise AssertionError(name)
  assert im.getbbox();im.save(ART/(key+'.png'))

def main():
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()}
 ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/coastalIsletsConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data)
 common=load('islets_common','scripts/coastalArrivalStudy.py');common.ART=ART;compatible={**data,'coastalPalette':data['coastalIsletsPalette'],'coastalCastStyle':data['coastalIsletsCastStyle']};common.ground(compatible);base=common.cast(compatible)
 for name in {sprite['asset'] for state in states.values() for sprite in state['map']['sprites']}:
  target=ART/(name+'.png')
  if not target.exists():target.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 renderer=load('islets_renderer','docs/stills/opening.py');renderer.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data);screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():renderer.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 changed=[p for p,h in before.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':6,'states':len(states),'renderedViews':len(screens),'originalPieces':len([id for id in data['assets'] if id.startswith('coastalIslets-')]),'newCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'finiteWork':'One supported chalk portion becomes one actual traced feature. Three supported paper sheets, three mounted pointers, actual shelter/return confirmations. Earlier direction remains visible beside the actual return. No sailing.','nativeQualifiedOwnerReview':'pending','registeredPlayerJourneys':0,'releaseReady':False}
 (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()
