"""Private native pose fixtures, not browser screenshots or played routines."""
from PIL import Image,ImageOps
import json,pathlib,hashlib
root=pathlib.Path('.local/professionDepth/art')
inputs=json.loads((root/'inputs.json').read_text())
routines=json.loads(pathlib.Path('.local/professionDepth/routines.json').read_text())
cast=Image.open('public/assets/opening/people.png').convert('RGBA')
mount=Image.open(root/'professionDepth-amal-horse.png').convert('RGBA')
hashes={}
def compose(mapid):
 m=inputs['routineMaps'][mapid]
 im=Image.open('public/assets/opening/ground-'+mapid+'.png').convert('RGBA')
 for s in sorted(m['sprites'],key=lambda s:s['depth']):
  file=root/(s['asset']+'.png') if s['asset'].startswith('professionDepth-') else pathlib.Path('public/assets/opening')/(s['asset']+'.png')
  art=Image.open(file).convert('RGBA').crop((0,0,s['width'],s['height']))
  im.alpha_composite(art,(round(s['x']),round(s['y'])))
 for p in m['people']:
  f=p['frame'];x=f%16*16;y=f//16*24
  im.alpha_composite(cast.crop((x,y,x+16,y+24)),(round(p['xPx']),round(p['yPx'])))
 return im
def save(im,name,pos):
 w=min(320,im.width);h=min(240,im.height)
 x=max(0,min(im.width-w,pos['x']*16-160));y=max(0,min(im.height-h,pos['y']*16-112))
 file=root/name;im.crop((x,y,x+w,y+h)).resize((w*3,h*3),Image.Resampling.NEAREST).save(file)
 hashes[name]={'SHA256':hashlib.sha256(file.read_bytes()).hexdigest(),'camera':[x,y],'scale':3,'nativeSquare':16,'poseFixture':pos}
for sample in routines['fishing']:
 im=compose('pondedge');p=sample['position'];dir=['down','right','left','up'].index(p['dir'])
 im.alpha_composite(cast.crop((dir*64,0,dir*64+16,24)),(p['x']*16,p['y']*16-8))
 c=sample['carry'];art=Image.open(root/(c['asset'].split(':')[1]+'.png')).convert('RGBA')
 if c['flipX']:art=ImageOps.mirror(art)
 im.alpha_composite(art,(c['x'],c['y']));save(im,'fishing-'+sample['phase']+'-source-phone.png',p)
for role in ['mount','west','east']:
 im=compose('northroad');t=inputs['targets']['builder'][role];p={'x':t['x'],'y':t['y']+1,'dir':'down'}
 im.alpha_composite(mount.crop((0,0,32,40)),(p['x']*16-8,p['y']*16-24));save(im,'mounted-'+role+'-source-phone.png',p)
(root/'routines-composition.json').write_text(json.dumps({'privateOnly':True,'sourceFixturesOnly':True,'actualPlayedRiding':0,'actualPlayedFishing':0,'nativeApproval':False,'ownerApproval':False,'images':hashes},indent=2))
print('Six native phone pose compositions, synthetic placements only')
