#!/usr/bin/env python3
"""Private original Granada native composition. Never writes production or owner files."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/granada'
DATA=json.loads((OUT/'source.json').read_text())
ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def front(d,w,h,kind):
 d.rectangle((2,18,w-3,h-1),fill=P['ledgeTop'],outline=edge)
 d.rectangle((0,15,w-1,22),fill=P['woodLight'],outline=ink)
 d.rectangle((w//2-8,h-28,w//2+8,h-1),fill=ink)
 for x in [7,w-20]:
  d.rectangle((x,32,x+12,49),fill=P['woodTop'],outline=ink)
  for y in [36,41,46]:d.line((x+2,y,x+10,y),fill=P['woodLight'])
 d.rectangle((18,3,w-18,12),fill=paper,outline=ink)
 for x in range(22,w-18,8):d.rectangle((x,6,x+4,9),fill=P['clothGreen'] if kind=='pavilion' else P['clothBlue'])
def plan(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 d.line((15,5,15,17),fill=ink)
 for x in [6,23]:d.line((15,10,x,10),fill=P['waterDeep'],width=2)
 if kind=='west':d.rectangle((4,14,9,18),fill=P['clothGreen'])
 elif kind=='east':d.rectangle((21,14,26,18),fill=P['clothGreen'])
 else:
  for x in [4,20]:
   for i in range(3):d.rectangle((x+i*3,15,x+i*3+1,18),fill=P['clothBlue'])
 if kind=='found':d.rectangle((2,16,9,21),fill=P['clothYellow'],outline=ink)
 if kind=='hidden':d.polygon([(25,3),(29,3),(29,7)],fill=P['woodLight'],outline=ink)
def boards(d):
 for x in [5,18]:d.rectangle((x,3,x+8,21),fill=P['woodLight'],outline=ink);d.line((x+3,4,x+3,20),fill=P['woodTop'])
def gate(d,kind):
 for x in [2,26]:d.rectangle((x,2,x+3,30),fill=P['channelStone'],outline=ink)
 d.line((4,29,28,29),fill=ink,width=2)
 if kind!='empty':
  y=4 if kind=='open' else 13
  d.rectangle((6,y,25,y+12),fill=P['woodLight'],outline=ink)
  for x in [11,18]:d.line((x,y+1,x,y+11),fill=P['woodTop'])
  d.line((15,0,15,y),fill=ink,width=2)
def channel(d,wet):
 d.rectangle((0,0,159,31),fill=P['channelStone'],outline=ink)
 d.rectangle((1,7,158,24),fill=P['waterDeep'] if wet else P['sandDetail'])
 if wet:
  for x in range(4,155,16):d.line((x,12,x+10,12),fill=P['waterLight']);d.line((x+3,20,x+13,20),fill=P['water'])
def pool(d):
 d.rectangle((0,0,95,63),fill=P['channelStone'],outline=ink)
 d.rectangle((6,6,89,57),fill=P['waterDeep'])
 for y in [13,27,42]:
  for x in range(10,80,20):d.line((x,y,x+12,y),fill=P['waterLight'])
def bed(d,side,wet):
 d.rectangle((2,2,61,61),fill=P['channelStone'],outline=ink)
 d.rectangle((7,7,56,56),fill=P['woodTop'] if wet else P['sandDetail'])
 for x,y in ([(18,18),(38,18),(28,38)] if side=='east' else [(18,18),(38,38)]):
  d.line((x,y,x,y+10),fill=P['orchardLeafDeep'],width=2)
  d.ellipse((x-6,y-4,x+6,y+5),fill=P['orchardLeafMid'],outline=P['orchardLeafDeep'])
 if side=='west':d.rectangle((34,12,49,20),fill=P['woodLight'],outline=ink)
 if wet:d.line((7,51,56,51),fill=P['waterLight'],width=2)
def bench(d):
 d.rectangle((2,12,45,22),fill=P['woodLight'],outline=ink)
 for x in [6,37]:d.rectangle((x,22,x+4,31),fill=P['woodTop'],outline=ink)
 d.rectangle((2,5,45,11),fill=P['woodTop'],outline=ink)
def board(d):
 d.rectangle((2,2,61,45),fill=P['woodTop'],outline=ink)
 for x in [6,34]:
  d.rectangle((x,7,x+23,39),fill=paper,outline=ink)
  for y in [13,20,27,34]:d.line((x+4,y,x+19,y),fill=P['clothGreen'] if x==34 else P['woodTop'])
def rack(d):
 d.rectangle((2,2,45,46),fill=P['woodTop'],outline=ink)
 for x in [9,26]:d.rectangle((x,7,x+10,40),fill=P['woodLight'],outline=ink)
for kind,w,h in [('plan',64,80),('workshop',80,80),('pavilion',64,96)]:save('granada-'+kind+'-front',w,h,lambda d,w=w,h=h,k=kind:front(d,w,h,k))
for name,k in [('west-plan','west'),('east-plan','east'),('shared-plan','shared'),('gate-account','shared'),('question-hidden','hidden'),('question-found','found')]:save('granada-'+name,32,24,lambda d,k=k:plan(d,k))
save('granada-boards-ready',32,24,boards)
for kind in ['empty','closed','open']:save('granada-gate-'+kind,32,32,lambda d,k=kind:gate(d,k))
for wet in [False,True]:
 save('granada-branch-'+('wet' if wet else 'dry'),160,32,lambda d,w=wet:channel(d,w))
 for side in ['west','east']:save('granada-bed-'+side+'-'+('wet' if wet else 'dry'),64,64,lambda d,s=side,w=wet:bed(d,s,w))
save('granada-pool',96,64,pool);save('granada-rest-bench-art',48,32,bench);save('granada-plan-board',64,48,board);save('granada-board-rack',48,48,rack)
def word_channel(d):
 d.rectangle((1,3,30,20),fill=P['channelStone'],outline=ink);d.rectangle((2,8,29,15),fill=P['waterDeep']);d.line((5,11,24,11),fill=P['waterLight'])
save('granada-word-majra',32,24,word_channel);save('granada-word-muwazana',32,24,lambda d:plan(d,'shared'))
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
            elif c == '~':
                draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=P['waterDeep'])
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
        center = {'granadacourt': (23,17),'granadaworkshop': (15,13),'granadapavilion': (16,14),'granadaplan': (16,13),'granadagarden': (19,18)}[mid]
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
