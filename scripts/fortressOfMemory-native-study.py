#!/usr/bin/env python3
"""Private original Fortress of Secrets composition. No production or owner writes."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'.local/fortressOfMemory'
DATA=json.loads((OUT/'source.json').read_text()); ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def bench(d,x,y,w=28):
 d.rectangle((x,y,x+w,y+7),fill=P['woodLight'],outline=ink)
 for xx in [x+3,x+w-5]:d.rectangle((xx,y+7,xx+3,y+13),fill=P['woodTop'])
 d.rectangle((x,y-7,x+w,y-1),fill=P['woodTop'],outline=ink)
def writing(d,x,y,w=15,n=3):
 for i in range(n):d.line((x,y+i*3,x+w-(i%2)*3,y+i*3),fill=ink)
def cloth(d,x,y,color,w=12,h=6):
 d.rectangle((x,y,x+w,y+h),fill=color,outline=ink);d.line((x+2,y+2,x+w-2,y+2),fill=paper)
def records(d,kind,state):
 # An actual bounded native archive bay with its integrated raised work surface.
 d.rectangle((3,3,60,37),fill=P['ledgeTop'],outline=edge)
 for x in [7,51]:d.rectangle((x,6,x+5,61),fill=P['woodSide'],outline=ink)
 bench(d,8,45,47)
 d.rectangle((16,16,48,34),fill=paper,outline=ink);writing(d,20,20,24,3)
 color=P['clothYellow'] if kind=='yellow' else P['clothGreen']
 if state=='marked':
  d.polygon([(15,36),(34,35),(34,49),(15,50)],fill=paper,outline=ink)
  d.polygon([(35,35),(52,36),(52,50),(35,49)],fill=paper,outline=ink)
  writing(d,18,39,11);writing(d,38,39,10);cloth(d,20,52,color,18,5)
 elif state=='bright':cloth(d,20,38,color,22,7)
 else:d.rectangle((19,38,43,45),fill=P['woodLight'],outline=ink)
def witnesses(d,kind,state):
 d.rectangle((2,3,93,53),fill=P['woodTop'],outline=ink)
 for x in [8,78]:d.rectangle((x,54,x+7,63),fill=P['woodSide'],outline=ink)
 # Three retained records have separate partitions, no invented historical writing.
 for x in [7,37,67]:d.rectangle((x,8,x+22,43),fill=paper,outline=ink)
 original=P['clothYellow'] if kind=='yellow' else P['clothGreen'];changed=P['clothBlue'] if kind=='yellow' else P['clothRed']
 if state=='closed':
  for x in [7,37,67]:d.rectangle((x,11,x+22,40),fill=P['woodLight'],outline=ink)
 else:
  writing(d,10,13,16,5);cloth(d,12,32,original,12,6)
  for x in [37,67]:
   if state=='opened':d.rectangle((x,11,x+22,40),fill=P['woodLight'],outline=ink)
   else:writing(d,x+3,13,16,5);cloth(d,x+5,32,original if x==37 else changed,12,6)
 d.rectangle((7,46,29,50),fill=P['mat'],outline=ink)
 d.rectangle((37,46,59,50),fill=P['clothShadeGround'],outline=ink)
 d.rectangle((67,46,89,50),fill=P['clothShadeGround'],outline=ink)
def note(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 if kind=='panels':
  for x in [4,12,20]:d.rectangle((x,5,x+6,19),fill=P['woodLight'],outline=ink)
 elif kind in ['first','clarified','hidden','found']:
  writing(d,5,7,19,3)
  if kind in ['clarified','found']:d.rectangle((4,17,26,19),fill=P['clothGreen'],outline=ink)
 else:writing(d,5,7,19,4)
def comparison(d,kind,state):
 d.rectangle((2,3,29,21),fill=P['woodTop'],outline=ink)
 for x in [4,17]:d.rectangle((x,5,x+10,19),fill=paper,outline=ink);writing(d,x+2,7,6,2)
 if state=='marked':
  cloth(d,6,14,P['clothYellow'] if kind=='yellow' else P['clothGreen'],6,3)
  cloth(d,19,14,P['clothBlue'] if kind=='yellow' else P['clothRed'],6,3)
def corrected(d,kind,state):
 d.rectangle((2,3,29,21),fill=paper,outline=ink);writing(d,5,7,19,3)
 if state in ['bright','marked']:cloth(d,7,16,P['clothYellow'] if kind=='yellow' else P['clothGreen'],16,3)
 if state=='marked':d.line((3,21,28,21),fill=P['clothGreen'])
def front(d,kind,w=64,h=80):
 d.rectangle((3,16,w-4,h-1),fill=P['ledgeTop'],outline=edge)
 d.rectangle((1,9,w-2,18),fill=P['ledgeSide'],outline=edge)
 for x in range(4,w-4,12):d.rectangle((x,2,x+7,10),fill=P['ledgeTop'],outline=edge)
 d.rectangle((w//2-9,h-25,w//2+8,h-1),fill=ink)
 # Nonlinguistic authored evidence panels, no claimed archaeological inscription.
 for x in ([8,39] if w==64 else [8,37,66]):
  d.rectangle((x,27,x+17,45),fill=paper,outline=ink);writing(d,x+3,31,10,4)
 if kind=='gallery':d.line((8,50,w-9,50),fill=P['woodSide'],width=3)
 else:
  for x in [8,w-23]:d.rectangle((x,52,x+14,64),fill=P['woodLight'],outline=ink)
for ref in ['yellow','green']:
 for state in ['closed','opened','compared']:save('fortressOfMemory-watch-'+ref+'-'+state,96,64,lambda d,r=ref,s=state:witnesses(d,r,s))
 for state in ['bright','quiet','marked']:
  save('fortressOfMemory-recover-'+ref+'-'+state,64,64,lambda d,k=ref,s=state:records(d,k,s))
  save('fortressOfMemory-shelter-'+ref+'-'+state,32,24,lambda d,k=ref,s=state:corrected(d,k,s))
 for state in ['unmarked','marked']:save('fortressOfMemory-water-'+ref+'-'+state,32,24,lambda d,k=ref,s=state:comparison(d,k,s))
for kind in ['gallery','workshop']:save('fortressOfMemory-'+kind+'-front',64,80,lambda d,k=kind:front(d,k))
save('fortressOfMemory-summit-front',96,96,lambda d:front(d,'answer',96,96));save('fortressOfMemory-rest-bench-art',48,32,lambda d:bench(d,2,14,43))
for name,k in [('first-clue','first'),('clarified-clue','clarified'),('panels-ready','panels'),('route-account','route'),('model-account','model'),('arrival-account','arrival'),('question-hidden','hidden'),('question-found','found')]:save('fortressOfMemory-'+name,32,24,lambda d,k=k:note(d,k))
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
 save('fortressOfMemory-ground-'+mid,space['w']*16,space['h']*16,paint_ground)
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
        center = {'fortressOfMemorycourt': (21,16),'fortressOfMemoryroute': (18,17),'fortressOfMemorychart': (16,13),'fortressOfMemorywater': (17,17),'fortressOfMemoryshelter': (18,18)}[mid]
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
evidence = {'sourceOnly': True, 'registered': False, 'releaseReady': False, 'maps': 5, 'states': len(DATA['views']), 'views': len(things['screens']), 'originalArtEntries': len(DATA['art']), 'generatedArt': {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in OWN.glob('*.png')}, 'peopleSheetBefore': DATA['hashes']['public/assets/opening/people.png'], 'peopleSheetAfter': hashlib.sha256((ART / 'people.png').read_bytes()).hexdigest(), 'humanReview': 'pending', 'normalBrowserJourneys': 0, 'demoBrowserJourneys': 0, 'nativeAudio': 'native-human-not-recorded; private-generated-placeholder-only'}
(OUT / 'construction.json').write_text(json.dumps(evidence, indent=2))
print(json.dumps({'maps': 5, 'views': evidence['views'], 'originalArtEntries': evidence['originalArtEntries'], 'sourceOnly': True}))
