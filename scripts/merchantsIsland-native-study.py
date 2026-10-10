#!/usr/bin/env python3
"""Private original Merchants’ Island composition. No production or owner writes."""
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'.local/merchantsIsland'
DATA=json.loads((OUT/'source.json').read_text()); ART=ROOT/'public/assets/opening'; OWN=OUT/'art'; PNG=OUT/'png'
OWN.mkdir(parents=True,exist_ok=True); PNG.mkdir(parents=True,exist_ok=True)
P=DATA['palette']; ink=P['woodInk']; paper=P['clothWhite']; edge=P['wallEdge']
def save(name,w,h,paint):
 im=Image.new('RGBA',(w,h));paint(ImageDraw.Draw(im));im.save(OWN/(name+'.png'))
def bench(d,x,y,w=28):
 d.rectangle((x,y,x+w,y+7),fill=P['woodLight'],outline=ink)
 for xx in [x+3,x+w-5]:d.rectangle((xx,y+7,xx+3,y+13),fill=P['woodTop'])
 d.rectangle((x,y-7,x+w,y-1),fill=P['woodTop'],outline=ink)
def dates(d,x,y,n=4):
 d.rectangle((x,y,x+21,y+10),fill=P['woodLight'],outline=ink)
 for i in range(n):
  xx=x+3+(i%4)*4; yy=y+3+(i//4)*3
  d.rectangle((xx,yy,xx+2,yy+1),fill=P['woodSide'])
def cloth(d,x,y,n=3):
 for i in range(n):
  d.rectangle((x+i*5,y,x+i*5+4,y+12),fill=P['clothBlue'],outline=ink)
  d.line((x+i*5+1,y+3,x+i*5+3,y+3),fill=P['clothShadeGround'])
def sign_scene(d,kind,state):
 # Scale and measurement worktop are original native structures, no copied icons.
 d.rectangle((3,27,60,53),fill=P['woodTop'],outline=ink)
 for x in [7,52]:d.rectangle((x,53,x+4,63),fill=P['woodSide'])
 d.line((32,5,32,28),fill=ink,width=2);d.line((12,11,51,11),fill=ink,width=2)
 for x in [14,49]:
  d.line((x,12,x,21),fill=ink);d.rectangle((x-9,21,x+9,25),fill=P['woodLight'],outline=ink)
 if kind=='dates':
  if state not in ['quiet','declined']:dates(d,7,30,4)
  if state in ['bright','marked']:dates(d,7,41,4)
 else:cloth(d,10,32,0 if state in ['quiet','declined'] else 2 if state=='reduced' else 3)
 d.rectangle((37,32,55,43),fill=paper,outline=ink)
 for i in range(0 if state in ['quiet','declined'] else 2 if state=='reduced' else 4 if kind=='dates' else 3):d.line((40+i*3,35,40+i*3,40),fill=ink)
 if state in ['marked','reduced']:d.line((38,45,55,45),fill=P['clothGreen'],width=2)
def requests(d,kind):
 d.rectangle((2,27,93,54),fill=P['woodTop'],outline=ink)
 dates(d,7,30,8);cloth(d,64,30,3)
 for x,n in [(8,4),(53,3)]:
  d.rectangle((x,3,x+32,24),fill=paper,outline=ink)
  for i in range(n):d.line((x+4+i*6,7,x+4+i*6,11),fill=ink)
  for y in [15,19]:d.line((x+4,y,x+28,y),fill=ink)
 for x in [8,81]:d.rectangle((x,54,x+4,63),fill=P['woodSide'])
 d.rectangle((9 if kind=='dates' else 54,24,38 if kind=='dates' else 83,26),fill=P['clothGreen'])
def note(d,kind):
 # Physical ledger leaves attached to actual support tables; marks are illustrative, not Arabic glyphs.
 d.rectangle((2,3,29,21),fill=paper,outline=ink)
 if kind=='panels':
  for x in [4,12,20]:d.rectangle((x,5,x+6,19),fill=P['woodLight'],outline=ink)
 else:
  for y in [7,11,15]:d.line((5,y,26,y),fill=ink)
  d.line((16,5,16,19),fill=P['clothBlue'])
  if kind in ['clarified','found']:d.line((4,19,27,19),fill=P['clothGreen'],width=1)
def stock(d,kind,state):
 if state=='settled':
  note(d,'clarified');return
 if kind=='dates':
  if state=='full':dates(d,5,1,4);dates(d,5,12,4)
  else:dates(d,5,9,0 if state=='declined' else 4)
 else:cloth(d,7,7,0 if state=='declined' else 2 if state=='reduced' else 3)
 if state=='declined':d.rectangle((3,3,28,20),outline=ink);d.line((5,18,26,18),fill=P['clothRed'])
 else:d.rectangle((2,21,29,23),fill=P['woodTop'])
def returned(d,kind,state):
 note(d,'clarified' if state=='marked' else 'first')
 d.line((5,8,13 if kind=='dates' else 23,8),fill=P['clothBlue'])
def front(d,kind,w=64,h=80):
 d.rectangle((4,20,w-5,h-1),fill=P['ledgeTop'],outline=edge)
 d.rectangle((1,12,w-2,23),fill=P['mat'],outline=ink)
 for x in [9,w-10]:d.rectangle((x,23,x+3,h-2),fill=P['woodTop'])
 d.rectangle((w//2-9,h-25,w//2+8,h-1),fill=ink)
 d.rectangle((10,32,w-11,45),fill=P['woodTop'],outline=ink)
 if kind=='gallery':dates(d,17,33,8)
 elif kind=='workshop':cloth(d,17,32,3)
 else:
  for x in [15,w-34]:d.rectangle((x,49,x+20,64),fill=paper,outline=ink);d.line((x+3,54,x+17,54),fill=ink)
for ref in ['dates','cloth']:save('merchantsIsland-watch-'+ref,96,64,lambda d,r=ref:requests(d,r))
for kind in ['dates','cloth']:
 for state in ['bright','quiet','marked','reduced','declined']:
  save('merchantsIsland-weigh-'+kind+'-'+state,64,64,lambda d,k=kind,s=state:sign_scene(d,k,s))
  if state in ['bright','quiet','marked']:save('merchantsIsland-shelter-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:returned(d,k,s))
 for state in ['unmarked','marked']:save('merchantsIsland-water-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:stock(d,k,'full'))
 for state in ['full','reduced','declined','settled']:save('merchantsIsland-stock-'+kind+'-'+state,32,24,lambda d,k=kind,s=state:stock(d,k,s))
 for direction in ['up','down','left','right']:
  def held(d,k=kind,di=direction):
   if k=='dates':
    d.rectangle((0,3,13,8),fill=P['woodLight'],outline=ink)
    for x in [2,5,8,11]:d.rectangle((x,4,x+1,5),fill=P['woodSide'])
   else:
    d.rectangle((1,1,12,7),fill=P['clothBlue'],outline=ink)
    for x in [4,8]:d.line((x,2,x,6),fill=P['clothShadeGround'])
   if di in ['left','right']:d.line((0,8,13,8),fill=P['woodSide'])
  save('merchantsIsland-held-'+kind+'-'+direction,14,9,held)
for kind in ['gallery','workshop']:save('merchantsIsland-'+kind+'-front',64,80,lambda d,k=kind:front(d,k))
save('merchantsIsland-summit-front',96,96,lambda d:front(d,'office',96,96));save('merchantsIsland-rest-bench-art',48,32,lambda d:bench(d,2,14,43))
for name,k in [('first-clue','first'),('clarified-clue','clarified'),('panels-ready','panels'),('route-account','route'),('model-account','model'),('arrival-account','arrival'),('question-hidden','hidden'),('question-found','found')]:save('merchantsIsland-'+name,32,24,lambda d,k=k:note(d,k))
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
 save('merchantsIsland-ground-'+mid,space['w']*16,space['h']*16,paint_ground)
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
        center = {'merchantsIslandcourt': (21,16),'merchantsIslandroute': (18,17),'merchantsIslandchart': (16,13),'merchantsIslandwater': (17,17),'merchantsIslandshelter': (18,18)}[mid]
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

poses={}
for goods in ['dates','cloth']:
 for di,index in [('up',3),('down',0),('left',1),('right',2)]:
  actor=people.crop((index*64,0,index*64+16,24))
  prop=image('merchantsIsland-held-'+goods+'-'+di)
  grip={'up':(1,7),'down':(1,13),'left':(-3,11),'right':(5,11)}[di]
  pose=Image.new('RGBA',(40,40),P['sand']);origin=(12,8)
  if di=='up':pose.alpha_composite(prop,(origin[0]+grip[0],origin[1]+grip[1]))
  pose.alpha_composite(actor,origin)
  if di!='up':pose.alpha_composite(prop,(origin[0]+grip[0],origin[1]+grip[1]))
  name='held-'+goods+'-'+di+'.png';pose.resize((240,240),Image.Resampling.NEAREST).save(PNG/name)
  poses[name]={'asset':'merchantsIsland-held-'+goods+'-'+di,'nativeSize':[14,9],'actorSize':[16,24],'grip':list(grip),'back':di=='up','sourceOnly':True,'animationAccepted':False,'humanAccepted':False}
(OUT/'held-poses.json').write_text(json.dumps(poses,indent=2))
print(json.dumps({'nativeHeldPoses':len(poses),'playerAccepted':False}))
