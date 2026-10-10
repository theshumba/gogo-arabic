"""Original Palace native art and private compositions. Never writes production assets."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/palaceArrival/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 s=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
def draw_assets(data):
 p={k:tuple(v) if isinstance(v,list) else v for k,v in {**data['palette'],**data['palacePalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith('palaceArrival-'):continue
  assert set(meta)<=set(['w','h','original','path']) and meta['original']=='scripts/palaceArrivalStudy.py',key
  assert 'path'not in meta or meta['path']=='assets/opening/'+key+'.png',key
  name=key.removeprefix('palaceArrival-')
  sizes={'gate':(128,96),'column':(16,96),'facade':(256,112),'office':(96,80),'fountain':(64,64),'door-sample':(32,40)}
  assert (meta['w'],meta['h'])==sizes.get(name,(32,24)),key
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
  def line(b,t,width=1):d.line(b,fill=p[t],width=width)
  def paper(x,y,ww=18,hh=18):
   box((x,y,x+ww-1,y+hh-1),'palaceLinen','palaceInk')
   for yy in range(y+4,y+hh-3,4):line((x+3,yy,x+ww-4,yy),'palaceLinenShade')
  def book(x,y,ww=16,hh=14):
   box((x,y,x+ww-1,y+hh-1),'palaceBlue','palaceInk');line((x+3,y+1,x+3,y+hh-2),'palaceGold');line((x+6,y+4,x+ww-4,y+4),'palaceLinen')
  def arch(cx,base,ww,hh):
   box((cx-ww//2,base-hh+ww//2,cx+ww//2,base),'palaceInk')
   d.pieslice((cx-ww//2,base-hh,cx+ww//2,base-hh+ww),180,360,fill=p['palaceInk']);line((cx-ww//2-2,base,cx-ww//2-2,base-hh+ww//2,cx,base-hh-2,cx+ww//2+2,base-hh+ww//2,cx+ww//2+2,base),'palaceGold',2)
  if name=='column':
   box((2,7,13,91),'palaceStone','palaceInk');box((0,0,15,8),'palaceLight','palaceInk');box((0,90,15,95),'palaceShade','palaceInk');line((5,10,5,87),'palaceLight');line((11,10,11,87),'palaceShade')
   for yy in range(24,88,16):line((3,yy,12,yy),'palaceShade')
  elif name=='gate':
   # Drawn at 128x96, same base as its two independently solid posts.
   box((1,13,126,31),'palaceStone','palaceInk');box((0,8,127,14),'palaceLight','palaceInk');box((4,3,123,8),'palaceGold','palaceInk')
   for xx in range(8,122,16):box((xx,0,xx+7,5),'palaceLight','palaceInk')
   d.polygon([(16,30),(47,30),(64,17),(81,30),(111,30),(107,39),(81,39),(64,27),(47,39),(20,39)],fill=p['palaceGold'],outline=p['palaceInk'])
   for xx in [11,112]:box((xx,31,xx+4,86),'palaceBlue','palaceInk');box((xx-2,86,xx+6,91),'palaceShade','palaceInk')
  elif name in ['facade','office']:
   box((5,25,w-6,h-9),'palaceLight','palaceInk');box((2,18,w-3,28),'palaceStone','palaceInk');box((0,12,w-1,19),'palaceGold','palaceInk')
   for xx in range(7,w-6,16):box((xx,6,xx+8,13),'palaceLight','palaceInk')
   for yy in range(34,h-10,12):
    line((7,yy,w-8,yy),'palaceStone')
    for xx in range(15+(yy//12%2)*8,w-10,24):line((xx,yy-10,xx,yy),'palaceStone')
   cx=w//2;arch(cx,h-9,24 if name=='office' else 32,35 if name=='office' else 48)
   if name=='facade':
    # Three low domed bays form one formal landmark, no throne or human statue.
    for cxx in [48,128,208]:
     d.pieslice((cxx-29,-18,cxx+29,37),180,360,fill=p['palaceGold'],outline=p['palaceInk']);line((cxx-17,5,cxx,1,cxx+17,5),'palaceGoldLight',2)
    for xx in [16,68,167,219]:arch(xx+8,75,12,24);line((xx+4,58,xx+4,72),'palaceBlue')
    for xx in [12,w-23]:box((xx,24,xx+10,h-13),'palaceStone','palaceInk');line((xx+3,26,xx+3,h-15),'palaceLight')
   else:
    for xx in [16,w-28]:arch(xx+6,50,10,17);line((xx+3,40,xx+3,48),'palaceBlue')
   box((1,h-8,w-2,h-1),'palaceStone','palaceInk');line((3,h-6,w-4,h-6),'palaceLight')
  elif name=='fountain':
   d.ellipse((2,27,61,59),fill=p['palaceShade'],outline=p['palaceInk']);d.ellipse((5,26,58,52),fill=p['palaceLight'],outline=p['palaceInk']);d.ellipse((10,30,53,47),fill=p['palaceWater'],outline=p['palaceShade']);line((16,37,24,37),'palaceFoam');line((37,41,47,41),'palaceFoam');box((29,12,34,42),'palaceStone','palaceInk');d.ellipse((19,8,44,21),fill=p['palaceLight'],outline=p['palaceInk']);d.ellipse((23,10,40,16),fill=p['palaceWater']);line((26,18,26,33),'palaceFoam');line((39,18,39,35),'palaceFoam')
  elif name=='door-sample':
   box((1,2,30,32),'palaceLinen','woodInk');box((8,7,23,27),'woodSide','woodInk');line((15,8,15,26),'woodGrain');d.point((20,18),fill=p['palaceGold']);line((6,33,3,39),'woodInk',2);line((25,33,28,39),'woodInk',2)
  elif name.startswith('word-'):
   # Context diagrams, not literal depictions of abstract meanings or Arabic writing.
   word=name[5:];box((0,0,31,23),'palaceLinen','palaceInk')
   if word in ['Petition','Margin','Paragraph','Opening','Introduction','Conclusion','Attachment']:
    paper(7,2,19,20)
    if word=='Margin':box((22,4,24,19),'palaceGold')
    elif word=='Paragraph':box((10,10,20,14),'palaceBlue')
    elif word=='Opening':line((10,6,20,6),'palaceBlue',2)
    elif word=='Introduction':box((10,7,20,10),'palaceLeaf')
    elif word=='Conclusion':line((10,18,20,18),'palacePlum',2)
    elif word=='Attachment':paper(2,8,12,13)
    else:d.ellipse((18,16,23,21),fill=p['palaceClay'])
   elif word in ['Register','Clerk','Amendment','Summary','Statement','Argument']:
    if word=='Register':book(5,4,23,17)
    elif word=='Clerk':book(3,5,13,15);line((20,17,27,4),'woodInk',2)
    else:
     paper(2,3,12,18);paper(18,3,12,18)
     if word=='Amendment':line((18,15,26,7),'palaceClay',2)
     if word=='Summary':line((8,11,16,11,21,11),'palaceBlue',2)
     if word=='Statement':line((19,17,22,20,28,13),'palaceLeaf',2)
     if word=='Argument':line((5,9,16,9,16,16,23,16),'palaceGold',2)
   elif word in ['Palace','Court','Gatekeeper','Reception','Vizier','Title']:
    box((3,8,28,20),'palaceStone','palaceInk');box((2,6,29,9),'palaceGold','palaceInk');arch(16,20,7,10)
    if word=='Palace':d.pieslice((9,-2,23,12),180,360,fill=p['palaceGold'])
    elif word=='Court':line((7,22,25,22),'palaceBlue',2)
    elif word=='Reception':line((13,21,16,17,19,21),'palaceLeaf')
    elif word in ['Vizier','Title']:box((19,1,29,6),'palaceBlue','palaceInk')
    else:line((7,12,7,19),'palaceBlue',2)
   elif word in ['Justice','Duty','Respect']:
    paper(2,6,10,14);paper(20,6,10,14);line((16,4,16,20),'palaceInk');line((4,4,28,4),'palaceInk')
    if word=='Justice':line((6,14,8,16,12,10),'palaceLeaf');line((22,14,24,16,28,10),'palaceLeaf')
    elif word=='Duty':line((6,14,8,16,12,10),'palaceBlue')
    else:line((14,11,16,9,18,11),'palaceGold')
   elif word in ['Meeting','Session']:
    box((8,5,23,12),'woodTop','woodInk');box((3,10,6,18),'palaceBlue','palaceInk');box((25,10,28,18),'palaceLeaf','palaceInk')
    if word=='Session':d.ellipse((12,15,20,22),outline=p['palaceInk']);line((16,17,16,20,19,20),'palaceGold')
   else:raise ValueError(word)
  else:
   box((0,0,w-1,h-1),'palaceLinen','woodInk')
   if name in ['petition','old-register','routing-form','amendment','summary','study']:
    paper(2,2,12,19);paper(18,2,12,19)
    if name=='amendment':line((20,15,27,8),'palaceClay',2)
    elif name=='routing-form':line((14,10,17,10),'palaceBlue');line((14,16,17,16),'palaceLeaf')
    elif name=='old-register':line((5,8,26,8),'palaceBlue',2)
    elif name=='summary':line((7,17,16,12,25,17),'palaceGold')
    elif name=='study':book(9,5,15,13)
    else:d.ellipse((6,16,10,20),fill=p['palaceClay'])
   elif name in ['blank-receipt','received']:
    paper(7,2,18,20)
    if name=='received':line((10,13,14,17,22,8),'palaceLeaf',2)
   else:raise ValueError(name)
  assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
  im.save(ART/(key+'.png'))
def ground(data):
 p={k:tuple(v) if isinstance(v,list) else v for k,v in {**data['palette'],**data['palacePalette']}.items()}
 for id,m in data['maps'].items():
  im=Image.new('RGBA',(m['width']*16,m['height']*16),p['palaceLight']);d=ImageDraw.Draw(im)
  for y,row in enumerate(m['ground']):
   for x,c in enumerate(row):
    X,Y=x*16,y*16
    if c in 'B#':
     d.rectangle((X,Y,X+15,Y+15),fill=p['palaceShade']);d.line((X,Y+14,X+15,Y+14),fill=p['palaceInk']);d.line((X+7,Y,X+7,Y+14),fill=p['palaceStone'])
    elif c=='='or m['interior']:
     d.rectangle((X,Y,X+15,Y+15),fill=p['palaceStone']);d.line((X,Y+15,X+15,Y+15),fill=p['palaceShade']);d.line((X+15,Y,X+15,Y+15),fill=p['palaceShade']);
     if (x+y)%4==0:d.line((X+3,Y+4,X+10,Y+4),fill=p['palaceLight'])
    else:
     if (x*17+y*11)%9==0:d.point((X+5,Y+7),fill=p['palaceStone'])
     if id=='palaceArrivalGarden'and (15<x<55 and 10<y<37)and c=='.':
      d.rectangle((X,Y,X+15,Y+15),fill=p['palaceLeaf']);d.line((X+3,Y+5,X+4,Y+3),fill=p['palaceLeafShade'])
  im.save(ART/('ground-'+id+'.png'))
def cast(data):
 sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
 p=data['palacePalette'];old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');rows=data['peopleRows'];base=old.height//24
 assert rows[:base]==data['assets']['people']['rows'][:base]
 people=Image.new('RGBA',(256,len(rows)*24));people.alpha_composite(old)
 for index,id in enumerate(rows[base:],base):
  key=data['castKeys'][id];style=data['palaceCastStyle'][key];sprites.G_CAST[key]=dict(sprites.G_CAST[style['base']],head=style['head'],skin=style['skin'],h=tuple(p[style['headTone']]),H=tuple(p[style['headShade']]),g=tuple(p[style['bodyTone']]),G=tuple(p[style['bodyShade']]),extras=style['extras']);sprites.CAST[key]=sprites.G_CAST[key]
  for di,direction in enumerate(('down','left','right','up')):
   drawn=sprites.cast_sprite(key,'side'if direction in('left','right')else direction)
   if direction=='left':drawn=sprites.flip(drawn)
   for frame in range(4):
    pose=drawn.copy()
    if frame in(1,3):pose=Image.new('RGBA',(16,24));pose.alpha_composite(drawn.crop((0,0,16,17)));pose.alpha_composite(drawn.crop((0,17,16,24)),((1 if frame==1 else -1)if direction in('left','right')else 0,17))
    people.alpha_composite(pose,((di*4+frame)*16,index*24))
 people.save(ART/'people.png');assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes();return base
if __name__=='__main__':
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p)for folder in protected for p in(ROOT/folder).rglob('*')if p.is_file()}
 ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/palaceArrivalConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data);ground(data);base=cast(data)
 for name in {s['asset']for state in states.values()for s in state['map']['sprites']}:
  dest=ART/(name+'.png')
  if not dest.exists():dest.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 opening=load('palaceArrival_stillrenderer','docs/stills/opening.py');opening.render(states,OUT/'png',[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
 screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():
  opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 sheet=Image.new('RGB',(6*32*5,4*24*5),p:=tuple(data['palacePalette']['palaceInk']))
 for i,key in enumerate(sorted(k for k in data['assets']if k.startswith('palaceArrival-word-'))):sheet.paste(Image.open(ART/(key+'.png')).convert('RGB').resize((160,120),Image.Resampling.NEAREST),((i%6)*160,(i//6)*120))
 sheet.save(OUT/'word-diagrams.png')
 changed=[p for p,h in before.items()if not(ROOT/p).is_file()or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'originalScenePieces':14,'originalContextDiagrams':24,'newFacelessCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'sourceFixtures':'Explicit source poses and chapter props, not played movement or teaching.','normalBrowserJourneys':0,'publicBrowserJourneys':0,'ownerReview':'pending','qualifiedNativeReview':'pending','releaseReady':False}
 (OUT/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
