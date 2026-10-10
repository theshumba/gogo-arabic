#!/usr/bin/env python3
"""Private original Forest of Tales composition. No production or owner writes."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'.local/forestOfTales'
DATA=json.loads((OUT/'source.json').read_text()); ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def bench(d,x,y,w=28):
 d.rectangle((x,y,x+w,y+7),fill=P['woodLight'],outline=ink)
 for xx in [x+3,x+w-5]:d.rectangle((xx,y+7,xx+3,y+13),fill=P['woodTop'])
 d.rectangle((x,y-7,x+w,y-1),fill=P['woodTop'],outline=ink)
def tree(d,x,y,small=False):
 w=14 if small else 30;h=13 if small else 28
 d.rectangle((x+w//2-2,y+h-4,x+w//2+2,y+h+12),fill=P['woodTop'])
 d.ellipse((x,y,x+w,y+h),fill=P['orchardLeafMid'],outline=P['orchardLeafDeep'])
 d.arc((x+4,y+5,x+w-5,y+h-3),20,150,fill=P['orchardLeafHighlight'])
def meeting(d,kind,state):
 d.rectangle((2,5,61,61),fill=P['woodTop'],outline=ink);d.rectangle((5,8,58,49),fill=paper)
 if kind=='bench':bench(d,15,28,30)
 else:tree(d,17,12)
 for x in [10,49]:d.rectangle((x,47,x+3,50),fill=P['clothBlue'] if state!='quiet' else P['woodLight'])
 if state=='marked':d.rectangle((10,54,53,59),fill=paper,outline=ink);d.line((15,56,48,56),fill=ink)
def accounts(d,kind):
 d.rectangle((2,3,93,61),fill=P['woodTop'],outline=ink)
 for x in [7,50]:
  d.rectangle((x,7,x+35,49),fill=paper,outline=ink)
  for y in [33,39,45]:d.line((x+4,y,x+29,y),fill=ink)
  if kind=='bench':bench(d,x+5,22,24)
  else:tree(d,x+11,11,True)
 d.rectangle((9,9,17,14),fill=P['clothYellow'] if kind=='bench' else P['clothGreen'])
 d.rectangle((77,9,86,14),fill=P['orchardLeafHighlight'])
 for x in [12,77]:d.rectangle((x,61,x+5,63),fill=ink)
def note(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 if kind in ['first','clarified','model','hidden','found']:
  d.rectangle((5,6,12,16),outline=ink);d.rectangle((19,6,26,16),outline=ink)
  if kind in ['clarified','found']:d.line((6,18,25,18),fill=P['clothBlue'],width=2)
 elif kind=='panels':
  for x in [4,12,20]:d.rectangle((x,5,x+6,19),fill=P['woodLight'],outline=ink)
 elif kind=='route':
  for x in [4,12,20]:d.rectangle((x,8,x+6,15),outline=ink)
  d.line((5,18,26,18),fill=P['clothBlue'])
 else:bench(d,7,14,18)
def reading(d,kind,state):
 d.rectangle((2,3,29,21),fill=paper,outline=ink);d.polygon([(7,7),(15,8),(23,7),(23,16),(15,17),(7,16)],fill=P['woodLight'],outline=ink);d.line((15,8,15,17),fill=ink)
 d.rectangle((4,4,7,6),fill=P['clothYellow'] if kind=='bench' else P['clothGreen'])
 if state=='marked':d.line((5,19,26,19),fill=P['clothBlue'],width=2)
def garden(d,kind,state):
 d.rectangle((2,3,29,21),fill=paper,outline=ink);bench(d,7,12,18)
 for x in ([9] if kind=='bench' else [9,21]):d.rectangle((x,5,x+2,7),fill=P['clothBlue'] if state!='quiet' else P['woodTop'])
 if state=='marked':d.line((5,19,26,19),fill=P['clothGreen'],width=2)
def front(d,kind,w=64,h=80):
 d.rectangle((4,24,w-5,h-1),fill=P['ledgeTop'],outline=edge);d.polygon([(0,25),(w//2,8),(w-1,25)],fill=P['woodTop'],outline=ink)
 d.rectangle((w//2-9,h-25,w//2+8,h-1),fill=ink);d.rectangle((9,32,w-10,45),fill=paper,outline=ink)
 for x in ([17,37] if kind=='gallery' else [13,27,41]):d.rectangle((x,35,x+7,41),outline=ink)
 if w>64:
  tree(d,2,25,True);tree(d,w-20,25,True)
for ref in ['bench','tree']:save('forestOfTales-watch-'+ref,96,64,lambda d,r=ref:accounts(d,r))
for kind in ['bench','tree']:
 for state in ['bright','quiet','marked']:
  save('forestOfTales-arch-'+kind+'-'+state,64,64,lambda d,k=kind,s=state:meeting(d,k,s))
  save('forestOfTales-shelter-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:garden(d,k,s))
 for state in ['unmarked','marked']:save('forestOfTales-water-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:reading(d,k,s))
for kind in ['gallery','workshop']:save('forestOfTales-'+kind+'-front',64,80,lambda d,k=kind:front(d,k))
save('forestOfTales-summit-front',96,96,lambda d:front(d,'gallery',96,96));save('forestOfTales-rest-bench-art',48,32,lambda d:bench(d,2,14,43))
for name,k in [('first-clue','first'),('clarified-clue','clarified'),('panels-ready','panels'),('route-account','route'),('model-account','model'),('arrival-account','arrival'),('question-hidden','hidden'),('question-found','found')]:save('forestOfTales-'+name,32,24,lambda d,k=k:note(d,k))
save('forestOfTales-word-mushtarak',32,24,lambda d:note(d,'clarified'));save('forestOfTales-word-talkhis',32,24,lambda d:note(d,'route'))
for mid,space in DATA['spaces'].items():
 if space['interior']:continue
 def paint_ground(d,space=space):
  d.rectangle((0,0,space['w']*16-1,space['h']*16-1),fill=P['orchardLeafMid'])
  for y,row in enumerate(space['ground']):
   for x,c in enumerate(row):
    if c=='=':
     d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['path']);d.line((x*16,y*16+15,x*16+15,y*16+15),fill=P['pathEdge'])
    elif c=='B':
     d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['orchardLeafDeep']);d.line((x*16+2,y*16+11,x*16+12,y*16+4),fill=P['orchardLeafHighlight'])
    elif (x+y)%3==0:d.line((x*16+3,y*16+10,x*16+9,y*16+10),fill=P['orchardLeafDeep'])
 save('forestOfTales-ground-'+mid,space['w']*16,space['h']*16,paint_ground)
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
        center = {'forestOfTalescourt': (21,16),'forestOfTalesroute': (18,17),'forestOfTaleschart': (16,13),'forestOfTaleswater': (17,17),'forestOfTalesshelter': (18,18)}[mid]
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
