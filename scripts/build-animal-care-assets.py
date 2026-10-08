"""Native keeper stations and unchanged Kenmi frame cuts, no original animal redraws."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-animal-care-assets.py'

def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if meta.get('original')!=BUILDER and meta.get('builder')!=BUILDER:continue
  name=key.removeprefix('animal-care-')
  im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def box(bounds,colour,edge=None):d.rectangle(bounds,fill=p[colour],outline=p[edge] if edge else None)
  def paper(x=3,y=3,w=25,h=17):box((x,y,x+w,y+h),'clothWhite','woodInk')
  def jug(x,y):
   d.polygon([(x+2,y),(x+5,y),(x+5,y+2),(x+7,y+4),(x+7,y+8),(x+5,y+10),(x+1,y+10),(x,y+8),(x,y+4),(x+2,y+2)],fill=p['woodTop'],outline=p['woodInk'])
   d.line((x+2,y+4,x+2,y+8),fill=p['woodLight']);d.line((x+2,y+1,x+5,y+1),fill=p['waterDeep'])
  def kit(x,y):
   box((x,y+3,x+11,y+8),'woodSide','woodInk');box((x+3,y,x+8,y+3),'woodInk');box((x+4,y+1,x+7,y+2),'woodLight')
   d.line((x+1,y+4,x+10,y+4),fill=p['woodLight']);box((x+5,y+5,x+6,y+6),'clothYellow')
  def bench():
   box((0,14,79,29),'woodInk');box((1,15,78,25),'woodTop');d.line((2,16,77,16),fill=p['woodLight'])
   for yy in (20,24):d.line((2,yy,77,yy),fill=p['woodGrain'])
   box((3,29,7,44),'woodSide','woodInk');box((72,29,76,44),'woodSide','woodInk');box((7,37,72,40),'woodSide','woodInk')
  def keeper(x,y):
   box((x+4,y,x+9,y+4),'clothWhite','woodInk');box((x+5,y+5,x+8,y+7),'animalShade')
   d.polygon([(x+3,y+8),(x+10,y+8),(x+12,y+17),(x+1,y+17)],fill=p['clothGreen'],outline=p['woodInk'])
   d.line((x+1,y+8,x,y+16),fill=p['woodGrain']);d.line((x+5,y+17,x+4,y+19),fill=p['woodInk']);d.line((x+8,y+17,x+9,y+19),fill=p['woodInk'])
  def gate(x,y,repaired=False):
   box((x,y,x+19,y+2),'woodSide','woodInk');box((x,y+11,x+19,y+13),'woodSide','woodInk')
   for dx in (0,6,13,19):box((x+dx,y,x+dx+1,y+15),'woodTop','woodInk')
   if repaired:d.line((x+7,y+7,x+14,y+7),fill=p['clothBlack'],width=2)
   else:d.line((x+7,y+7,x+9,y+9),fill=p['clothBlack']);d.line((x+13,y+6,x+14,y+4),fill=p['clothBlack'])
  if meta.get('existing'):
   source=Image.open(ROOT/meta['existing']).convert('RGBA')
   for i,(x,y,w,h) in enumerate(meta['nativeCells']):
    cut=source.crop((x,y,x+w,y+h));assert cut.getbbox(),key
    if name in ('ghanam','baqara'):paper(1,2,29,26)
    im.alpha_composite(cut,(i*w,0))
  elif name.startswith('trough-'):
   full=name=='trough-full'
   for frame in range(3):
    x=frame*80
    d.polygon([(x+1,10),(x+11,4),(x+69,4),(x+79,10),(x+77,33),(x+4,33)],fill=p['channelInk'])
    d.polygon([(x+4,11),(x+13,7),(x+67,7),(x+76,11),(x+73,26),(x+7,26)],fill=p['channelStone'])
    d.polygon([(x+9,12),(x+15,9),(x+65,9),(x+71,12),(x+68,21),(x+12,21)],fill=p['waterDeep'] if full else p['channelShade'])
    bounds=(x+12,12,x+68,20) if full else (x+17,17,x+63,20)
    d.rectangle(bounds,fill=p['water'])
    for xx,yy in [(x+24+frame*3,15 if full else 19),(x+48-frame*3,18)]:d.line((xx,yy,xx+5,yy),fill=p['waterLight'])
    d.line((x+5,11,x+13,6,x+68,6,x+75,11),fill=p['channelEdge'],width=2)
    box((x+7,33,x+12,44),'woodSide','woodInk');box((x+67,33,x+72,44),'woodSide','woodInk')
  elif name.startswith('gate-'):
   for x in (1,59):box((x,2,x+3,46),'woodSide','woodInk')
   box((5,11,58,15),'woodSide','woodInk');box((5,32,58,36),'woodSide','woodInk')
   for x in (8,19,30,41,52):box((x,8,x+3,39),'woodTop','woodInk');d.line((x+1,10,x+1,37),fill=p['woodLight'])
   if name=='gate-repaired':box((27,23,39,25),'clothBlack','woodInk');d.point((34,24),fill=p['clothYellow'])
   else:d.line((27,23,31,26),fill=p['clothBlack'],width=2);d.line((36,24,39,21),fill=p['clothBlack'],width=2)
  elif name.startswith('water-store-'):
   bench();n=int(name.rsplit('-',1)[1])
   for i in range(n):jug(21+i*22,8)
   paper(54,1,20,10)
   for i in range(n):d.line((59+i*5,4,59+i*5,9),fill=p['woodInk'])
  elif name.startswith('tool-bench-'):
   bench();paper(53,1,21,10)
   if name.endswith('1'):kit(25,10)
   d.line((8,19,18,19),fill=p['woodInk']);box((9,17,13,19),'woodGrain')
  elif name.startswith('plan-'):
   bench();paper(5,0,68,24);jug(12,5);gate(45,4,name=='plan-done')
   if name in ('plan-water','plan-done'):d.line((8,21,12,23,19,18),fill=p['leaf'],width=2)
   if name=='plan-done':d.line((44,21,48,23,55,18),fill=p['leaf'],width=2)
  elif name=='grass-patch':
   d.polygon([(3,8),(42,1),(139,2),(185,9),(191,50),(185,113),(147,124),(29,127),(1,114),(0,39)],fill=p['pastureGrass'])
   for y in range(6,123,8):
    for x in range(5,185,11):
     dx=(x+y)%5
     d.line((x+dx,y,x+dx+2,y-2),fill=p['pastureGrassLight']);d.line((x+dx+3,y,x+dx+2,y-2),fill=p['pastureGrassShade'])
  elif name=='pasture-sign':
   box((13,11,18,45),'woodSide','woodInk');paper(1,2,29,23)
   for x in (7,16):d.line((x,18,x+3,12,x+6,18),fill=p['leaf'],width=2)
   box((8,45,24,47),'soil')
  elif name=='held-water':jug(0,0)
  elif name=='held-kit':kit(0,0)
  else:
   paper()
   if name in ('raai','riaya','araa','card-care'):keeper(9,3)
   elif name in ('maraa','ulahiz'):
    for x in (7,16):d.line((x,16,x+3,8,x+6,16),fill=p['leaf'],width=2)
    if name=='ulahiz':d.line((5,19,27,19),fill=p['woodInk'])
   elif name in ('uslih','muslah','card-repair'):gate(6,5,name!='uslih')
   elif name=='uballigh':
    keeper(6,3);box((19,5,27,11),'clothYellow','woodInk');d.line((19,11,17,14),fill=p['woodInk'])
   elif name=='family-person-place':
    keeper(4,3);d.line((20,17,23,9,27,17),fill=p['leaf'],width=2)
   elif name=='family-action-care':
    keeper(4,3);d.line((18,11,26,11),fill=p['woodInk']);box((20,5,27,8),'clothGreen','woodInk')
   elif name in ('family-repair-action','family-repair-result'):
    gate(5,5,name=='family-repair-result');d.line((27,7,29,9,27,11),fill=p['leaf'])
   elif name=='discovery-note':
    d.line((6,16,9,9,13,16),fill=p['leaf'],width=2);jug(19,7)
   else:raise ValueError(name)
  assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
  im.save(ROOT/'public/assets/opening'/f'{key}.png')

if __name__=='__main__':
 import json
 generate(json.loads((ROOT/'public/assets/opening/placements.json').read_text()))
