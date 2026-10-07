"""Original native catalogue furniture and teaching-object diagrams."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]

def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if not key.startswith('catalogue-'):continue
  im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im);name=key[10:]
  def card(x,y,w=24,h=16):
   d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk']);d.rectangle((x+1,y+1,x+w-2,y+h-2),fill=p['ringLight'])
  def book(x,y,w=20,h=16,kind='dictionary'):
   colour={'dictionary':'clothBlue','story':'clothGreen','magazine':'clothRed'}.get(kind,'clothBlue')
   d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk']);d.rectangle((x+2,y+1,x+w-2,y+h-3),fill=p[colour]);d.line((x+3,y+1,x+3,y+h-3),fill=p['woodLight']);d.line((x+3,y+h-2,x+w-2,y+h-2),fill=p['ringLight'])
   if kind=='dictionary':
    for xx in [x+6,x+10,x+14]:d.line((xx,y+4,xx+1,y+8),fill=p['clothWhite'])
   elif kind=='story':d.line((x+7,y+5,x+10,y+3,x+14,y+5,x+14,y+8,x+10,y+10,x+7,y+8,x+7,y+5),fill=p['ringLight'])
   else:d.rectangle((x+7,y+3,x+14,y+7),outline=p['ringLight']);d.line((x+7,y+10,x+14,y+10),fill=p['ringLight'])
  if name=='shelf':
   d.rectangle((0,0,79,47),fill=p['woodInk']);d.rectangle((3,3,76,43),fill=p['woodSide'])
   for y in [5,19,33]:
    for i,x in enumerate(range(5,75,7)):
     colour=['clothBlue','clothRed','clothGreen','woodTop'][i%4];h=8+i%3;d.rectangle((x,y+10-h,x+4,y+10),fill=p[colour]);d.line((x+1,y+11-h,x+1,y+8),fill=p['ringLight'])
    d.rectangle((2,y+11,77,y+13),fill=p['woodInk']);d.line((3,y+11,76,y+11),fill=p['woodLight'])
   d.line((1,1,78,1),fill=p['woodLight'])
  elif name.startswith('cabinet'):
   for x in [3,40]:d.rectangle((x,39,x+4,47),fill=p['woodInk']);d.line((x+1,40,x+1,46),fill=p['woodLight'])
   d.rectangle((1,6,46,40),fill=p['woodInk']);d.rectangle((3,8,44,38),fill=p['woodSide']);d.rectangle((0,4,47,9),fill=p['woodInk']);d.line((2,5,45,5),fill=p['woodLight'])
   for y in [13,25]:
    for x in [5,24]:
     d.rectangle((x,y,x+16,y+9),fill=p['woodInk']);d.rectangle((x+1,y+1,x+15,y+8),fill=p['woodTop']);d.rectangle((x+6,y+2,x+10,y+4),fill=p['ringLight']);d.line((x+7,y+6,x+9,y+6),fill=p['woodInk'])
   card(7,0,16,5)
   if name.endswith('ready'):book(25,0,17,7,'story')
  elif name=='arch':
   d.rectangle((4,0,43,47),fill=p['woodInk']);d.rectangle((6,2,41,45),fill=p['woodSide']);d.rectangle((11,7,36,47),fill=p['void']);d.rectangle((8,12,39,47),fill=p['void'])
   d.line((7,2,40,2),fill=p['woodLight']);d.line((5,13,5,45),fill=p['woodLight']);d.line((42,13,42,45),fill=p['woodLight']);d.rectangle((3,44,10,47),fill=p['woodInk']);d.rectangle((37,44,44,47),fill=p['woodInk'])
  elif name in ['dictionary','story','magazine']:book(1,1,22,19,name)
  elif name=='empty-stand':
   # A small supported reading mat remains when its book is at a reader's desk.
   d.rectangle((2,15,21,18),fill=p['woodSide']);d.line((3,16,20,16),fill=p['woodLight'])
  else:
   card(0,0,32,24)
   if name.startswith('list-'):book(5,4,21,16,name[5:])
   elif name in ['far','far-card']:
    d.rectangle((4,14,8,19),fill=p['clothBlue']);d.line((10,16,21,7),fill=p['woodInk']);d.line((16,7,21,7,21,12),fill=p['woodInk']);
    if name=='far':book(22,3,7,8)
    else:card(23,3,6,8)
   elif name in ['index','list','description']:
    for y in [5,10,15]:
     d.rectangle((4,y,6,y+2),fill=p['clothBlue']);d.line((10,y+1,26,y+1),fill=p['woodSide'])
    if name=='index':d.rectangle((21,17,29,20),fill=p['clothRed'])
   elif name in ['copy','volume','part']:
    book(4,5,14,15);book(17,4,12,16,'story')
    if name=='part':d.rectangle((18,4,20,18),fill=p['clothRed'])
   elif name in ['reader','author']:
    book(7,10,19,11,'story');d.rectangle((5,12,7,17),fill=p['woodSide']);d.rectangle((26,12,28,17),fill=p['woodSide'])
    if name=='author':d.line((19,3,13,15),fill=p['woodInk'],width=2);d.line((20,3,14,15),fill=p['woodLight'])
   elif name=='title':
    book(4,3,24,19);d.rectangle((11,7,23,11),fill=p['ringLight']);d.line((13,9,21,9),fill=p['woodSide'])
   elif name=='topic':
    for x,y in [(4,4),(18,4),(11,13)]:card(x,y,10,7)
    d.line((13,10,15,14,20,10),fill=p['clothBlue'])
   elif name=='number':
    d.line((7,6,10,4,10,18),fill=p['clothBlue'],width=2);d.line((18,5,24,5,24,10,18,18,25,18),fill=p['woodSide'],width=2)
   elif name=='sign':d.line((6,12,25,12),fill=p['clothBlue'],width=2);d.line((20,7,25,12,20,17),fill=p['clothBlue'],width=2)
   else:card(5,5,22,14);d.line((9,10,23,10),fill=p['woodSide']);d.rectangle((9,13,13,15),fill=p['clothBlue'])
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
