"""Original native ledger, supported coin trays and first-person action diagrams."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
DIGITS={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'6':['111','100','111','101','111'],'8':['111','101','111','101','111']}
def generate(data):
 p=data['palette'];out=ROOT/'public/assets/opening'
 for key,meta in data['assets'].items():
  if not key.startswith('exchange-'):continue
  name=key[9:];im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def rect(box,c,edge=None):d.rectangle(box,fill=p[c],outline=p[edge] if edge else None)
  def number(n,x,y,c='woodInk'):
   for ch in str(n):
    for yy,row in enumerate(DIGITS[ch]):
     for xx,v in enumerate(row):
      if v=='1':d.point((x+xx,y+yy),fill=p[c])
    x+=4
  def coin(x,y):
   d.ellipse((x,y,x+5,y+5),fill=p['ringGold'],outline=p['woodInk']);d.point((x+2,y+1),fill=p['ringLight'])
  def paper(x,y,w=20,h=17):
   rect((x,y,x+w,y+h),'clothWhite','woodInk');d.line((x+3,y+4,x+w-3,y+4),fill=p['woodGrain'])
  def check(x,y,c='leaf'):d.line((x,y+3,x+3,y+6,x+9,y),fill=p[c],width=2)
  def cloth(x,y):
   rect((x,y,x+10,y+6),'clothGreen','woodInk');d.line((x+2,y+2,x+8,y+2),fill=p['leafLight'])
  if meta['w']==80:
   rect((0,6,79,47),'woodInk');rect((1,7,78,33),'woodTop');rect((2,35,77,44),'woodSide');d.line((2,8,77,8),fill=p['woodLight'])
   if name=='order':
    paper(8,10,28,20);number(3,11,17);d.text((18,13),'x',fill=p['woodInk']);number(4,25,17)
    for x in (42,54,66):cloth(x,16)
   elif name.startswith('bill-'):
    paper(12,10,40,21);number(3 if name.endswith('correct') else 4,16,17);d.text((23,13),'x',fill=p['woodInk']);number(4,32,17);number(12 if name.endswith('correct') else 16,42,23)
    if name.endswith('correct'):check(59,15)
    else:d.line((58,14,66,23),fill=p['clothRed'],width=2);d.line((66,14,58,23),fill=p['clothRed'],width=2)
   elif name.startswith('money-'):
    rect((5,11,33,29),'woodLight','woodInk');rect((40,11,73,29),'woodLight','woodInk')
    if name.endswith('waiting'):
     number(20,7,12)
     for i in range(20):coin(7+i%5*5,18+i//5*3)
    else:
     number(8,7,12);number(12,42,12)
     for i in range(8):coin(7+i%4*6,18+i//4*5)
     for i in range(12):coin(42+i%6*5,18+i//6*5)
   else:
    paper(7,10,26,20);paper(41,10,26,20);number(3,10,18);number(4,22,18);number(12 if name.endswith('filed') else 16,47,20)
    if name.endswith('filed'):check(60,11)
    else:rect((48,12,53,16),'clothRed')
  elif name in ['num_12','num_16','num_20','majmu','baqin','zaid','sir']:
   paper(3,3,25,17);n={'num_12':12,'num_16':16,'num_20':20,'majmu':12,'baqin':8,'zaid':4,'sir':4}[name];number(n,7,12)
   if name=='majmu':number(3,7,7);d.line((13,9,16,9),fill=p['woodInk']);number(4,22,7)
   elif name=='baqin':d.line((19,6,19,16),fill=p['woodInk']);coin(22,10)
   elif name=='zaid':d.line((20,7,26,13),fill=p['clothRed'],width=2);d.line((26,7,20,13),fill=p['clothRed'],width=2)
   elif name=='sir':cloth(17,10)
  elif name in ['umla','nuqud','naqd']:
   positions={'umla':[(13,9)],'nuqud':[(6,12),(12,10),(18,12),(24,10)],'naqd':[(7,12),(13,12)]}[name]
   if name=='naqd':paper(14,4,14,9)
   for x,y in positions:coin(x,y)
  elif name in ['hisab','fatura','note','marker-green','marker-blue']:
   paper(4,3,23,18)
   if name=='hisab':d.line((12,7,12,18),fill=p['woodInk']);number(3,7,9);number(4,17,9);number(12,17,15)
   elif name=='fatura':number(16,18,13);d.line((7,8,22,8),fill=p['woodInk']);d.line((7,11,14,11),fill=p['woodInk'])
   elif name=='note':d.line((9,7,22,7),fill=p['woodInk']);d.line((9,12,22,12),fill=p['woodInk']);d.line((9,17,22,17),fill=p['woodInk']);paper(1,1,5,17)
   else:rect((22,3,26,16),'clothBlue' if name.endswith('blue') else 'clothGreen');check(8,10)
  else:
   paper(3,4,17,16)
   if name=='uraji':d.ellipse((15,5,26,16),outline=p['clothBlue'],width=2);d.line((24,15,29,21),fill=p['woodInk'],width=2)
   elif name=='ahsub':number(3,6,7);number(4,13,7);number(12,8,13)
   elif name=='usahhih':d.line((8,17,23,3),fill=p['woodInk'],width=3);d.line((9,17,23,4),fill=p['clothBlue']);check(22,14)
   elif name=='adfa':coin(6,11);d.line((14,12,27,12),fill=p['woodInk'],width=2);d.line((23,8,27,12,23,16),fill=p['woodInk'],width=2)
  im.save(out/f'{key}.png')
