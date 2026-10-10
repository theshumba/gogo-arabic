"""Private original dispatch art, original world packet grips and exact protected prior media."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalDeliveries/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def draw_assets(data):
 p={k:tuple(v) for k,v in {**data['palette'],**data['coastalDeliveriesPalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith('coastalDeliveries-'):continue
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);name=key.removeprefix('coastalDeliveries-')
  def box(b,t='linen',edge='coastInk'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='coastInk',width=1):d.line(b,fill=p[t],width=width)
  def packet(x,y,kind='original'):
   box((x,y,x+9,y+9),'linen');line((x+4,y,x+4,y+9),'roof');line((x,y+4,x+9,y+4),'roof');box((x+3,y+3,x+5,y+5),'roofLight')
   if kind=='home':d.polygon([(x+6,y+1),(x+8,y+1),(x+9,y+3),(x+6,y+3)],fill=p['leafCloth']);box((x+7,y+3,x+8,y+4),'leafShade',None)
   elif kind=='quay':box((x+6,y+1,x+8,y+4),'blueCloth',None)
   elif kind=='slipped':line((x+4,y+5,x+8,y+8),'roofLight');line((x+1,y+4,x+3,y+4),'linen');box((x+5,y+4,x+6,y+4),'linen',None)
   elif kind=='wet':box((x+1,y+6,x+3,y+8),'blueShade',None);box((x+1,y+9,x+2,y+9),'blueCloth',None)
  def home(x,y):d.polygon([(x,y+4),(x+5,y),(x+10,y+4)],fill=p['clayCloth'],outline=p['coastInk']);box((x+1,y+4,x+9,y+10),'coastLight');box((x+4,y+6,x+6,y+10),'roof')
  def quay(x,y):box((x,y+7,x+11,y+10),'roofLight');line((x+2,y+7,x+2,y+12),'roof');line((x+9,y+7,x+9,y+12),'roof');line((x,y+1,x+10,y+1),'blueCloth',2);line((x+5,y+2,x+5,y+6),'blueCloth')
  def card():box((0,0,w-1,h-1));line((2,h-3,w-3,h-3),'linenShade')
  if name=='warehouse-front':
   box((6,21,w-7,h-10),'coastLight');box((2,13,w-3,24),'coastShade');box((11,3,w-12,13),'roofLight');line((12,7,w-13,7),'roof');box((39,34,57,69),'roof');line((48,35,48,68),'roofLight');box((16,34,29,46),'blueShade');line((22,35,22,45),'linen');box((66,34,79,46),'blueShade');line((72,35,72,45),'linen');[line((8,y,w-9,y),'coastShade') for y in [29,52,62]];box((4,h-10,w-5,h-1),'coastStone')
  elif name=='crane':
   box((7,h-21,w-7,h-1),'coastStone');box((23,8,29,h-20),'roof');line((24,9,24,h-21),'roofLight');box((15,8,w-7,15),'roofLight');line((29,17,w-13,39),'roof',2);line((w-13,16,w-13,61),'roof');d.arc((w-21,54,w-9,68),0,270,fill=p['roof'],width=2);box((18,h-35,35,h-21),'roofLight');line((4,h-10,w-5,h-10),'blueShade')
  elif name=='relay-rail':
   for x in [5,w-6]:box((x-2,12,x+2,h-3),'roof')
   box((1,17,w-2,23),'roofLight');box((1,31,w-2,35),'roofLight');line((6,19,w-7,19),'linenShade')
  elif name=='bench':box((1,6,w-2,15),'roofLight');line((4,10,w-5,10),'roof');box((4,16,7,23),'roof');box((w-8,16,w-5,23),'roof')
  elif name.startswith('stock-rack'):
   box((1,1,w-2,h-1),'roofLight');line((3,30,w-4,30),'roof',2);line((3,54,w-4,54),'roof',2);wrappers=2 if name=='stock-rack' else 1 if name in ['stock-rack-spares','stock-rack-wrapper'] else 0;cords=2 if name=='stock-rack' else 1 if name in ['stock-rack-spares','stock-rack-cord'] else 0
   for x in [8,43][:wrappers]:box((x,8,x+25,22));line((x+3,19,x+22,19),'linenShade')
   for x in [11,47][:cords]:d.ellipse((x,37,x+17,49),outline=p['roof'],width=2);line((x+4,38,x+13,47),'roof')
  elif name in ['dispatch-shelf','tools-rack']:
   box((1,1,w-2,h-1),'roofLight');
   for x in range(6,w-9,11):box((x,5,x+6,31),['linen','leafCloth','blueCloth','clayCloth'][(x//11)%4]);line((x+1,9,x+5,9),'roofLight')
   line((3,34,w-4,34),'roof',2)
  elif name=='account-wall':
   box((0,0,w-1,h-1),'roofLight');box((3,3,w-4,h-4));home(8,8);quay(56,8);packet(34,23,'home');line((18,30,31,30),'blueCloth',2);line((45,30,60,30),'leafCloth',2);line((7,39,w-9,39),'linenShade')
  elif name.startswith('packet-held-'):packet(0,0,name.removeprefix('packet-held-'))
  elif name.startswith('station-'):
   card()
   if name=='station-stock':box((11,5,20,14));line((13,8,18,8),'blueCloth');line((13,11,18,11),'blueCloth')
   elif name.startswith('station-packet-'):packet(11,5,name.removeprefix('station-packet-'))
   else:d.rectangle((10,4,21,15),outline=p['linenShade'])
  else:
   card();kind=name.split('-')[-1]
   if name.endswith('blank') or name=='retired-empty':d.rectangle((4,4,27,18),outline=p['linenShade']);line((8,11,24,11),'linenShade')
   elif name.startswith('original-') or name.startswith('correction-'):
    (home if kind=='home' else quay)(19,4);line((4,8,14,8),'blueCloth' if name.startswith('original-') else 'leafCloth',2);d.polygon([(12,5),(17,8),(12,11)],fill=p['blueCloth'] if name.startswith('original-') else p['leafCloth']);line((4,17,15,17),'linenShade')
   elif name.startswith('inspection-'):packet(4,5,'slipped' if kind=='cord' else 'wet');line((18,7,28,7),'blueCloth');line((18,12,28,12),'blueCloth');line((19,17,22,20,28,13),'leafShade')
   elif name.startswith('retired-'):
    if kind=='cord':d.ellipse((6,6,25,17),outline=p['roof'],width=2);line((10,7,22,18),'roofLight');line((7,14,4,18),'roof')
    else:box((5,5,25,18));box((7,11,14,16),'blueShade',None);line((22,5,19,9,23,13,20,18),'clayShade');line((23,18,26,18),'blueCloth')
   elif name.startswith('outcome-'):packet(3,5,'home' if kind=='cord' else 'quay');(home if kind=='cord' else quay)(19,4);line((12,18,16,18),'leafCloth',2);line((5,17,8,20,13,14),'leafShade')
   elif name in ['route-card','comparison','study-card']:home(2,4);quay(20,4);line((13,7,17,7),'blueCloth',2);line((4,18,13,18),'linenShade');line((20,18,29,18),'leafShade')
   else:raise AssertionError(name)
  assert im.getbbox();im.save(ART/(key+'.png'))
 # The same native 10x10 world pixels move between actual supported and held ownership.
 for kind in ['original','home','quay']:
  held=Image.open(ART/('coastalDeliveries-packet-held-'+kind+'.png')).convert('RGBA');supported=Image.open(ART/('coastalDeliveries-station-packet-'+kind+'.png')).convert('RGBA');assert held.tobytes()==supported.crop((11,5,21,15)).tobytes(),kind

def main():
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()};ART.mkdir(parents=True,exist_ok=True)
 result=json.loads(subprocess.check_output(['node','scripts/coastalDeliveriesConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data)
 common=load('deliveries_common','scripts/coastalArrivalStudy.py');common.ART=ART;compatible={**data,'coastalPalette':data['coastalDeliveriesPalette'],'coastalCastStyle':data['coastalDeliveriesCastStyle']};common.ground(compatible);base=common.cast(compatible)
 for name in {sprite['asset'] for state in states.values() for sprite in state['map']['sprites']}:
  target=ART/(name+'.png')
  if not target.exists():target.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 renderer=load('deliveries_renderer','docs/stills/opening.py');renderer.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data);screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():renderer.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n');changed=[p for p,h in before.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':6,'states':len(states),'renderedViews':len(screens),'originalPieces':len([id for id in data['assets'] if id.startswith('coastalDeliveries-')]),'newCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'nativePacket':[10,10],'supportedHeldPixelsExact':3,'carryDirections':4,'carryFrames':4,'finiteWork':'One document packet moves between supports and the player. Two wrappers and two cords conserve unused/active/retired materials; replace only the inspected failed portion. One corrected sticker, retained original dispatch and changed actual destination. No sailing.','nativeQualifiedOwnerReview':'pending','registeredPlayerJourneys':0,'releaseReady':False}
 (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()
