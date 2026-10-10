"""Owned original native Coastal Arrival art and isolated composition evidence only."""
from pathlib import Path
from PIL import Image, ImageDraw
import hashlib, importlib.util, json, subprocess, sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/coastalArrival/study'
ART=OUT/'assets'
def sha(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def draw_assets(data):
 p={k:tuple(v) if isinstance(v,list) else v for k,v in {**data['palette'],**data['coastalPalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith('coastal-arrival-'):continue
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);name=key.removeprefix('coastal-arrival-')
  def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
  def line(b,t,width=1):d.line(b,fill=p[t],width=width)
  def crate(x,y,size=12):
   box((x,y,x+size-1,y+size-1),'woodSide','woodInk');box((x+1,y+1,x+size-2,y+size-2),'woodTop');line((x+1,y+size-3,x+size-3,y+1),'woodGrain',2);line((x+2,y+1,x+size-2,y+size-2),'woodLight');box((x+4,y+3,x+7,y+6),'linen','woodInk')
  if name=='gate-canopy':
   d.polygon([(1,13),(15,3),(w-17,3),(w-2,13),(w-4,25),(3,25)],fill=p['blueCloth'],outline=p['coastInk'])
   for xx in range(10,w-10,10):line((xx,6,xx-3,22),'linen')
   box((36,23,58,35),'linen','woodInk');d.polygon([(40,30),(55,30),(51,33),(44,33)],fill=p['woodSide']);line((47,25,47,30),'blueShade')
  elif name=='canopy-post':
   box((5,0,9,h-1),'woodSide','woodInk');line((6,1,6,h-2),'woodLight')
  elif name=='crate':crate(2,2)
  elif name=='empty-rack':
   box((1,6,w-2,17),'woodTop','woodInk');line((4,10,w-5,10),'woodLight');line((4,14,w-5,14),'woodGrain');box((4,18,7,23),'woodSide','woodInk');box((w-8,18,w-5,23),'woodSide','woodInk')
  elif name=='house':
   box((7,20,w-8,h-9),'coastLight','coastInk')
   for yy in range(26,h-10,9):
    line((9,yy,w-10,yy),'coastShade')
    for xx in range(9+(yy//9%2)*8,w-10,16):line((xx,yy-8,xx,yy),'coastStone')
   d.polygon([(1,22),(9,5),(w-10,5),(w-2,22),(w-5,29),(4,29)],fill=p['roof'],outline=p['coastInk'])
   for xx in range(8,w-6,8):line((xx,8,xx-4,25),'roofLight')
   cx=w//2;box((cx-9,h-37,cx+8,h-9),'woodInk');box((cx-7,h-35,cx+6,h-10),'woodSide');line((cx,h-34,cx,h-11),'woodGrain');d.point((cx+4,h-24),fill=p['gold'])
   for xx in [15,w-29]:box((xx,35,xx+12,48),'coastShade','coastInk');box((xx+2,37,xx+10,46),'blueCloth');line((xx+6,37,xx+6,46),'linen')
   box((5,h-9,w-6,h-1),'coastStone','coastInk');line((7,h-7,w-8,h-7),'coastLight')
  elif name=='quay-edge':
   box((0,4,w-1,h-1),'coastShade','coastInk');box((0,0,w-1,8),'coastLight','coastInk');line((0,3,w-1,3),'coastStone')
   for yy in [15,24]:line((0,yy,w-1,yy),'coastInk');line((0,yy+1,w-1,yy+1),'coastStone')
   for xx in [15,37,56]:line((xx,9,xx,23),'coastStone')
  elif name=='ship':
   # Fixed vessel, bounded hull and one visibly supported mast/sail. Original pixels only.
   d.polygon([(3,54),(w-7,54),(w-18,73),(22,77),(10,67)],fill=p['woodSide'],outline=p['woodInk'])
   for yy in [58,63,68]:line((13,yy,w-20,yy),'woodGrain');line((15,yy+1,w-22,yy+1),'woodLight')
   d.polygon([(12,48),(w-12,48),(w-7,54),(4,54)],fill=p['woodTop'],outline=p['woodInk'])
   for xx in range(20,w-16,12):line((xx,49,xx+2,53),'woodGrain')
   box((52,5,55,53),'woodGrain','woodInk');line((51,15,90,15),'woodGrain',2)
   d.polygon([(58,6),(83,15),(88,41),(58,37)],fill=p['linen'],outline=p['linenShade']);line((63,12,65,35),'linenShade');line((73,18,76,37),'linenShade')
   line((53,7,19,49),'woodGrain');line((55,8,97,50),'woodGrain');box((23,36,37,47),'blueCloth','woodInk');line((25,39,35,39),'linen');line((18,76,30,78,78,78,93,74),'seaFoam')
  elif name=='lighthouse':
   d.polygon([(12,75),(15,25),(32,25),(36,75)],fill=p['coastLight'],outline=p['coastInk'])
   for yy in [38,53,68]:line((15,yy,33,yy),'coastStone',2)
   box((13,15,34,27),'roof','coastInk');box((16,17,31,25),'gold','coastInk');line((23,17,23,25),'roof')
   d.polygon([(10,15),(23,4),(37,15)],fill=p['roof'],outline=p['coastInk']);line((17,11,28,11),'roofLight');box((6,76,41,79),'coastStone','coastInk');box((22,60,29,74),'woodSide','coastInk')
  elif name=='bag':
   d.arc((4,1,11,9),180,360,fill=p['woodInk'],width=2);box((2,6,13,15),'clayCloth','woodInk');box((4,8,11,11),'clayShade');line((6,6,6,13),'linenShade')
  else:
   box((0,0,w-1,h-1),'linen','woodInk')
   for yy in [18,21]:line((4,yy,w-5,yy),'linenShade')
   if name=='arrival-account':
    d.polygon([(4,13),(18,13),(15,16),(7,16)],fill=p['woodSide'],outline=p['coastInk']);line((11,4,11,13),'woodInk');d.polygon([(13,5),(20,9),(13,11)],fill=p['blueCloth']);d.ellipse((23,4,28,9),fill=p['gold']);line((24,12,28,12),'coastShade')
   elif name in ['old-manifest','revised-manifest','receipt']:
    crate(3,3,10);crate(18,3,10);line((13,8,17,8),'coastInk')
    if name=='revised-manifest':line((17,13,23,13,27,9),'clayShade',2)
    if name=='receipt':line((5,14,8,17,13,12),'leafShade',2);line((20,14,23,17,28,12),'leafShade',2)
   elif name=='coast-card':
    d.polygon([(1,3),(13,3),(11,8),(16,11),(11,15),(1,15)],fill=p['leafCloth'],outline=p['coastShade']);box((17,3,30,15),'sea');line((18,13,24,13,28,10),'seaFoam');d.ellipse((20,6,25,10),fill=p['sand'],outline=p['coastShade'])
   elif name=='compass-card':
    d.ellipse((7,2,24,18),fill=p['coastLight'],outline=p['coastInk']);d.polygon([(15,3),(20,15),(15,12),(11,15)],fill=p['clayCloth'],outline=p['coastInk']);line((8,10,23,10),'coastShade')
   else:raise ValueError(name)
  im.save(ART/(key+'.png'))
def ground(data):
 p={k:tuple(v) if isinstance(v,list) else v for k,v in {**data['palette'],**data['coastalPalette']}.items()}
 for id,m in data['maps'].items():
  im=Image.new('RGBA',(m['width']*16,m['height']*16),p['sand']);d=ImageDraw.Draw(im)
  for y,row in enumerate(m['ground']):
   for x,c in enumerate(row):
    X,Y=x*16,y*16
    if c=='~':
     d.rectangle((X,Y,X+15,Y+15),fill=p['sea']);off=(x*7+y*3)%9;d.line((X+off,Y+7,X+min(15,off+6),Y+7),fill=p['seaLight'])
     if (x+y)%4==0:d.line((X+3,Y+13,X+7,Y+13),fill=p['seaFoam'])
    elif m['interior']:
     d.rectangle((X,Y,X+15,Y+15),fill=p['woodTop' if c!='#' else 'coastStone']);d.line((X,Y+7,X+15,Y+7),fill=p['woodGrain' if c!='#' else 'coastShade']);d.line((X,Y+8,X+15,Y+8),fill=p['woodLight' if c!='#' else 'coastLight'])
    elif c in 'B#':
     d.rectangle((X,Y,X+15,Y+15),fill=p['coastShade']);d.line((X,Y+14,X+15,Y+14),fill=p['coastInk']);d.line((X+7,Y,X+7,Y+14),fill=p['coastStone'])
    elif c=='=':
     d.rectangle((X,Y,X+15,Y+15),fill=p['coastStone']);d.line((X,Y+15,X+15,Y+15),fill=p['coastShade']);d.line((X+15,Y,X+15,Y+15),fill=p['coastShade'])
     if (x+y)%4==0:d.line((X+3,Y+4,X+10,Y+4),fill=p['coastLight'])
    elif (x*17+y*13)%7==0:d.point((X+3,Y+5),fill=p['coastShade']);d.line((X+8,Y+9,X+10,Y+9),fill=p['coastLight'])
  im.save(ART/('ground-'+id+'.png'))
def carry_checks(data,states):
 people=Image.open(ART/'people.png').convert('RGBA');cargo=Image.open(ART/'coastal-arrival-crate.png').convert('RGBA')
 rows=[]
 for dir in ('down','left','right','up'):
  for frame in range(4):
   state=states['warehouse-first-first-carry-'+dir+'-'+str(frame)];g=state['playerCarry']['carryGrip'];index={'down':0,'left':4,'right':8,'up':12}[dir]+frame;person=people.crop((index*16,0,index*16+16,24));visible=0;head_overlap=0
   for y in range(cargo.height):
    for x in range(cargo.width):
     if not cargo.getpixel((x,y))[3]:continue
     px,py=x+g['x'],y+g['y'];blocked=0<=px<16 and 0<=py<24 and person.getpixel((px,py))[3]>0
     if g['layer']=='front' or not blocked:visible+=1
     if blocked and py<10 and g['layer']=='front':head_overlap+=1
   assert visible>=24,(dir,frame,visible);assert head_overlap==0,(dir,frame,head_overlap)
   rows.append({'direction':dir,'frame':frame,'visibleCargoPixels':visible,'frontHeadOverlap':head_overlap})
 return rows

def cast(data):
 sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
 p=data['coastalPalette']
 old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');rows=data['peopleRows'];base=old.height//24;assert rows[:base]==data['assets']['people']['rows'][:base]
 people=Image.new('RGBA',(256,len(rows)*24));people.alpha_composite(old)
 for index,id in enumerate(rows[base:],base):
  style=data['coastalCastStyle'][data['castKeys'][id]];key=data['castKeys'][id]
  sprites.G_CAST[key]=dict(sprites.G_CAST[style['base']],head=style['head'],skin=style['skin'],h=tuple(p[style['headTone']]),H=tuple(p[style['headShade']]),g=tuple(p[style['bodyTone']]),G=tuple(p[style['bodyShade']]),extras=style['extras']);sprites.CAST[key]=sprites.G_CAST[key]
  for di,direction in enumerate(('down','left','right','up')):
   drawn=sprites.cast_sprite(key,'side' if direction in ('left','right') else direction)
   if direction=='left':drawn=sprites.flip(drawn)
   for frame in range(4):
    pose=drawn.copy()
    if frame in (1,3):
     pose=Image.new('RGBA',(16,24));pose.alpha_composite(drawn.crop((0,0,16,17)));pose.alpha_composite(drawn.crop((0,17,16,24)),((1 if frame==1 else -1) if direction in ('left','right') else 0,17))
     pixels=pose.load()
     for x in (range(3,8) if frame==1 else range(8,13)):
      if pixels[x,22][3] and pixels[x,22]!=sprites.INK:pixels[x,22]=sprites.INK
    people.alpha_composite(pose,((di*4+frame)*16,index*24))
 people.save(ART/'people.png');assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
 return base
if __name__=='__main__':
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out']
 before={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()}
 ART.mkdir(parents=True,exist_ok=True)
 result=json.loads(subprocess.check_output(['node','scripts/coastalArrivalConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states']
 draw_assets(data);ground(data);base=cast(data);carry_proof=carry_checks(data,states)
 for name in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
  dest=ART/(name+'.png')
  if not dest.exists():dest.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 opening=load('coastal_opening_stills','docs/stills/opening.py')
 opening.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data)
 screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():
  opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 changed=[p for p,h in before.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'originalPieces':len([x for x in data['assets'] if x.startswith('coastal-arrival-')]),'newCastRows':6,'carryPixelChecks':carry_proof,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'sourcePlayerWork':'Finite two-crate source outcomes, not actual walked/browser routes. All four cardinal grips and four walk frames rendered.','voices':'Not authored','humanOwnerLanguageReview':'pending','releaseReady':False}
 (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
