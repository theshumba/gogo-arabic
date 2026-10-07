"""Original native school furniture and supported teaching-object diagrams."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]

def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if not key.startswith('script-'):continue
  im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im);name=key[7:]
  def card(x=0,y=0,w=32,h=24):
   d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk']);d.rectangle((x+1,y+1,x+w-2,y+h-2),fill=p['ringLight'])
  def pen(long=True):
   d.line((6,18,25 if long else 17,5 if long else 11),fill=p['woodInk'],width=3);d.line((7,17,25 if long else 17,5 if long else 11),fill=p['woodLight']);d.point((5,19),fill=p['clothBlue'])
  def book():
   d.rectangle((6,3,25,21),fill=p['woodInk']);d.rectangle((8,4,24,18),fill=p['clothBlue']);d.line((9,5,9,18),fill=p['woodLight']);d.line((10,20,24,20),fill=p['ringLight']);d.rectangle((13,7,21,10),fill=p['ringLight'])
  if name.startswith('lesson-board'):
   for x in [9,51]:d.rectangle((x,30,x+3,47),fill=p['woodInk']);d.line((x+1,31,x+1,46),fill=p['woodLight'])
   d.rectangle((1,1,62,37),fill=p['woodInk']);d.rectangle((3,3,60,34),fill=p['woodSide']);d.rectangle((6,6,57,31),fill=p['clothGreen']);d.line((4,3,59,3),fill=p['woodLight']);d.rectangle((1,35,62,38),fill=p['woodTop']);d.line((4,35,59,35),fill=p['woodLight'])
   if name.endswith('ready'):
    for x in [11,28,45]:d.rectangle((x,12,x+7,25),outline=p['ringLight']);d.line((x+2,16,x+5,16),fill=p['ringLight'])
   else:
    d.line((12,14,24,14),fill=p['clothWhite']);d.line((12,20,21,20),fill=p['clothWhite']);d.rectangle((38,14,48,24),outline=p['clothWhite'])
   d.line((48,34,54,34),fill=p['clothWhite'])
  else:
   card()
   if name in ['long','short','pen-note']:pen(name!='short')
   elif name in ['notebook','notebook-note']:book()
   elif name in ['clean','dirty','board','board-note']:
    d.rectangle((5,5,26,19),fill=p['woodInk']);d.rectangle((7,7,24,17),fill=p['clothGreen'])
    if name=='dirty':
     for x,y in [(10,9),(15,14),(20,11)]:d.line((x,y,x+3,y+1),fill=p['woodSide'],width=2)
   elif name=='card-note':card(10,7,12,11)
   elif name=='eraser':d.polygon([(5,14),(11,7),(25,7),(19,16),(5,16)],fill=p['woodInk']);d.polygon([(7,13),(12,9),(23,9),(18,14)],fill=p['clothRed'])
   elif name=='chalk':
    for x,y in [(5,6),(12,9),(19,5)]:d.rectangle((x,y,x+3,y+11),fill=p['woodInk']);d.rectangle((x+1,y,x+2,y+9),fill=p['clothWhite'])
   elif name in ['dot','line','clear','practice-clear']:
    for y in [7,12,17]:d.line((5,y,26,y),fill=p['woodLight'])
    if name=='dot':d.rectangle((14,10,17,13),fill=p['clothBlue'])
    else:
     for x in [6,13,20]:d.line((x,10,x+2,13,x+5,10),fill=p['clothBlue'])
   elif name in ['shape','beautiful','practice-beautiful']:
    d.polygon([(16,4),(22,10),(26,12),(22,15),(16,20),(10,15),(6,12),(10,9)],outline=p['clothBlue']);d.rectangle((13,9,18,14),outline=p['clothGreen'])
   elif name in ['easy','practice-easy']:
    d.rectangle((5,8,12,15),outline=p['clothBlue']);d.line((14,12,22,12),fill=p['woodInk']);d.line((19,9,22,12,19,15),fill=p['woodInk']);d.rectangle((24,10,27,13),fill=p['clothGreen'])
   elif name=='difficult':
    d.line((5,5,26,5,26,19,5,19,5,10,19,10,19,15,10,15),fill=p['clothBlue']);d.rectangle((9,14,11,16),fill=p['clothRed'])
   else:
    d.rectangle((5,5,26,19),fill=p['clothGreen']);d.line((8,9,23,9),fill=p['ringLight']);d.line((8,14,18,14),fill=p['ringLight'])
   if name.endswith('-note'):
    d.rectangle((20,15,30,22),fill=p['ringLight'],outline=p['woodInk']);d.line((22,18,28,18),fill=p['clothBlue']);d.line((22,20,26,20),fill=p['clothBlue'])
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
