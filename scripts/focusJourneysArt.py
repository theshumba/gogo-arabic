"""Original native supports/portfolio at one pixel scale, private synthetic compositions only."""
from PIL import Image,ImageDraw
import pathlib,json,hashlib
root=pathlib.Path('.local/focusJourneys/art');data=json.loads((root/'inputs.json').read_text());sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest();assets={};reused={};screens={};things={'screens':{}}
for key in ['source','pair','reading','carry']:
 w,h=(12,9) if key=='carry' else (24,12);im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
 d.rectangle((1,1,w-2,h-2),fill=(58,48,59),outline=(41,35,43));d.rectangle((2,1,w//2-1,h-3),fill=(235,219,177));d.rectangle((w//2+1,1,w-3,h-3),fill=(218,202,157));d.line((w//2,1,w//2,h-2),fill=(124,87,65))
 for y in [3,5,7]:
  if y<h-2:d.line((3,y,w//2-2,y),fill=(115,103,83));d.line((w//2+2,y,w-4,y),fill=(115,103,83))
 if key=='reading':d.rectangle((2,h-4,5,h-3),fill=(57,93,133))
 if key=='pair':d.rectangle((w-7,h-5,w-4,h-3),fill=(54,114,93))
 p=root/('focusJourneys-'+key+'.png');im.save(p);assets[p.name]={'size':[w,h],'SHA256':sha(p),'nativeScale':True,'original':True}
private=[pathlib.Path('.local/palaceGallery/study/assets'),pathlib.Path('.local/palaceCouncil/study/assets')]
def find(key,mapid):
 candidates=[root/(key+'.png'),pathlib.Path('public/assets/opening')/(key+'.png')]
 for base in private:candidates.append(base/(key+'.png'))
 for p in candidates:
  if p.exists():reused[str(p)]=sha(p);return p
 raise ValueError('Exact source art absent: '+key+' in '+mapid)
learner_file=pathlib.Path('public/assets/opening/people.png');reused[str(learner_file)]=sha(learner_file);learner_sheet=Image.open(learner_file).convert('RGBA');learner=learner_sheet.crop((12*16,0,13*16,24))
for path,targets in data['targets'].items():
 for role,t in targets.items():
  m=data['maps'][t['map']];im=Image.open(find('ground-'+m['id'],m['id'])).convert('RGBA');ground=im.copy()
  for s in sorted(m['sprites'],key=lambda s:s['depth']):
   art=Image.open(find(s['asset'],m['id'])).convert('RGBA').crop((0,0,s['width'],s['height']));im.alpha_composite(art,(round(s['x']),round(s['y'])))
  cast=Image.open(find('people',m['id'])).convert('RGBA')
  # Inherited private Palace cast rows are local to their own unchanged study sheet.
  local_frames={}
  for prefix,base in [('palaceGallery',private[0]),('palaceCouncil',private[1])]:
   if m['id'].startswith(prefix):
    file=base/'people.png';reused[str(file)]=sha(file);cast=Image.open(file).convert('RGBA');placements=base.parent/'placements.json';reused[str(placements)]=sha(placements);local_frames={p['id']:p['frame'] for p in json.loads(placements.read_text())['maps'][m['id']]['people']}
  for p in m['people']:
   f=local_frames.get(p['id'],p['frame']);x=f%16*16;y=f//16*24;im.alpha_composite(cast.crop((x,y,x+16,y+24)),(round(p['xPx']),round(p['yPx'])))
  vw=min(320,im.width);vh=min(240,im.height);camera=[max(0,min(im.width-vw,t['x']*16-160)),max(0,min(im.height-vh,t['y']*16-112))];name=path+'-'+role+'-source-phone.png';file=root/name;unposed=im.copy();im.alpha_composite(learner,(t['x']*16,(t['y']+1)*16-8));im.crop((camera[0],camera[1],camera[0]+vw,camera[1]+vh)).resize((vw*3,vh*3),Image.Resampling.NEAREST).save(file);screens[name]={'SHA256':sha(file),'poseFixtureOnly':True};
  if role=='start':
   for variant in ['carried','installed']:
    snapshot=unposed.copy();
    if variant=='carried':
     snapshot.alpha_composite(learner_sheet.crop((0,0,16,24)),(t['x']*16,(t['y']+1)*16-8));snapshot.alpha_composite(Image.open(root/'focusJourneys-carry.png').convert('RGBA'),(t['x']*16+2,(t['y']+1)*16+2))
    else:
     snapshot=ground.copy()
     for sprite in sorted(m['sprites'],key=lambda v:v['depth']):
      key='focusJourneys-pair' if sprite.get('objectId')==t['id'] else sprite['asset'];art=Image.open(find(key,m['id'])).convert('RGBA').crop((0,0,sprite['width'],sprite['height']));snapshot.alpha_composite(art,(round(sprite['x']),round(sprite['y'])))
     for person in m['people']:
      frame=local_frames.get(person['id'],person['frame']);px=frame%16*16;py=frame//16*24;snapshot.alpha_composite(cast.crop((px,py,px+16,py+24)),(round(person['xPx']),round(person['yPx'])))
     snapshot.alpha_composite(learner,(t['x']*16,(t['y']+1)*16-8))
    outname=path+'-'+variant+'-phone.png';outfile=root/outname;snapshot.crop((camera[0],camera[1],camera[0]+vw,camera[1]+vh)).resize((vw*3,vh*3),Image.Resampling.NEAREST).save(outfile);screens[outname]={'SHA256':sha(outfile),'poseFixtureOnly':True,'stateFixture':variant};things['screens'][outname]={'label':data['paths'][path]['name']+' '+variant+' source fixture','squarePx':16,'zoom':3,'camera':camera,'things':[{'name':'learner','kind':'existing original16x24 cast row0','x':t['x'],'y':t['y']+1,'w':1,'h':1.5,'note':'Synthetic stopped '+('down' if variant=='carried' else 'up')+' composition only'},{'name':t['id'],'kind':variant+' portfolio','x':t['x'],'y':t['y'],'w':1.5,'h':0.75,'note':'Exact native supported sprite replacement' if variant=='installed' else '12x9 original native carry grip, candidate only'}]}
  things['screens'][name]={'label':data['paths'][path]['name']+' '+role+' source composition','squarePx':16,'zoom':3,'camera':camera,'things':[{'name':i['id'],'kind':i['kind'],'x':i['x'],'y':i['y'],'w':i.get('w',1),'h':i.get('h',1),'note':'Connected '+str(i.get('activity'))} for i in m['interactions']]}
(root/'things.json').write_text(json.dumps(things,indent=2));(root/'evidence.json').write_text(json.dumps({'privateOnly':True,'assets':assets,'screens':screens,'reusedHashes':reused,'actualBrowserCompositions':0,'nativeOwnerApproval':False},indent=2));print('Four original native props,25 private source/carry/retained phone compositions')
