"""Private native source composition, no production asset writes or visual approval."""
import json, pathlib, hashlib
from PIL import Image
root=pathlib.Path('.local/professionDepth/art'); data=json.loads((root/'inputs.json').read_text()); out={}
for key,row in data['pixels'].items():
 image=Image.new('RGBA',(row['w'],row['h']))
 for y,pixels in enumerate(row['pixels']):
  for x,color in enumerate(pixels):
   if color: image.putpixel((x,y),tuple(bytes.fromhex(color[1:]))+(255,))
 image.save(root/(key+'.png'));out[key]={'size':list(image.size),'SHA256':hashlib.sha256((root/(key+'.png')).read_bytes()).hexdigest()}
things={'screens':{}}; reused={}
for path,p in data['paths'].items():
 m=data['maps'][p['map']]; ground=pathlib.Path('public/assets/opening')/('ground-'+p['map']+'.png');image=Image.open(ground).convert('RGBA'); reused[str(ground)]=hashlib.sha256(ground.read_bytes()).hexdigest()
 for s in sorted(m['sprites'],key=lambda s:s['depth']):
  src=root/(s['asset']+'.png') if s['asset'].startswith('professionDepth-') else pathlib.Path('public/assets/opening')/(s['asset']+'.png')
  if not src.exists(): raise ValueError('Missing exact compiled sprite '+str(src))
  reused[str(src)]=hashlib.sha256(src.read_bytes()).hexdigest();art=Image.open(src).convert('RGBA'); art=art.crop((0,0,s['width'],s['height']));image.alpha_composite(art,(round(s['x']),round(s['y'])))
 sheet=pathlib.Path('public/assets/opening/people.png');cast=Image.open(sheet).convert('RGBA');reused[str(sheet)]=hashlib.sha256(sheet.read_bytes()).hexdigest()
 for person in m['people']:
  frame=person['frame'];x=frame%16*16;y=frame//16*24; image.alpha_composite(cast.crop((x,y,x+16,y+24)),(round(person['xPx']),round(person['yPx'])))
 t=data['targets'][path]['work'];vw=min(320,image.width);vh=min(240,image.height);camera=(max(0,min(image.width-vw,t['x']*16-160)),max(0,min(image.height-vh,t['y']*16-112)))
 name=path+'-source-phone.png';image.crop((camera[0],camera[1],camera[0]+vw,camera[1]+vh)).resize((vw*3,vh*3),Image.Resampling.NEAREST).save(root/name)
 things['screens'][name]={'label':p['name']+' source-only supported work','squarePx':16,'zoom':3,'camera':list(camera),'things':[{'name':o['id'],'kind':o['kind'],'x':o['x'],'y':o['y'],'w':o.get('w',1),'h':o.get('h',1),'note':'Compiled activity: '+str(o.get('activity','earlier physical place'))} for o in m['interactions']]}
 out[name]={'SHA256':hashlib.sha256((root/name).read_bytes()).hexdigest(),'sourceOnly':True,'ownerApproval':False}
(root/'things.json').write_text(json.dumps(things,indent=2));(root/'evidence.json').write_text(json.dumps({'privateOnly':True,'newAssets':out,'reusedFiles':reused,'actualPlayerRuns':0,'mountedCompositionsPreparedSeparately':'mounted-evidence.json and routines-composition.json','registeredPlayerMountedArt':False},indent=2));print('Seven native world props and six private phone source compositions; no owner/native acceptance')
