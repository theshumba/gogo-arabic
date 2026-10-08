"""Original native finite farm stations, separate new/mature beds and supported routine cards."""
from pathlib import Path
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
def generate(data):
 p=data['palette'];out=ROOT/'public/assets/opening'
 for key,meta in data['assets'].items():
  if meta.get('original')!='scripts/build-farm-village-assets.py':continue
  name=key.removeprefix('farm-village-');im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def rect(b,c,edge=None):d.rectangle(b,fill=p[c],outline=p[edge] if edge else None)
  def paper(x,y,w=22,h=16):rect((x,y,x+w,y+h),'clothWhite','woodInk')
  def platform(x,y,w,h):
   rect((x,y,x+w-1,y+h-1),'woodInk');rect((x+1,y+1,x+w-2,y+h-7),'woodTop');rect((x+2,y+h-6,x+w-3,y+h-2),'woodSide');d.line((x+2,y+2,x+w-3,y+2),fill=p['woodLight'])
  def carrot(x,y):
   d.polygon([(x,y+3),(x+6,y+3),(x+3,y+12)],fill=p['sand'],outline=p['woodSide']);d.line((x+3,y+3,x+1,y-2),fill=p['leaf'],width=2);d.line((x+3,y+3,x+5,y-2),fill=p['leafLight'],width=2)
  def basket(x,y,loaded=False):
   d.arc((x+1,y,x+13,y+10),180,360,fill=p['woodInk']);rect((x,y+5,x+14,y+15),'woodTop','woodInk')
   for yy in [8,11,14]:d.line((x+1,y+yy,x+13,y+yy),fill=p['woodSide'])
   if loaded:carrot(x+2,y-1);carrot(x+7,y-1)
   d.line((x,y+5,x+14,y+5),fill=p['woodLight'])
  def check(x,y):d.line((x,y+3,x+3,y+6,x+10,y),fill=p['leaf'],width=2)
  def action(x,y,verb):
   rect((x,y+4,x+6,y+11),'clothBlue');d.ellipse((x+1,y,x+5,y+4),fill=p['woodLight']);d.line((x+1,y+12,x+1,y+15),fill=p['woodInk']);d.line((x+5,y+12,x+5,y+15),fill=p['woodInk'])
   if verb=='aghsil':d.ellipse((x+9,y+6,x+23,y+13),fill=p['water'],outline=p['woodInk']);d.line((x+6,y+8,x+12,y+9),fill=p['woodLight'],width=2)
   elif verb in ['azra','ajma']:rect((x+9,y+12,x+23,y+17),'soil');carrot(x+15,y+5) if verb=='ajma' else d.ellipse((x+15,y+9,x+17,y+11),fill=p['dough']);d.line((x+6,y+8,x+16,y+9),fill=p['woodLight'],width=2)
   elif verb=='ahmil':basket(x+7,y+3,True)
   elif verb=='artah':rect((x-1,y+12,x+13,y+15),'woodTop','woodInk');d.line((x+6,y+8,x+12,y+11),fill=p['woodLight'],width=2)
   else:paper(x+9,y+4,14,12);d.line((x+11,y+8,x+20,y+8),fill=p['woodSide']);check(x+12,y+9) if verb=='abda' else None
  if name.startswith('bed-'):
   rect((1,5,62,46),'soil','woodSide')
   for yy in [13,25,37]:d.line((4,yy,59,yy),fill=p['furrow'],width=2)
   for yy in [11,23,35]:
    for xx in range(8,56,15):
     if name=='bed-mature':carrot(xx,yy)
     elif name=='bed-sown':d.ellipse((xx+1,yy+2,xx+3,yy+4),fill=p['dough'])
     elif name=='bed-picked':d.line((xx,yy+5,xx+6,yy+5),fill=p['furrow'])
   rect((2,2,61,5),'woodTop','woodSide')
  elif name=='carried-produce':
   for x in [0,7]:
    rect((x,5,x+6,11),'woodTop','woodInk');d.line((x+1,8,x+5,8),fill=p['woodSide']);d.line((x+2,1,x+4,6),fill=p['sand'],width=2);d.line((x+2,0,x+4,2),fill=p['leaf'])
  elif meta['w']==80:
   platform(0,7,80,41)
   if name.startswith('routine-'):
    for x,v in [(5,'aghsil'),(30,'azra'),(55,'ajma')]:paper(x,10,20,24);action(x+1,12,v)
    if name!='routine-open':check(12,29)
    if name=='routine-done':check(37,29);check(62,29)
   elif name.startswith('wash-'):
    d.ellipse((6,10,72,35),fill=p['woodInk']);d.ellipse((8,12,70,33),fill=p['water'],outline=p['waterLight'])
    n=int(name[-1]) if name[-1].isdigit() else 2
    for i in range(n):basket(18+i*27,12)
    if name.startswith('wash-clean'):check(33,29)
    else:d.point((25,22),fill=p['soil']);d.point((52,23),fill=p['soil'])
   elif name=='tools-rack':
    rect((5,1,73,6),'woodTop','woodInk')
    for x in [13,33,53]:d.line((x,6,x,33),fill=p['woodSide'],width=2);d.line((x-5,29,x+5,29),fill=p['woodInk'],width=3)
   elif name.startswith('seed-store-'):
    n=int(name[-1]);paper(8,12,25,23)
    for i in range(n):rect((43+i*15,13,54+i*15,29),'clothGreen','woodInk');d.ellipse((46+i*15,17,50+i*15,21),fill=p['dough'])
    d.line((13,20,26,20),fill=p['woodSide'])
   elif name=='empty-baskets-2':
    basket(18,13);basket(47,13)
   elif name.startswith('produce-'):
    n=int(name[-1])
    for i in range(n):basket(18+i*29,13,True)
   elif name.startswith('meal-'):
    for x in [11,34,57]:
     d.ellipse((x,14,x+15,29),fill=p['clothWhite'],outline=p['woodSide'])
     if name=='meal-ready':d.ellipse((x+3,18,x+12,25),fill=p['leafLight']);d.line((x+5,18,x+10,25),fill=p['sand'],width=2)
  elif name in ['aamal','abda','aghsil','azra','ajma','ahmil','artah']:action(2,3,name)
  elif name in ['badhra','turab','haql']:
   rect((2,9,29,22),'soil','woodSide')
   if name=='badhra':d.ellipse((11,7,18,14),fill=p['dough'],outline=p['woodSide'])
   elif name=='haql':
    for x in [5,14,23]:carrot(x,7)
   else:d.line((5,14,26,14),fill=p['furrow']);d.line((5,18,26,18),fill=p['furrow'])
  elif name=='adaa':
   d.line((7,4,22,20),fill=p['woodTop'],width=3);d.line((15,3,25,12),fill=p['woodInk'],width=3)
  else:
   paper(3,3,25,17)
   for yy in [7,12,17]:d.line((7,yy,23,yy),fill=p['woodSide'])
   if name=='tartib':
    for x in [7,15,23]:d.rectangle((x,8,x+4,12),outline=p['clothGreen'])
   elif name=='khutwa':d.line((8,16,14,10,20,10),fill=p['clothBlue'],width=2)
   elif name.startswith('card-'):rect((24,3,28,19),'clothBlue' if name.endswith('blue') else 'clothGreen')
  im.save(out/f'{key}.png')
