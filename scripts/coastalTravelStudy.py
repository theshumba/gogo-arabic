"""Original 256-scale Travel place compositions. Private outputs only."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalTravel/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def draw_assets(data):
 p={k:tuple(v) for k,v in {**data['palette'],**data['coastalTravelPalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith('coastalTravel-'):continue
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);name=key.removeprefix('coastalTravel-')
  def box(b,t,edge=None):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='coastInk',width=1):d.line(b,fill=p[t],width=width)
  def card():box((0,0,w-1,h-1),'linen','coastInk');line((2,h-3,w-3,h-3),'linenShade')
  def moon(x,y):d.ellipse((x,y,x+5,y+5),fill=p['blueShade']);d.ellipse((x-2,y-1,x+3,y+3),fill=p['linen'])
  def sun(x,y):d.ellipse((x,y,x+4,y+4),fill=p['gold'],outline=p['roof'])
  def stop(kind,x,y):
   if kind=='court':box((x,y,x+7,y+6),'coastLight','coastInk');line((x+1,y+2,x+6,y+2),'blueCloth');box((x+3,y+3,x+4,y+6),'roof')
   elif kind=='home':d.polygon([(x,y+3),(x+4,y),(x+8,y+3)],fill=p['clayCloth'],outline=p['coastInk']);box((x+1,y+3,x+7,y+7),'coastLight','coastInk');box((x+3,y+4,x+5,y+7),'roof')
   else:box((x,y,x+8,y+7),'roofLight','coastInk');line((x+4,y+1,x+4,y+6),'roof');line((x+1,y+2,x+3,y+2),'linen');line((x+5,y+4,x+7,y+4),'linen')
  if name in ['office-front','home-front','court-arcade']:
   box((6,15,w-7,h-10),'coastLight','coastInk');box((3,11,w-4,18),'coastShade','coastInk');box((9,2,w-10,11),'coastLight','coastInk')
   for x in range(12,w-9,14):box((x,2,x+6,5),'coastStone','coastInk')
   for yy in [25,36,47,58]:line((8,yy,w-9,yy),'coastShade')

   if name=='court-arcade':
    for xx in [18,48,78,108]:box((xx-7,35,xx+7,h-10),'blueShade','coastInk');d.arc((xx-7,28,xx+7,42),180,360,fill=p['coastInk']);line((xx-8,36,xx-8,h-10),'coastStone',2)
   if name!='court-arcade':
    box((39,38,56,69),'roof','coastInk');d.arc((39,30,56,47),180,360,fill=p['coastInk']);line((47,39,47,68),'roofLight')
    for x in [16,67]:box((x,32,x+12,45),'blueShade','coastInk');line((x+6,33,x+6,44),'linen');line((x,39,x+12,39),'linen')
   box((30,20,64,29),'linen','coastInk');line((36,24,57,24),'blueCloth',2);d.polygon([(57,21),(62,24),(57,27)],fill=p['blueCloth']);box((4,h-10,w-5,h-1),'coastStone','coastInk')
  elif name in ['directory','signpost']:
   box((w//2-2,11,w//2+2,h-1),'roof','coastInk');box((w//2-8,h-5,w//2+8,h-1),'coastStone','coastInk')
   if name=='directory':
    box((2,2,w-3,31),'roofLight','coastInk');box((5,5,w-6,27),'linen','coastInk');line((9,10,27,10),'blueCloth');line((9,17,35,17),'leafShade');line((9,23,24,23),'clayShade')
   else:
    d.polygon([(1,2),(24,2),(30,8),(24,14),(1,14)],fill=p['linen'],outline=p['coastInk']);line((6,8,22,8),'blueCloth',2);d.polygon([(22,5),(27,8),(22,11)],fill=p['blueCloth']);d.polygon([(1,21),(7,16),(29,16),(29,27),(7,27)],fill=p['roofLight'],outline=p['coastInk']);line((9,22,24,22),'roof')
  elif name=='shade':
   d.polygon([(1,13),(14,3),(w-15,3),(w-2,13),(w-4,24),(3,24)],fill=p['leafCloth'],outline=p['coastInk'])
   for x in range(10,w-10,10):line((x,6,x-3,21),'linen')
  elif name=='post':box((5,0,9,h-1),'roof','coastInk');line((6,1,6,h-2),'roofLight')
  elif name=='bench':box((1,6,w-2,15),'roofLight','coastInk');line((4,10,w-5,10),'roof');box((4,16,7,23),'roof','coastInk');box((w-8,16,w-5,23),'roof','coastInk')
  elif name=='shelf':
   box((1,1,w-2,h-1),'roofLight','coastInk')
   for y in [4,22]:
    for i,x in enumerate(range(5,w-8,9)):box((x,y,x+5,y+14),['blueCloth','linen','leafCloth','clayCloth'][i%4],'coastInk');line((x+1,y+3,x+4,y+3),'roofLight')
    line((3,y+17,w-4,y+17),'roof',2)
  elif name=='calendar-wall':
   box((0,0,w-1,h-1),'roofLight','coastInk');box((3,3,w-4,h-4),'linen','coastInk');line((4,11,w-5,11),'roof',2);
   for x in range(15,w-4,12):line((x,12,x,h-5),'linenShade')
   for y in [23,35]:line((4,y,w-5,y),'linenShade')
   sun(8,16);moon(46,27);line((7,38,12,42,20,34),'leafShade',2)
  elif name=='chart-wall':
   box((0,0,w-1,h-1),'roofLight','coastInk');box((3,3,w-4,h-4),'linen','coastInk');line((9,32,23,32,23,15,45,15,45,31,67,31),'blueCloth',2)
   stop('court',13,24);stop('home',48,7);stop('logbook',60,24);line((18,30,41,30,41,38,62,38),'leafShade',2);moon(66,7)
  else:
   card()
   if name.startswith('original-plan'):
    stop('court' if name.endswith('court') else 'home',20,4);line((4,8,15,8),'blueCloth',2);d.polygon([(13,5),(18,8),(13,11)],fill=p['blueCloth']);sun(4,14);line((12,17,27,17),'linenShade')
   elif name=='revised-plan':stop('logbook',20,4);line((4,8,16,8),'leafShade',2);d.polygon([(14,5),(18,8),(14,11)],fill=p['leafShade']);moon(4,14);line((11,17,27,17),'linenShade')
   elif name in ['revision-empty','outcome-empty','route-empty']:d.rectangle((4,4,27,18),outline=p['linenShade']);line((7,11,24,11),'linenShade')
   elif name=='calendar':
    box((4,3,27,19),'coastLight','coastInk');line((4,7,27,7),'roof');line((15,8,15,18),'linenShade');sun(7,10);moon(19,10)
   elif name=='evening-account':box((3,4,14,17),'roofLight','coastInk');line((8,5,8,16),'roof');line((4,8,6,8),'linen');line((10,13,12,13),'linen');moon(21,5);line((18,16,26,16),'blueShade',2)
   elif name.endswith('-stop') or name.endswith('-visited'):
    kind=name.split('-')[0];stop(kind,5,6)
    if name.endswith('-visited'):line((18,12,22,16,29,7),'leafShade',2)
    else:d.ellipse((21,6,27,12),outline=p['blueCloth']);line((24,13,24,17),'blueCloth')
   elif name.startswith('route-'):
    if name.endswith('straight'):line((16,18,16,5),'blueCloth',3);d.polygon([(11,8),(16,3),(21,8)],fill=p['blueCloth'])
    elif name.endswith('left'):line((25,17,15,17,15,7,5,7),'blueCloth',3);d.polygon([(8,3),(3,7),(8,11)],fill=p['blueCloth'])
    else:line((7,17,17,17,17,7,27,7),'blueCloth',3);d.polygon([(24,3),(29,7),(24,11)],fill=p['blueCloth'])
   elif name.startswith('markers-'):
    box((3,4,28,18),'roofLight','coastInk');count=2 if name.endswith('two') else 1 if name.endswith('one') else 0
    for x in [7,19][:count]:box((x,7,x+5,15),'blueCloth','coastInk');line((x+1,8,x+4,8),'linen')
   elif name.startswith('outcome-'):stop('court' if name.endswith('court') else 'home',2,4);stop('logbook',21,4);line((11,8,18,8),'leafShade',2);line((4,15,7,18,12,12),'leafShade',2);line((22,15,25,18,29,12),'leafShade',2)
   elif name=='map-comparison':
    line((4,5,11,5,11,11,17,11),'blueCloth',2);line((20,5,27,5,27,16),'leafShade',2);line((4,17,15,17),'linenShade');line((19,17,22,20,29,13),'leafShade')
   elif name=='study-card':stop('home',3,5);stop('logbook',22,5);line((12,9,18,9),'blueCloth');line((4,18,27,18),'linenShade')
   else:raise AssertionError(name)
  assert im.getbbox();im.save(ART/(key+'.png'))

def main():
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()}
 ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/coastalTravelConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data)
 common=load('travel_common','scripts/coastalArrivalStudy.py');common.ART=ART;compatible={**data,'coastalPalette':data['coastalTravelPalette'],'coastalCastStyle':data['coastalTravelCastStyle']};common.ground(compatible);base=common.cast(compatible)
 for name in {sprite['asset'] for state in states.values() for sprite in state['map']['sprites']}:
  target=ART/(name+'.png')
  if not target.exists():target.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 renderer=load('travel_renderer','docs/stills/opening.py');renderer.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data);screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():renderer.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 changed=[p for p,h in before.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':6,'states':len(states),'renderedViews':len(screens),'originalPieces':len([id for id in data['assets'] if id.startswith('coastalTravel-')]),'newCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'finiteWork':'Two finite route markers and one retained original sheet, with a visible corrected sheet and actual stop confirmation cards. No departure is claimed.','nativeQualifiedOwnerReview':'pending','registeredPlayerJourneys':0,'releaseReady':False}
 (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()
