#!/usr/bin/env python3
"""Private original Damascus native composition. Never writes production or owner files."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/damascus'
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
 color=P['clothBlue'] if kind=='textile' else P['clothYellow'] if kind=='metal' else paper
 d.rectangle((20,4,w-20,15),fill=color,outline=ink)
 if kind=='metal':
  for x in range(23,w-20,8):d.line((x,5,x,14),fill=ink)
 elif kind=='textile':
  for y in [7,11]:d.line((23,y,w-23,y),fill=paper)
 else:d.line((w//2,5,w//2,14),fill=ink)
def stock(d,state):
 d.rectangle((1,1,30,22),fill=paper,outline=ink)
 for i in range(8):
  x=3+(i%4)*5;y=4+(i//4)*7
  d.rectangle((x,y,x+3,y+3),fill=P['woodLight'] if state=='full' else P['clothYellow'] if state=='reserved' else P['woodTop'],outline=ink)
 for i in range(2):d.rectangle((24,4+i*7,28,8+i*7),fill=P['clothBlue'] if state!='used' else P['woodTop'],outline=ink)
def model(d,kind):
 if kind=='empty':d.line((2,20,29,20),fill=ink);return
 color=P['clothGreen'] if kind=='approved' else P['clothBlue'] if kind=='a' else P['clothYellow']
 d.rectangle((6,3,25,19),fill=P['woodTop'],outline=ink)
 d.rectangle((9,5,22,16),fill=color,outline=ink)
 for x in [9,13,17,21]:d.line((x,6,x,15),fill=paper)
 if kind=='early':d.line((27,5,27,18),fill=P['clothYellow'],width=2)
 if kind=='approved':d.line((10,11,15,15),fill=paper,width=2);d.line((15,15,22,7),fill=paper,width=2)
def note(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 for y in [7,11,15]:d.line((5,y,25,y),fill=P['woodTop'])
 if kind=='paired':
  d.line((17,4,17,20),fill=ink)
  for y in [7,11,15]:d.line((20,y,26,y),fill=P['clothGreen'])
  d.line((5,18,12,18),fill=P['clothYellow'])
 elif kind=='found':d.rectangle((2,16,9,21),fill=P['clothYellow'],outline=ink)
 elif kind=='hidden':d.polygon([(25,3),(29,3),(29,7)],fill=P['woodLight'],outline=ink)
 elif kind=='cloth':d.rectangle((5,16,10,19),fill=P['clothBlue'])
 elif kind=='frame':d.rectangle((5,16,10,19),fill=P['woodLight'])
def installation(d,pair):
 # Two-mark completion diagram on a real table, never another visible screen pair.
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 for y in [7,11]:d.line((5,y,25,y),fill=P['woodTop'])
 if pair:
  for x in [8,20]:d.ellipse((x,15,x+4,19),fill=P['clothGreen'],outline=ink)
def bed(d):
 d.rectangle((0,0,415,223),fill=P['pastureGrass'])
 for y in range(3,224,16):
  for x in range(3,416,16):d.line((x,y,x+2,y+3),fill=P['pastureGrassShade'])
 for x,y in [(8,8),(390,8),(8,202),(390,202)]:
  d.rectangle((x-2,y-2,x+12,y+12),fill=P['woodTop'],outline=ink)
  for dx,dy in [(0,0),(7,0),(3,5)]:d.ellipse((x+dx,y+dy,x+dx+5,y+dy+5),fill=P['orchardLeafMid'],outline=P['orchardLeafDeep'])
save('damascus-garden-bed',416,224,bed)
for name,w,h in [('textile',64,80),('metal',80,80),('ledger',64,96)]:save('damascus-'+name+'-front',w,h,lambda d,w=w,h=h,k=name:front(d,w,h,k))
for state in ['full','reserved','used']:save('damascus-stock-'+state,32,24,lambda d,k=state:stock(d,k))
for name,k in [('early-model','early'),('model-empty','empty'),('model-a','a'),('model-b','b'),('model-approved','approved')]:save('damascus-'+name,32,24,lambda d,k=k:model(d,k))
for name,k in [('pattern-note','pattern'),('paired-note','paired'),('cloth-note','cloth'),('frame-note','frame'),('idea-hidden','hidden'),('idea-found','found')]:save('damascus-'+name,32,24,lambda d,k=k:note(d,k))
for pair in [False,True]:save('damascus-install-'+('pair' if pair else 'empty'),32,24,lambda d,pair=pair:installation(d,pair))
def rolls(d):
 d.rectangle((1,18,46,27),fill=P['woodTop'],outline=ink)
 for i,color in enumerate([P['clothBlue'],P['clothWhite'],P['clothGreen']]):
  x=4+i*14;d.rectangle((x,5,x+10,18),fill=color,outline=ink);d.ellipse((x,2,x+10,8),fill=color,outline=ink)
def rack(d):
 d.rectangle((2,4,45,28),fill=P['woodTop'],outline=ink)
 for y in [10,20]:
  d.rectangle((7,y-2,39,y+2),fill=P['woodLight'],outline=ink)
  for x in range(10,39,5):d.line((x,y-1,x,y+1),fill=ink)
def board(d):
 d.rectangle((2,2,61,45),fill=P['woodTop'],outline=ink)
 for x in [6,34]:
  d.rectangle((x,7,x+23,39),fill=paper,outline=ink)
  for y in [13,20,27,34]:d.line((x+4,y,x+19,y),fill=P['clothGreen'] if x==34 else P['woodTop'])
save('damascus-cloth-rolls',48,32,rolls);save('damascus-measure-rack',48,32,rack);save('damascus-agreement-board',64,48,board)
save('damascus-word-namudhaj',32,24,lambda d:model(d,'a'))
def height(d):
 model(d,'a');d.line((2,3,2,19),fill=ink,width=2);d.line((0,3,5,3),fill=ink);d.line((0,19,5,19),fill=ink)
save('damascus-word-irtifaa',32,24,height)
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
        center = {'damascussquare': (23,18),'damascustextile': (13,13),'damascusmetal': (16,14),'damascusledger': (14,13),'damascusgarden': (20,17)}[mid]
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
