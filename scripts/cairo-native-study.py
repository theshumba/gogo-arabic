#!/usr/bin/env python3
"""Private original Cairo native composition. Never writes production or owner files."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/cairo'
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
 if kind=='catalogue':
  for x in [25,34]:d.rectangle((x,6,x+5,12),fill=P['clothBlue'],outline=ink)
 elif kind=='copy':d.line((24,11,w-24,7),fill=P['clothGreen'],width=2)
 else:
  for y in [7,11]:d.line((24,y,w-24,y),fill=P['woodTop'])
def record(d,kind):
 # Abstract symbolic fields, not historical writing or fabricated Arabic documents.
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 if kind=='blank':return
 pair=kind in ['pair','clarified','ambiguity']
 for x in ([5,18] if pair else [5]):
  end=x+8 if pair else 26
  for y in [7,11,15]:d.line((x,y,end,y),fill=P['woodTop'])
  d.rectangle((x,17,end,19),fill=P['clothBlue'] if x==5 else P['clothYellow'])
 if kind in ['clarified','checked','precision']:
  d.line((7,13,12,17),fill=P['clothGreen'],width=2);d.line((12,17,23,8),fill=P['clothGreen'],width=2)
 if kind=='a':d.rectangle((22,15,25,18),fill=P['clothYellow'])
 if kind=='b':d.rectangle((22,15,25,18),fill=P['clothGreen'])
 if kind=='name':d.rectangle((5,6,10,9),fill=P['clothBlue'])
 if kind=='date':
  for x in [5,12,19]:d.rectangle((x,6,x+3,9),fill=P['clothYellow'])
 if kind=='found':d.rectangle((2,16,9,21),fill=P['clothYellow'],outline=ink)
 if kind=='hidden':d.polygon([(25,3),(29,3),(29,7)],fill=P['woodLight'],outline=ink)
for kind,w,h in [('catalogue',64,80),('copy',80,80),('reading',64,96)]:save('cairo-'+kind+'-front',w,h,lambda d,w=w,h=h,k=kind:front(d,w,h,k))
for name,kind in [('request-a-note','a'),('request-b-note','b'),('two-requests','pair'),('clarified-pair','clarified'),('name-note','name'),('date-note','date'),('copy-blank','blank'),('copy-ready','copy'),('copy-checked','checked'),('question-hidden','hidden'),('question-found','found'),('word-iltibas','ambiguity'),('word-diqqa','precision')]:save('cairo-'+name,32,24,lambda d,k=kind:record(d,k))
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
 for y in [8,20,32]:
  for x in [7,20,33]:d.rectangle((x,y,x+8,y+9),fill=paper,outline=ink)
def river(d):
 d.rectangle((0,0,95,383),fill=P['water'])
 for y in range(6,384,16):d.line((7,y,72,y),fill=P['clothBlue'])
 d.rectangle((0,0,4,383),fill=P['wallEdge'])
save('cairo-rest-bench-art',48,32,bench);save('cairo-clarification-board',64,48,board);save('cairo-record-rack',48,48,rack);save('cairo-river-edge',96,384,river)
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
        center = {'cairocourt': (23,18),'cairocatalogue': (15,12),'cairocopy': (16,13),'cairoreading': (15,13),'cairoriver': (27,17)}[mid]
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
