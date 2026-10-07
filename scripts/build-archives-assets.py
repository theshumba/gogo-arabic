"""Original 16px-scale cabinets, dated source drawings and a supported timeline."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]

def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if not key.startswith('archives-'):continue
  im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im);name=key[9:]
  def paper(x,y,w=24,h=18):
   d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk']);d.rectangle((x+1,y+1,x+w-2,y+h-2),fill=p['clothWhite'])
  def house(x,y):
   d.polygon([(x,y+5),(x+5,y),(x+10,y+5)],fill=p['woodSide']);d.rectangle((x+1,y+5,x+9,y+12),fill=p['channelRim']);d.rectangle((x+4,y+8,x+6,y+12),fill=p['woodInk'])
  def book(x,y):
   d.rectangle((x,y,x+10,y+12),fill=p['clothBlue'],outline=p['woodInk']);d.line((x+2,y+1,x+2,y+11),fill=p['ringGold']);d.line((x+4,y+3,x+8,y+3),fill=p['clothWhite'])
  def seal(x,y,blue=False):
   if blue:d.rectangle((x-3,y-3,x+3,y+3),fill=p['clothBlue']);d.rectangle((x-1,y-1,x+1,y+1),fill=p['clothWhite'])
   else:d.ellipse((x-3,y-3,x+3,y+3),fill=p['clothRed']);d.line((x-2,y,x+2,y),fill=p['ringGold'])
  def date(x,y,today=False):
   d.rectangle((x,y,x+7,y+6),fill=p['woodInk']);d.rectangle((x+1,y+1,x+6,y+5),fill=p['ringLight']);d.line((x+2,y+2,x+2,y+4),fill=p['woodInk'])
   if today:d.line((x+5,y+2,x+5,y+4),fill=p['woodInk'])
  if name.startswith('cabinet'):
   d.rectangle((5,9,58,78),fill=p['woodInk']);d.rectangle((7,11,56,76),fill=p['woodSide']);d.rectangle((3,3,60,14),fill=p['woodInk']);d.rectangle((5,5,58,11),fill=p['ringGold'])
   for y in [19,42,65]:d.rectangle((7,y,56,y+3),fill=p['woodTop'])
   for x in [10,30,43]:
    d.rectangle((x,22,x+8,39),fill=p['clothBlue'] if x==10 else p['clothGreen']);d.line((x+2,24,x+2,36),fill=p['ringLight'])
   paper(11,47,40,15);d.line((15,52,45,52),fill=p['woodLight']);d.line((15,57,39,57),fill=p['woodLight'])
   if name=='cabinet-filed':house(15,46);book(34,46);seal(50,59,True)
  elif name.startswith('bench') or name.startswith('timeline'):
   for x in [7,54]:d.rectangle((x,30,x+2,47),fill=p['woodInk']);d.line((x+1,32,x+1,45),fill=p['woodLight'])
   d.rectangle((0,6,63,34),fill=p['woodInk']);d.rectangle((2,8,61,30),fill=p['woodTop']);d.line((3,31,60,31),fill=p['woodLight'])
   if name=='bench-covered':d.rectangle((6,10,57,29),fill=p['clothGreen']);d.line((7,12,56,27),fill=p['clothWhite'])
   elif name.startswith('bench'):
    paper(7,10,28,19);house(14,12);seal(31,25);d.polygon([(27,10),(35,10),(35,18),(32,16),(29,18),(27,15)],fill=p['woodTop'])
    if name=='bench-restored':date(27,11)
    else:
     paper(42,11,15,9);d.line((43,17,46,15,48,18,51,16,55,19),fill=p['clothRed']);date(45,12)
   else:
    paper(6,11,23,18);paper(35,11,23,18);d.line((29,20,34,20),fill=p['woodInk']);d.line((32,18,34,20,32,22),fill=p['woodInk'])
    if name in ['timeline-house','timeline-ready']:house(11,13);seal(25,25);date(7,12)
    if name=='timeline-ready':book(41,13);seal(54,25,True);date(36,12,True)
  else:
   paper(1,2,30,21)
   if name.startswith('source-house'):
    house(8,6);seal(24,18)
    if name.endswith('restored'):date(3,3)
    else:d.polygon([(2,3),(10,3),(10,8),(7,6),(5,8),(2,6)],fill=(0,0,0,0))
   elif name=='source-library':book(9,7);date(3,3,True);seal(25,18,True)
   elif name.startswith('stamp-') or name=='seal':seal(16,12,name=='stamp-blue')
   elif name.startswith('folio'):
    d.rectangle((4,4,27,21),fill=p['clothBlue'],outline=p['woodInk']);d.line((7,6,7,20),fill=p['ringGold'])
    if name.endswith('open'):paper(7,6,18,13);house(9,7);book(18,7)
   elif name in ['source','original','document','register','report','signature']:
    for y in [7,11,15]:d.line((6,y,24 if y!=15 else 18,y),fill=p['woodLight'])
    if name in ['source','original']:seal(24,17)
    if name=='signature':d.line((7,16,10,12,13,18,17,13,23,16),fill=p['woodInk'])
    if name=='register':d.line((16,4,16,20),fill=p['woodInk'])
   elif name in ['date','yesterday','day']:date(11,8,name=='day')
   elif name in ['before','after']:
    date(5,7);date(19,7,True);d.line((13,17,19,17),fill=p['woodInk']);d.line((17 if name=='after' else 15,15,19 if name=='after' else 13,17,17 if name=='after' else 15,19),fill=p['woodInk'])
   elif name in ['complete','incomplete']:
    d.rectangle((7,5,24,19),outline=p['clothGreen']);d.line((10,10,15,15,21,8),fill=p['clothGreen'])
    if name=='incomplete':d.polygon([(18,5),(24,5),(24,11),(22,9),(20,11),(18,8)],fill=p['woodTop'])
   elif name in ['evidence','fact','correct','error']:
    d.rectangle((5,6,15,17),outline=p['clothBlue']);d.rectangle((18,6,27,17),outline=p['clothBlue'])
    if name=='error':d.line((18,6,27,17),fill=p['clothRed']);d.line((27,6,18,17),fill=p['clothRed'])
    else:d.line((19,13,22,16,27,9),fill=p['clothGreen'])
   elif name=='box':d.rectangle((5,7,27,19),fill=p['woodSide'],outline=p['woodInk']);d.line((5,10,27,10),fill=p['woodLight']);d.rectangle((14,9,18,13),fill=p['ringGold'])
   elif name=='preservation':paper(7,5,18,14);d.line((5,4,5,20,27,20,27,4),fill=p['clothGreen']);seal(21,15,True)
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
