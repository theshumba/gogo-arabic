"""Private original native home/visiting study. No production writes or player acceptance."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
R=Path(__file__).resolve().parents[1]; O=R/'.local/continuingLife';D=json.loads((O/'source.json').read_text());P=D['palette'];A=O/'art';V=O/'png';A.mkdir(parents=True,exist_ok=True);V.mkdir(parents=True,exist_ok=True);ink=P['woodInk'];paper=P['clothWhite']
def paint(name,w,h):
 im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
 if name.endswith('empty-cell'):return im
 if 'furniture-' in name:
  item=name.split('furniture-')[1]
  if item in ['pot','lantern','incense_burner']:
   d.rectangle((4,4,11,11),fill=P['woodLight'],outline=ink);d.rectangle((3,3,12,6),fill=P['clothBlue'] if item=='pot' else P['clothYellow'],outline=ink)
  elif item=='prayer_rug':
   d.rectangle((1,9,14,22),fill=P['clothGreen'],outline=ink);d.rectangle((3,11,12,20),outline=paper)
  elif item=='cushion_set':
   d.rectangle((1,15,14,22),fill=P['clothRed'],outline=ink);d.line((3,17,12,20),fill=paper)
  elif item in ['bookshelf','study_desk']:
   d.rectangle((1,4,14,22),fill=P['woodTop'],outline=ink)
   for y in [7,13,19]:
    d.line((2,y,13,y),fill=ink)
    if item=='bookshelf':
     for x in [3,6,9]:d.rectangle((x,y-4,x+2,y-1),fill=P['clothGreen'] if x%2 else P['clothBlue'])
  elif item=='painting':
   d.rectangle((1,5,14,19),fill=P['woodTop'],outline=ink);d.rectangle((3,7,12,17),fill=P['clothBlue']);d.line((4,14,11,10),fill=paper)
  else:
   d.rectangle((2,7,13,22),fill=P['woodTop'],outline=ink);d.line((2,13,13,13),fill=ink);d.line((4,8,4,21),fill=P['woodLight'])
 elif 'display-' in name:
  d.rectangle((0,0,7,6),fill=paper,outline=ink);d.line((2,2,5,2),fill=P['clothGreen'] if name.endswith('discovery') else ink);d.line((2,4,5,4),fill=ink)
 elif name.endswith('held-setting'):
  d.rectangle((0,4,7,6),fill=P['woodTop'],outline=ink);d.rectangle((2,1,5,4),fill=paper,outline=ink)
 else:
  d.rectangle((2,4,w-3,h-3),fill=paper,outline=ink)
  if 'cup' in name or 'setting' in name:
   for x in [6,20]:d.rectangle((x,9,x+5,17),fill=P['clothBlue'],outline=ink)
  elif 'nature' in name:
   d.line((15,19,15,6),fill=P['clothGreen'],width=2);d.line((15,13,8,8),fill=P['clothGreen'],width=2);d.line((15,13,23,8),fill=P['clothGreen'],width=2)
  elif 'reading' in name:
   d.rectangle((5,8,24,18),fill=P['clothGreen'],outline=ink);d.line((15,8,15,18),fill=paper)
  elif 'hosting' in name:
   d.rectangle((7,9,25,15),fill=P['woodLight'],outline=ink);d.line((10,15,10,19),fill=ink);d.line((23,15,23,19),fill=ink)
  else:
   for y in [8,12,16]:d.line((6,y,25-(y%3),y),fill=ink)
   if 'kept' in name:d.line((6,19,25,19),fill=P['clothGreen'],width=2)
 return im
for name,size in D['art'].items():
 if name.startswith('continuingLife-'):paint(name,size['w'],size['h']).save(A/(name+'.png'))
# Read-only root-owned profession original pixel props, copied only into this private composition.
prof=json.loads((O/'profession-pixels.json').read_text())
for name,definition in prof.items():
 rows=definition['pixels'];im=Image.new('RGBA',(definition['w'],definition['h']))
 for y,row in enumerate(rows):
  for x,c in enumerate(row):
   if c: im.putpixel((x,y),tuple(bytes.fromhex(c[1:]))+(255,))
 im.save(A/(name+'.png'))
def image(name):
 p=A/(name+'.png');p=p if p.exists() else R/'public/assets/opening'/(name+'.png');return Image.open(p).convert('RGBA')
people=image('people');count=0
for view in D['views']:
 for mid,m in view['maps'].items():
  im=Image.new('RGBA',(m['width']*16,m['height']*16),P['sand']);dr=ImageDraw.Draw(im)
  for y,row in enumerate(m['ground']):
   for x,c in enumerate(row):
    if m['interior']:im.alpha_composite(image('floor-wood'),(x*16,y*16))
    else:dr.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['path'] if c=='=' else P['sand'])
    if c=='#':
     tile=Image.new('RGBA',(16,16),P['woodTop']);td=ImageDraw.Draw(tile);td.line((0,15,15,15),fill=P['wallEdge']);im.alpha_composite(tile,(x*16,y*16))
  for p in sorted(m['sprites'],key=lambda p:p.get('depth',0)):
   a=image(p['asset']);im.alpha_composite(a,(round(p['x']),round(p['y'])))
  for p in m['people']:
   row=D['originalRows'][p['id']];im.alpha_composite(people.crop((0,row*24,16,row*24+24)),(p['x']*16,p['y']*16-8))
  positions=[m['start'],*[{'x':p['x'],'y':p['y']+1} for p in m['people']]]
  for i,position in enumerate(positions):
   thumb=im.copy();x=position['x']*16;y=position['y']*16-8;thumb.alpha_composite(people.crop((0,0,16,24)),(x,y))
   if view['state']['paths']['visit']['held']:thumb.alpha_composite(image('continuingLife-held-setting'),(x+4,y+15))
   canvas=Image.new('RGBA',(195,422),P['wallEdge']);crop=thumb.crop((x-89,y-180,x+106,y+242));canvas.alpha_composite(crop,(0,0));canvas.resize((390,844),Image.Resampling.NEAREST).save(V/(view['phase']+'-'+mid+'-'+str(i)+'.png'));count+=1
  im.resize((im.width*2,im.height*2),Image.Resampling.NEAREST).save(V/(view['phase']+'-'+mid+'-full.png'));count+=1
before=D['hashes']['public/assets/opening/people.png'];after=hashlib.sha256((R/'public/assets/opening/people.png').read_bytes()).hexdigest();assert before==after
json.dump({'sourceOnly':True,'originalArtEntries':sum(k.startswith('continuingLife-') for k in D['art']),'privateReadOnlyProfessionArtEntries':len(prof),'compositionViews':count,'phoneSize':[390,844],'humanReview':'pending','actualPlayerJourneys':0,'peopleSheetBefore':before,'peopleSheetAfter':after},open(O/'construction.json','w'),indent=2)
print(json.dumps({'privateCompositions':count,'productionWrites':0,'peopleUnchanged':True}))
