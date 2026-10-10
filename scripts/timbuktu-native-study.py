#!/usr/bin/env python3
"""Private original Timbuktu native composition. Never writes production or owner files."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/timbuktu'
DATA=json.loads((OUT/'source.json').read_text())
ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def front(d,w,h,kind):
 d.rectangle((2,22,w-3,h-1),fill=P['ledgeTop'],outline=edge)
 d.rectangle((0,20,w-1,26),fill=P['woodLight'],outline=ink)
 # Uneven-height roof fingers and shutters, original fictional neighbourhood design.
 for x in range(4,w-5,12):d.rectangle((x,12+(x%3)*2,x+5,23),fill=P['ledgeTop'],outline=edge)
 d.rectangle((30,h-28,46,h-1),fill=ink);d.rectangle((29,h-31,47,h-27),fill=P['woodTop'],outline=ink)
 for x in [8,w-19]:
  d.rectangle((x,36,x+11,53),fill=P['woodTop'],outline=ink)
  for y in [40,44,48]:d.line((x+2,y,x+9,y),fill=P['woodLight'])
 if kind=='reading':
  d.rectangle((17,4,w-17,14),fill=P['woodTop'],outline=ink)
  for x in [23,35,47]:d.rectangle((x,6,x+7,12),fill=paper,outline=ink)
 elif kind=='store':
  for x in [22,35,48]:d.rectangle((x,5,x+8,16),fill=P['clothGreen'],outline=ink)
 elif kind=='copy':
  d.polygon([(22,6),(31,4),(31,15),(22,17)],fill=paper,outline=ink)
  d.polygon([(32,4),(42,6),(42,17),(32,15)],fill=paper,outline=ink)
 else:d.rectangle((22,4,43,15),fill=P['clothBlue'],outline=ink)
def seats(d,state):
 for i,x in enumerate([3,24,45]):
  d.rectangle((x,8,x+15,26),fill=P['woodTop'],outline=ink)
  d.rectangle((x+2,12,x+13,22),fill=P['clothGreen'] if state=='reserved' else P['clothBlue'] if state=='used' else P['clothYellow'],outline=ink)
  for xx in [x+2,x+11]:d.rectangle((xx,27,xx+3,43),fill=P['woodTop'],outline=ink)
  if state=='used':d.line((x+4,16,x+10,20),fill=paper,width=2)
def note(d,kind):
 if kind=='open':
  d.polygon([(1,4),(14,2),(14,21),(1,22)],fill=paper,outline=ink)
  d.polygon([(16,2),(30,4),(30,22),(16,21)],fill=paper,outline=ink)
 elif kind=='closed':d.rectangle((3,4,28,20),fill=P['clothBlue'],outline=ink);d.line((7,4,7,20),fill=paper)
 else:
  d.rectangle((2,3,29,21),fill=paper,outline=ink)
  for y in [7,11,15]:d.line((5,y,25,y),fill=P['woodTop'])
  if kind=='paired':
   d.line((17,4,17,20),fill=ink)
   for y in [7,11,15]:d.line((20,y,26,y),fill=P['clothGreen'])
   d.line((5,18,12,18),fill=P['clothYellow'])
  elif kind=='earlier':d.line((5,18,13,18),fill=P['clothYellow'],width=2)
  elif kind=='hidden':d.polygon([(25,3),(29,3),(29,7)],fill=P['woodLight'],outline=ink)
  elif kind=='guest':d.rectangle((22,16,26,19),fill=P['clothBlue'])
  elif kind=='store':d.rectangle((5,16,9,19),fill=P['clothGreen'])
  elif kind=='found':d.rectangle((2,16,9,21),fill=P['clothYellow'],outline=ink)
  elif kind.startswith('turn'):
   for i in range(int(kind[-1])):d.ellipse((4+i*8,16,8+i*8,20),fill=P['clothGreen'],outline=ink)
for name,w,h,k in [('copy',64,80,'copy'),('store',80,80,'store'),('lodge',64,80,'lodge'),('reading',80,96,'reading')]:save('timbuktu-'+name+'-front',w,h,lambda d,w=w,h=h,k=k:front(d,w,h,k))
for state in ['three','reserved','used']:save('timbuktu-'+state+'-seats',64,48,lambda d,state=state:seats(d,state))
for name,k in [('folio-closed','closed'),('folio-open','open'),('store-note','store'),('guest-note','guest'),('earlier-note','earlier'),('paired-note','paired'),('margin-hidden','hidden'),('margin-found','found'),('turn-first','turn1'),('turn-second','turn2'),('turn-third','turn3')]:save('timbuktu-'+name,32,24,lambda d,k=k:note(d,k))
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
        center = {
            'timbuktucourt': (23, 18), 'timbuktucopyroom': (13, 13), 'timbuktubookstore': (17, 13),
            'timbuktulodge': (21, 12), 'timbuktureadinghouse': (17, 14),
        }[mid]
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
evidence = {'sourceOnly': True, 'registered': False, 'releaseReady': False, 'maps': 5, 'states': 4, 'views': len(things['screens']), 'originalArtEntries': len(DATA['art']), 'generatedArt': {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in OWN.glob('*.png')}, 'peopleSheetBefore': DATA['hashes']['public/assets/opening/people.png'], 'peopleSheetAfter': hashlib.sha256((ART / 'people.png').read_bytes()).hexdigest(), 'humanReview': 'pending', 'normalBrowserJourneys': 0, 'demoBrowserJourneys': 0, 'nativeAudio': 'not-recorded'}
(OUT / 'construction.json').write_text(json.dumps(evidence, indent=2))
print(json.dumps({'maps': 5, 'views': evidence['views'], 'originalArtEntries': evidence['originalArtEntries'], 'sourceOnly': True}))
