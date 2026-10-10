"""Original Audience native art and private compositions. Never writes production assets."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/palaceAudience/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 s=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
def draw_assets(data):
 p={k:tuple(v) if isinstance(v,list) else v for k,v in {**data['palette'],**data['palacePalette']}.items()}
 sizes={'office':(96,80),'return-pergola':(48,48),'audience-lectern':(80,32),'portfolio':(16,16)}
 cards={'overview','original-reversed','original-overclaimed','seven-pages','sequence','seven-slots','corrected-sequence','corrected-count','reviewed','marginal-note','continuing','blank','study'}
 words={'Sequence','Clarification','Portfolio','File','Frame','Organization','Completeness','Outcome','Experience','Continuation','Return','Practice','Skill','Indication','Interpretation','Connection','Impression','Purpose','Acquisition','Authentication','Booklet','Achievement','Contribution'}
 for key,meta in data['assets'].items():
  if not key.startswith('palaceAudience-'):continue
  name=key.removeprefix('palaceAudience-');assert name in sizes or name in cards or name.startswith('word-')and name[5:]in words,key
  assert set(meta) in (set(['w','h','original']),set(['w','h','original','path']))and meta['original']=='scripts/palaceAudienceStudy.py',key
  assert 'path'not in meta or meta['path']=='assets/opening/'+key+'.png',key
  assert (meta['w'],meta['h'])==sizes.get(name,(32,24)),key
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e]if e else None)
  def line(b,t,width=1):d.line(b,fill=p[t],width=width)
  def paper(x,y,ww=20,hh=20):
   box((x,y,x+ww-1,y+hh-1),'palaceLinen','palaceInk')
   for yy in range(y+4,y+hh-3,4):line((x+3,yy,x+ww-4,yy),'palaceLinenShade')
  def tick(x,y):line((x,y,x+3,y+3,x+9,y-4),'palaceLeaf',2)
  def arrow(x,y,left=False):
   X=x-9 if left else x+9;line((x,y,X,y),'palaceBlue',2);line((X+3 if left else X-3,y-3,X,y,X+3 if left else X-3,y+3),'palaceBlue',2)
  def slots(x,y):
   for i in range(8):
    X=x+(i%4)*6;Y=y+(i//4)*8;box((X,Y,X+3,Y+5),'palaceLinen'if i==7 else'palaceBlue','palaceInk')
  if name=='office':
   box((4,22,91,71),'palaceLight','palaceInk');box((1,15,94,24),'palaceStone','palaceInk');box((0,10,95,16),'palaceGold','palaceInk')
   for xx in range(8,89,16):box((xx,5,xx+7,10),'palaceLight','palaceInk')
   for yy in range(34,69,12):
    line((6,yy,89,yy),'palaceStone')
    for xx in range(14+(yy//12%2)*8,89,24):line((xx,yy-9,xx,yy),'palaceStone')
   box((47,44,65,72),'palaceInk');d.pieslice((47,34,65,52),180,360,fill=p['palaceInk']);line((45,71,45,44,56,33,67,44,67,71),'palacePlum',2)
   for xx in (16,73):box((xx,33,xx+7,47),'palaceBlue','palaceInk');line((xx+3,34,xx+3,46),'palaceLinen')
   line((20,19,75,19),'palacePlum',2)
  elif name=='return-pergola':
   for x in(3,40):box((x,12,x+4,44),'woodTop','woodInk');box((x-1,42,x+5,46),'palaceStone','palaceInk')
   box((0,4,47,13),'woodTop','woodInk')
   for x in range(2,47,7):line((x,5,x,12),'woodInk')
   for x,y in((5,2),(12,5),(26,1),(36,4)):box((x,y,x+7,y+4),'palaceLeaf','palaceLeafShade')
  elif name=='audience-lectern':
   box((3,14,76,24),'palaceStone','palaceInk');box((1,23,78,31),'palaceLight','palaceInk')
   for x in(10,59):box((x,6,x+10,22),'woodTop','woodInk');line((x+3,7,x+3,21),'palaceGold')
   box((8,1,72,8),'woodTop','woodInk');paper(28,2,23,6)
  elif name=='portfolio':
   box((2,5,13,14),'palacePlum','palaceInk');box((3,3,12,11),'palaceLinen','palaceInk');line((5,6,10,6),'palaceLinenShade');line((5,8,10,8),'palaceLinenShade');box((2,10,13,14),'palacePlum','palaceInk');box((7,10,8,13),'palaceGold')
  elif name in cards:
   paper(2,1,28,22)
   if name in('seven-pages','seven-slots'):slots(5,4)
   elif name=='original-reversed':arrow(23,9,True);box((7,14,13,18),'palaceLeaf');box((19,14,25,18),'palacePlum')
   elif name=='original-overclaimed':
    slots(5,4);box((23,12,26,17),'palacePlum','palaceInk');line((23,19,27,19),'palaceGold',2)
   elif name in('sequence','corrected-sequence'):box((5,6,10,13),'palaceLeaf','palaceInk');box((21,6,26,13),'palacePlum','palaceInk');arrow(11,9);name=='corrected-sequence'and tick(11,19)
   elif name=='corrected-count':slots(5,4);line((25,14,25,19),'palaceGold',2)
   elif name=='reviewed':tick(10,12);line((6,18,25,18),'palaceBlue',2)
   elif name=='marginal-note':box((23,4,27,19),'palacePlum');line((8,8,18,8),'palaceGold',2)
   elif name=='study':box((8,5,23,18),'palaceBlue','palaceInk');line((15,5,15,18),'palaceLinen')
   elif name=='blank':box((6,5,25,19),'palaceLinen')
   elif name=='continuing':arrow(8,12);line((19,10,25,4,25,17),'palaceLeaf',2)
   else:slots(5,4);line((5,20,27,20),'palaceGold')
  else:
   word=name[5:];paper(3,1,26,22)
   if word in('Sequence','Organization','Frame','Completeness','Acquisition'):
    slots(5,4)
    if word=='Sequence':arrow(10,19)
    elif word=='Organization':line((5,11,25,11),'palaceGold')
    elif word=='Frame':line((4,2,28,2,28,22,4,22,4,2),'palaceGold')
    elif word=='Completeness':line((25,14,25,20),'palaceGold',2)
    else:tick(8,19)
   elif word in('Portfolio','File','Booklet','Authentication','Interpretation','Clarification'):
    box((7,5,22,18),'palacePlum'if word=='Portfolio'else'palaceBlue','palaceInk');paper(10,3,13,13)
    if word=='Portfolio':box((6,12,23,19),'palacePlum','palaceInk');box((14,13,16,17),'palaceGold')
    elif word=='File':paper(7,5,13,13)
    elif word=='Booklet':line((11,4,11,15),'palaceGold')
    elif word=='Authentication':tick(14,18)
    elif word=='Interpretation':line((6,19,26,19),'palaceGold',2)
    else:arrow(8,19)
   elif word in('Return','Continuation','Connection','Purpose','Indication','Impression'):
    box((6,5,11,11),'palaceLeaf','palaceInk');box((21,13,26,19),'palacePlum','palaceInk');arrow(11,14,word=='Return')
    if word=='Purpose':d.ellipse((19,3,27,11),outline=p['palaceGold'])
    elif word=='Indication':line((25,3,25,10),'palaceGold',2)
    elif word=='Impression':box((6,17,11,20),'palaceGold')
    elif word=='Connection':line((9,11,23,13),'palaceGold',2)
   else:
    box((6,5,11,11),'palaceLeaf','palaceInk');box((20,13,25,19),'palaceBlue','palaceInk');arrow(11,12)
    if word=='Practice':line((7,18,14,18,14,15),'palaceGold',2)
    elif word=='Skill':line((20,5,20,10),'palaceGold',2)
    elif word=='Experience':box((5,15,10,19),'palacePlum')
    elif word=='Contribution':line((16,4,16,9),'palaceGold',2);line((13,7,19,7),'palaceGold',2)
    else:tick(14,7)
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
     if id in ('palaceAudienceCourt','palaceAudienceGarden')and 10<x<m['width']-10 and 10<y<37 and c=='.':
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
 ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/palaceAudienceConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data);ground(data);base=cast(data)
 for name in {s['asset']for state in states.values()for s in state['map']['sprites']}:
  dest=ART/(name+'.png')
  if not dest.exists():dest.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 opening=load('palaceAudience_stillrenderer','docs/stills/opening.py');opening.render(states,OUT/'png',[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
 screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():
  opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 sheet=Image.new('RGB',(6*32*5,4*24*5),p:=tuple(data['palacePalette']['palaceInk']))
 for i,key in enumerate(sorted(k for k in data['assets']if k.startswith('palaceAudience-word-'))):sheet.paste(Image.open(ART/(key+'.png')).convert('RGB').resize((160,120),Image.Resampling.NEAREST),((i%6)*160,(i//6)*120))
 sheet.save(OUT/'word-diagrams.png')
 changed=[p for p,h in before.items()if not(ROOT/p).is_file()or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'originalScenePieces':17,'originalContextDiagrams':23,'newFacelessCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'sourceFixtures':'Explicit source poses and chapter props, not played movement or teaching.','normalBrowserJourneys':0,'publicBrowserJourneys':0,'ownerReview':'pending','qualifiedNativeReview':'pending','releaseReady':False}
 (OUT/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
