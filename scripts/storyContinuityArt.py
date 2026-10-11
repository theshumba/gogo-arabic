"""Original bounded pixel candidates. Only private output, no source asset writes."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
root=Path('.local/storyContinuity/art');root.mkdir(parents=True,exist_ok=True)
scene=json.loads(Path('.local/storyContinuity/art-input.json').read_text())
palette={'edge':'#514137','paper':'#eee0b9','ink':'#715849','cloth':['#68534d','#546663','#75654c','#706675'],'head':'#ad8763','floor':'#b8ad94','wall':'#7c7767'}
receipts=[]
actor_index=0
things={"screens":{}}
def save(key,im):
 p=root/(key+'.png');im.save(p);receipts.append({'file':str(p),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'size':list(im.size),'original':True,'review':'pending-native-owner'})
for key,meta in scene['assets'].items():
 im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
 if '-person-' in key:
  n=actor_index;actor_index+=1;cloth=palette['cloth'][n%4]
  d.rectangle((4,7,11,21),fill=cloth);d.rectangle((3,9,12,17),fill=cloth);d.rectangle((5,22,7,23),fill=palette['edge']);d.rectangle((9,22,11,23),fill=palette['edge'])
  d.rectangle((5,2,10,7),fill=['#ad8763','#815e46','#ba9878','#664a3c','#d1ac83'][n%5]);d.rectangle((4,0,11,2),fill=cloth);d.rectangle((4,2,5,7),fill=cloth);d.rectangle((10,2,11,7),fill=cloth)
  if n//4%3==1:d.rectangle((3,1,12,3),fill=palette['cloth'][(n+1)%4])
  if n//4%3==2:d.rectangle((4,3,5,11),fill=cloth);d.rectangle((10,3,11,11),fill=cloth)
  d.line((5,12+n%3,10,12+n%3),fill=palette['cloth'][(n+1)%4])
  # A plain featureless head. No eyes, nose, mouth, anatomy, symbols or portrait source.
 elif key.endswith('entry'):
  d.rectangle((3,2,28,31),fill=palette['edge']);d.rectangle((7,7,24,31),fill=palette['cloth'][0]);d.rectangle((10,10,21,23),fill=palette['paper']);d.line((12,14,19,14),fill=palette['ink']);d.line((12,18,18,18),fill=palette['ink'])
 else:
  w,h=im.size;d.rectangle((1,1,w-2,h-2),fill=palette['edge']);d.rectangle((2,2,w-3,h-3),fill=palette['paper']);d.line((4,5,w-5,5),fill=palette['ink']);d.line((4,8,w-5,8),fill=palette['ink'])
  if 'correction' in key:d.line((4,11,w-5,11),fill=palette['cloth'][1])
  if key.endswith('file'):d.rectangle((2,h-5,w-3,h-3),fill=palette['cloth'][0])
 save(key,im)
for mid,m in scene['maps'].items():
 ground=Image.new('RGBA',(m['width']*16,m['height']*16),palette['floor']);d=ImageDraw.Draw(ground)
 for y,row in enumerate(m['ground']):
  for x,c in enumerate(row):
   if c=='#':d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=palette['wall'])
   else:d.point((x*16+3,y*16+7),fill=palette['wall'])
 save('ground-'+mid,ground);comp=ground.copy()
 for s in sorted(m['sprites'],key=lambda s:s['depth']):
  p=root/(s['asset']+'.png')
  if not p.exists():p=Path('public/assets/opening')/(s['asset']+'.png')
  if p.exists():comp.alpha_composite(Image.open(p).convert('RGBA'),(s['x'],s['y']))
 for p in m['people']:comp.alpha_composite(Image.open(root/(p['poseAsset']+'.png')),(p['xPx'],p['yPx']))
 save('composition-'+mid,comp)
 things['screens']['composition-'+mid+'.png']={'label':mid+' source candidate, pending owner/native review','squarePx':16,'zoom':1,'camera':[0,0],'things':[{'name':s['objectId'],'kind':'supported-object','x':s['x']/16,'y':s['y']/16,'w':s['width']/16,'h':s['height']/16,'note':s['asset']} for s in m['sprites']]+[{'name':p['id'],'kind':'faceless-person','x':p['xPx']/16,'y':p['yPx']/16,'w':1,'h':1.5,'note':p['poseAsset']} for p in m['people']]}
actor_hashes=[r['sha256'] for r in receipts if '-person-' in r['file']]
assert len(set(actor_hashes))==len(actor_hashes), 'Each original stationary cast candidate must differ'
Path('.local/storyContinuity/art/things.json').write_text(json.dumps(things,indent=2))
Path('.local/storyContinuity/art-evidence.json').write_text(json.dumps({'sourceOnly':True,'provenance':'Original deterministic geometric pixel candidates authored in storyContinuityArt.py. Existing table/door pieces reuse project-owned Kenmi/VectoRaith-derived local assets under public/assets/opening/CREDITS.txt, restricted to this project; no licence expansion, redistribution or newly cleared-media claim.','receipts':receipts,'noBrowser':True,'nativeOwnerApproval':False},indent=2))
print(json.dumps({'artFiles':len(receipts),'originalCast':sum('-person-' in r['file'] for r in receipts),'places':len(scene['maps'])}))
