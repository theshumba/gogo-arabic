#!/usr/bin/env python3
"""Private original Samarkand native composition. Never writes production or owner files."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/samarkand'
DATA=json.loads((OUT/'source.json').read_text())
ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def front(d,w,h,kind):
 d.rectangle((2,20,w-3,h-1),fill=P['ledgeTop'],outline=edge)
 d.polygon([(0,20),(w//2,4),(w-1,20)],fill=P['clothBlue'],outline=ink)
 d.rectangle((30,h-28,46,h-1),fill=ink)
 for x in [7,w-20]:
  d.rectangle((x,34,x+12,51),fill=paper,outline=ink)
  for y in [38,43,48]:d.line((x+2,y,x+10,y),fill=P['clothBlue'])
 d.rectangle((20,14,w-20,21),fill=paper,outline=ink)
 if kind=='workshop':d.line((25,18,w-25,18),fill=ink)
 elif kind=='record':
  for x in [25,31,37]:d.rectangle((x,16,x+3,19),fill=P['clothGreen'])
 else:d.rectangle((25,16,35,20),fill=P['clothYellow'])
def marker(d,kind):
 d.rectangle((2,3,29,21),fill=P['woodLight'],outline=ink)
 d.line((6,13,25,13),fill=ink)
 for x in [7,16,24]:d.line((x,10,x,16),fill=P['woodTop'])
 if kind=='covered':
  d.rectangle((4,7,27,18),fill=P['clothBlue'],outline=ink)
  for x in [6,11,16,21]:d.line((x,8,x+3,17),fill=P['clothWhite'])
 else:
  x={'left':7,'right':24,'centre':16}[kind]
  d.polygon([(x-3,5),(x+3,5),(x,10)],fill=P['clothGreen'],outline=ink)
def note(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 if kind in ['left','right','centre','covered']:
  for x in [6,16,25]:d.line((x,9,x,13),fill=ink)
  if kind=='covered':d.rectangle((5,7,26,15),fill=P['clothBlue'],outline=ink)
  else:
   x={'left':6,'right':25,'centre':16}[kind];d.rectangle((x-1,5,x+1,8),fill=P['clothGreen'])
 elif kind in ['draft','qualified','hypothesis','conclusion']:
  d.line((15,4,15,20),fill=ink)
  for y in [7,11,15]:d.line((4,y,12,y),fill=P['woodTop'])
  for y in [7,13]:d.line((18,y,27,y),fill=P['clothBlue'])
  if kind in ['qualified','hypothesis']:d.rectangle((20,17,25,19),fill=P['clothYellow'])
  else:d.line((17,17,27,17),fill=ink)
 else:
  for y in [7,11,15]:d.line((5,y,26,y),fill=P['woodTop'])
  if kind=='register':
   for x,c in [(6,P['clothGreen']),(15,P['clothGreen']),(24,P['clothBlue'])]:d.rectangle((x,17,x+2,19),fill=c)
  if kind=='found':d.rectangle((2,16,9,21),fill=P['clothYellow'],outline=ink)
  if kind=='hidden':d.polygon([(25,3),(29,3),(29,7)],fill=P['woodLight'],outline=ink)
for kind,w,h in [('workshop',80,80),('record',64,80),('house',64,96)]:save('samarkand-'+kind+'-front',w,h,lambda d,w=w,h=h,k=kind:front(d,w,h,k))
for k in ['left','right','centre','covered']:save('samarkand-marker-'+k,32,24,lambda d,k=k:marker(d,k))
for k in ['empty','left','right','centre','covered']:save('samarkand-record-'+k,32,24,lambda d,k=k:note(d,k))
for name,k in [('draft-note','draft'),('qualified-note','qualified'),('register-note','register'),('repeat-note','repeat'),('report-note','report'),('question-hidden','hidden'),('question-found','found')]:save('samarkand-'+name,32,24,lambda d,k=k:note(d,k))
def bench(d):
 d.rectangle((2,12,45,22),fill=P['woodLight'],outline=ink)
 for x in [6,37]:d.rectangle((x,22,x+4,31),fill=P['woodTop'],outline=ink)
 d.rectangle((2,5,45,11),fill=P['woodTop'],outline=ink)
def board(d):
 d.rectangle((2,2,61,45),fill=P['woodTop'],outline=ink)
 for x,k in [(4,'left'),(23,'centre'),(42,'covered')]:
  d.rectangle((x,7,x+16,32),fill=paper,outline=ink)
  d.rectangle((x+3,13,x+13,18),fill=P['clothBlue']if k=='covered' else P['clothGreen'])
 d.line((8,38,55,38),fill=P['clothYellow'])
def rack(d):
 d.rectangle((2,2,45,46),fill=P['woodTop'],outline=ink)
 for y in [8,24]:
  for x in [7,26]:
   d.rectangle((x,y,x+12,y+12),fill=paper,outline=ink)
   d.line((x+2,y+6,x+10,y+6),fill=P['clothBlue'])
def roof(d):
 d.rectangle((0,0,319,191),fill=P['path'])
 for y in range(0,192,16):
  d.line((0,y,319,y),fill=P['pathEdge'])
  for x in range((y//16%2)*8,320,16):d.line((x,y,x,y+15),fill=P['pathEdge'])
 # Decorative native paving only, no celestial chart or scientific scale.
save('samarkand-rest-bench-art',48,32,bench);save('samarkand-results-board',64,48,board);save('samarkand-model-rack',48,48,rack);save('samarkand-roof-ground',320,192,roof)
save('samarkand-word-fardiya',32,24,lambda d:note(d,'hypothesis'));save('samarkand-word-istintaj',32,24,lambda d:note(d,'conclusion'))
def image(asset):
    path = OWN / (asset + '.png')
    return Image.open(path if path.exists() else ART / (asset + '.png')).convert('RGBA')

def ground(m):
    result = Image.new('RGBA', (m['width'] * 16, m['height'] * 16), P['sand'])
    draw = ImageDraw.Draw(result)
    floor = image('floor-wood')
    sand = image('sand')
    for y, row in enumerate(m['ground']):
        for x, c in enumerate(row):
            if m['interior']:
                tile = floor.crop(((x % 2) * 16, (y % 2) * 16, (x % 2 + 1) * 16, (y % 2 + 1) * 16)) if floor.width == 32 else floor
                result.alpha_composite(tile, (x * 16, y * 16))
                if c == '#':
                    draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=ink)
            elif c == '=':
                draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=P['path'])
                offset = (y % 2) * 8
                draw.line((x * 16, y * 16 + 15, x * 16 + 15, y * 16 + 15), fill=P['pathEdge'])
                draw.line((x * 16 + offset, y * 16, x * 16 + offset, y * 16 + 14), fill=P['pathEdge'])
            elif c == 'B':
                draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=P['sandDetail'])
            else:
                result.alpha_composite(sand, (x * 16, y * 16))
    return result

things = {'screens': {}}
people = image('people')
for view in DATA['views']:
    for mid, m in view['maps'].items():
        result = ground(m)
        sprites = list(m['sprites'])
        for p in m['people']:
            # Reuse existing art in the private study without rewriting the production cast sheet.
            row = DATA['originalRows'][p['id']]
            direction = (p['frame'] % 16) // 4
            actor = people.crop((direction * 64, row * 24, direction * 64 + 16, row * 24 + 24))
            sprites.append({**p, '_image': actor, 'x': p['xPx'], 'y': p['yPx'], 'objectId': p['id']})
        for s in sorted(sprites, key=lambda p: p['depth']):
            piece = s['_image'] if '_image' in s else image(s['asset'])
            if '_image' not in s and s.get('frames', 1) > 1:
                piece = piece.crop((0, 0, s['width'], s['height']))
            result.alpha_composite(piece, (round(s['x']), round(s['y'])))
        center = {'samarkandcourt': (24,20),'samarkandworkshop': (16,12),'samarkandrecord': (18,11),'samarkandroof': (19,13),'samarkandhouse': (16,13)}[mid]
        for label, (w, h), zoom in [('phone', (22, 16), 2), ('laptop', (30, 19), 3), ('full', (m['width'], m['height']), 1)]:
            x = min(max(0, center[0] - w // 2), m['width'] - w)
            y = min(max(0, center[1] - h // 2), m['height'] - h)
            if label == 'full': x = y = 0
            crop = result.crop((x * 16, y * 16, (x + w) * 16, (y + h) * 16))
            crop = crop.resize((crop.width * zoom, crop.height * zoom), Image.Resampling.NEAREST)
            name = f"{mid}-{view['phase']}-{label}.png"
            crop.save(PNG / name)
            things['screens'][name] = {'label': m['name'] + ', source fixture ' + view['phase'], 'squarePx': 16, 'zoom': zoom, 'camera': [x * 16, y * 16], 'things': [{'name': o['id'], 'kind': o['kind'], 'x': o['x'], 'y': o['y'], 'w': o.get('w', 1), 'h': o.get('h', 1), 'note': o.get('activity', '')} for o in DATA['spaces'][mid]['objects']] + [{'name': p['id'], 'kind': 'person', 'x': p['x'], 'y': p['y'], 'w': 1, 'h': 1, 'note': 'existing original faceless art stand-in'} for p in m['people']]}

(OUT / 'things.json').write_text(json.dumps(things, indent=2))
evidence = {'sourceOnly': True, 'registered': False, 'releaseReady': False, 'maps': 5, 'states': 4, 'views': len(things['screens']), 'originalArtEntries': len(DATA['art']), 'generatedArt': {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in OWN.glob('*.png')}, 'peopleSheetBefore': DATA['hashes']['public/assets/opening/people.png'], 'peopleSheetAfter': hashlib.sha256((ART / 'people.png').read_bytes()).hexdigest(), 'humanReview': 'pending', 'normalBrowserJourneys': 0, 'demoBrowserJourneys': 0, 'nativeAudio': 'native-human-not-recorded; private-generated-placeholder-only'}
(OUT / 'construction.json').write_text(json.dumps(evidence, indent=2))
print(json.dumps({'maps': 5, 'views': evidence['views'], 'originalArtEntries': evidence['originalArtEntries'], 'sourceOnly': True}))
