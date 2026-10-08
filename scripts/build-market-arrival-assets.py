"""Original native parcels, supported sorting lanes, racks and a balance bench."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
def generate(data):
 p=data['palette']
 for key,meta in data['assets'].items():
  if meta.get('original')!='scripts/build-market-arrival-assets.py':continue
  name=key[7:];im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
  def parcel(x,y,blue=False):
   d.rectangle((x,y,x+10,y+8),fill=p['woodSide'],outline=p['woodInk']);d.line((x+1,y+1,x+9,y+1),fill=p['woodLight']);d.line((x+5,y+1,x+5,y+7),fill=p['clothWhite']);d.rectangle((x+7,y+3,x+9,y+5),fill=p['clothBlue'] if blue else p['clothRed'])
  def paper(x,y,w=28,h=20):
   d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk']);d.rectangle((x+1,y+1,x+w-2,y+h-2),fill=p['clothWhite'])
  def bench(w):
   for x in [5,w-8]:d.rectangle((x,29,x+2,46),fill=p['woodInk']);d.line((x+1,32,x+1,44),fill=p['woodLight'])
   d.rectangle((0,10,w-1,32),fill=p['woodInk']);d.rectangle((2,12,w-3,29),fill=p['woodTop']);d.line((3,30,w-4,30),fill=p['woodLight'])
  def person(x,y,colour):
   d.rectangle((x+2,y,x+7,y+5),fill=p['dateSkin']);d.rectangle((x+1,y-1,x+8,y+1),fill=p['clothWhite']);d.rectangle((x,y+6,x+9,y+15),fill=p[colour]);d.rectangle((x+1,y+16,x+3,y+18),fill=p['woodInk']);d.rectangle((x+6,y+16,x+8,y+18),fill=p['woodInk'])
  def scale(x,y,loaded=False,balanced=False):
   d.rectangle((x+17,y+2,x+19,y+22),fill=p['woodInk']);d.line((x+4,y+25,x+31,y+25),fill=p['woodInk'],width=2)
   left=y+5 if loaded and not balanced else y+2;right=y-1 if loaded and not balanced else y+2
   d.line((x+1,left,x+35,right),fill=p['ringGold'],width=2)
   for xx,yy in [(x+5,left),(x+31,right)]:
    d.line((xx,yy,xx-5,yy+13),fill=p['woodInk']);d.line((xx,yy,xx+5,yy+13),fill=p['woodInk']);d.line((xx-6,yy+14,xx+6,yy+14),fill=p['ringGold'],width=2)
   if loaded:parcel(x,y+8,True)
   if balanced:
    for xx in [x+26,x+31]:d.rectangle((xx,y+10,xx+3,y+15),fill=p['channelRim'],outline=p['woodInk'])
  if name.startswith('sort-'):
   bench(80);d.line((39,12,39,29),fill=p['woodInk']);d.rectangle((3,33,34,35),fill=p['clothRed']);d.rectangle((44,33,75,35),fill=p['clothBlue'])
   if name=='sort-mixed':
    for i in range(8):parcel(5+(i%4)*17,13+(i//4)*9,i%2==0)
   elif name!='sort-dispatched':
    for i in range(3):parcel(4+(i%3)*11,17,False)
    for i in range(5):parcel(43+(i%3)*11,13+(i//3)*10,True)
    if name=='sort-ready':
     d.line((5,37,8,40,13,35),fill=p['clothGreen']);d.line((45,37,48,40,53,35),fill=p['clothGreen'])
   else:
    for x in [8,47]:paper(x,14,24,13);d.line((x+5,21,x+9,25,x+19,17),fill=p['clothGreen'])
  elif name.startswith('scales-'):
   bench(80);scale(22,1,name!='scales-empty',name=='scales-balanced')
  elif name.startswith('rack-'):
   d.rectangle((1,8,62,43),fill=p['woodSide'],outline=p['woodInk'])
   for y in [9,25,41]:d.rectangle((2,y,61,y+2),fill=p['woodTop'])
   for x in [3,58]:d.rectangle((x,5,x+2,47),fill=p['woodInk'])
   count=3 if name=='rack-three' else 5 if name=='rack-five' else 0
   for i in range(count):parcel(8+(i%4)*12,14+(i//4)*16,name=='rack-five')
  else:
   if name in ['parcel','delivery']:parcel(10,8,name=='delivery')
   elif name=='scales':scale(-2,-4)
   elif name=='weight':
    for x in [8,18]:d.rectangle((x,9,x+7,20),fill=p['channelRim'],outline=p['woodInk']);d.rectangle((x+2,6,x+5,8),fill=p['woodInk'])
   elif name in ['trader','customer','recipient']:person(10,3,'clothBlue' if name=='trader' else 'clothGreen' if name=='customer' else 'clothRed')
   elif name=='warehouse':
    d.rectangle((2,7,29,22),fill=p['channelRim'],outline=p['woodInk']);d.polygon([(1,7),(7,2),(25,2),(31,7)],fill=p['woodSide']);d.rectangle((11,11,20,22),fill=p['woodInk']);parcel(3,13)
   else:
    paper(1,2,30,21)
    if name in ['order-usama','order-kamal']:
     blue=name=='order-kamal';d.rectangle((4,5,9,10),fill=p['clothBlue'] if blue else p['clothRed'])
     for i in range(5 if blue else 3):d.rectangle((12+(i%3)*5,6+(i//3)*5,14+(i%3)*5,8+(i//3)*5),fill=p['woodInk'])
     d.line((6,17,24,17),fill=p['woodLight'])
    elif name=='receipt-ready':d.line((8,12,13,17,24,7),fill=p['clothGreen'],width=2)
    elif name=='route-note':parcel(3,6);d.line((16,12,27,12),fill=p['woodInk']);d.line((24,9,27,12,24,15),fill=p['woodInk'])
    elif name.startswith('mark-'):d.rectangle((10,6,22,17),fill=p['clothBlue'] if name=='mark-blue' else p['clothRed']);d.rectangle((13,9,19,14),fill=p['clothWhite'])
    elif name=='how-many':
     d.line((12,6,20,6,23,9,23,11,17,14,17,16),fill=p['woodInk'],width=2);d.rectangle((16,19,18,20),fill=p['woodInk'])
    else:
     for y in [7,12,17]:d.line((6,y,24 if y!=17 else 18,y),fill=p['woodLight'])
  im.save(ROOT/'public/assets/opening'/f'{key}.png')
