"""Original Gardens native art and private compositions. Never writes production assets."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/palaceGardens/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 s=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
def draw_assets(data):
 p={k:tuple(v) if isinstance(v,list) else v for k,v in {**data['palette'],**data['palacePalette']}.items()}
 sizes={'office':(96,80),'fountain-running':(64,48),'fountain-paused':(64,48),'bed-dry':(48,32),'bed-watered':(48,32),'flowerbed':(48,32),'pergola':(48,64),'hedge-run':(16,128),'route-closed':(64,32),'route-open':(64,32)}
 cards={'original-plan','corrected-plan','reviewed-plan','east-notice','west-notice','allocation','seed-marker','blank','study'}
 words={'Gardener','Fountain','Pergola','Hedge','Seedling','Blossoms','Priority','Allocation','Watering','Maintenance','Reservation','Permission','Responsibility','Inspection','Preservation','Precaution','Boundary','Fragrance','Recreation','Moderation','Capacity','Custodian','Sufficiency'}
 for key,meta in data['assets'].items():
  if not key.startswith('palaceGardens-'):continue
  name=key.removeprefix('palaceGardens-');assert name in sizes or name in cards or name.startswith('word-')and name[5:]in words,key
  assert set(meta) in (set(['w','h','original']),set(['w','h','original','path'])) and meta['original']=='scripts/palaceGardensStudy.py',key
  assert 'path'not in meta or meta['path']=='assets/opening/'+key+'.png',key
  assert (meta['w'],meta['h'])==sizes.get(name,(32,24)),key
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
  def line(b,t,width=1):d.line(b,fill=p[t],width=width)
  def paper(x,y,ww=20,hh=20):
   box((x,y,x+ww-1,y+hh-1),'palaceLinen','palaceInk')
   for yy in range(y+4,y+hh-3,4):line((x+3,yy,x+ww-4,yy),'palaceLinenShade')
  def plant(x,y):line((x,y,x,y-10),'palaceLeafShade',2);box((x-5,y-7,x-1,y-4),'palaceLeaf');box((x+1,y-11,x+5,y-8),'palaceLeaf')
  def tick(x,y):line((x,y,x+3,y+3,x+10,y-5),'palaceLeaf',2)
  if name=='office':
   box((4,22,91,71),'palaceLight','palaceInk');box((1,15,94,24),'palaceStone','palaceInk');box((0,10,95,16),'palaceGold','palaceInk')
   for xx in range(8,89,16):box((xx,5,xx+7,10),'palaceLight','palaceInk')
   for yy in range(34,69,12):
    line((6,yy,89,yy),'palaceStone')
    for xx in range(14+(yy//12%2)*8,89,24):line((xx,yy-9,xx,yy),'palaceStone')
   box((47,44,65,72),'palaceInk');d.pieslice((47,34,65,52),180,360,fill=p['palaceInk']);line((45,71,45,44,56,33,67,44,67,71),'palaceLeaf',2)
   for xx in (16,73):box((xx,33,xx+7,47),'palaceBlue','palaceInk');line((xx+3,34,xx+3,46),'palaceLinen')
   box((1,72,94,79),'palaceStone','palaceInk');line((3,74,92,74),'palaceLight')
  elif name.startswith('fountain-'):
   d.ellipse((2,16,61,47),fill=p['palaceInk']);d.ellipse((5,18,58,43),fill=p['palaceStone']);d.ellipse((10,21,53,38),fill=p['palaceWater']);line((16,30,47,30),'palaceFoam')
   box((28,6,35,33),'palaceStone','palaceInk');box((22,5,41,10),'palaceGold','palaceInk')
   if name.endswith('running'):line((31,3,31,1),'palaceFoam',2);line((25,10,19,22),'palaceFoam');line((38,10,44,22),'palaceFoam')
   else:box((29,13,34,19),'palaceClay','palaceInk')
  elif name.startswith('bed-')or name=='flowerbed':
   box((0,8,47,31),'palaceStone','palaceInk');box((3,11,44,27),'palaceClayShade'if name=='bed-watered'else'palaceClay','palaceInk')
   for x in (11,24,37):
    plant(x,24)
    if name=='flowerbed':box((x-2,10,x+2,14),'palaceGold');d.point((x,12),fill=p['palacePlum'])
   if name=='bed-watered':line((7,27,19,27),'palaceBlue');line((27,27,41,27),'palaceBlue')
  elif name=='pergola':
   box((3,10,7,63),'woodSide','woodInk');box((40,10,44,63),'woodSide','woodInk');box((0,4,47,15),'woodTop','woodInk')
   for x in range(5,47,8):line((x,0,x,21),'woodInk',2)
   line((8,11,21,7,35,13),'palaceLeafShade',3);line((10,8,14,16),'palaceLeaf',2);line((28,9,32,18),'palaceLeaf',2)
  elif name=='hedge-run':
   for y in range(0,128,16):box((1,y,14,y+15),'palaceLeafShade','palaceInk');box((3,y+2,12,y+10),'palaceLeaf');line((5,y+4,9,y+4),'palaceGold')
  elif name=='route-closed':
   box((3,10,7,31),'woodSide','woodInk');box((56,10,60,31),'woodSide','woodInk');line((6,17,57,17),'palaceClay',3)
   for x in range(8,57,10):line((x,16,x+4,20),'palaceGold',2)
   box((22,6,41,19),'palaceLinen','palaceInk');line((27,10,36,16),'palaceClay',2);line((27,16,36,10),'palaceClay',2)
  elif name=='route-open':line((23,26,41,26,36,22),'palaceStone',2)
  elif name in cards:
   paper(6,2)
   if name=='blank':box((9,5,22,19),'palaceLinen')
   elif name=='study':box((9,6,23,18),'palaceBlue','palaceInk');line((12,7,12,17),'palaceGold')
   elif name=='original-plan':line((10,9,22,9),'palacePlum',2)
   elif name=='corrected-plan':line((10,17,23,5),'palaceLeaf',2)
   elif name=='reviewed-plan':tick(11,13)
   elif name=='east-notice':line((10,12,22,12,18,8),'palaceClay',2)
   elif name=='west-notice':line((22,12,10,12,14,8),'palaceBlue',2)
   elif name=='allocation':box((10,8,14,15),'palaceBlue');box((18,8,22,15),'palaceBlue')
   else:plant(16,19)
  else:
   word=name[5:];box((0,0,31,23),'palaceLinen','palaceInk')
   if word in ('Gardener','Seedling','Blossoms','Watering','Preservation','Fragrance'):
    box((5,17,27,21),'palaceClay','palaceInk');plant(16,19)
    if word=='Blossoms':box((14,5,18,9),'palaceGold')
    elif word=='Watering':line((5,4,8,8),'palaceBlue',2);line((23,4,26,8),'palaceBlue',2)
    elif word=='Preservation':line((5,16,5,3,27,3,27,16),'palaceGold')
    elif word=='Fragrance':line((23,4,26,2,23,0),'palacePlum')
    elif word=='Gardener':box((4,8,7,17),'woodSide');line((3,18,10,18),'palaceInk',2)
   elif word=='Fountain':d.ellipse((2,12,29,22),fill=p['palaceWater'],outline=p['palaceInk']);line((16,4,16,17),'palaceStone',3);line((11,8,6,14),'palaceFoam');line((21,8,26,14),'palaceFoam')
   elif word=='Pergola':box((4,6,27,9),'woodSide','woodInk');line((5,7,5,22),'woodInk',2);line((26,7,26,22),'woodInk',2)
   elif word in ('Hedge','Boundary','Precaution','Maintenance'):
    line((3,18,28,18),'palaceLeafShade',3)
    for x in (5,14,23):box((x,11,x+4,17),'palaceLeaf','palaceInk')
    if word=='Maintenance':line((10,4,20,11),'palaceClay',2)
    elif word=='Precaution':box((12,2,19,8),'palaceGold','palaceInk')
    elif word=='Boundary':line((3,21,28,21),'palaceInk')
   elif word in ('Allocation','Moderation','Sufficiency','Capacity'):
    box((3,8,13,20),'palaceStone','palaceInk');box((18,8,28,20),'palaceStone','palaceInk');box((5,12,11,18),'palaceBlue');box((20,12,26,18),'palaceBlue')
    if word=='Sufficiency':tick(11,8)
    elif word=='Capacity':line((5,4,11,4),'palaceInk');line((20,4,26,4),'palaceInk')
    elif word=='Moderation':line((12,4,20,4),'palaceGold')
    else:line((15,2,15,7),'palaceBlue')
   elif word=='Recreation':box((3,11,28,15),'woodSide','woodInk');line((5,15,5,21),'woodInk',2);line((26,15,26,21),'woodInk',2)
   else:
    paper(5,2,22,20)
    if word=='Priority':line((9,8,22,8),'palaceGold',2)
    elif word=='Reservation':box((9,8,22,16),'palaceBlue','palaceInk')
    elif word=='Permission':tick(12,13)
    elif word=='Inspection':d.ellipse((9,6,18,15),outline=p['palaceInk']);line((17,14,23,20),'palaceInk',2)
    elif word=='Custodian':box((11,6,20,17),'palaceGold','palaceInk')
    else:line((10,5,22,5,22,17,10,17),'palacePlum')
  assert im.size==(meta['w'],meta['h'])and im.getbbox(),key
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
     if id in ('palaceGardensCourt','palaceGardensWater','palaceGardensPavilion')and 10<x<m['width']-10 and 10<y<37 and c=='.':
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
 ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/palaceGardensConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data);ground(data);base=cast(data)
 for name in {s['asset']for state in states.values()for s in state['map']['sprites']}:
  dest=ART/(name+'.png')
  if not dest.exists():dest.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 opening=load('palaceGardens_stillrenderer','docs/stills/opening.py');opening.render(states,OUT/'png',[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
 screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():
  opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 sheet=Image.new('RGB',(6*32*5,4*24*5),p:=tuple(data['palacePalette']['palaceInk']))
 for i,key in enumerate(sorted(k for k in data['assets']if k.startswith('palaceGardens-word-'))):sheet.paste(Image.open(ART/(key+'.png')).convert('RGB').resize((160,120),Image.Resampling.NEAREST),((i%6)*160,(i//6)*120))
 sheet.save(OUT/'word-diagrams.png')
 changed=[p for p,h in before.items()if not(ROOT/p).is_file()or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'originalScenePieces':19,'originalContextDiagrams':23,'newFacelessCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'sourceFixtures':'Explicit source poses and chapter props, not played movement or teaching.','normalBrowserJourneys':0,'publicBrowserJourneys':0,'ownerReview':'pending','qualifiedNativeReview':'pending','releaseReady':False}
 (OUT/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
