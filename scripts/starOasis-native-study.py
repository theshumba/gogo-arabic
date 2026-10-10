#!/usr/bin/env python3
"""Private original StarOasis native composition. Never writes production or owner files."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/starOasis'
DATA=json.loads((OUT/'source.json').read_text())
ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def star(d,x,y,bright=True):
 color=P['moonLight'] if bright else P['woodTop']
 d.polygon([(x,y-5),(x+2,y-2),(x+5,y),(x+2,y+2),(x,y+5),(x-2,y+2),(x-5,y),(x-2,y-2)],fill=color)
def arch(d,kind,state,w=64,h=64):
 d.rectangle((4,20,39,h-1),fill=P['channelStone'],outline=ink)
 d.rectangle((13,30,30,h-1),fill=P['nightSky'])
 d.arc((13,20,30,40),180,360,fill=ink,width=2)
 d.rectangle((13,38,30,h-1),fill=P['nightSky'])
 if kind=='reed':
  d.rectangle((50,37,52,60),fill=P['woodTop']);d.ellipse((42,27,61,43),fill=P['orchardLeafMid'],outline=P['orchardLeafDeep'])
 else:d.polygon([(45,60),(47,43),(57,39),(62,50),(60,60)],fill=P['ledgeTop'],outline=edge)
 star(d,22,10,state!='quiet')
 if state=='marked':d.rectangle((39,51,60,58),fill=P['woodLight'],outline=ink);d.line((43,54,54,54),fill=ink);d.line((52,52,55,54),fill=ink);d.line((52,56,55,54),fill=ink)
def watch(d,ref):
 d.rectangle((2,2,93,61),fill=P['woodTop'],outline=ink);d.rectangle((5,5,90,55),fill=P['nightSky'])
 for x,kind in [(13,'reed'),(57,'rock')]:
  d.rectangle((x,29,x+20,51),fill=P['channelStone']);d.rectangle((x+6,36,x+14,51),fill=ink)
  if kind=='reed':d.line((x+28,35,x+28,51),fill=P['woodLight']);d.ellipse((x+22,27,x+33,38),fill=P['orchardLeafMid'])
  else:d.polygon([(x+22,51),(x+24,38),(x+32,35),(x+34,51)],fill=P['ledgeTop'])
  star(d,x+10,17,ref==kind)
 for x in [12,77]:d.rectangle((x,61,x+5,63),fill=ink)
def front(d,kind,state):
 d.rectangle((3,20,60,79),fill=P['ledgeTop'],outline=edge);d.rectangle((0,17,63,24),fill=P['woodLight'],outline=ink)
 d.rectangle((23,51,40,79),fill=ink);d.rectangle((16,29,47,42),fill=paper,outline=ink)
 if kind=='striped':
  for x in range(20,46,8):d.rectangle((x,30,x+3,41),fill=P['clothBlue'])
 else:d.rectangle((20,31,43,39),fill=P['clothBlue'])
 star(d,31,8,state!='quiet')
 if state=='marked':d.rectangle((45,65,60,73),fill=P['woodLight'],outline=ink);d.line((48,69,57,69),fill=ink)
def note(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 if kind in ['first','clarified','hidden','found']:
  star(d,15,9);d.line((6,16,24,16),fill=ink)
  if kind=='clarified':d.line((15,4,15,20),fill=ink);d.rectangle((3,17,9,19),fill=P['clothGreen']);d.rectangle((21,17,27,19),fill=P['ledgeTop'])
  if kind=='found':d.rectangle((2,16,9,21),fill=P['clothYellow'],outline=ink)
 elif kind=='plaques':
  for x in [5,13,21]:d.rectangle((x,6,x+5,18),fill=P['woodLight'],outline=ink)
 elif kind=='route':
  d.line((5,8,25,8),fill=ink)
  for x in [6,14,22]:d.rectangle((x,13,x+3,17),fill=P['clothGreen'])
 elif kind=='model':star(d,10,9);star(d,22,14)
 else:d.rectangle((10,7,23,19),fill=P['ledgeTop'],outline=ink);d.rectangle((14,12,19,19),fill=ink)
def watercard(d,side,marked):
 d.rectangle((2,3,29,21),fill=paper,outline=ink);x=20 if side=='left' else 6
 d.rectangle((x,7,x+5,17),fill=P['waterDeep']);d.line((15,5,15,19),fill=ink,width=2);d.line((12,8,15,5),fill=ink);d.line((18,8,15,5),fill=ink)
 if marked:d.rectangle((9,15,21,20),fill=P['woodLight'],outline=ink)
def pool(d):
 d.rectangle((0,0,95,63),fill=P['channelStone'],outline=ink);d.rectangle((6,6,89,57),fill=P['waterDeep'])
 for y in [13,27,42]:
  for x in range(10,80,20):d.line((x,y,x+12,y),fill=P['waterLight'])
def bench(d):
 d.rectangle((2,12,45,22),fill=P['woodLight'],outline=ink)
 for x in [6,37]:d.rectangle((x,22,x+4,31),fill=P['woodTop'],outline=ink)
 d.rectangle((2,5,45,11),fill=P['woodTop'],outline=ink)
for ref in ['reed','rock']:save('starOasis-watch-'+ref,96,64,lambda d,r=ref:watch(d,r))
for kind in ['reed','rock']:
 for state in ['bright','quiet','marked']:save('starOasis-arch-'+kind+'-'+state,64,64,lambda d,k=kind,s=state:arch(d,k,s))
for kind in ['striped','plain']:
 for state in ['bright','quiet','marked']:save('starOasis-shelter-'+kind+'-'+state,64,80,lambda d,k=kind,s=state:front(d,k,s))
save('starOasis-chart-front',64,80,lambda d:front(d,'striped','quiet'));save('starOasis-water-pool',96,64,pool);save('starOasis-rest-bench-art',48,32,bench)
for side in ['left','right']:
 for state in ['unmarked','marked']:save('starOasis-water-'+side+'-'+state,32,24,lambda d,s=side,m=state=='marked':watercard(d,s,m))
for name,k in [('first-clue','first'),('clarified-clue','clarified'),('plaques-ready','plaques'),('route-account','route'),('model-account','model'),('arrival-account','arrival'),('question-hidden','hidden'),('question-found','found')]:save('starOasis-'+name,32,24,lambda d,k=k:note(d,k))
save('starOasis-word-ghumud',32,24,lambda d:note(d,'first'));save('starOasis-word-tamyiz',32,24,lambda d:note(d,'clarified'))
for mid,space in DATA['spaces'].items():
 if space['interior']:continue
 def paint_ground(d,space=space):
  d.rectangle((0,0,space['w']*16-1,space['h']*16-1),fill=P['nightSky'])
  for y,row in enumerate(space['ground']):
   for x,c in enumerate(row):
    if c=='=':
     d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['woodInk']);d.line((x*16,y*16+15,x*16+15,y*16+15),fill=P['woodTop'])
    elif c=='~':d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['waterDeep'])
    elif c=='B':d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['clothBlack'])
    elif (x+y)%3==0:d.point((x*16+5,y*16+10),fill=P['woodTop'])
 save('starOasis-night-ground-'+mid,space['w']*16,space['h']*16,paint_ground)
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
        center = {'starOasiscourt': (20,14),'starOasisroute': (20,16),'starOasischart': (16,13),'starOasiswater': (18,17),'starOasisshelter': (19,17)}[mid]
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
