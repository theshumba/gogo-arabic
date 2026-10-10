#!/usr/bin/env python3
"""Private original Desert of Silence composition. No production or owner writes."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'.local/desertOfSilence'
DATA=json.loads((OUT/'source.json').read_text()); ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def bench(d,x,y,w=28):
 d.rectangle((x,y,x+w,y+7),fill=P['woodLight'],outline=ink)
 for xx in [x+3,x+w-5]:d.rectangle((xx,y+7,xx+3,y+13),fill=P['woodTop'])
 d.rectangle((x,y-7,x+w,y-1),fill=P['woodTop'],outline=ink)
def arrow(d,x,y,color):
 d.line((x,y,x+12,y),fill=color,width=2);d.line((x+8,y-3,x+12,y),fill=color);d.line((x+8,y+3,x+12,y),fill=color)
def sign_scene(d,kind,state):
 # Original native fixed structure and attached sign board, no inventory icon.
 if kind=='arch':
  d.rectangle((4,14,15,63),fill=P['ledgeTop'],outline=edge);d.rectangle((48,14,59,63),fill=P['ledgeTop'],outline=edge)
  d.polygon([(4,15),(11,3),(52,3),(59,15)],fill=P['ledgeTop'],outline=edge)
  for x in [10,27,44]:d.line((x,5,x,13),fill=P['ledgeSide'])
 else:
  for y in [28,40,52]:
   d.rectangle((3,y,60,y+10),fill=P['ledgeTop'],outline=edge)
   for x in [10,26,42,58]:d.line((x,y,x,y+10),fill=P['ledgeSide'])
 d.rectangle((19,17,44,30),fill=P['woodTop'],outline=ink);arrow(d,25,23,paper)
 d.rectangle((29,31,33,58),fill=P['woodSide'])
 if state=='marked':d.rectangle((20,48,44,56),fill=paper,outline=ink);arrow(d,25,52,P['clothBlue'])
 if state=='quiet':d.line((21,18,42,18),fill=P['clothShadeGround'])
def requests(d,kind):
 d.rectangle((2,3,93,61),fill=P['woodTop'],outline=ink)
 d.rectangle((7,7,45,49),fill=paper,outline=ink)
 for y in [13,20,27,34]:d.line((12,y,39,y),fill=ink)
 arrow(d,15,42,P['clothBlue'])
 d.rectangle((53,7,88,49),fill=P['mat'],outline=ink)
 for x in [63,68,73]:d.arc((x-5,15,x+6,37),285,75,fill=P['clothBlue'])
 d.rectangle((55,40,86,47),fill=paper,outline=ink)
 arrow(d,62,43,P['clothGreen'] if kind=='arch' else P['clothRed'])
 for x in [12,77]:d.rectangle((x,61,x+5,63),fill=ink)
def note(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 if kind in ['first','clarified','model','hidden','found']:
  d.line((5,7,14,7),fill=ink);d.line((5,11,14,11),fill=ink)
  for x in [20,23]:d.arc((x-3,6,x+3,15),285,75,fill=P['clothBlue'])
  if kind in ['clarified','found']:arrow(d,9,18,P['clothGreen'])
 elif kind=='panels':
  for x in [4,12,20]:d.rectangle((x,5,x+6,19),fill=P['woodLight'],outline=ink)
 elif kind=='route':
  arrow(d,4,8,ink);arrow(d,13,15,P['clothBlue'])
 else:d.line((5,7,25,7),fill=ink);arrow(d,8,15,P['clothBlue'])
def direction(d,kind,state):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 if kind=='arch':
  d.line((6,6,23,6),fill=ink);d.line((6,11,18,11),fill=ink)
 else:
  for x in [9,13,17]:d.arc((x-3,6,x+4,15),285,75,fill=P['clothBlue'])
 arrow(d,10,18,P['clothGreen'] if state=='marked' else ink)
def returned(d,kind,state):
 d.rectangle((2,3,29,21),fill=P['woodLight'],outline=ink)
 if kind=='arch':
  d.rectangle((5,6,25,18),fill=paper,outline=ink)
  for y in [9,13,16]:d.line((8,y,23,y),fill=ink)
 else:
  for x in [9,14,19]:d.arc((x-3,6,x+4,17),285,75,fill=P['clothBlue'])
 if state=='marked':d.line((5,20,26,20),fill=P['clothGreen'],width=1)
def front(d,kind,w=64,h=80):
 d.rectangle((4,20,w-5,h-1),fill=P['ledgeTop'],outline=edge)
 d.rectangle((1,12,w-2,23),fill=P['mat'],outline=ink)
 for x in [9,w-10]:d.rectangle((x,23,x+3,h-2),fill=P['woodTop'])
 d.rectangle((w//2-9,h-25,w//2+8,h-1),fill=ink)
 d.rectangle((9,32,w-10,45),fill=paper,outline=ink)
 if kind=='gallery':
  for x in [20,27,34]:d.arc((x-4,33,x+4,43),285,75,fill=P['clothBlue'])
 else:arrow(d,22,38,P['clothGreen'])
 if w>64:
  for x in [8,67]:d.rectangle((x,52,x+20,64),fill=P['woodLight'],outline=ink);d.line((x+3,57,x+16,57),fill=ink)
for ref in ['arch','wall']:save('desertOfSilence-watch-'+ref,96,64,lambda d,r=ref:requests(d,r))
for kind in ['arch','wall']:
 for state in ['bright','quiet','marked']:
  save('desertOfSilence-arch-'+kind+'-'+state,64,64,lambda d,k=kind,s=state:sign_scene(d,k,s))
  save('desertOfSilence-shelter-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:returned(d,k,s))
 for state in ['unmarked','marked']:save('desertOfSilence-water-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:direction(d,k,s))
for kind in ['gallery','workshop']:save('desertOfSilence-'+kind+'-front',64,80,lambda d,k=kind:front(d,k))
save('desertOfSilence-summit-front',96,96,lambda d:front(d,'workshop',96,96));save('desertOfSilence-rest-bench-art',48,32,lambda d:bench(d,2,14,43))
for name,k in [('first-clue','first'),('clarified-clue','clarified'),('panels-ready','panels'),('route-account','route'),('model-account','model'),('arrival-account','arrival'),('question-hidden','hidden'),('question-found','found')]:save('desertOfSilence-'+name,32,24,lambda d,k=k:note(d,k))
save('desertOfSilence-word-maktub',32,24,lambda d:returned(d,'arch','bright'));save('desertOfSilence-word-masmu',32,24,lambda d:returned(d,'wall','bright'))
for mid,space in DATA['spaces'].items():
 if space['interior']:continue
 def paint_ground(d,space=space):
  d.rectangle((0,0,space['w']*16-1,space['h']*16-1),fill=P['sand'])
  for y,row in enumerate(space['ground']):
   for x,c in enumerate(row):
    if c=='=':
     d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['path']);d.line((x*16,y*16+15,x*16+15,y*16+15),fill=P['pathEdge'])
    elif c=='B':
     d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['boundaryGround']);d.line((x*16+2,y*16+11,x*16+12,y*16+4),fill=P['ledgeTop'])
    elif (x+y)%3==0:d.line((x*16+3,y*16+10,x*16+9,y*16+10),fill=P['sandDetail'])
 save('desertOfSilence-ground-'+mid,space['w']*16,space['h']*16,paint_ground)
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
        center = {'desertOfSilencecourt': (21,16),'desertOfSilenceroute': (18,17),'desertOfSilencechart': (16,13),'desertOfSilencewater': (17,17),'desertOfSilenceshelter': (18,18)}[mid]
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
