"""Original Council native art and private compositions. Never writes production assets."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/palaceCouncil/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 s=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
def draw_assets(data):
 p={k:tuple(v) if isinstance(v,list) else v for k,v in {**data['palette'],**data['palacePalette']}.items()}
 sizes={'office':(96,80),'assembly-board':(48,48),'council-seats':(80,32)}
 cards={'overview','one-proposal','two-proposal','one-window','two-windows','one-decision','two-decision','pending-action','reviewed','marginal-note','blank','study'}
 words={'Proposal','Opinion','Objection','Disagreement','Discussion','Deliberation','Agreement','Recommendation','Claim','Verification','Circle','Consent','Participation','Contribution','Commitment','Argument','Consensus','Persuasion','Consequence','Session','Mediation','Listener','Speaker'}
 for key,meta in data['assets'].items():
  if not key.startswith('palaceCouncil-'):continue
  name=key.removeprefix('palaceCouncil-');assert name in sizes or name in cards or name.startswith('word-')and name[5:]in words,key
  assert set(meta) in (set(['w','h','original']),set(['w','h','original','path']))and meta['original']=='scripts/palaceCouncilStudy.py',key
  assert 'path'not in meta or meta['path']=='assets/opening/'+key+'.png',key
  assert (meta['w'],meta['h'])==sizes.get(name,(32,24)),key
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e]if e else None)
  def line(b,t,width=1):d.line(b,fill=p[t],width=width)
  def paper(x,y,ww=20,hh=20):
   box((x,y,x+ww-1,y+hh-1),'palaceLinen','palaceInk')
   for yy in range(y+4,y+hh-3,4):line((x+3,yy,x+ww-4,yy),'palaceLinenShade')
  def tick(x,y):line((x,y,x+3,y+3,x+10,y-5),'palaceLeaf',2)
  def ring(x,y,t='palaceBlue'):d.ellipse((x-3,y-3,x+3,y+3),outline=p[t],width=2)
  if name=='office':
   box((4,22,91,71),'palaceLight','palaceInk');box((1,15,94,24),'palaceStone','palaceInk');box((0,10,95,16),'palaceGold','palaceInk')
   for xx in range(8,89,16):box((xx,5,xx+7,10),'palaceLight','palaceInk')
   for yy in range(34,69,12):
    line((6,yy,89,yy),'palaceStone')
    for xx in range(14+(yy//12%2)*8,89,24):line((xx,yy-9,xx,yy),'palaceStone')
   box((47,44,65,72),'palaceInk');d.pieslice((47,34,65,52),180,360,fill=p['palaceInk']);line((45,71,45,44,56,33,67,44,67,71),'palaceBlue',2)
   for xx in (16,73):box((xx,33,xx+7,47),'palaceBlue','palaceInk');line((xx+3,34,xx+3,46),'palaceLinen')
  elif name=='assembly-board':
   box((2,1,45,30),'woodTop','woodInk');paper(6,4,36,23);ring(15,14);ring(33,14,'palacePlum');line((6,28,6,44),'woodInk',3);line((41,28,41,44),'woodInk',3)
  elif name=='council-seats':
   for xx in(2,30,58):box((xx,4,xx+17,17),'woodTop','woodInk');box((xx+2,18,xx+15,21),'palaceBlue','woodInk');line((xx+2,21,xx+2,30),'woodInk',2);line((xx+15,21,xx+15,30),'woodInk',2)
  elif name in cards:
   paper(2,1,28,22)
   if name=='blank':box((6,5,25,19),'palaceLinen')
   elif name=='study':box((8,5,23,18),'palaceBlue','palaceInk');line((15,5,15,18),'palaceLinen')
   elif name in('one-proposal','two-proposal','one-window','two-windows','one-decision','two-decision'):
    one=name.startswith('one-');ring(12 if not one else 16,12);one or ring(23,12,'palacePlum')
    if 'window'in name:line((6,3,6,20),'palaceGold',2)
    elif 'decision'in name:tick(7,18)
    else:line((5,18,26,18),'palacePlum')
   elif name=='pending-action':line((7,6,20,6,20,18),'palaceBlue',2);line((16,14,20,18,24,14),'palaceBlue',2);box((8,10,13,17),'palaceGold','palaceInk')
   elif name=='reviewed':tick(10,12);line((6,18,25,18),'palaceBlue',2)
   elif name=='marginal-note':box((23,4,27,19),'palacePlum');line((8,8,18,8),'palaceGold',2)
   else:ring(10,12);ring(23,12,'palacePlum');line((14,12,19,12),'palaceGold',2)
  else:
   word=name[5:];paper(3,1,26,22)
   if word in('Proposal','Opinion','Claim','Recommendation','Argument','Contribution'):
    line((7,6,24,6),'palacePlum',2);line((7,11,24,11),'palaceBlue',2)
    if word=='Claim':box((5,15,10,20),'palaceGold')
    elif word=='Recommendation':box((24,3,27,19),'palacePlum')
    elif word=='Argument':line((7,16,24,16),'palaceGold',2)
    elif word=='Opinion':ring(15,17)
    elif word=='Contribution':line((16,14,16,20),'palaceLeaf',2);line((13,17,19,17),'palaceLeaf',2)
    else:line((8,16,21,16,18,13),'palaceLeaf',2)
   elif word in('Objection','Disagreement','Mediation','Deliberation','Discussion','Agreement'):
    ring(9,10);ring(23,10,'palacePlum')
    if word in('Objection','Disagreement'):line((15,6,15,15),'palaceGold',2)
    elif word in('Mediation','Deliberation'):box((13,7,18,13),'palaceLeaf','palaceInk');line((7,18,24,18),'palaceGold',2)
    else:line((12,10,20,10),'palaceLeaf',2);word=='Agreement'and tick(12,18)
   elif word in('Circle','Participation','Consensus','Persuasion','Consent'):
    for x,y in((10,7),(22,7),(10,17),(22,17)):ring(x,y,'palaceLeaf'if word=='Consensus'else'palaceBlue')
    if word=='Circle':d.ellipse((12,9,20,16),outline=p['palaceGold'])
    elif word=='Participation':line((16,9,16,15),'palacePlum',2)
    elif word=='Persuasion':line((12,11,22,11),'palaceGold',2)
    elif word=='Consent':tick(11,13)
   elif word in('Verification','Commitment','Consequence','Session'):
    if word=='Verification':d.ellipse((8,5,19,16),outline=p['palaceInk'],width=2);line((18,15,25,21),'palaceInk',2)
    elif word=='Commitment':line((7,6,22,6,22,17),'palaceBlue',2);tick(10,17)
    elif word=='Consequence':line((7,9,22,9,19,6),'palaceGold',2);line((22,9,19,12),'palaceGold',2);box((20,15,25,20),'palacePlum')
    else:box((8,5,24,19),'palaceBlue','palaceInk');line((8,9,24,9),'palaceLinen')
   else:
    box((8,7,13,18),'palaceBlue','palaceInk');ring(10,4,'palaceGold');line((17,7,25,7),'palacePlum',2)
    if word=='Listener':line((19,11,24,14,19,17),'palaceGold',2)
    else:line((17,12,26,12),'palaceBlue',2)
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
     if id in ('palaceCouncilCourt','palaceCouncilPassage')and 10<x<m['width']-10 and 10<y<37 and c=='.':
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
 ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/palaceCouncilConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data);ground(data);base=cast(data)
 for name in {s['asset']for state in states.values()for s in state['map']['sprites']}:
  dest=ART/(name+'.png')
  if not dest.exists():dest.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 opening=load('palaceCouncil_stillrenderer','docs/stills/opening.py');opening.render(states,OUT/'png',[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
 screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():
  opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 sheet=Image.new('RGB',(6*32*5,4*24*5),p:=tuple(data['palacePalette']['palaceInk']))
 for i,key in enumerate(sorted(k for k in data['assets']if k.startswith('palaceCouncil-word-'))):sheet.paste(Image.open(ART/(key+'.png')).convert('RGB').resize((160,120),Image.Resampling.NEAREST),((i%6)*160,(i//6)*120))
 sheet.save(OUT/'word-diagrams.png')
 changed=[p for p,h in before.items()if not(ROOT/p).is_file()or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'originalScenePieces':15,'originalContextDiagrams':23,'newFacelessCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'sourceFixtures':'Explicit source poses and chapter props, not played movement or teaching.','normalBrowserJourneys':0,'publicBrowserJourneys':0,'ownerReview':'pending','qualifiedNativeReview':'pending','releaseReady':False}
 (OUT/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
