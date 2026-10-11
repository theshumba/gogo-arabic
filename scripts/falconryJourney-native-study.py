"""Separate original native study, pending art review. No rejected animal imports."""
import json,hashlib
from pathlib import Path
from PIL import Image,ImageDraw
R=Path(__file__).resolve().parents[1];O=R/'.local/falconryJourney';D=json.loads((O/'source.json').read_text());P=D['palette'];A=O/'art';V=O/'png';A.mkdir(parents=True,exist_ok=True);V.mkdir(parents=True,exist_ok=True)
bird=Image.new('RGBA',(16,16))
for y,row in enumerate(D['bird']):
 for x,c in enumerate(row):
  if c!='.':bird.putpixel((x,y),tuple(bytes.fromhex(P[D['pixelKey'][c]][1:]))+(255,))
for name,size in D['art'].items():
 w,h=size['w'],size['h'];im=Image.new('RGBA',(w,h));dr=ImageDraw.Draw(im)
 if name.endswith('held-cloth'):
  dr.polygon([(0,1),(6,0),(7,5),(1,6)],fill=P['breast'],outline=P['outline']);dr.line((1,3,6,3),fill=P['feather'])
 elif 'held-' in name:
  im=bird.transpose(Image.Transpose.FLIP_LEFT_RIGHT) if name.endswith('left') else bird.copy()
  if name.endswith('up'):
   dr=ImageDraw.Draw(im);dr.rectangle((5,4,9,9),fill=P['wing']);dr.line((7,4,7,9),fill=P['feather'])
 elif 'perch' in name or 'perched' in name or 'station-' in name:
  dr.rectangle((3,17,28,19),fill=P['glove'],outline=P['outline']);dr.rectangle((8,20,11,23),fill=P['back']);dr.rectangle((23,20,26,23),fill=P['back'])
  if name.endswith('perched') or name.endswith('held'):im.alpha_composite(bird,(8,2))
 elif 'glove' in name:
  dr.polygon([(8,17),(5,10),(6,7),(9,6),(10,3),(12,3),(13,5),(16,4),(18,5),(19,8),(22,7),(24,9),(21,17),(17,20)],fill=P['glove'],outline=P['outline']);dr.line((8,17,20,17),fill=P['stitch']);
  if name.endswith('cared'):dr.line((11,11,17,11),fill=P['stitch'])
 elif 'cloth' in name:
  if name.endswith('store'):dr.polygon([(5,9),(23,8),(26,17),(7,19)],fill=P['breast'],outline=P['outline']);dr.line((8,14,24,13),fill=P['feather'])
 elif 'marker' in name:
  dr.rectangle((5,12,26,18),fill=P['back'],outline=P['outline']);dr.line((8,15,22,15),fill=P['paper']);
  if name.endswith('second'):dr.line((8,17,22,17),fill=P['paper'])
 else:
  dr.rectangle((2,6,15,20),fill=P['paper'],outline=P['outline']);dr.rectangle((17,6,29,20),fill=P['paper'],outline=P['outline'])
  for y in [10,14,18]:dr.line((5,y,12,y),fill=P['ink']);dr.line((20,y,26,y),fill=P['ink'])
  if name.endswith('corrected'):dr.line((20,18,26,18),fill=P['stitch'],width=2)
 if w==32 and h==24 and im.getbbox():
  bounds=im.getbbox()
  if bounds[3]<24:
   anchored=Image.new('RGBA',(w,h));anchored.alpha_composite(im,(0,24-bounds[3]));im=anchored
 im.save(A/(name+'.png'))
def image(name):
 p=A/(name+'.png');p=p if p.exists() else R/'public/assets/opening'/(name+'.png');return Image.open(p).convert('RGBA')
people=image('people');things={};count=0
for view in D['views']:
 for mid,m in view['maps'].items():
  im=Image.new('RGBA',(m['width']*16,m['height']*16),P['sand']);dr=ImageDraw.Draw(im)
  for y,row in enumerate(m['ground']):
   for x,c in enumerate(row):
    if m['interior']:im.alpha_composite(image('floor-wood'),(x*16,y*16))
    else:dr.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['path'] if c=='p' else P['sand'])
  for p in sorted(m['sprites'],key=lambda p:p.get('depth',0)):
   a=image(p['asset']);im.alpha_composite(a,(round(p['x']),round(p['y'])))
  for p in m['people']:
   row=D['originalRows'][p['id']];im.alpha_composite(people.crop((0,row*24,16,row*24+24)),(p['x']*16,p['y']*16-8))
  targets=[p for p in m['interactions'] if p['id'].startswith('falconryJourney-') and not p['id'].endswith('support')]
  for target in targets:
   x=target['x']*16;y=(target['y']+2)*16-8;thumb=im.copy();thumb.alpha_composite(people.crop((0,0,16,24)),(x,y))
   if view['state']['bird']=='glove' and mid=='keepersyard':thumb.alpha_composite(image('falconryJourney-held-down'),(x+8,y))
   canvas=Image.new('RGBA',(195,422),P['wallEdge']);canvas.alpha_composite(thumb.crop((x-89,y-150,x+106,y+272)),(0,0));name=view['phase']+'-'+target['id']+'.png';canvas.resize((390,844),Image.Resampling.NEAREST).save(V/name);count+=1
   things[name]={'label':'Pending original falconry study: '+view['phase'],'squarePx':16,'zoom':2,'camera':[x-89,y-150],'things':[{'name':p['objectId'],'kind':'pending-native-art' if p['asset'].startswith('falconryJourney-') else 'existing-native-art','x':p['x']/16,'y':p['y']/16,'w':p['width']/16,'h':p['height']/16,'note':p['asset']} for p in m['sprites']]}
assert hashlib.sha256((R/'public/assets/opening/people.png').read_bytes()).hexdigest()==D['hashes']['public/assets/opening/people.png']
json.dump({'screens':things},open(V/'things.json','w'),indent=2);json.dump({'sourceOnly':True,'artReview':'pending','privateCompositions':count,'nativeOriginalAssets':len(D['art']),'suitableReviewedFalconEstablished':False,'ownerApproval':False,'actualPlayerJourneys':0,'productionWrites':0},open(O/'construction.json','w'),indent=2);print(json.dumps({'privateCompositions':count,'pendingNativeStudyAssets':len(D['art']),'productionWrites':0}))
