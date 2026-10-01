"""Small still renderer. A placement supplies pixels, bounds, footprint, support and metadata."""
import random,json,copy,math
from collections import deque
from PIL import Image,ImageDraw,ImageFont,ImageChops
from art import AS,P,HERE,ROOT,cast

def px(v):return round(v*16)
def box(x,y,w,h):return [round(x),round(y),round(w),round(h)]
def intersects(a,b):return a[0]<b[0]+b[2] and a[0]+a[2]>b[0] and a[1]<b[1]+b[3] and a[1]+a[3]>b[1]
def contains(a,b):return a[0]<=b[0] and a[1]<=b[1] and a[0]+a[2]>=b[0]+b[2] and a[1]+a[3]>=b[1]+b[3]
class Scene:
 def __init__(self,id,w=72,h=48,bg='sand'):
  self.id=id;self.w=px(w);self.h=px(h);self.img=Image.new('RGBA',(self.w,self.h),P[bg]);self.items=[];self.terrain=[];self.water=Image.new('L',self.img.size);self.bridges=[];self.targets=[];self.lights=[];self.center=(px(30),px(24));self.serial=0;self.bg=bg
 def rect(self,name,x,y,w,h,color,kind='ground',border=None):
  b=[px(x),px(y),px(w),px(h)];d=ImageDraw.Draw(self.img);d.rectangle((b[0],b[1],b[0]+b[2]-1,b[1]+b[3]-1),fill=P.get(color,color),outline=P.get(border,border));self.region(name,kind,b)
 def region(self,name,kind,b,note=''):
  self.terrain.append({'name':name,'kind':kind,'bounds':b,'note':note})
 def path(self,name,pts,width=3,material='path'):
  pts=[(px(x),px(y)) for x,y in pts];mask=Image.new('L',self.img.size);d=ImageDraw.Draw(mask);d.line(pts,fill=255,width=px(width),joint='curve')
  for x,y in pts:d.rectangle((x-px(width)/2,y-px(width)/2,x+px(width)/2,y+px(width)/2),fill=255)
  self.material(mask,material);self.region(name,'ground',[min(x for x,y in pts)-px(width)/2,min(y for x,y in pts)-px(width)/2,max(x for x,y in pts)-min(x for x,y in pts)+px(width),max(y for x,y in pts)-min(y for x,y in pts)+px(width)],'Walkable route')
 def material(self,mask,material):
  if material=='pave':
   fill=Image.new('RGBA',self.img.size);tile=AS['tile-pave']['im']
   for y in range(0,self.h,tile.height):
    for x in range(0,self.w,tile.width):fill.alpha_composite(tile,(x,y))
  else:fill=Image.new('RGBA',self.img.size,P[material])
  self.img.paste(fill,(0,0),mask)
 def patch(self,name,pts,material='drift'):
  coords=[(px(x),px(y)) for x,y in pts];m=Image.new('L',self.img.size);d=ImageDraw.Draw(m);d.polygon(coords,fill=255);self.material(m,material)
  xs=[p[0] for p in coords];ys=[p[1] for p in coords];self.region(name,'ground',[min(xs),min(ys),max(xs)-min(xs),max(ys)-min(ys)],material)
 def paving(self,name,x,y,w,h):
  self.patch(name,[(x,y),(x+w,y),(x+w,y+h),(x,y+h)],'pave')
  d=ImageDraw.Draw(self.img);d.rectangle((px(x),px(y),px(x+w),px(y+h)),outline=P['stoneHi'],width=2)
 def waterway(self,name,pts,width=1):
  coords=[(px(x),px(y)) for x,y in pts];d=ImageDraw.Draw(self.img);d.line(coords,fill=P['stoneLo'],width=px(width)+6,joint='curve');d.line(coords,fill=P['stoneHi'],width=px(width)+4,joint='curve');d.line(coords,fill=P['waterD'],width=px(width),joint='curve');d.line(coords,fill=P['water'],width=max(2,px(width)-4),joint='curve')
  ImageDraw.Draw(self.water).line(coords,fill=255,width=px(width),joint='curve')
  xs=[p[0] for p in coords];ys=[p[1] for p in coords];self.region(name,'water',[min(xs)-px(width)/2,min(ys)-px(width)/2,max(xs)-min(xs)+px(width),max(ys)-min(ys)+px(width)],'Continuous lined channel')
 def pool(self,name,pts):
  coords=[(px(x),px(y)) for x,y in pts];shape=Image.new('L',self.img.size);ImageDraw.Draw(shape).polygon(coords,fill=255)
  xs=[p[0] for p in coords];ys=[p[1] for p in coords];b=[min(xs),min(ys),max(xs)-min(xs),max(ys)-min(ys)]
  cells={(x,y) for y in range(min(ys)//16,max(ys)//16) for x in range(min(xs)//16,max(xs)//16) if shape.getpixel((x*16+8,y*16+8))}
  nine=AS['pond9']['im'];wp=self.water.load()
  for x,y in cells:
   i=0 if (x-1,y) not in cells else 2 if (x+1,y) not in cells else 1
   j=0 if (x,y-1) not in cells else 2 if (x,y+1) not in cells else 1
   tile=nine.crop((i*16,j*16,i*16+16,j*16+16));self.img.alpha_composite(tile,(x*16,y*16))
   for yy in range(16):
    for xx in range(16):
     r,g,blue,a=tile.getpixel((xx,yy))
     if a>128 and blue>140 and r<70:wp[x*16+xx,y*16+yy]=255
  self.region(name,'water',b,'Owned native stone-rim tiles follow the shaped basin')
  rr=random.Random(name);d=ImageDraw.Draw(self.img)
  for i in range(max(10,b[2]*b[3]//1000)):
   x=rr.randrange(b[0]+7,b[0]+b[2]-14);y=rr.randrange(b[1]+7,b[1]+b[3]-7)
   if self.water.getpixel((x,y)) and self.water.getpixel((x+10,y)):
    d.line((x,y,x+rr.randrange(4,9),y),fill=P['waterL']);d.point((x+2,y-1),fill=P['waterD'])
 def bridge(self,name,x,y,w=3,h=2):
  b=[px(x),px(y),px(w),px(h)];d=ImageDraw.Draw(self.img);d.rectangle((b[0],b[1],b[0]+b[2],b[1]+b[3]),fill=P['wood'],outline=P['woodLo'])
  for yy in range(b[1]+2,b[1]+b[3],5):d.line((b[0]+1,yy,b[0]+b[2]-1,yy),fill=P['woodHi']);d.line((b[0]+1,yy+1,b[0]+b[2]-1,yy+1),fill=P['woodLo'])
  for xx in [b[0],b[0]+b[2]-3]:d.rectangle((xx,b[1]-4,xx+2,b[1]+b[3]),fill=P['woodLo'])
  self.bridges.append(b);ImageDraw.Draw(self.water).rectangle((b[0]+3,b[1],b[0]+b[2]-3,b[1]+b[3]),fill=0);self.region(name,'ground',b,'Walkable timber crossing joining both dry banks')
 def place(self,key,x,y,name=None,kind='prop',note='',parent=None,surface=None,solid=True,foot=None,depth=None):
  a=AS[key];x=px(x);y=px(y);im=a['im'];self.serial+=1
  fp=foot if foot is not None else a['foot'];bbox=im.getbbox() or (0,0,*im.size)
  ob={'id':f'{self.id}-{self.serial}','asset':key,'name':name or key,'kind':kind,'x':x,'y':y,'bounds':[x+bbox[0],y+bbox[1],bbox[2]-bbox[0],bbox[3]-bbox[1]],'footprint':[x+fp[0],y+fp[1],fp[2],fp[3]],'surface':([x+a['surface'][0],y+a['surface'][1],*a['surface'][2:]] if a['surface'] else surface),'parent':parent,'solid':solid and fp[2]>0,'depth':depth if depth is not None else y+fp[1]+fp[3],'note':note}
  if depth is None and kind=='ground':ob['depth']=-1
  self.items.append(ob);return ob
 def tree(self,x,y,key='palm',name='Palm'):
  return self.place(key,x,y,name,'plant','Roots on dry land; canopy may overlap')
 def person(self,key,x,y,direction='down',note=''):
  return self.place('person-'+key+'-'+direction,x,y-.5,cast.G_CAST[key]['name'],'person',note,solid=False)
 def attach(self,key,parent,dx,dy,name,note=''):
  ob=self.place(key,(parent['x']+dx)/16,(parent['y']+dy)/16,name,'prop',note,parent=parent['id'],solid=False,depth=parent['depth']+.1);return ob
 def house(self,key,x,y,name,note=''):
  ob=self.place(key,x,y,name,'building',note);a=AS[key]
  if a['door']:
   dx,dy=a['door'];dest=((px(x)+dx)/16,(px(y)+dy+10)/16);self.targets.append({'name':name+' threshold','point':[round(px(x)+dx),round(px(y)+dy+10)]});self.path(name+' doorstep',[(dest[0],dest[1]-.6),(dest[0],dest[1]+1.5)],1.3,'pave')
  return ob
 def fence(self,x,y,length,gap=None):
  for xx in range(px(x),px(x+length)-35,32):
   if gap and gap[0]<=xx/16<gap[1]:continue
   self.place('fence',xx/16,y,'Courtyard fence')
 def bed(self,name,x,y,w,h,crop='wheat'):
  self.rect(name,x,y,w,h,'soil');d=ImageDraw.Draw(self.img)
  for yy in range(px(y)+6,px(y+h)-4,16):d.line((px(x)+2,yy,px(x+w)-2,yy),fill=P['soilHi'])
  for yy in range(px(y)+2,px(y+h)-16,23):
   for xx in range(px(x)+3,px(x+w)-16,19):self.place(crop,xx/16,yy/16,name+' crop','plant','Rooted in cultivated soil')
 def garden(self,name,x,y,w,h):
  # A low planted bank with single-pixel irregularities, not a scaled illustration.
  pts=[(px(x+.5),px(y)),(px(x+w-.7),px(y)),(px(x+w),px(y+.7)),(px(x+w),px(y+h-.5)),(px(x+w-.5),px(y+h)),(px(x+.6),px(y+h)),(px(x),px(y+h-.6)),(px(x),px(y+.6))]
  d=ImageDraw.Draw(self.img);d.polygon(pts,fill=P['green']);d.line(pts+[pts[0]],fill=P['leaf'],width=2)
  r=random.Random(name)
  for _ in range(int(w*h*2)):
   xx=r.randrange(px(x+.3),px(x+w-.3));yy=r.randrange(px(y+.3),px(y+h-.3));d.line((xx,yy,xx+2,yy),fill=P['shade'] if _%2 else P['leaf'])
  self.region(name,'ground',[px(x),px(y),px(w),px(h)],'Irrigated planted bank')
 def lowwall(self,name,x,y,w):
  d=ImageDraw.Draw(self.img);xx=px(x);yy=px(y);ww=px(w)
  d.rectangle((xx,yy,xx+ww,yy+10),fill=P['stoneLo']);d.rectangle((xx,yy,xx+ww,yy+6),fill=P['stone']);d.line((xx,yy,xx+ww,yy),fill=P['stoneHi'],width=2)
  for i in range(xx+7,xx+ww,11):d.line((i,yy+2,i,yy+6),fill=P['stoneLo'])
  self.region(name,'prop',[xx,yy,ww,11],'Low masonry edge; openings left on routes')
 def texture_ground(self):
  # Restrained native sand ripples, placed only on exposed sand and not over paths, water or floors.
  d=ImageDraw.Draw(self.img);r=random.Random(self.id);colors={tuple(int(P[k][i:i+2],16) for i in (1,3,5)) for k in ['sand','drift','worn']}
  for y in range(8,self.h-8,12):
   for x in range(8,self.w-12,20):
    xx=x+r.randrange(0,8);yy=y+r.randrange(0,5)
    if self.img.getpixel((xx,yy))[:3] in colors and r.random()<.34:
     c=self.img.getpixel((xx,yy));col=tuple(max(0,v-10) for v in c[:3])+(255,);d.line((xx,yy,xx+r.choice([1,2,4]),yy),fill=col)
 def cluster(self,name,x,y,w,h,seed=1,trees=True):
  self.patch(name,[(x+.5,y),(x+w-1,y),(x+w,y+1),(x+w-.5,y+h),(x+1,y+h+.4),(x,y+h-1)],'worn')
  rnd=random.Random(seed)
  for i in range(max(2,round(w*h/9))):
   xx=x+rnd.uniform(0,max(.1,w-3));yy=y+rnd.uniform(0,max(.1,h-4))
   self.tree(xx,yy,rnd.choice(['palm','palm-wide','palm-small']) if trees else 'cactus',name)
  for i in range(max(3,round(w*h/5))):
   xx=x+rnd.uniform(0,w-.8);yy=y+rnd.uniform(1,h-.8)
   if 0<=px(xx)<self.w and 0<=px(yy)<self.h and not self.water.getpixel((px(xx),px(yy))):self.place('tuft2' if trees else 'rock2',xx,yy,name+' ground growth','plant' if trees else 'prop',solid=False)
 def lamp(self,x,y,name='Path lamp'):
  ob=self.place('post-lamp',x,y,name,note='Lantern hangs from its integral crossbar; post meets the ground');self.lights.append([ob['x']+16,ob['y']+13,60]);return ob
 def move(self,key,x,y,direction=None):
  sc=copy.deepcopy(self)
  ob=next(o for o in sc.items if o['kind']=='person' and o['asset'].startswith('person-'+key+'-'))
  ax=px(x)-ob['x'];ay=px(y-.5)-ob['y'];ob['x']+=ax;ob['y']+=ay;ob['bounds'][0]+=ax;ob['bounds'][1]+=ay;ob['footprint'][0]+=ax;ob['footprint'][1]+=ay;ob['depth']+=ay
  if direction:ob['asset']='person-'+key+'-'+direction
  return sc
 def draw(self,evening=False):
  im=self.img.copy()
  for ob in sorted(self.items,key=lambda o:o['depth']):im.alpha_composite(AS[ob['asset']]['im'],(ob['x'],ob['y']))
  if evening:
   # Native, stepped light pools recover the daylight art around actual lamp/oven sources.
   mask=Image.new('L',im.size,145);d=ImageDraw.Draw(mask)
   for x,y,r in self.lights:
    for radius,alpha in [(r,110),(r*.72,82),(r*.46,50),(r*.22,25)]:d.ellipse((int(x-radius),int(y-radius*.65),int(x+radius),int(y+radius*.65)),fill=alpha)
   tint=Image.new('RGBA',im.size,P['night']);tint.putalpha(mask);im=Image.alpha_composite(im,tint)
  return im
 def things(self):
  out=[]
  for ob in self.terrain+self.items:
   x,y,w,h=ob['bounds'];out.append(dict(name=ob['name'],kind=ob['kind'],x=x/16,y=y/16,w=w/16,h=h/16,note=ob.get('note','')))
  return out
 def checks(self):
  issues=[];byid={o['id']:o for o in self.items}
  solids=[o for o in self.items if o['solid'] and not o['parent']]
  for o in self.items:
   if not contains([0,0,self.w,self.h],o['bounds']):issues.append('Out of bounds: '+o['name'])
   if o['parent']:
    p=byid[o['parent']]
    if not p['surface'] or not contains(p['surface'],o['bounds']):issues.append('Unsupported: '+o['name'])
   if o['kind'] in ['person','animal','plant','building'] and o['footprint'][2]>0:
    x,y,w,h=o['footprint'];cx=round(x+w/2);cy=round(y+h/2)
    if 0<=cx<self.w and 0<=cy<self.h and self.water.getpixel((cx,cy)):issues.append('In water: '+o['name'])
   if o['kind'] in ['person','animal']:
    for s in solids:
     if s is not o and intersects(o['footprint'],s['footprint']):issues.append(o['name']+' contacts '+s['name'])
  return sorted(set(issues))

def save_json(path,data):path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
