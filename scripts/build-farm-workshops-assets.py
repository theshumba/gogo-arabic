"""Original native pixel grids for finite Workshop inputs, stations, outputs and grips."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-farm-workshops-assets.py'

def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if meta.get('original')!=BUILDER:continue
  name=key.removeprefix('farm-workshops-')
  im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def box(b,c,e=None):d.rectangle(b,fill=p[c],outline=p[e] if e else None)
  def paper(x=2,y=2,w=27,h=18):box((x,y,x+w,y+h),'clothWhite','woodInk')
  def wheat(x,y):
   d.line((x+4,y+2,x+4,y+13),fill=p['woodGrain'])
   for yy in (3,6,9):
    d.line((x+1,yy+y,x+4,yy+y+2,x+7,yy+y),fill=p['clothYellow'],width=2)
  def bag(x,y,flour=False):
   d.polygon([(x+2,y),(x+7,y),(x+6,y+3),(x+9,y+6),(x+9,y+11),(x,y+11),(x,y+6),(x+3,y+3)],fill=p['clothWhite'] if flour else p['woodLight'],outline=p['woodInk'])
   d.line((x+2,y+3,x+7,y+3),fill=p['woodGrain'])
   if flour:box((x+3,y+6,x+6,y+8),'clothWhite','woodGrain')
   else:d.line((x+4,y+5,x+4,y+9),fill=p['woodGrain']);d.line((x+2,y+6,x+4,y+7,x+6,y+6),fill=p['clothYellow'])
  def planks(x,y,n=2):
   for i in range(n):
    dx=i*2;yy=y+i*3
    box((x+dx,yy,x+dx+15,yy+2),'woodTop','woodInk');d.line((x+dx+2,yy+1,x+dx+13,yy+1),fill=p['woodLight'])
  def tray(x,y):
   box((x,y+2,x+17,y+9),'woodSide','woodInk');box((x+1,y+1,x+16,y+6),'woodTop','woodInk');box((x+3,y+2,x+14,y+5),'woodGrain');d.line((x+2,y+1,x+15,y+1),fill=p['woodLight'])
  def bench(w=80,h=48):
   yy=h-33;box((0,yy,w-1,yy+13),'woodInk');box((1,yy+1,w-2,yy+10),'woodTop')
   for y in (yy+3,yy+7):d.line((2,y,w-3,y),fill=p['woodGrain'])
   d.line((2,yy+1,w-3,yy+1),fill=p['woodLight'])
   for x in (3,w-8):box((x,yy+13,x+4,h-3),'woodSide','woodInk')
   box((7,h-11,w-9,h-8),'woodSide','woodInk')
  def person(x,y):
   box((x+3,y,x+10,y+4),'clothWhite','woodInk');box((x+4,y+5,x+9,y+7),'animalShade')
   d.polygon([(x+3,y+8),(x+10,y+8),(x+12,y+17),(x+1,y+17)],fill=p['clothGreen'],outline=p['woodInk'])
   for xx in (4,8):d.line((x+xx,y+17,x+xx,y+20),fill=p['woodInk'])
  def mill(x,y):
   box((x+1,y+6,x+16,y+18),'woodTop','woodInk');d.polygon([(x,y+6),(x+8,y),(x+17,y+6)],fill=p['clothRed'],outline=p['woodInk'])
   box((x+7,y+10,x+10,y+18),'woodGrain','woodInk');d.line((x+8,y+1,x+8,y+8),fill=p['woodInk']);d.line((x+4,y+4,x+12,y+4),fill=p['woodInk'])
  if name=='mill-front':
   box((27,0,37,57),'woodSide','woodInk');d.line((29,1,29,54),fill=p['woodLight']);box((30,3,34,7),'woodTop','woodInk')
   d.polygon([(1,64),(31,45),(62,64)],fill=p['clothRed'],outline=p['woodInk'])
   for yy in (51,56,61):d.line((13 if yy==51 else 6,yy,50 if yy==51 else 57,yy),fill=p['woodGrain'])
   box((4,65,59,126),'woodTop','woodInk')
   for yy in range(69,124,8):d.line((5,yy,58,yy),fill=p['woodGrain'])
   for xx in (7,27,55):box((xx,65,xx+3,123),'woodSide','woodInk')
   box((28,98,44,126),'woodGrain','woodInk');box((29,99,43,103),'woodInk');box((46,77,54,89),'clothWhite','woodInk');d.line((50,78,50,88),fill=p['woodSide']);box((1,123,62,127),'channelStone','woodInk')
  elif name=='mill-sails':
   # Four bounded frames; every sail remains attached to the same central axle.
   vectors=[[(0,-51),(51,0),(0,51),(-51,0)],[(36,-36),(36,36),(-36,36),(-36,-36)],[(0,-51),(51,0),(0,51),(-51,0)],[(36,-36),(36,36),(-36,36),(-36,-36)]]
   for frame,ends in enumerate(vectors):
    cx=frame*128+64;cy=64
    for i,(vx,vy) in enumerate(ends):
     ex=cx+vx;ey=cy+vy;nx=-vy/51*5;ny=vx/51*5
     points=[(round(cx+vx*.24+nx),round(cy+vy*.24+ny)),(round(ex+nx),round(ey+ny)),(round(ex-nx),round(ey-ny)),(round(cx+vx*.24-nx),round(cy+vy*.24-ny))]
     d.polygon(points,fill=p['clothWhite'] if (i+frame)%2 else p['woodLight'],outline=p['woodInk']);d.line((cx,cy,ex,ey),fill=p['woodSide'],width=2)
     for t in (.4,.6,.8):d.line((round(cx+vx*t+nx),round(cy+vy*t+ny),round(cx+vx*t-nx),round(cy+vy*t-ny)),fill=p['woodGrain'])
    box((cx-3,cy-3,cx+3,cy+3),'woodTop','woodInk');d.point((cx,cy),fill=p['clothYellow'])
  elif name.startswith('wheat-stock-'):
   bench();n=int(name.rsplit('-',1)[1]);
   for i in range(n):bag(20+i*23,3)
   paper(56,1,19,10)
   for i in range(n):d.line((60+i*5,4,60+i*5,9),fill=p['woodInk'])
  elif name.startswith('plank-rack-'):
   bench();n=int(name.rsplit('-',1)[1]);planks(19,15-n*3,n);paper(56,1,19,10)
   for i in range(n):d.line((59+i*4,4,59+i*4,9),fill=p['woodInk'])
  elif name.startswith(('mill-station-','joinery-station-')):
   bench(96,64);join=name.startswith('joinery');stage=name.split('-station-')[1]
   # Material rests on one side, output on the other, with a dry maker-side aisle.
   box((4,28,39,30),'clothYellow');box((54,28,90,30),'clothGreen')
   if stage in ('input','working-1','working-2'):
    if join:planks(13,25)
    else:bag(18,19)
   if stage=='output':
    if join:tray(63,22)
    else:bag(68,19,True)
   if join:
    box((36,1,53,31),'woodSide','woodInk');box((38,8,49,12),'woodTop','woodInk');d.line((43,12,43,28),fill=p['woodLight'],width=2)
   else:
    d.ellipse((37,15,53,31),fill=p['channelStone'],outline=p['woodInk']);d.ellipse((43,21,47,25),fill=p['woodInk'])
   if stage.startswith('working'):
    n=int(stage[-1]);paper(61,5,21,12)
    for i in range(n):d.line((66+i*5,8,66+i*5,14),fill=p['woodInk'])
   if stage=='collected':d.line((66,15,71,20,80,10),fill=p['leaf'],width=2)
  elif name.startswith(('flour-delivery-','tray-delivery-')):
   bench();ready=name.endswith('1')
   if ready:
    if name.startswith('tray'):tray(25,6)
    else:bag(29,3,True)
   paper(58,1,17,10)
   if ready:d.line((61,7,64,9,70,4),fill=p['leaf'])
  elif name.startswith('held-'):
   if name=='held-wheat':bag(0,0)
   elif name=='held-flour':bag(0,0,True)
   elif name=='held-planks':planks(0,0)
   else:tray(0,0)
  elif name.startswith('plan-'):
   bench();paper(5,0,68,25);wheat(12,3);planks(44,7)
   if name in ('plan-mill','plan-done'):d.line((11,22,15,24,21,18),fill=p['leaf'])
   if name=='plan-done':d.line((48,22,52,24,58,18),fill=p['leaf'])
  elif name=='route-sign':
   box((13,15,18,45),'woodSide','woodInk');paper(1,1,29,23);mill(7,3);box((8,45,24,47),'soil')
  else:
   paper()
   if name in ('qamh','before-wheat'):wheat(4,3)
   elif name in ('mathana','card-mill'):mill(7,3)
   elif name in ('tahhan','najjar'):person(9,1)
   elif name in ('lawh','before-boards'):planks(4,6)
   elif name in ('siniyya','after-tray','card-joinery'):tray(6,6)
   elif name=='after-flour':bag(10,4,True)
   elif name=='athhan':wheat(2,2);d.ellipse((17,6,27,16),fill=p['channelStone'],outline=p['woodInk']);d.line((10,17,17,17),fill=p['leaf'])
   elif name=='ujahhiz':planks(3,3);tray(10,10)
   elif name=='jahiz':d.line((7,11,12,16,24,4),fill=p['leaf'],width=2)
   elif name=='akhiran':
    for i in range(3):box((4+i*8,7,9+i*8,14),'woodTop','woodInk')
    d.line((23,17,26,19,29,15),fill=p['leaf'])
   elif name=='discovery-note':mill(4,2);d.line((20,16,23,19,28,12),fill=p['leaf'])
   else:raise AssertionError('Missing Workshop pixel grid: '+name)
   if name.startswith('before-'):d.line((21,8,26,8,24,6),fill=p['woodInk'])
   elif name.startswith('after-'):d.line((3,16,8,16,6,14),fill=p['leaf'])
  assert im.getbbox(),key
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
