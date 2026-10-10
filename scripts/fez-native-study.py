#!/usr/bin/env python3
"""Private original Fez native composition. Never writes production or owner files."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/fez'
DATA=json.loads((OUT/'source.json').read_text())
ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def front(d,w,h,kind):
 d.rectangle((2,20,w-3,h-1),fill=P['ledgeTop'],outline=edge)
 d.rectangle((0,18,w-1,24),fill=P['woodLight'],outline=ink)
 d.rectangle((30,h-28,46,h-1),fill=ink)
 for x in [7,w-20]:
  d.rectangle((x,34,x+12,51),fill=P['woodTop'],outline=ink)
  for y in [38,43,48]:d.line((x+2,y,x+10,y),fill=P['woodLight'])
 d.rectangle((20,4,w-20,15),fill=paper,outline=ink)
 if kind=='store':
  for x in [25,34]:d.rectangle((x,6,x+5,12),fill=P['clothBlue'],outline=ink)
 elif kind=='workshop':
  for x in [25,30,35]:d.line((x,6,x+4,13),fill=P['clothGreen'],width=2)
 else:
  for x in [25,34,43]:d.rectangle((x,7,x+3,10),fill=P['clothYellow'])
def braid(d,kind):
 if kind=='empty':d.line((2,20,29,20),fill=ink);return
 colors=[P['clothBlue'],paper,P['clothBlue']]if kind.endswith('a')else[P['clothYellow'],paper,P['clothYellow']]
 if kind=='prepared':
  for i,color in enumerate([P['clothBlue'],paper,P['clothYellow']]):d.rectangle((5+i*8,3,8+i*8,20),fill=color,outline=ink)
  return
 for i,color in enumerate(colors):
  points=[(8+i*5,2),(18-i*4,7),(8+i*5,12),(18-i*4,17),(8+i*5,21)]
  d.line(points,fill=ink,width=4);d.line(points,fill=color,width=2)
 if kind.startswith('finished'):
  d.rectangle((5,1,24,3),fill=P['woodLight'],outline=ink);d.rectangle((5,20,24,22),fill=P['woodLight'],outline=ink)
def note(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 for y in [7,11,15]:d.line((5,y,26,y),fill=P['woodTop'])
 if kind in ['kept','sequence','pause']:
  d.line((16,4,16,20),fill=ink)
  for x in [5,20]:d.rectangle((x,16,x+4,19),fill=P['clothBlue']if x==5 else P['clothYellow'])
  d.rectangle((12,16,13,19),fill=P['clothGreen'])
 if kind=='found':d.rectangle((2,16,9,21),fill=P['clothYellow'],outline=ink)
 if kind=='hidden':d.polygon([(25,3),(29,3),(29,7)],fill=P['woodLight'],outline=ink)
def stock(d,kind):
 d.rectangle((1,2,30,21),fill=paper,outline=ink)
 for i in range(6):
  x=4+(i%3)*8;y=5+(i//3)*8
  d.rectangle((x,y,x+4,y+4),fill=P['clothBlue']if i<3 else P['clothYellow'],outline=ink)
  if kind=='used':d.line((x,y,x+4,y+4),fill=P['woodTop'])
 if kind=='prepared':d.line((1,12,30,12),fill=P['clothGreen'])
for kind,w,h in [('store',64,80),('workshop',80,80),('school',64,96)]:save('fez-'+kind+'-front',w,h,lambda d,w=w,h=h,k=kind:front(d,w,h,k))
for k in ['full','prepared','used']:save('fez-stock-'+k,32,24,lambda d,k=k:stock(d,k))
for k in ['empty','prepared','a','b','finished-a','finished-b']:save('fez-braid-'+k,32,24,lambda d,k=k:braid(d,k))
for name,k in [('proposal-note','proposal'),('agreement-kept','kept'),('sequence-note','sequence'),('finished-note','finished'),('question-hidden','hidden'),('question-found','found')]:save('fez-'+name,32,24,lambda d,k=k:note(d,k))
def bench(d):
 d.rectangle((2,12,45,22),fill=P['woodLight'],outline=ink)
 for x in [6,37]:d.rectangle((x,22,x+4,31),fill=P['woodTop'],outline=ink)
 d.rectangle((2,5,45,11),fill=P['woodTop'],outline=ink)
def board(d):
 d.rectangle((2,2,61,45),fill=P['woodTop'],outline=ink)
 for x in [6,34]:
  d.rectangle((x,7,x+23,39),fill=paper,outline=ink)
  for y in [13,20,27,34]:d.line((x+4,y,x+19,y),fill=P['clothGreen']if x==34 else P['woodTop'])
def rack(d):
 d.rectangle((2,2,45,46),fill=P['woodTop'],outline=ink)
 for y in [8,20,32]:
  for x in [7,20,33]:d.rectangle((x,y,x+8,y+9),fill=P['clothBlue']if x<20 else P['clothYellow'],outline=ink)
def garden(d):
 d.rectangle((0,0,319,191),fill=P['pastureGrass'])
 for y in range(3,192,16):
  for x in range(3,320,16):d.line((x,y,x+2,y+3),fill=P['pastureGrassShade'])
 for x,y in [(8,8),(290,8),(8,170),(290,170)]:
  d.rectangle((x-2,y-2,x+12,y+12),fill=P['woodTop'],outline=ink)
  for dx,dy in [(0,0),(7,0),(3,5)]:d.ellipse((x+dx,y+dy,x+dx+5,y+dy+5),fill=P['orchardLeafMid'],outline=P['orchardLeafDeep'])
save('fez-rest-bench-art',48,32,bench);save('fez-sequence-board',64,48,board);save('fez-material-rack',48,48,rack);save('fez-garden-ground',320,192,garden)
save('fez-word-dafira',32,24,lambda d:braid(d,'finished-a'));save('fez-word-istiraha',32,24,lambda d:note(d,'pause'))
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
        center = {'fezcourt': (23,18),'fezstore': (15,13),'fezworkshop': (16,14),'fezschool': (15,13),'fezgarden': (20,17)}[mid]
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
