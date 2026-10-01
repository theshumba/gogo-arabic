from pathlib import Path
import json,sys,hashlib,zipfile
from PIL import Image,ImageDraw
from designs import DESIGNS
from art import draw,P
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[1];OUT=HERE/'out';PACK=OUT/'originals'
sys.path.insert(0,str(ROOT/'docs/stills'))
from sprites import cast_sprite

def main():
 PACK.mkdir(parents=True,exist_ok=True);(OUT/'contacts').mkdir(exist_ok=True)
 cast_sprite('amal','down').save(OUT/'cast.png')
 entries=[];hashes={};topologies={};issues=[]
 for d in DESIGNS:
  frames=[draw(d,f) for f in range(12 if d['animated'] else 1)];w,h=frames[0].size
  actual=len(set(f.tobytes() for f in frames))
  if d['animated'] and actual==1:issues.append(d['id'])
  key=hashlib.sha256(frames[0].tobytes()).hexdigest();assert key not in hashes,(d['id'],hashes.get(key));hashes[key]=d['id']
  sheet=Image.new('RGBA',(w*len(frames),h))
  for n,im in enumerate(frames):sheet.alpha_composite(im,(w*n,0))
  palette={};topology=[]
  for px in frames[0].getdata():
   pixel=px if px[3] else (0,0,0,0);palette.setdefault(pixel,len(palette));topology.append(palette[pixel])
  signature=(w,h,hashlib.sha256(bytes(topology)).hexdigest())
  assert signature not in topologies,('Recolour-only design',d['id'],topologies.get(signature))
  topologies[signature]=d['id']
  name=d['id'];sheet.save(PACK/(name+'.png'));frames[0].save(PACK/(name+'-still.png'))
  frames[0].save(PACK/(name+'.webp'),save_all=len(frames)>1,append_images=frames[1:],duration=100,loop=0,lossless=True)
  animated=actual>1
  meta={**d,'animated':animated,'nativeSize':[w,h],'grid':16,'anchor':[w//2,h-3],'frames':[{'x':n*w,'y':0,'w':w,'h':h,'duration':100} for n in range(len(frames))],'frameCount':len(frames),'uniqueFrames':actual,'playback':'one-shot' if d['family']=='effect' and d['index'] in (4,15,22) else 'loop' if animated else 'static','sheet':name+'.png','preview':name+'.webp','licence':'Original project art. No third-party art inputs.','source':'docs/asset-catalogue/art.py','generation':'Authored native-pixel recipes, Python/Pillow','designCount':1,'variants':0}
  (PACK/(name+'.json')).write_text(json.dumps(meta,indent=2)+'\n');entries.append(meta)
 (OUT/'original-manifest.json').write_text(json.dumps(entries,indent=2)+'\n')
 # Every design appears in a family contact sheet at integer zoom beside the same cast.
 for family in dict.fromkeys(d['family'] for d in DESIGNS):
  ds=[d for d in DESIGNS if d['family']==family];im=Image.new('RGB',(1000,750),'#f5ebda');p=ImageDraw.Draw(im)
  for n,d in enumerate(ds):
   x=(n%5)*200;y=(n//5)*150;p.rectangle((x+4,y+4,x+195,y+143),fill='#e4a066')
   sprite=draw(d);scale=min(3,110//sprite.height,155//sprite.width);sprite=sprite.resize((sprite.width*scale,sprite.height*scale),Image.Resampling.NEAREST);im.paste(sprite,(x+12,y+118-sprite.height),sprite)
   person=cast_sprite('amal','down').resize((16*scale,24*scale),Image.Resampling.NEAREST);im.paste(person,(x+166-person.width,y+118-person.height),person);p.text((x+9,y+124),d['name'][:29],fill=P['ink'])
  im.save(OUT/'contacts'/f'{family}.png')
 with zipfile.ZipFile(OUT/'gogo-original-assets.zip','w',zipfile.ZIP_DEFLATED) as z:
  for d in entries:
   for suffix in ('.png','-still.png','.webp','.json'):
    p=PACK/(d['id']+suffix);z.write(p,'gogo-original-assets/'+p.name)
  z.write(OUT/'original-manifest.json','gogo-original-assets/manifest.json')
 print(json.dumps({'designs':len(entries),'animated':sum(e['animated'] for e in entries),'intended_but_static':issues,'frames':sum(e['frameCount'] for e in entries),'distinct_first_frames':len(hashes)}))
if __name__=='__main__':main()
