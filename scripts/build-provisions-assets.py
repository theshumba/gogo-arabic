"""Original native food, supported bins and an alternative-stock planning centre."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if not key.startswith('provision-'):continue
  name=key[10:];im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def food(kind,x,y):
   if kind in ['ruzz','adas','ful','milh','sukkar']:
    d.rectangle((x,y+2,x+13,y+12),fill=p['clothWhite'],outline=p['woodInk'])
    for i in range(7):
     xx=x+2+(i%3)*4;yy=y+5+(i//3)*2
     d.rectangle((xx,yy,xx+1,yy+1),fill=p['woodSide'] if kind=='adas' else p['leaf'] if kind=='ful' else p['woodTop'] if kind=='sukkar' else p['clothBlue'] if kind=='milh' else p['animalLight'])
   elif kind in ['basal','batatis']:
    d.ellipse((x+2,y+4,x+12,y+12),fill=p['woodLight'] if kind=='basal' else p['animalShade'],outline=p['woodInk']);d.line((x+7,y+3,x+8,y+1),fill=p['leaf']);d.point((x+6,y+7),fill=p['woodSide']);d.point((x+9,y+9),fill=p['woodSide'])
   elif kind=='jazar':
    d.polygon([(x+2,y+3),(x+11,y+3),(x+7,y+13)],fill=p['sandDetail'],outline=p['woodInk']);d.line((x+6,y+2,x+3,y),fill=p['leaf']);d.line((x+6,y+2,x+10,y),fill=p['leaf']);d.line((x+4,y+7,x+7,y+7),fill=p['woodSide'])
   elif kind=='tamatim':
    d.ellipse((x+2,y+4,x+13,y+13),fill=p['clothRed'],outline=p['woodInk']);d.line((x+5,y+3,x+10,y+5),fill=p['leaf']);d.point((x+5,y+7),fill=p['woodLight'])
   elif kind=='zayt':
    d.rectangle((x+4,y+4,x+11,y+13),fill=p['leaf'],outline=p['woodInk']);d.rectangle((x+6,y,x+9,y+4),fill=p['woodLight'],outline=p['woodInk']);d.rectangle((x+5,y+7,x+10,y+10),fill=p['clothYellow'])
   else:
    d.polygon([(x+3,y+3),(x+11,y+3),(x+13,y+13),(x+1,y+13)],fill=p['woodTop'],outline=p['woodInk']);d.line((x+4,y+4,x+10,y+4),fill=p['woodInk']);d.line((x+7,y+6,x+7,y+11),fill=p['woodSide'])
  def paper(x,y,w=28,h=20):
   d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk']);d.rectangle((x+1,y+1,x+w-2,y+h-2),fill=p['clothWhite'])
  def bench():
   d.rectangle((0,9,79,38),fill=p['woodSide'],outline=p['woodInk']);d.rectangle((2,11,77,35),fill=p['woodTop']);d.line((39,11,39,35),fill=p['woodInk'])
   for x in [4,74]:d.rectangle((x,39,x+2,47),fill=p['woodInk']);d.line((x+1,40,x+1,45),fill=p['woodLight'])
  def bag(kind,x,y):
   food('kis',x,y);d.rectangle((x+4,y+7,x+10,y+10),fill=p['clothGreen'] if kind=='adas' else p['woodLight']);d.point((x+7,y+8),fill=p['woodInk'])
  if name.startswith('plan-'):
   bench()
   left='adas' if name!='plan-request' else 'ruzz';right='batatis' if name in ['plan-ready','plan-stocked'] else 'basal'
   for x,kind,count in [(5,left,2),(44,right,4)]:
    paper(x,12,31,16);food(kind,x+2,13)
    for i in range(count):d.rectangle((x+20+(i%2)*4,16+(i//2)*4,x+21+(i%2)*4,17+(i//2)*4),fill=p['woodInk'])
   if name=='plan-stocked':
    for x in [9,48]:d.line((x,35,x+4,39,x+11,32),fill=p['clothGreen'])
  elif name.startswith('stock-') or name.startswith('pantry-'):
   bench();grain='grain' in name;reserved=name.endswith('reserved');pantry=name.startswith('pantry-')
   if pantry:
    if name=='pantry-stocked':
     for i in range(2):bag('adas',5+i*15,12)
     for i in range(4):bag('batatis',43+(i%2)*16,10+(i//2)*13)
   else:
    # An empty requested-food compartment beside the available alternative.
    food('ruzz' if grain else 'basal',10,12);d.line((9,13,25,27),fill=p['clothRed']);d.line((25,13,9,27),fill=p['clothRed'])
    count=(1 if reserved else 3) if grain else (2 if reserved else 6)
    for i in range(count):bag('adas' if grain else 'batatis',42+(i%3)*12,10+(i//3)*13)
  elif name in ['note','badil','mawjud','list-lentils','list-potatoes']:
   paper(1,2,30,21)
   if name.startswith('list-'):food('adas' if name=='list-lentils' else 'batatis',3,5);d.line((19,7,27,7),fill=p['woodLight']);d.line((19,12,27,12),fill=p['woodLight'])
   elif name=='badil':food('ruzz',2,5);d.line((17,13,29,13),fill=p['clothGreen']);d.line((25,10,29,13,25,16),fill=p['clothGreen'])
   elif name=='mawjud':d.line((7,13,12,18,25,6),fill=p['clothGreen'],width=2)
   else:
    for y in [7,12,17]:d.line((6,y,24 if y!=17 else 18,y),fill=p['woodTop'])
  elif name=='salla':
   d.arc((5,2,26,18),180,360,fill=p['woodInk'],width=2);d.rectangle((5,10,26,21),fill=p['woodTop'],outline=p['woodInk'])
   for y in [13,17]:d.line((7,y,24,y),fill=p['woodSide'])
   for x in [11,17,23]:d.line((x,12,x,20),fill=p['woodSide'])
  elif name=='matbakh':
   d.rectangle((2,7,29,22),fill=p['woodTop'],outline=p['woodInk']);d.rectangle((3,3,12,20),fill=p['woodSide'],outline=p['woodInk']);d.ellipse((5,10,10,18),fill=p['woodInk']);d.line((15,8,28,8),fill=p['woodInk']);d.rectangle((18,10,24,16),fill=p['clothWhite'],outline=p['woodInk'])
  elif name=='baqqal':
   d.rectangle((12,2,19,7),fill=p['animalShade']);d.rectangle((11,1,20,3),fill=p['clothWhite']);d.rectangle((10,8,21,17),fill=p['clothGreen']);d.rectangle((3,16,28,22),fill=p['woodTop'],outline=p['woodInk']);food('batatis',3,8)
  else:food(name,8,6)
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
