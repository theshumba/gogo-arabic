"""Original Gallery native art and private compositions. Never writes production assets."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/palaceGallery/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 s=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
def draw_assets(data):
 p={k:tuple(v) if isinstance(v,list) else v for k,v in {**data['palette'],**data['palacePalette']}.items()}
 sizes={'office':(96,80),'reading-board':(64,56)}
 for key,meta in data['assets'].items():
  if not key.startswith('palaceGallery-'):continue
  assert set(meta) in (set(['w','h','original']),set(['w','h','original','path'])) and meta['original']=='scripts/palaceGalleryStudy.py',key
  assert 'path'not in meta or meta['path']=='assets/opening/'+key+'.png',key
  name=key.removeprefix('palaceGallery-');assert (meta['w'],meta['h'])==sizes.get(name,(32,24)),key
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
  def line(b,t,width=1):d.line(b,fill=p[t],width=width)
  def paper(x,y,ww=18,hh=18):
   box((x,y,x+ww-1,y+hh-1),'palaceLinen','palaceInk')
   for yy in range(y+4,y+hh-3,4):line((x+3,yy,x+ww-4,yy),'palaceLinenShade')
  def envelope(x,y,ww=22,hh=14):
   box((x,y,x+ww-1,y+hh-1),'palaceLinen','palaceInk');line((x,y,x+ww//2,y+hh//2,x+ww-1,y),'palaceShade');line((x,y+hh-1,x+ww//2,y+hh//2,x+ww-1,y+hh-1),'palaceLinenShade')
  def tick(x,y):line((x,y,x+3,y+3,x+10,y-5),'palaceLeaf',2)
  if name=='office':
   box((4,22,91,71),'palaceLight','palaceInk');box((1,15,94,24),'palaceStone','palaceInk');box((0,10,95,16),'palaceGold','palaceInk')
   for xx in range(8,89,16):box((xx,5,xx+7,10),'palaceLight','palaceInk')
   for yy in range(34,69,12):
    line((6,yy,89,yy),'palaceStone')
    for xx in range(14+(yy//12%2)*8,89,24):line((xx,yy-9,xx,yy),'palaceStone')
   box((47,44,65,72),'palaceInk');d.pieslice((47,34,65,52),180,360,fill=p['palaceInk']);line((45,71,45,44,56,33,67,44,67,71),'palaceGold',2)
   for xx in (16,73):box((xx,33,xx+7,47),'palaceBlue','palaceInk');line((xx+3,34,xx+3,46),'palaceLinen')
   box((1,72,94,79),'palaceStone','palaceInk');line((3,74,92,74),'palaceLight')
  elif name=='reading-board':
   box((4,0,59,42),'woodSide','woodInk');box((8,4,55,38),'palaceLinen','palaceInk')
   for x in (12,27,42):paper(x,8,10,24)
   line((15,14,19,14),'palaceBlue',2);line((30,24,34,24),'palaceGold',2);line((45,30,49,30),'palaceLeaf',2);line((9,43,6,55),'woodInk',3);line((54,43,58,55),'woodInk',3)
  elif name.startswith('word-'):
   word=name[5:];box((0,0,31,23),'palaceLinen','palaceInk')
   if word in ('Diacritics','Vowel','Damma','Fatha','Kasra','Tanwin','Shadda','Inflection','Accusative','Genitive','Pronunciation'):
    # Marked contextual diagrams, not substituted complete Arabic text.
    line((8,12,24,12),'palaceBlue',3);line((8,15,22,15),'palaceLinenShade')
    if word=='Damma':d.ellipse((13,2,19,7),outline=p['palaceInk']);line((18,6,13,9),'palaceInk')
    elif word=='Fatha':line((12,6,21,3),'palaceInk',2)
    elif word=='Kasra':line((12,21,21,18),'palaceInk',2)
    elif word=='Tanwin':line((11,4,20,1),'palaceInk');line((11,7,20,4),'palaceInk')
    elif word=='Shadda':line((12,3,12,7,16,5,18,7,21,3),'palaceInk',2)
    elif word=='Accusative':line((11,4,20,1),'palaceGold');line((11,7,20,4),'palaceGold')
    elif word=='Genitive':line((11,19,20,16),'palaceLeaf');line((11,22,20,19),'palaceLeaf')
    elif word=='Inflection':line((23,8,27,8,27,18,23,18),'palacePlum',2)
    elif word=='Pronunciation':line((3,7,1,11,3,15),'palaceInk');line((27,6,30,11,27,16),'palaceInk')
    elif word=='Vowel':d.ellipse((13,2,19,7),outline=p['palaceInk']);line((16,17,16,22),'palaceGold')
    else:line((10,5,14,3),'palaceInk');d.ellipse((20,3,25,7),outline=p['palaceInk']);line((8,20,16,18),'palaceInk')
   elif word in ('Singular','Plural'):
    for i in range(1 if word=='Singular'else 3):
     x=7+i*6;y=4+i*3;box((x,y,x+13,y+12),'palaceBlue','palaceInk');line((x+3,y+1,x+3,y+11),'palaceGold')
   elif word in ('Passage','Wording','Grammar','Clarity'):
    paper(5,2,22,20)
    if word=='Passage':box((8,8,23,15),'palaceBlue')
    elif word=='Wording':line((8,5,22,5,22,18,8,18),'palacePlum')
    elif word=='Grammar':line((9,5,9,17,14,17,14,9,23,9),'palaceGold',2)
    else:box((8,7,23,16),'palaceLinen');line((10,10,21,10),'palaceBlue',2)
   elif word in ('Comparison','Difference','Matching','Analysis','Accuracy','Inference'):
    paper(2,3,12,18);paper(18,3,12,18)
    if word=='Comparison':line((11,11,20,11),'palaceBlue',2)
    elif word=='Difference':line((5,9,10,9),'palaceGold',2);line((21,15,27,15),'palaceLeaf',2)
    elif word=='Matching':tick(14,12)
    elif word=='Analysis':line((5,7,11,7),'palaceBlue');line((5,13,11,13),'palaceGold');line((21,17,27,17),'palaceLeaf')
    elif word=='Accuracy':tick(4,12);tick(20,12)
    else:line((7,11,16,11,16,18,24,18),'palacePlum',2)
   else:raise ValueError(word)
  else:
   if name in ('overview','proof','matched'):paper(2,2,12,19);paper(18,2,12,19);tick(18,13)
   elif name=='study':paper(6,2,20,20);box((9,6,23,18),'palaceBlue','palaceInk');line((12,7,12,17),'palaceGold')
   elif name in ('declaration','narrative','source-page','nominative','accusative','genitive','original','amendment','blank','revision'):
    paper(6,2,20,20)
    if name=='blank':box((9,5,22,19),'palaceLinen')
    elif name in ('declaration','nominative'):line((10,6,22,6),'palaceBlue',2)
    elif name in ('narrative','accusative'):line((10,12,22,12),'palaceGold',2)
    elif name in ('source-page','genitive'):line((10,18,22,18),'palaceLeaf',2)
    elif name=='original':line((10,9,22,9),'palacePlum',2)
    elif name=='amendment':line((10,17,23,5),'palaceClay',2)
    else:line((10,16,14,12,19,16,23,9),'palaceGold',2)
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
     if id=='palaceGallerySource'and (15<x<55 and 10<y<37)and c=='.':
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
 ART.mkdir(parents=True,exist_ok=True);result=json.loads(subprocess.check_output(['node','scripts/palaceGalleryConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data);ground(data);base=cast(data)
 for name in {s['asset']for state in states.values()for s in state['map']['sprites']}:
  dest=ART/(name+'.png')
  if not dest.exists():dest.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 opening=load('palaceGallery_stillrenderer','docs/stills/opening.py');opening.render(states,OUT/'png',[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
 screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():
  opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 sheet=Image.new('RGB',(6*32*5,4*24*5),p:=tuple(data['palacePalette']['palaceInk']))
 for i,key in enumerate(sorted(k for k in data['assets']if k.startswith('palaceGallery-word-'))):sheet.paste(Image.open(ART/(key+'.png')).convert('RGB').resize((160,120),Image.Resampling.NEAREST),((i%6)*160,(i//6)*120))
 sheet.save(OUT/'word-diagrams.png')
 changed=[p for p,h in before.items()if not(ROOT/p).is_file()or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'originalScenePieces':16,'originalContextDiagrams':23,'newFacelessCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'sourceFixtures':'Explicit source poses and chapter props, not played movement or teaching.','normalBrowserJourneys':0,'publicBrowserJourneys':0,'ownerReview':'pending','qualifiedNativeReview':'pending','releaseReady':False}
 (OUT/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
