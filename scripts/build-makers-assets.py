"""Original native supported repair benches, material samples and tools."""
from PIL import Image, ImageDraw
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if not key.startswith('makers-'):continue
  name=key[7:];im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def rect(box,c,edge=None):d.rectangle(box,fill=p[c],outline=p[edge] if edge else None)
  def hammer(x,y,lift=0):
   rect((x+5,y+4-lift,x+7,y+17-lift),'woodTop','woodInk');rect((x,y-lift,x+12,y+5-lift),'clothBlue','woodInk');d.line((x+2,y+1-lift,x+10,y+1-lift),fill=p['clothWhite'])
  def nail(x,y,broken=False):
   rect((x,y,x+7,y+2),'clothBlue','woodInk');d.line((x+4,y+3,x+4,y+13),fill=p['clothBlue'],width=2)
   if broken:rect((x+3,y+7,x+5,y+9),'woodTop');d.line((x+7,y+10,x+10,y+13),fill=p['clothBlue'],width=2)
  def jar(x,y,broken=False):
   d.polygon([(x+8,y),(x+18,y),(x+18,y+4),(x+23,y+9),(x+22,y+20),(x+4,y+20),(x+3,y+9),(x+8,y+4)],fill=p['sandDetail'],outline=p['woodInk']);rect((x+8,y,x+18,y+2),'woodLight','woodInk');d.line((x+7,y+10,x+19,y+10),fill=p['woodLight'])
   d.arc((x+18,y+5,x+27,y+15),270,90,fill=p['woodInk'],width=2)
   if broken:d.line((x+23,y+8,x+26,y+11),fill=p['woodTop'],width=3);d.line((x+12,y+13,x+14,y+15,x+12,y+18),fill=p['woodInk'])
  def cloth(x,y,hole=False,patch=False):
   rect((x,y,x+25,y+18),'clothGreen','woodInk')
   for xx in range(x+3,x+24,4):d.line((xx,y+2,xx,y+16),fill=p['leafLight'])
   if hole:rect((x+10,y+6,x+16,y+12),'woodTop','woodInk')
   if patch:
    rect((x+8,y+4,x+18,y+14),'clothYellow','woodInk')
    for yy in [5,8,11,13]:d.point((x+9,y+yy),fill=p['woodInk']);d.point((x+17,y+yy),fill=p['woodInk'])
  def needle(x,y,lift=0):
   d.line((x,y+12-lift,x+9,y+1-lift),fill=p['clothWhite'],width=2);d.point((x+8,y+2-lift),fill=p['woodInk']);d.line((x+10,y+1-lift,x+14,y+4-lift,x+16,y+2-lift),fill=p['clothRed'])
  def piece(kind,x,y):
   if kind=='miqbad':d.arc((x+2,y+2,x+18,y+16),270,90,fill=p['sandDetail'],width=4);d.arc((x+1,y+1,x+19,y+17),270,90,fill=p['woodInk'])
   elif kind=='mitraqa':hammer(x+2,y)
   elif kind=='adah':hammer(x,y);needle(x+14,y+2)
   elif kind=='mismar':nail(x+5,y+2)
   elif kind=='hadid':
    rect((x+2,y+5,x+24,y+13),'clothBlue','woodInk');d.line((x+4,y+6,x+22,y+6),fill=p['clothWhite']);rect((x+5,y+15,x+22,y+18),'clothBlue','woodInk')
   elif kind in ['qumash','ruqaa','sample-cloth']:cloth(x,y,patch=kind=='ruqaa')
   elif kind=='thuqb':cloth(x,y,hole=True)
   elif kind=='jarra':jar(x,y)
   elif kind=='shaqq':
    rect((x+2,y+3,x+24,y+18),'sandDetail','woodInk');d.line((x+13,y+4,x+10,y+8,x+14,y+12,x+11,y+17),fill=p['woodInk'],width=2)
   elif kind=='maksur':
    d.arc((x+2,y+3,x+16,y+17),270,40,fill=p['sandDetail'],width=4);d.arc((x+7,y+5,x+24,y+19),50,90,fill=p['sandDetail'],width=4);d.line((x+14,y+8,x+18,y+12),fill=p['woodInk'])
   elif kind=='khashab':
    rect((x+1,y+4,x+24,y+15),'woodTop','woodInk');d.line((x+3,y+8,x+21,y+8),fill=p['woodGrain']);d.line((x+6,y+12,x+22,y+12),fill=p['woodGrain'])
   elif kind in ['tin','sample-clay']:d.polygon([(x+3,y+13),(x+8,y+4),(x+17,y+3),(x+24,y+13)],fill=p['sandDetail'],outline=p['woodInk']);d.line((x+9,y+7,x+18,y+6),fill=p['woodLight'])
   else:
    rect((x,y+2,x+26,y+19),'clothWhite','woodInk');d.line((x+4,y+6,x+22,y+6),fill=p['woodSide']);d.line((x+4,y+10,x+17,y+10),fill=p['woodSide'])
    if kind=='islah':d.line((x+10,y+14,x+13,y+17,x+22,y+9),fill=p['clothGreen'],width=2)
    elif kind=='qita':rect((x+5,y+12,x+11,y+16),'sandDetail','woodInk')
    elif kind=='madda':rect((x+5,y+12,x+11,y+16),'clothBlue','woodInk');rect((x+15,y+12,x+21,y+16),'sandDetail','woodInk')
    elif kind=='warsha':rect((x+3,y+11,x+22,y+16),'woodTop','woodInk');hammer(x+9,y-3)
    elif kind=='sani':hammer(x+12,y-2)
  def bench(ox):
   rect((ox,9,ox+79,38),'woodSide','woodInk');rect((ox+2,11,ox+77,35),'woodTop');d.line((ox+39,11,ox+39,35),fill=p['woodInk'])
   for xx in [ox+4,ox+74]:rect((xx,39,xx+2,47),'woodInk');d.line((xx+1,40,xx+1,45),fill=p['woodLight'])
  if name.startswith('queue-'):
   bench(0);rect((2,11,31,36),'clothWhite','woodInk');rect((33,14,49,36),'clothWhite','woodInk');rect((51,12,77,36),'clothWhite','woodInk');jar(3,13,name!='queue-done');rect((34,16,48,30),'woodTop','woodInk');nail(35,18,name!='queue-done');cloth(51,15,hole=name!='queue-done',patch=name=='queue-done')
   if name=='queue-agreed':
    for xx in [8,35,59]:rect((xx,32,xx+9,36),'clothWhite','woodInk');d.point((xx+4,34),fill=p['clothGreen'])
  elif any(name.startswith(j+'-') for j in ['pottery','metal','textiles']):
   job,phase=name.split('-');frames=meta.get('frames',1)
   for frame in range(frames):
    ox=frame*80;bench(ox)
    if job=='pottery':
     jar(ox+7,13,phase!='done');piece('tin',ox+45,18)
     if phase=='working':piece('miqbad',ox+49,11-frame*3)
     else:piece('miqbad',ox+47,15)
    elif job=='metal':
     rect((ox+7,17,ox+34,31),'woodTop','woodInk');d.line((ox+11,23,ox+30,23),fill=p['woodGrain']);nail(ox+18,19,phase!='done');hammer(ox+51,14,frame*4)
    else:cloth(ox+6,15,hole=phase!='done',patch=phase=='done');needle(ox+49,16,frame*4);rect((ox+64,19,ox+72,31),'clothRed','woodInk');d.line((ox+63,20,ox+73,20),fill=p['clothWhite'])
  else:piece(name,2,2)
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
