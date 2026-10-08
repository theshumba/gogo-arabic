"""Original native pixel grids for the fictional shared Harvest plan and conserved portions."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-harvest-assets.py'

def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if meta.get('original')!=BUILDER:continue
  name=key.removeprefix('farm-harvest-')
  im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def box(b,c,e=None):d.rectangle(b,fill=p[c],outline=p[e] if e else None)
  def paper(x=2,y=2,w=27,h=18):box((x,y,x+w,y+h),'clothWhite','woodInk')
  def leaf(x,y,ready=True):
   d.line((x+3,y+2,x+3,y+10),fill=p['leaf'],width=2)
   d.polygon([(x,y+3),(x+3,y+5),(x+7,y+2),(x+5,y+8),(x+3,y+9)],fill=p['leafLight'],outline=p['leaf'])
   if ready:box((x+1,y+9,x+5,y+12),'clothYellow','woodInk')
  def portion(x,y):
   # One portion is one shallow slatted crate, identical wherever supported or held.
   box((x,y+4,x+15,y+11),'woodSide','woodInk');box((x+1,y+5,x+14,y+7),'woodTop');d.line((x+2,y+9,x+13,y+9),fill=p['woodGrain'])
   for xx,colour in [(2,'clothYellow'),(6,'leafLight'),(10,'clothRed')]:
    box((x+xx,y+1,x+xx+3,y+4),colour,'woodInk');d.point((x+xx+1,y),fill=p['leaf'])
  def person(x,y,colour='clothGreen'):
   box((x+3,y,x+8,y+3),'clothWhite','woodInk');box((x+4,y+4,x+7,y+6),'animalShade')
   d.polygon([(x+2,y+7),(x+9,y+7),(x+11,y+15),(x,y+15)],fill=p[colour],outline=p['woodInk'])
   for xx in (3,7):d.line((x+xx,y+15,x+xx,y+18),fill=p['woodInk'])
  def bench():
   box((0,15,79,29),'woodInk');box((1,16,78,25),'woodTop')
   for yy in (19,23):d.line((2,yy,77,yy),fill=p['woodGrain'])
   d.line((2,16,77,16),fill=p['woodLight'])
   for xx in (3,72):box((xx,29,xx+4,45),'woodSide','woodInk')
   box((7,37,71,40),'woodSide','woodInk')
  def tick(x,y):d.line((x,y+5,x+4,y+9,x+12,y),fill=p['leaf'],width=2)
  def arrow(x,y):d.line((x,y,x+7,y,x+4,y-3),fill=p['woodInk']);d.line((x+7,y,x+4,y+3),fill=p['woodInk'])
  def season(which,x=4,y=4):
   if which=='rabiSeason':
    leaf(x+4,y+2,False);d.line((x,y+14,x+21,y+14),fill=p['soil']);d.point((x+14,y+6),fill=p['clothRed']);box((x+15,y+5,x+17,y+7),'clothRed')
   elif which=='sayf':
    d.ellipse((x+6,y,x+14,y+8),fill=p['clothYellow'],outline=p['woodInk'])
    for line in [(x+10,y-2,x+10,y-1),(x+17,y+4,x+19,y+4),(x+2,y+4,x+4,y+4),(x+10,y+10,x+10,y+12)]:d.line(line,fill=p['clothYellow'])
   elif which=='shita':
    d.ellipse((x+2,y,x+20,y+7),fill=p['clothBlue'],outline=p['woodInk'])
    for xx in (5,11,17):d.line((x+xx,y+9,x+xx-2,y+14),fill=p['waterLight'])
   else:
    for xx,yy in [(3,3),(12,1),(17,9)]:d.polygon([(x+xx,y+yy),(x+xx+4,y+yy+2),(x+xx+1,y+yy+6),(x+xx-2,y+yy+3)],fill=p['clothRed'],outline=p['woodInk'])
  if name=='barn-front':
   d.polygon([(0,36),(63,0),(127,36)],fill=p['clothRed'],outline=p['woodInk'])
   for yy in (15,23,31):d.line((35 if yy==15 else 20 if yy==23 else 6,yy,91 if yy==15 else 107 if yy==23 else 120,yy),fill=p['woodGrain'])
   box((5,37,122,109),'woodTop','woodInk')
   for yy in range(42,108,8):d.line((6,yy,121,yy),fill=p['woodGrain'])
   for xx in (8,37,88,116):box((xx,37,xx+3,107),'woodSide','woodInk')
   box((64,80,79,109),'woodGrain','woodInk');box((65,81,78,85),'woodInk')
   for xx in (18,100):box((xx,54,xx+10,68),'clothWhite','woodInk');d.line((xx+5,55,xx+5,67),fill=p['woodSide'])
   box((0,109,127,111),'channelStone','woodInk')
  elif name in ('ready-stock-3','ready-stock-0','planted-row'):
   box((0,5,111,63),'soil','woodInk')
   for yy in (13,29,45):
    box((3,yy,108,yy+3),'furrow')
    for xx in range(9,106,16):
     if name!='ready-stock-0':leaf(xx,yy-8,name=='ready-stock-3')
     else:d.line((xx+1,yy-2,xx+5,yy-2),fill=p['woodLight'])
   # Three bounded ready sections, not three extra inventory portions on a second support.
   if name=='ready-stock-3':
    for xx in (37,74):d.line((xx,6,xx,61),fill=p['woodLight'])
  elif name.startswith(('field-counter-','barn-counter-','meal-counter-','reserve-','preparation-','serving-')):
   bench()
   if name.startswith('reserve-'):
    # Backboard and shelf rails make the supported reserve distinct from the counters.
    box((1,0,78,16),'woodSide','woodInk');box((4,2,75,10),'woodTop','woodInk')
    n=int(name[-1]);
   elif name.startswith(('field-counter-','barn-counter-','meal-counter-','serving-')):n=int(name[-1])
   else:n=2 if name not in ('preparation-empty',) else 0
   if name.startswith('serving') or name=='preparation-ready':
    for i in range(n):
     x=20+i*25;d.ellipse((x,13,x+17,22),fill=p['clothWhite'],outline=p['woodInk']);box((x+4,12,x+12,16),'clothYellow','woodInk');d.line((x+6,13,x+10,13),fill=p['leaf'])
   else:
    for i in range(n):portion(9+i*21,7)
   paper(59,0,17,10)
   for i in range(n):d.line((63+i*4,3,63+i*4,8),fill=p['woodInk'])
   if name=='preparation-working':tick(39,1)
   if name=='preparation-ready':tick(39,1);tick(21,1)
  elif name.startswith('plan-'):
   bench();paper(3,0,72,25)
   for i,c in enumerate(['clothGreen','clothBlue','clothRed']):
    person(7+i*23,2,c)
    if name!='plan-open':tick(14+i*23,15)
   if name=='plan-done':box((4,25,75,27),'leaf')
  elif name.startswith('held-produce-'):
   portion(0,0)
   # The bounded tally indicates two or three canonical portions within one hand-sized bundle.
   for i in range(int(name[-1])):d.point((4+i*3,8),fill=p['clothWhite'])
  elif name=='route-sign':
   box((13,15,18,45),'woodSide','woodInk');paper(1,1,29,23);season('sayf',3,3);arrow(20,18);box((8,45,24,47),'soil')
  else:
   paper()
   if name in ('hasad','before-gathering','card-gather'):leaf(4,3);portion(12,6)
   elif name in ('khutta','discovery-note'):
    for yy in (6,11,16):box((6,yy,8,yy+2),'clothGreen');d.line((12,yy+1,25,yy+1),fill=p['woodGrain'])
   elif name in ('fariq','taawun','usaaid','usharik','family-noun'):
    person(4,3);person(17,3,'clothBlue');d.line((13,13,18,13),fill=p['animalShade'])
    if name in ('taawun','usaaid','family-noun'):portion(9,8)
   elif name in ('ataawan','family-action'):person(3,3);portion(15,6);arrow(12,17)
   elif name=='taqsim':portion(3,4);arrow(20,9);box((23,12,28,18),'clothGreen','woodInk');box((16,14,21,18),'clothYellow','woodInk')
   elif name=='mawsim':
    for i,c in enumerate(['leafLight','clothYellow','clothRed','clothBlue']):box((5+i*6,6,9+i*6,16),c,'woodInk')
   elif name in ('sayf','shita','rabiSeason','kharif'):season(name)
   elif name in ('antahi','after-gathering'):tick(7,6);d.line((5,19,25,19),fill=p['woodGrain'])
   elif name=='card-carry':person(5,3,'clothBlue');portion(13,8)
   elif name=='card-prepare':box((5,12,25,16),'woodTop','woodInk');d.ellipse((10,6,21,13),fill=p['clothWhite'],outline=p['woodInk'])
   elif name.startswith('folio-'):
    box((5,3,26,20),'woodSide','woodInk');box((7,4,24,18),'clothWhite','woodInk')
    if name=='folio-page':leaf(13,5,False);tick(8,9)
   else:raise AssertionError('Missing Harvest native grid: '+name)
  assert im.getbbox(),key
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
