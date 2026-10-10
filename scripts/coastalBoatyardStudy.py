"""Original native boatyard compositions, private and unregistered."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalBoatyard/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def draw_assets(data):
 p={k:tuple(v) for k,v in {**data['palette'],**data['coastalBoatyardPalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith('coastalBoatyard-'):continue
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);name=key.removeprefix('coastalBoatyard-')
  def box(b,t,edge=None):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='coastInk',width=1):d.line(b,fill=p[t],width=width)
  def peg(x,y):box((x,y,x+2,y+5),'roofLight','coastInk');line((x,y,x+3,y),'gold')
  def cloth(x,y,ww,hh,t='linen'):
   box((x,y,x+ww-1,y+hh-1),t,'linenShade');line((x+2,y+2,x+ww-3,y+2),'linenShade');line((x+2,y+hh-3,x+ww-3,y+hh-3),'linenShade')
  if name=='workshop':
   box((7,20,w-8,h-9),'coastLight','coastInk')
   for yy in range(26,h-10,9):
    line((9,yy,w-10,yy),'coastShade')
    for xx in range(10+(yy//9%2)*8,w-10,16):line((xx,yy-7,xx,yy),'coastStone')
   d.polygon([(1,22),(9,5),(w-10,5),(w-2,22),(w-5,29),(4,29)],fill=p['roof'],outline=p['coastInk'])
   for xx in range(8,w-6,8):line((xx,8,xx-4,25),'roofLight')
   box((39,43,56,70),'roof','coastInk');line((47,44,47,69),'roofLight');box((13,36,28,49),'blueShade','coastInk');box((66,36,81,49),'blueShade','coastInk');line((13,43,28,43),'linen');line((66,43,81,43),'linen');box((5,h-9,w-6,h-1),'coastStone','coastInk')
  elif name=='shade':
   d.polygon([(1,13),(15,3),(w-17,3),(w-2,13),(w-4,25),(3,25)],fill=p['leafCloth'],outline=p['coastInk'])
   for xx in range(10,w-10,10):line((xx,6,xx-3,22),'linen')
   box((36,23,58,35),'linen','coastInk');line((40,27,54,31),'roof',2);line((40,31,54,27),'roofLight')
  elif name=='post':box((5,0,9,h-1),'roof','coastInk');line((6,1,6,h-2),'roofLight')
  elif name=='bench':
   box((1,6,w-2,15),'roofLight','coastInk');line((4,10,w-5,10),'roof');box((4,16,7,23),'roof','coastInk');box((w-8,16,w-5,23),'roof','coastInk')
  elif name=='cradle':
   for x in [9,69]:
    box((x,23,x+15,43),'roof','coastInk');box((x-4,21,x+19,27),'roofLight','coastInk');line((x+2,28,x+13,41),'roofLight',2);box((x-2,43,x+17,47),'coastShade','coastInk')
   line((16,33,77,33),'roofLight',3);line((17,37,76,37),'roof',2)
  elif name.startswith('boat-'):
   stage=name.removeprefix('boat-')
   line((49,2,49,39),'roof',2);line((47,4,77,4),'roofLight',2)
   d.polygon([(52,5),(71,6),(77,27),(52,25)],fill=p['linen'],outline=p['linenShade'])
   line((60,11,67,15,62,20,70,24),'coastInk',2)
   if stage=='ready':cloth(60,11,12,13);line((60,12,72,22),'leafShade');line((60,22,72,12),'leafShade')
   d.polygon([(4,34),(91,34),(82,48),(62,55),(26,55),(12,47)],fill=p['roof'],outline=p['coastInk'])
   d.polygon([(11,27),(84,27),(91,34),(4,34)],fill=p['roofLight'],outline=p['coastInk'])
   for y in [38,43,48]:line((15,y,79,y),'roofLight');line((16,y+1,78,y+1),'coastInk')
   if stage=='damaged':line((38,37,47,40,39,47,48,52),'coastInk',3)
   else:
    box((36,37,53,52),'coastLight','coastInk');line((38,42,51,42),'roofLight');line((38,47,51,47),'roofLight')
    if stage in ['pegged','sealed','ready']:
     for x in [39,49]:d.ellipse((x,40,x+2,42),fill=p['gold'],outline=p['roof'])
    if stage in ['sealed','ready']:d.rectangle((35,36,54,53),outline=p['linenShade']);line((36,53,54,53),'linenShade',2)
  elif name=='edge':
   box((0,4,w-1,h-1),'coastShade','coastInk');box((0,0,w-1,8),'coastLight','coastInk');line((0,3,w-1,3),'coastStone')
   for yy in [15,24]:line((0,yy,w-1,yy));line((0,yy+1,w-1,yy+1),'coastStone')
  elif name=='winch':
   box((3,35,44,47),'coastStone','coastInk');box((8,20,13,39),'roof','coastInk');box((35,20,40,39),'roof','coastInk');d.ellipse((12,13,36,35),fill=p['roofLight'],outline=p['coastInk'])
   for x in [18,22,26,30]:line((x,16,x,32),'roof')
   line((24,24,24,8,39,8,39,15),'roof',2);line((12,28,3,28,3,9),'linenShade',2)
  elif name in ['tool-wall','loft-tools']:
   box((0,0,w-1,h-1),'roofLight','coastInk');line((2,3,w-3,3),'roof');line((2,h-4,w-3,h-4),'roof')
   if name=='tool-wall':
    line((10,10,10,25),'roof',2);box((5,8,16,12),'coastShade','coastInk');d.polygon([(22,10),(45,10),(43,17),(25,19)],fill=p['coastLight'],outline=p['coastInk']);box((19,10,23,16),'roof','coastInk');line((51,10,51,25),'roof',2);line((49,10,54,10),'coastLight',2)
   else:
    d.ellipse((7,8,16,18),outline=p['coastInk']);d.ellipse((16,8,25,18),outline=p['coastInk']);line((15,15,32,26),'coastInk');line((18,15,31,22),'coastInk');box((39,8,58,13),'linen','coastInk');
    for x in [42,46,50,54]:line((x,9,x,12),'coastInk')
  elif name=='shavings-bin':
   box((1,4,14,15),'roof','coastInk');box((2,4,13,7),'roofLight','coastInk');
   for x,y in [(3,3),(7,2),(10,4),(5,6)]:line((x,y,x+2,y+1),'gold')
  elif name=='hull-kit':
   box((0,5,31,15),'roof','coastInk');box((2,2,16,7),'roofLight','coastInk');line((4,4,14,4),'roof');peg(19,2);peg(23,2);box((27,3,30,8),'linen','coastInk')
  elif name=='kit-held':
   box((2,7,13,13),'roof','coastInk');box((2,3,12,7),'roofLight','coastInk');line((4,5,10,5),'roof');box((3,8,4,10),'gold');box((6,8,7,10),'gold');box((10,8,12,11),'linen','coastInk')
  elif name=='cloth-stock':
   for x in [1,11,21]:cloth(x,2,9,12)
  elif name=='thread-spool':
   box((5,4,10,13),'linenShade','coastInk');line((3,3,12,3),'roofLight',2);line((3,14,12,14),'roofLight',2);line((6,7,11,7),'linen')
  elif name in ['patch-two','patch-three','patch-held','patch-stitched','cloth-remnant']:
   cloth(2,2,12 if name!='cloth-remnant' else 9,12)
   if name in ['patch-two','patch-three']:line((7,3,7,12),'linenShade')
   if name=='patch-three':line((10,3,10,12),'linenShade')
   if name=='patch-stitched':
    for x in [3,5,7,9,11]:line((x,3,x+1,4),'leafShade');line((x,11,x+1,12),'leafShade')
   if name=='patch-held':line((4,5,12,5),'linenShade');line((4,9,12,9),'linenShade')
  else:
   box((0,0,w-1,h-1),'linen','coastInk');line((3,h-4,w-4,h-4),'linenShade')
   if name in ['original-account','revised-account','measure-card']:
    for x in [3,12,21]:cloth(x,5,7,9)
    if name=='original-account':d.rectangle((2,4,10,15),outline=p['blueCloth']);line((12,17,28,17),'linenShade')
    elif name=='revised-account':line((3,17,6,20,13,15),'leafShade',2);line((17,17,27,17),'clayShade',2)
    else:line((3,17,28,17),'roof',2);[line((x,16,x,19),'coastInk') for x in [5,10,15,20,25]]
   elif name=='hull-card':
    box((4,4,16,15),'roofLight','coastInk');peg(20,4);peg(25,4);line((5,18,9,21,15,16),'leafShade',2)
   elif name=='sail-card':cloth(4,3,14,15);line((6,5,15,14),'leafShade');line((21,15,25,19,29,13),'leafShade',2)
   elif name=='complete-account':
    box((3,4,13,13),'roofLight','coastInk');cloth(18,4,10,10);line((4,16,8,20,14,15),'leafShade',2);line((20,16,23,20,29,14),'leafShade',2)
   elif name=='coating-samples':
    for x,t in [(3,'coastInk'),(13,'blueCloth'),(23,'gold')]:box((x,5,x+5,15),t,'roof');line((x,4,x+5,4),'linenShade');line((x,17,x+5,17),t,2)
   elif name=='study-card':box((3,3,11,16),'roofLight','coastInk');cloth(18,3,11,14);line((13,9,16,9),'leafShade')
   else:raise AssertionError(name)
  assert im.getbbox();im.save(ART/(key+'.png'))

def carry_checks(data,states):
 people=Image.open(ART/'people.png').convert('RGBA');rows=[]
 for id in ['kit-held','patch-cut','attach-sail']:
  for direction in ['down','left','right','up']:
   for frame in range(4):
    state=states['two-piece-'+id+'-'+direction+'-'+str(frame)];held=state['playerCarry'];g=held['carryGrip'];cargo=Image.open(ART/(held['carryAsset']+'.png')).convert('RGBA');index={'down':0,'left':4,'right':8,'up':12}[direction]+frame;person=people.crop((index*16,0,index*16+16,24));visible=0;head=0
    for y in range(cargo.height):
     for x in range(cargo.width):
      if not cargo.getpixel((x,y))[3]:continue
      px,py=x+g['x'],y+g['y'];blocked=0<=px<16 and 0<=py<24 and person.getpixel((px,py))[3]>0
      if g['layer']=='front' or not blocked:visible+=1
      if blocked and py<10 and g['layer']=='front':head+=1
    assert visible>=24,(id,direction,frame,visible);assert head==0,(id,direction,frame,head)
    rows.append({'item':id,'direction':direction,'frame':frame,'visiblePixels':visible,'frontHeadOverlap':head})
 return rows

def main():
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()}
 ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/coastalBoatyardConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data)
 common=load('boatyard_common_art','scripts/coastalArrivalStudy.py');common.ART=ART;compatible={**data,'coastalPalette':data['coastalBoatyardPalette'],'coastalCastStyle':data['coastalBoatyardCastStyle']};common.ground(compatible);base=common.cast(compatible);carry=carry_checks(data,states)
 for name in {sprite['asset'] for state in states.values() for sprite in state['map']['sprites']}:
  target=ART/(name+'.png')
  if not target.exists():target.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 renderer=load('boatyard_native_renderer','docs/stills/opening.py');renderer.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data);screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():renderer.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 changed=[p for p,h in before.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':6,'states':len(states),'renderedViews':len(screens),'originalPieces':len([id for id in data['assets'] if id.startswith('coastalBoatyard-')]),'newCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'carryPixelChecks':carry,'finiteWork':'One dry hull and one sail repair, with one plank, two pegs, one wax portion, three cloth units and one thread spool. No physical journey or launched boat is claimed.','modelVoices':'Not prepared','nativeQualifiedOwnerReview':'pending','releaseReady':False}
 (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps({k:v for k,v in proof.items() if k!='carryPixelChecks'}))
if __name__=='__main__':main()
