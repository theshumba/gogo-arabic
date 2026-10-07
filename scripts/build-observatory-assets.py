"""Original native recorded-view displays, supported diagrams and roof parapets."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]

def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if not key.startswith('observatory-'):continue
  im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im);name=key[12:]
  def star(x,y):
   d.line((x-3,y,x+3,y),fill=p['moonLight']);d.line((x,y-3,x,y+3),fill=p['moonLight']);d.point((x-1,y-1),fill=p['ringGold']);d.point((x+1,y+1),fill=p['ringGold'])
  def lamp(x,y):
   d.line((x+5,y-8,x+5,y-4,x,y-4,x,y-1),fill=p['woodInk']);d.rectangle((x-3,y,x+3,y+7),fill=p['woodInk']);d.rectangle((x-2,y+1,x+2,y+5),fill=p['ringGold']);d.point((x,y+2),fill=p['moonLight'])
  def cloud(x,y):
   d.ellipse((x-8,y-3,x+2,y+5),fill=p['clothWhite']);d.ellipse((x-3,y-7,x+7,y+5),fill=p['clothWhite']);d.ellipse((x+2,y-2,x+12,y+5),fill=p['clothWhite']);d.line((x-6,y+5,x+10,y+5),fill=p['woodLight'])
  def card():
   d.rectangle((0,0,31,23),fill=p['woodInk']);d.rectangle((1,1,30,22),fill=p['ringLight'])
  def view(kind,x,y,w,h):
   d.rectangle((x,y,x+w-1,y+h-1),fill=p['nightSky']);d.rectangle((x,y+h-4,x+w-1,y+h-1),fill=p['woodSide'])
   if kind=='star':star(x+w//2,y+h//2-1)
   if kind=='cloud':cloud(x+w//2-2,y+h//2)
   if kind=='lamp':lamp(x+w//2,y+h//2)
  if name=='stair-flight':
   d.rectangle((0,0,63,63),fill=p['woodInk'])
   for y in range(0,64,8):
    d.rectangle((3,y,60,y+4),fill=p['channelStone']);d.line((3,y,60,y),fill=p['channelRim']);d.rectangle((3,y+5,60,y+7),fill=p['channelShade'])
  elif name=='parapet':
   d.rectangle((0,5,31,23),fill=p['channelShade']);d.rectangle((0,2,31,18),fill=p['channelStone']);d.rectangle((0,1,31,5),fill=p['channelRim']);d.line((0,6,31,6),fill=p['channelEdge']);d.line((0,12,31,12),fill=p['channelShade']);d.line((15,6,15,12),fill=p['channelShade']);d.line((7,13,7,18),fill=p['channelShade']);d.line((25,13,25,18),fill=p['channelShade'])
  elif name.startswith('display'):
   d.ellipse((1,34,94,63),fill=p['woodInk']);d.ellipse((1,25,94,56),fill=p['channelStone']);d.ellipse((3,19,92,49),fill=p['channelRim']);d.ellipse((7,20,88,44),fill=p['nightSky']);d.ellipse((15,23,80,41),outline=p['ringGold']);d.line((46,24,46,40),fill=p['ringGold']);d.line((18,32,78,32),fill=p['ringGold'])
   if name.endswith('ready'):
    for x,kind in [(9,'star'),(35,'cloud'),(61,'lamp')]:
     d.rectangle((x,3,x+24,28),fill=p['woodInk']);view(kind,x+2,5,21,21)
   else:star(47,31)
  elif name.startswith('frame') or name.startswith('view-'):
   for x in [8,53]:d.rectangle((x,25,x+2,47),fill=p['woodInk']);d.line((x+1,28,x+1,46),fill=p['woodLight'])
   d.rectangle((0,0,63,37),fill=p['woodInk']);d.rectangle((2,2,61,35),fill=p['woodTop'])
   if name=='frame-covered':
    d.rectangle((4,4,59,33),fill=p['clothBlue']);d.line((5,5,58,32),fill=p['woodLight']);d.line((5,32,58,5),fill=p['woodLight'])
   elif name.startswith('view-'):view(name[5:],5,5,54,27)
   else:
    d.rectangle((5,5,58,32),fill=p['ringLight']);d.ellipse((14,8,37,29),outline=p['clothBlue'],width=2);d.ellipse((26 if name=='frame-open' else 17,11,43 if name=='frame-open' else 34,26),outline=p['woodInk'],width=2);d.line((25,6,25,31),fill=p['clothGreen']);d.line((7,19,56,19),fill=p['clothGreen'])
  else:
   card()
   if name in ['star','sky','night','day','morning','evening','dark','personal-sky']:
    d.rectangle((3,3,28,20),fill=p['nightSky'] if name in ['star','night','dark','evening'] else p['clothBlue']);d.rectangle((3,18,28,20),fill=p['woodSide'])
    if name in ['star','night','sky','personal-sky']:star(16,10)
    if name in ['day','morning','evening']:d.ellipse((12,13 if name in ['morning','evening'] else 5,21,22 if name in ['morning','evening'] else 14),fill=p['ringGold']);d.rectangle((3,19,28,21),fill=p['woodSide'])
   elif name in ['lamp','light']:lamp(15,9)
   elif name in ['roof','observatory']:
    d.rectangle((5,9,26,20),fill=p['channelStone']);d.rectangle((3,7,28,10),fill=p['channelRim']);d.rectangle((13,14,18,21),fill=p['woodInk']);star(17,5)
   elif name=='stairs':
    for i in range(4):d.rectangle((5+i*5,16-i*4,9+i*5,20),fill=p['channelStone']);d.line((5+i*5,16-i*4,9+i*5,16-i*4),fill=p['channelRim'])
   elif name.startswith('record-'):view(name[7:],4,3,24,16);d.line((5,21,26,21),fill=p['clothGreen'])
   elif name in ['question','answer']:
    d.rectangle((5,5,26,17),fill=p['clothWhite'],outline=p['woodInk']);d.line((10,17,8,20,15,17),fill=p['woodInk']);d.line((9,9,22,9),fill=p['clothBlue']);d.line((9,13,18,13),fill=p['clothGreen'] if name=='answer' else p['clothRed'])
   else:
    d.rectangle((4,3,27,20),fill=p['clothWhite'],outline=p['woodInk']);d.rectangle((6,5,25,17),fill=p['nightSky']);star(15,11);d.line((7,18,23,18),fill=p['woodLight'])
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
