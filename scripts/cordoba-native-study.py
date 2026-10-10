#!/usr/bin/env python3
"""Private Córdoba native composition, never writes production or owner files."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/complete-game-evidence/cordoba'
DATA=json.loads((OUT/'source.json').read_text())
ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def front(d,loom=False):
 d.rectangle((2,19,61,79),fill=P['clothWhite'],outline=edge)
 d.rectangle((0,17,63,22),fill=P['woodLight'],outline=ink)
 d.rectangle((25,49,44,79),fill=ink);d.arc((23,37,46,62),180,360,fill=edge,width=2)
 for x in [7,48]:
  d.rectangle((x,32,x+10,47),fill=P['woodTop'],outline=ink)
  for dy in [35,39,43]:d.line((x+2,dy,x+8,dy),fill=P['clothWhite'])
 d.rectangle((16,4,47,17),fill=P['woodTop'],outline=ink)
 if loom:
  for x in range(19,46,4):d.line((x,6,x,15),fill=paper)
 else:
  d.line((24,7,24,14),fill=paper);d.ellipse((20,8,28,12),fill=P['clothGreen'])
 d.rectangle((1,75,24,79),fill=edge);d.rectangle((45,75,62,79),fill=edge)
def stock(d,wound=False):
 for i,x in enumerate([3,18,33]):
  if wound:
   d.rectangle((x,4,x+10,18),fill=P['woodTop'],outline=ink)
   for y in range(7,16,2):d.line((x-1,y,x+11,y),fill=paper)
  else:
   d.ellipse((x,5,x+11,17),fill=paper,outline=ink)
   d.line((x+2,8,x+9,14),fill=P['clothYellow']);d.line((x+2,14,x+9,8),fill=P['clothYellow'])
 d.line((1,22,46,22),fill=edge)
def spindle(d):
 d.line((15,2,15,20),fill=P['woodTop'],width=2)
 d.ellipse((7,6,23,15),fill=P['clothYellow'],outline=ink)
 for y in [8,10,12]:d.line((9,y,21,y),fill=paper)
 d.line((15,17,24,21),fill=paper)
def loom(d,working=False):
 d.rectangle((5,8,58,52),outline=ink,width=3)
 d.rectangle((7,4,12,61),fill=P['woodTop'],outline=ink);d.rectangle((51,4,56,61),fill=P['woodTop'],outline=ink)
 d.rectangle((3,17,60,22),fill=P['woodLight'],outline=ink)
 for x in range(16,49,3):d.line((x,9,x,50),fill=paper)
 if working:
  for y in range(26,47,3):d.line((14,y,49,y),fill=P['clothGreen'])
 d.rectangle((3,52,60,57),fill=P['woodTop'],outline=ink)
 d.line((14,60,29,60),fill=ink,width=2);d.line((34,60,49,60),fill=ink,width=2)
def shuttle(d):
 d.polygon([(1,8),(8,3),(25,3),(31,8),(25,13),(8,13)],fill=P['woodLight'],outline=ink)
 d.rectangle((11,5,21,11),fill=paper,outline=ink);d.line((21,8,30,8),fill=paper)
def warp(d):
 for x in range(3,30,4):d.line((x,2,x,21),fill=paper,width=2)
 d.rectangle((1,4,31,6),fill=P['woodTop']);d.rectangle((1,18,31,20),fill=P['woodTop'])
def panels(d,n=3,wet=False):
 for i in range(n):
  x=2+i*14;d.rectangle((x,3,x+11,20),fill=P['clothGreen'] if wet else paper,outline=ink)
  d.line((x+2,6,x+9,6),fill=P['clothYellow']);d.line((x+2,17,x+9,17),fill=P['clothYellow'])
  if wet:d.line((x+5,22,x+5,23),fill=P['water'])
def vats(d,spent=False):
 d.rectangle((1,29,62,36),fill=P['woodTop'],outline=ink)
 for x in [5,52]:d.rectangle((x,34,x+6,46),fill=P['woodTop'],outline=ink)
 for x in [4,34]:
  d.rectangle((x,9,x+25,30),fill=P['woodLight'],outline=ink)
  d.ellipse((x,3,x+25,15),fill=ink,outline=edge)
  if not spent:d.ellipse((x+3,6,x+22,12),fill=P['water'] if x==4 else P['clothGreen'])
  d.line((x+7,16,x+7,28),fill=P['woodTop']);d.line((x+18,16,x+18,28),fill=P['woodTop'])
def sample(d,west=False):
 d.rectangle((3,3,29,21),fill=paper,outline=ink)
 for y in [7,11,15]:d.line((6,y,24,y),fill=P['woodTop'])
 d.line((9 if west else 22,17,17 if west else 14,17),fill=P['clothGreen'],width=2)
def rack(d,ready=False,n=3):
 for x in [4,56]:d.rectangle((x,2,x+4,46),fill=P['woodTop'],outline=ink)
 d.rectangle((2,7,62,11),fill=P['woodLight'],outline=ink)
 for x in [11,27,43][:n]:
  d.rectangle((x,10,x+12,35),fill=paper if ready else P['clothGreen'],outline=ink)
  d.line((x+2,13,x+10,13),fill=P['clothYellow'])
  if ready:d.rectangle((x,33,x+12,38),fill=P['clothYellow'],outline=ink)
 d.line((1,46,14,46),fill=ink);d.line((50,46,63,46),fill=ink)
def account(d,paired=False):
 d.rectangle((1,3,15,21),fill=paper,outline=ink)
 for y in [7,11,15]:d.line((3,y,12,y),fill=P['woodTop'])
 if paired:
  d.rectangle((18,3,31,21),fill=paper,outline=ink)
  for y in [7,11,15]:d.line((20,y,28,y),fill=P['clothGreen'])
  d.line((15,18,18,18),fill=ink)
 else:d.line((5,18,11,18),fill=P['clothYellow'])
save('cordoba-spin-front',64,80,front);save('cordoba-loom-front',64,80,lambda d:front(d,True))
save('cordoba-thread-stock',48,24,stock);save('cordoba-wound-stock',48,24,lambda d:stock(d,True));save('cordoba-spindle',32,24,spindle)
save('cordoba-loom-empty',64,64,loom);save('cordoba-loom-working',64,64,lambda d:loom(d,True));save('cordoba-shuttle',32,16,shuttle);save('cordoba-warp',32,24,warp)
save('cordoba-blank-panels',48,24,panels);save('cordoba-wet-panels',48,24,lambda d:panels(d,wet=True))
save('cordoba-dye-vats',64,48,vats);save('cordoba-dye-spent',64,48,lambda d:vats(d,True))
save('cordoba-east-sample',32,24,sample);save('cordoba-west-sample',32,24,lambda d:sample(d,True))
save('cordoba-drying-rack',64,48,rack);save('cordoba-ready-rack',64,48,lambda d:rack(d,True));save('cordoba-empty-rack',64,48,lambda d:rack(d,n=0));save('cordoba-two-ready-rack',64,48,lambda d:rack(d,True,2));save('cordoba-one-ready-rack',64,48,lambda d:rack(d,True,1))
save('cordoba-old-account',32,24,account);save('cordoba-paired-account',32,24,lambda d:account(d,True))
save('cordoba-two-panels',32,24,lambda d:panels(d,2));save('cordoba-one-panel',32,24,lambda d:panels(d,1))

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
            'cordobacourt': (18, 16), 'cordobaspinroom': (14, 13), 'cordobaloomroom': (14, 13),
            'cordobadyeyard': (19, 15), 'cordobadryingcourt': (18, 14),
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
