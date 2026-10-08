"""Original native agreement desks, supported warehouse stock and two-bag cart."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
DIGITS={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'4':['101','101','111','001','001'],'6':['111','100','111','101','111']}
def generate(data):
 p=data['palette'];out=ROOT/'public/assets/opening'
 for key,meta in data['assets'].items():
  if not key.startswith('council-'):continue
  name=key[8:];im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def rect(b,c,edge=None):d.rectangle(b,fill=p[c],outline=p[edge] if edge else None)
  def paper(x,y,w=23,h=16):rect((x,y,x+w,y+h),'clothWhite','woodInk')
  def number(n,x,y):
   for ch in str(n):
    for yy,row in enumerate(DIGITS[ch]):
     for xx,v in enumerate(row):
      if v=='1':d.point((x+xx,y+yy),fill=p['woodInk'])
    x+=4
  def bag(x,y,c='clothWhite'):
   rect((x+3,y,x+9,y+2),'woodSide');d.polygon([(x+3,y+3),(x+9,y+3),(x+12,y+8),(x+12,y+15),(x,y+15),(x,y+8)],fill=p[c],outline=p['woodInk']);d.line((x+2,y+13,x+10,y+13),fill=p['woodLight'])
  def check(x,y,c='leaf'):d.line((x,y+2,x+3,y+5,x+9,y),fill=p[c],width=2)
  def cross(x,y):d.line((x,y,x+7,y+7),fill=p['clothRed'],width=2);d.line((x+7,y,x,y+7),fill=p['clothRed'],width=2)
  def platform(x,y,w,h):
   rect((x,y,x+w-1,y+h-1),'woodInk');rect((x+1,y+1,x+w-2,y+h-7),'woodTop');rect((x+2,y+h-6,x+w-3,y+h-2),'woodSide');d.line((x+2,y+2,x+w-3,y+2),fill=p['woodLight'])
  def cart(x,y,loaded=False):
   # The cargo rests inside a drawn bed, above its axle and wheels.
   rect((x+3,y+10,x+42,y+29),'woodInk');rect((x+5,y+12,x+40,y+25),'woodTop');rect((x+5,y+26,x+40,y+29),'woodSide')
   for xx in [8,33]:d.ellipse((x+xx,y+27,x+xx+9,y+36),fill=p['woodInk'],outline=p['woodLight']);d.point((x+xx+4,y+31),fill=p['woodLight'])
   d.line((x+43,y+17,x+52,y+12),fill=p['woodSide'],width=2)
   if loaded:bag(x+8,y+8);bag(x+25,y+8)
   d.line((x+3,y+10,x+42,y+10),fill=p['woodLight'],width=2)
  def person(x,y,c):
   d.ellipse((x+2,y,x+6,y+4),fill=p['woodLight']);rect((x+1,y+5,x+7,y+11),c);d.line((x+2,y+12,x+2,y+15),fill=p['woodInk']);d.line((x+6,y+12,x+6,y+15),fill=p['woodInk'])
  if name.startswith('stock-'):
   n=int(name.split('-')[-1]);platform(1,5,69,56);platform(76,5,35,56)
   for i in range(n):bag(7+i%3*20,10+i//3*22)
   for i in range(4):bag(79+i%2*15,10+i//2*22,'clothGreen')
   paper(24,44,19,12);number(n,32,48);paper(82,44,21,12);number(4,91,48)
  elif name=='cart-bay':
   rect((5,27,57,37),'path','pathEdge');d.line((10,30,52,30),fill=p['woodSide']);d.line((10,34,52,34),fill=p['woodSide']);paper(23,4,15,14);number(2,29,9)
  elif name.startswith('cart-'):cart(3,2,name.endswith('loaded'))
  elif name.startswith('kitchen-') or name.startswith('court-'):
   n=int(name.split('-')[-1]);platform(0,5,80,42)
   for i in range(n):bag(5+i*17,9)
   paper(26,29,26,12);number(n,39,33)
  elif meta['w']==80:
   platform(0,5,80,42);paper(5,9,31,25);paper(43,9,31,25)
   if name.startswith('plan-'):
    number(4,9,13);number(2,47,13);rect((9,23,30,27),'clothGreen');rect((47,23,69,27),'clothBlue')
    if name!='plan-open':check(22,15)
    if name=='plan-done':check(60,15)
   else:
    for yy in [13,18,23]:d.line((9,yy,31,yy),fill=p['woodSide'])
    if name in ['document-buyer','document-both','document-filed']:check(46,15)
    if name in ['document-both','document-filed']:check(59,15)
    if name=='document-filed':rect((45,27,70,31),'clothGreen')
  elif name in ['araba','naql']:cart(-9,-12,name=='naql')
  elif name in ['humula','miqdar']:
   platform(2,16,28,8);bag(3,2);bag(17,2)
   if name=='miqdar':paper(11,13,9,8);number(2,14,15)
  elif name in ['sharik','ittifaq']:
   person(3,4,'clothBlue');person(20,4,'clothGreen');d.line((11,13,19,13),fill=p['woodInk'])
   if name=='ittifaq':check(11,3)
  elif name in ['waqt','ghadan']:
   paper(2,2,27,20);rect((4,4,27,7),'clothBlue');d.ellipse((10,8,23,21),outline=p['woodInk']);d.line((16,10,16,15,20,15),fill=p['woodInk'])
   if name=='ghadan':d.line((5,12,8,12,6,10),fill=p['clothGreen'])
  elif name=='masafa':
   rect((3,4,7,10),'woodTop','woodInk');rect((24,4,28,10),'woodTop','woodInk');d.line((5,14,26,14),fill=p['woodInk']);d.line((8,12,5,14,8,16),fill=p['woodInk']);d.line((23,12,26,14,23,16),fill=p['woodInk']);rect((3,19,28,21),'path')
  elif name=='shart':
   paper(2,2,27,20);number(2,6,6);d.line((13,9,24,9),fill=p['woodInk']);rect((6,15,24,18),'clothGreen')
  elif name=='ardOffer':
   paper(2,2,12,19);paper(17,2,12,19);number(4,7,6);number(2,22,6);d.line((6,15,10,15),fill=p['clothBlue']);d.line((21,15,25,15),fill=p['clothGreen'])
  elif name in ['qubul','rafd','muwafaqa']:
   paper(3,3,25,17)
   if name=='rafd':cross(12,8)
   else:check(9,9)
   if name=='muwafaqa':d.ellipse((21,13,26,18),outline=p['clothGreen'])
  else:
   paper(3,3,25,17);number(4,7,8);number(2,21,8);d.line((12,11,17,11),fill=p['woodInk'])
   if name.startswith('marker-'):rect((24,3,28,19),'clothBlue' if name.endswith('blue') else 'clothGreen')
  im.save(out/f'{key}.png')
