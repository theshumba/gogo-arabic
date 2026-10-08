"""Original native folio; its shared placement keeps it on Tahir's desk."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
def generate(data):
 p=data['palette'];out=ROOT/'public/assets/opening'
 for state in ['closed','open']:
  key='market-scholar-folio-'+state
  if key not in data['assets']:continue
  image=Image.new('RGBA',(32,24));d=ImageDraw.Draw(image)
  if state=='closed':
   d.rectangle((5,4,27,21),fill=p['woodInk']);d.rectangle((6,4,25,19),fill=p['clothBlue'],outline=p['woodLight']);d.line((8,5,8,18),fill=p['woodInk']);d.rectangle((24,11,29,14),fill=p['woodSide'],outline=p['woodInk'])
   for x in [13,17,21]:d.point((x,9),fill=p['clothWhite'])
  else:
   d.polygon([(1,4),(13,3),(16,5),(19,3),(30,4),(30,21),(19,20),(16,22),(13,20),(1,21)],fill=p['clothWhite'],outline=p['woodInk']);d.line((16,5,16,21),fill=p['woodSide'])
   # Two separate agreed deliveries, each with an amount and a confirmation.
   for start,count,colour in [(3,4,'clothGreen'),(19,2,'clothBlue')]:
    for i in range(count):d.point((start+i*2,7),fill=p['woodInk'])
    d.rectangle((start,10,start+9,11),fill=p[colour]);d.line((start+1,15,start+3,17,start+8,13),fill=p['leaf']);d.line((start,19,start+9,19),fill=p['woodSide'])
  image.save(out/(key+'.png'))
