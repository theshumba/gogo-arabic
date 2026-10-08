"""Original native meeting notices, supported seats, lantern posts and word diagrams."""
from pathlib import Path
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
DIGITS={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'4':['101','101','111','001','001']}
def generate(data):
 p=data['palette'];out=ROOT/'public/assets/opening'
 for key,meta in data['assets'].items():
  if not key.startswith('evening-'):continue
  name=key[8:];im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def rect(b,c,edge=None):d.rectangle(b,fill=p[c],outline=p[edge] if edge else None)
  def paper(x,y,w=22,h=17):rect((x,y,x+w,y+h),'clothWhite','woodInk')
  def number(n,x,y):
   for ch in str(n):
    for yy,row in enumerate(DIGITS[ch]):
     for xx,v in enumerate(row):
      if v=='1':d.point((x+xx,y+yy),fill=p['woodInk'])
    x+=4
  def seat(x,y,claimed=False):
   rect((x,y,x+9,y+3),'woodLight','woodInk');rect((x,y+5,x+9,y+8),'woodTop','woodInk');d.line((x+1,y+9,x+1,y+12),fill=p['woodInk']);d.line((x+8,y+9,x+8,y+12),fill=p['woodInk'])
   if claimed:rect((x+3,y+4,x+6,y+7),'clothRed')
  def guest(x,y,c='clothBlue'):
   d.ellipse((x+1,y,x+5,y+4),fill=p['woodLight']);rect((x,y+5,x+6,y+10),c);d.line((x+1,y+11,x+1,y+13),fill=p['woodInk']);d.line((x+5,y+11,x+5,y+13),fill=p['woodInk'])
  def check(x,y):d.line((x,y+2,x+3,y+5,x+9,y),fill=p['leaf'],width=2)
  if meta['w']==80:
   rect((0,6,79,47),'woodInk');rect((1,7,78,33),'woodTop');rect((2,35,77,44),'woodSide');d.line((2,8,77,8),fill=p['woodLight'])
   if name.startswith('plan-'):
    paper(6,10,28,21);paper(43,10,28,21);number(2,10,13);number(4,47,13);rect((10,21,28,25),'clothGreen');rect((47,21,65,25),'clothBlue')
    if name!='plan-open':check(21,13)
    if name=='plan-done':check(58,13)
   else:
    count={'coffee-one':1,'story-four':4,'story-two':2,'court-four':4,'court-zero':0}[name];paper(7,10,22,21);number(count,17,19)
    for i in range(2 if name=='coffee-one' else 4):seat(34+i%2*19,10+i//2*11,i<((2 if name=='coffee-one' else 4)-count))
  elif name.startswith('seat-'):seat(3,1,name=='seat-claimed')
  elif name=='lantern-post':
   rect((7,4,9,31),'woodSide','woodInk');d.line((3,4,12,4),fill=p['woodInk'],width=2);d.line((3,4,3,9),fill=p['woodInk']);rect((0,9,6,18),'ringGold','woodInk');d.line((1,12,5,12),fill=p['ringLight']);rect((4,29,12,31),'woodInk')
  elif name in ['maqad','farigh','mashghul']:
   seat(10,7,name=='mashghul')
   if name=='farigh':d.line((5,4,5,18),fill=p['clothGreen']);d.line((3,6,7,6),fill=p['clothGreen'])
  elif name in ['qahwa']:
   rect((9,8,20,18),'woodSide','woodInk');d.ellipse((9,6,20,10),fill=p['woodInk'],outline=p['woodLight']);d.arc((18,9,25,17),270,90,fill=p['woodInk'],width=2);d.line((11,4,12,1),fill=p['clothWhite'])
  elif name=='fanus':
   d.arc((10,2,20,13),180,360,fill=p['woodInk'],width=2);rect((9,7,21,19),'ringGold','woodInk');d.line((15,8,15,18),fill=p['ringLight']);rect((8,20,22,22),'woodInk')
  elif name in ['hadi','hudu','sakhib']:
   paper(3,3,24,17)
   for i in range(3 if name=='sakhib' else 1):d.line((7,8+i*4,11,6+i*4,16,9+i*4,23,7+i*4),fill=p['clothRed'] if name=='sakhib' else p['clothGreen'],width=1)
   if name=='hudu':d.ellipse((12,13,17,18),outline=p['clothGreen'])
  elif name in ['wasi','dayyiq','saha','qaa']:
   x=5 if name!='dayyiq' else 11;rect((x,4,31-x,20),'woodLight','woodInk');rect((x+2,6,29-x,18),'path')
   if name=='qaa':d.line((x,4,16,0,31-x,4),fill=p['woodInk'],width=2)
   elif name=='saha':rect((x+3,8,x+6,14),'clothGreen');rect((24-x,8,27-x,14),'clothGreen')
   else:d.line((x+3,12,27-x,12),fill=p['woodInk']);d.line((x+5,10,x+3,12,x+5,14),fill=p['woodInk']);d.line((25-x,10,27-x,12,25-x,14),fill=p['woodInk'])
  elif name in ['duyuf','liqa']:
   for i,x in enumerate([4,13,22] if name=='duyuf' else [8,20]):guest(x,6,'clothBlue' if i%2 else 'clothGreen')
  else:
   paper(3,3,25,18)
   if name=='mawid':d.ellipse((11,7,24,19),outline=p['woodInk']);d.line((17,9,17,14,21,14),fill=p['woodInk']);rect((5,4,26,7),'clothBlue')
   elif name=='munasib':check(10,10)
   elif name=='note':number(2,7,10);number(4,21,10);d.line((12,13,17,13),fill=p['woodInk'])
   else:rect((23,3,27,17),'clothBlue' if name.endswith('blue') else 'clothGreen');check(9,10)
  im.save(out/f'{key}.png')
