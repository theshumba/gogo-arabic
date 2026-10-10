"""Original native art, unchanged atlas prefix and private source compositions, no production writes."""
from pathlib import Path
from PIL import Image,ImageDraw
import json,hashlib,subprocess,sys,importlib.util
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/gardenOfHarmony/art';ART=OUT/'assets';ART.mkdir(parents=True,exist_ok=True)
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
result=json.loads(subprocess.check_output(['node','scripts/gardenOfHarmonyConstruction.mjs'],cwd=ROOT,text=True));data=result['data'];states=result['states'];p={k:tuple(v)if isinstance(v,list)else v for k,v in data['palette'].items()}
ink=(42,42,41);linen=(234,218,175);wood=(119,81,54);shade=(79,56,42);leaf=(76,116,70);green=(47,80,53);water=(67,125,144);soil=(156,112,74)
for key,meta in data['assets'].items():
 if not key.startswith('gardenOfHarmony-'):continue
 assert set(meta)in ({'w','h','original'},{'w','h','original','path'})and meta['original']=='scripts/gardenOfHarmonyArt.py'
 assert 'path'not in meta or meta['path']=='assets/opening/'+key+'.png'
 name=key.removeprefix('gardenOfHarmony-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
 def box(bounds,colour,edge=ink):d.rectangle(bounds,fill=colour,outline=edge)
 def plant(x,y):d.line((x,y,x,y-12),fill=green,width=2);box((x-5,y-9,x-1,y-6),leaf,green);box((x+1,y-13,x+5,y-10),leaf,green)
 def jug(x,y):box((x,y,x+7,y+9),soil);box((x+2,y-2,x+5,y),soil);d.arc((x+5,y+1,x+11,y+7),270,90,fill=ink,width=2)
 def bread(x,y):d.ellipse((x,y,x+9,y+5),fill=(212,169,97),outline=ink);d.line((x+2,y+2,x+6,y+2),fill=wood)
 def paper(x,y,ww=20,hh=17):box((x,y,x+ww-1,y+hh-1),linen);d.line((x+3,y+4,x+ww-4,y+4),fill=wood);d.line((x+3,y+8,x+ww-4,y+8),fill=wood)
 if name=='room-front':
  box((3,23,w-4,h-9),linen);box((0,14,w-1,25),soil);box((0,8,w-1,15),wood);box((w//2-8,h-38,w//2+8,h-9),shade);d.arc((w//2-8,h-46,w//2+8,h-29),180,360,fill=ink,width=2);box((0,h-8,w-1,h-1),soil);box((15,34,25,47),water);box((71,34,81,47),water)
 elif name=='bench':box((2,9,w-3,17),wood);box((5,18,9,h-1),shade);box((w-10,18,w-6,h-1),shade);d.line((3,12,w-4,12),fill=linen)
 elif name=='pergola':
  box((3,12,7,h-1),wood);box((w-8,12,w-4,h-1),wood);box((0,5,w-1,16),wood)
  for x in range(8,w-5,10):d.line((x,0,x,22),fill=shade,width=2)
  d.line((9,12,24,8,42,13,55,9),fill=green,width=3)
 elif 'bed-'in name:
  box((0,10,w-1,h-1),soil);box((3,13,w-4,h-5),shade if name.endswith(('watered','returned'))else (179,133,83))
  if not name.endswith('empty'):
   for x in ([14,31]if name.startswith('seed')else [24]):plant(x,h-9)
  if name.endswith(('watered','returned')):d.line((6,h-6,w-7,h-6),fill=water,width=2)
  if name.endswith('returned'):d.line((6,6,w-7,9),fill=linen,width=2)
 elif name.startswith('water-'):
  box((1,9,30,22),wood)
  for i in range({'six':6,'three':3,'one':1,'empty':0}[name[6:]]):jug(4+(i%3)*9,5+(i//3)*7)
 elif name.startswith('materials-'):
  box((2,11,29,22),wood)
  if name.endswith('full'):box((5,8,13,18),linen);plant(23,20)
 elif name.startswith('bread-'):
  box((2,14,29,22),wood)
  if name.endswith('two'):bread(5,10);bread(17,10)
 elif name.startswith('held-'):
  if name.endswith(('jug','meal')):jug(2,5)
  if name.endswith(('bread','meal')):bread(5,10 if name.endswith('meal')else 2)
  if name.endswith('plants'):box((1,8,7,14),linen);plant(12,15)
  if name.endswith(('pair','copy')):paper(0,0,12,10)
 else:
  paper(4,3,24,19)
  if name=='plan-pair':paper(1,4,14,17);paper(17,1,14,17);d.line((20,12,23,15,28,7),fill=green,width=2)
  elif name in ('seed-reading','remembered-tag','tag-found'):plant(17,20)
  elif name=='allocation':d.line((9,14,13,14),fill=water,width=2);d.line((21,14,23,14),fill=water,width=2)
  elif name=='blank':box((7,5,25,18),linen,linen)
  elif name=='original-plan':d.line((8,13,24,13),fill=soil,width=2)
 assert im.size==(w,h)and im.getbbox();im.save(ART/(key+'.png'))
for id,m in data['maps'].items():
 im=Image.new('RGBA',(m['width']*16,m['height']*16),(205,189,140));d=ImageDraw.Draw(im)
 for y,row in enumerate(m['ground']):
  for x,c in enumerate(row):
   X,Y=x*16,y*16
   if c in 'B#':boxcolour=shade
   elif c=='~':boxcolour=water
   elif m['interior']:boxcolour=wood
   elif c=='=':boxcolour=(224,209,163)
   else:boxcolour=(165,180,112)
   d.rectangle((X,Y,X+15,Y+15),fill=boxcolour)
   if c=='~':d.line((X+3,Y+8,X+12,Y+8),fill=(165,202,203))
   elif m['interior']:d.line((X,Y+15,X+15,Y+15),fill=shade)
   elif c=='='and(x+y)%4==0:d.point((X+5,Y+7),fill=soil)
 im.save(ART/('ground-'+id+'.png'))
sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base=old.height//24;assert base==result['registeredCast'];sheet=Image.new('RGBA',(256,len(data['peopleRows'])*24));sheet.alpha_composite(old)
for i,(id,name,key)in enumerate(result['cast'],base):
 style=data['gardenCastStyle'][key];sprites.G_CAST[key]=dict(sprites.G_CAST[style['base']],head=style['head'],body=style['body'],skin=style['skin'],extras=style['extras']);sprites.CAST[key]=sprites.G_CAST[key]
 for di,direction in enumerate(('down','left','right','up')):
  draw=sprites.cast_sprite(key,'side'if direction in('left','right')else direction)
  if direction=='left':draw=sprites.flip(draw)
  for f in range(4):
   pose=draw.copy()
   if f in(1,3):pose=Image.new('RGBA',(16,24));pose.alpha_composite(draw.crop((0,0,16,17)));pose.alpha_composite(draw.crop((0,17,16,24)),((1 if f==1 else -1)if direction in('left','right')else 0,17))
   sheet.alpha_composite(pose,((di*4+f)*16,i*24))
sheet.save(ART/'people.png');assert sheet.crop((0,0,256,old.height)).tobytes()==old.tobytes()
for key in {s['asset']for state in states.values()for s in state['map']['sprites']}:
 dest=ART/(key+'.png')
 if not dest.exists():dest.write_bytes((ROOT/'public/assets/opening'/(key+'.png')).read_bytes())
spec=importlib.util.spec_from_file_location('garden_private_native_still',ROOT/'docs/stills/opening.py');opening=importlib.util.module_from_spec(spec);spec.loader.exec_module(opening)
opening.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
things=json.loads((OUT/'things.json').read_text())
for id,m in data['maps'].items():opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);things['screens'].update(json.loads((OUT/'full/things.json').read_text())['screens'])
(OUT/'things.json').write_text(json.dumps(things,indent=2));(OUT/'placements.json').write_text(json.dumps(data,indent=2));files={str(f.relative_to(ROOT)):sha(f)for f in OUT.rglob('*')if f.is_file()and f.name!='evidence.json'};(OUT/'evidence.json').write_text(json.dumps({'name':'Garden of Remembered Stories','sourceFixturesOnly':True,'originalProps':32,'newFacelessNativeCast':6,'oldPrefixRows':base,'oldPrefixRGBAUnchanged':True,'sourceStates':len(states),'privateCompositions':len(things['screens']),'actualBrowserCompositions':0,'nativeHumanOwnerApproval':False,'files':files},indent=2));print(json.dumps({'privateCompositions':len(things['screens']),'oldCastRowsPreserved':base,'originalProps':32}))
