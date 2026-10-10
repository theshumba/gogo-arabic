#!/usr/bin/env python3
"""Private original Mountain of Words composition. No production or owner writes."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'.local/mountainOfWords'
DATA=json.loads((OUT/'source.json').read_text()); ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def boot(d,x,y,color):
 d.rectangle((x,y,x+3,y+7),fill=color);d.rectangle((x,y+5,x+6,y+8),fill=color)
def steps(d,kind,state):
 for i in range(4):
  y=14+i*11;d.rectangle((3,y,60,y+10),fill=P['ledgeTop'],outline=edge);d.line((3,y+9,60,y+9),fill=P['channelStone'])
 for x in ([25] if kind=='single' else [16,39]):
  boot(d,x,19,P['clothBlue'] if state!='quiet' else P['woodTop']);boot(d,x+4,37,P['clothBlue'] if state!='quiet' else P['woodTop'])
 if state=='marked':d.rectangle((5,49,24,58),fill=paper,outline=ink);d.line((9,54,19,54),fill=ink)
def family(d,kind):
 d.rectangle((2,2,93,61),fill=P['woodTop'],outline=ink);d.rectangle((6,6,89,51),fill=paper)
 for x in [12,38,64]:
  d.rectangle((x,13,x+18,42),fill=P['woodLight'],outline=ink)
  for yy in [20,28,36]:d.line((x+4,yy,x+14,yy),fill=ink,width=2)
 d.line((16,47,76,47),fill=P['clothBlue'],width=2)
 for x in ([42] if kind=='single' else [30,57]):boot(d,x,51,P['clothBlue'])
 for x in [12,77]:d.rectangle((x,61,x+5,63),fill=ink)
def note(d,kind):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 for x in [6,14,22]:d.line((x,7,x,15),fill=P['clothBlue'],width=2)
 if kind in ['clarified','model']:d.line((6,17,22,17),fill=P['clothGreen'],width=2)
 elif kind=='panels':
  for x in [4,12,20]:d.rectangle((x,5,x+6,19),fill=P['woodLight'],outline=ink)
 elif kind=='arrival':boot(d,11,8,P['clothBlue'])
 elif kind=='route':d.line((5,17,26,7),fill=ink,width=2)
 elif kind=='found':d.rectangle((2,16,9,21),fill=P['clothYellow'],outline=ink)
def participant(d,kind,state,event=False):
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 for x in ([11] if kind=='single' else [7,19]):boot(d,x,7,P['clothBlue'] if state!='quiet' else P['woodTop'])
 if event:d.line((5,18,25,6),fill=P['clothGreen'],width=2)
 if state=='marked':d.rectangle((4,17,27,20),fill=P['woodLight'],outline=ink)
def front(d,kind,w=64,h=80):
 d.rectangle((4,24,w-5,h-1),fill=P['ledgeTop'],outline=edge);d.polygon([(0,25),(w//2,8),(w-1,25)],fill=P['woodTop'],outline=ink)
 d.rectangle((w//2-9,h-25,w//2+8,h-1),fill=ink)
 d.rectangle((9,32,w-10,45),fill=paper,outline=ink)
 if kind=='gallery':
  for x in [16,29,42]:d.line((x,35,x,42),fill=P['clothBlue'],width=2)
 else:
  for x in [13,27,41]:d.rectangle((x,35,x+8,41),fill=P['woodLight'],outline=ink)
def bench(d):
 d.rectangle((2,12,45,22),fill=P['woodLight'],outline=ink)
 for x in [6,37]:d.rectangle((x,22,x+4,31),fill=P['woodTop'],outline=ink)
 d.rectangle((2,5,45,11),fill=P['woodTop'],outline=ink)
for ref in ['single','shared']:save('mountainOfWords-watch-'+ref,96,64,lambda d,r=ref:family(d,r))
for kind in ['single','shared']:
 for state in ['bright','quiet','marked']:
  save('mountainOfWords-arch-'+kind+'-'+state,64,64,lambda d,k=kind,s=state:steps(d,k,s))
  save('mountainOfWords-shelter-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:participant(d,k,s))
 for state in ['unmarked','marked']:save('mountainOfWords-water-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:participant(d,k,s,True))
for kind in ['gallery','workshop']:save('mountainOfWords-'+kind+'-front',64,80,lambda d,k=kind:front(d,k))
save('mountainOfWords-summit-front',96,96,lambda d:front(d,'gallery',96,96));save('mountainOfWords-rest-bench-art',48,32,bench)
for name,k in [('first-clue','first'),('clarified-clue','clarified'),('panels-ready','panels'),('route-account','route'),('model-account','model'),('arrival-account','arrival'),('question-hidden','hidden'),('question-found','found')]:save('mountainOfWords-'+name,32,24,lambda d,k=k:note(d,k))
save('mountainOfWords-word-jadhr',32,24,lambda d:note(d,'model'));save('mountainOfWords-word-saaid',32,24,lambda d:participant(d,'single','bright'))
for mid,space in DATA['spaces'].items():
 if space['interior']:continue
 def paint_ground(d,space=space):
  d.rectangle((0,0,space['w']*16-1,space['h']*16-1),fill=P['ledgeTop'])
  for y,row in enumerate(space['ground']):
   for x,c in enumerate(row):
    if c=='=':
     d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['path']);d.line((x*16,y*16+15,x*16+15,y*16+15),fill=P['pathEdge'])
    elif c=='B':d.rectangle((x*16,y*16,x*16+15,y*16+15),fill=P['wallEdge'])
    elif (x+y)%3==0:d.line((x*16+3,y*16+10,x*16+9,y*16+10),fill=P['channelStone'])
 save('mountainOfWords-ground-'+mid,space['w']*16,space['h']*16,paint_ground)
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
        center = {'mountainOfWordscourt': (21,16),'mountainOfWordsroute': (18,17),'mountainOfWordschart': (16,13),'mountainOfWordswater': (17,14),'mountainOfWordsshelter': (18,18)}[mid]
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
