"""Build the first playable courtyard at native pixel size from owned, approved art."""
from pathlib import Path
from PIL import Image, ImageDraw
import json, sys, random, importlib.util, shutil
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'docs/stills'))
import sprites
OUT=ROOT/'public/assets/living-world'; OUT.mkdir(exist_ok=True)
for name in ['NotoNaskhArabic.ttf','NotoNaskhArabic-OFL.txt']:
    shutil.copyfile(ROOT/'docs/stills-v2-opus61/assets'/name,OUT/name)
(OUT/'CREDITS.txt').write_text('World art: Kenmi and VectoRaith, used from owned packs.\nCast and animated props: Go-Go Arabic.\nNoto Naskh Arabic: The Noto Project Authors, SIL OFL 1.1. See NotoNaskhArabic-OFL.txt.\n')
STILLS=ROOT/'docs/stills-living-courtyard'; STILLS.mkdir(exist_ok=True)
MK=ROOT/'docs/mockups/assets'; VR=ROOT/'public/assets/vectoraith'
W,H=576,416; TILE=16
palette={'sand':'#e4a066','sandShade':'#d38f58','path':'#ecb47f','shadow':'#493025','soil':'#975c3b','furrow':'#75472f','leaf':'#477947','leafLight':'#86a95d','water':'#00d1e0','rim':'#f3ddb2'}
textures={}; props=[]; blocks=set(); rng=random.Random(1031)
def texture(key,img):
    img.save(OUT/(key+'.png'));textures[key]={'width':img.width,'height':img.height};return img

def load(path):return Image.open(path).convert('RGBA')
for key in ['palm','palm-small','acacia','rock','rock-big','pot','jar','sack','well','flower','flower2','tuft','tuft2','stall-red','rug-red']:
    texture(key,load(MK/(key+'.png')))
for key in ['house-b','fruit-shop','fruit-stall','banner']:
    texture(key,load(VR/(key+'.png')))
texture('table',load(ROOT/'public/assets/kenmi/base/buildings/house-decor/tables.png').crop((0,8,32,32)))
dough=Image.new('RGBA',(12,8));ImageDraw.Draw(dough).ellipse((0,1,11,7),fill='#f7d69b',outline='#975c3b');texture('dough',dough)
texture('bread',load(ROOT/'public/assets/kenmi/base/icons/outline/food-icons-outline.png').crop((48,0,64,16)))
spec=importlib.util.spec_from_file_location('approved_samples',ROOT/'docs/stills-living-world/build.py')
samples=importlib.util.module_from_spec(spec);spec.loader.exec_module(samples)
for key,fn in [('bread-oven',samples.oven),('hanging-lantern',samples.lantern),('laundry-line',samples.laundry),('tea-table',samples.tea),('reeds',samples.reeds)]:
    frames=[fn(f) for f in range(16)];w,h=frames[0].size;sheet=Image.new('RGBA',(w*16,h))
    for i,im in enumerate(frames):sheet.alpha_composite(im,(i*w,0))
    texture(key,sheet);textures[key].update(frameWidth=w,frameHeight=h,frames=16)
oven=load(OUT/'bread-oven.png').crop((0,0,32,48))
od=ImageDraw.Draw(oven);od.rectangle((0,0,31,11),fill=(0,0,0,0));od.rectangle((11,34,22,39),fill='#493025')
texture('oven-cold',oven)
# Approved cast, with two restrained step poses made by shifting the foot clusters.
for key,cast in [('player','amal'),('yasmin','maryam'),('omar','yusuf'),('hassan','hassan')]:
    sheet=Image.new('RGBA',(16*12,24))
    for di,direction in enumerate(['down','left','right','up']):
        im=sprites.cast_sprite(cast,'side' if direction in ['left','right'] else direction)
        if direction=='left':im=im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        for f in range(3):
            pose=im.copy()
            if f:
                feet=im.crop((0,21,16,24));ImageDraw.Draw(pose).rectangle((0,21,15,23),fill=(0,0,0,0))
                pose.alpha_composite(feet,((-1 if f==1 else 1),21))
            sheet.alpha_composite(pose,((di*3+f)*16,0))
    texture(key,sheet);textures[key].update(frameWidth=16,frameHeight=24,frames=12)

def block(rect):
    x,y,w,h=rect
    for yy in range(y,y+h):
        for xx in range(x,x+w):blocks.add((xx,yy))
def add(key,x,y,name=None,solid=None,**extra):
    m=textures[key];p={'key':key,'x':x,'y':y,'name':name or key,'w':m.get('frameWidth',m['width']),'h':m.get('frameHeight',m['height']),**extra};props.append(p)
    if solid:block(solid);p['footprint']=solid
# Ground and clear connective lanes.
ground=Image.new('RGBA',(W,H),palette['sand']);d=ImageDraw.Draw(ground)
for rect in [(64,184,528,232),(176,112,352,288),(400,176,480,352)]:d.rectangle(rect,fill=palette['path'])
pave=load(MK/'tile-pave.png')
for y in range(160,256,16):
    for x in range(192,368,16):ground.alpha_composite(pave,(x,y))
for _ in range(340):
    x=rng.randrange(W);y=rng.randrange(H)
    if (64<x<528 and 178<y<237) or (185<x<372 and 155<y<260):continue
    d.line((x,y,x+1,y),fill=palette['sandShade'])
for x,y in [(64,290),(395,325),(475,50),(112,150),(345,285),(80,252),(464,365),(194,80),(357,79),(62,66)]:
    ground.alpha_composite(load(MK/'tuft.png'),(x,y))
# Small irrigation garden and channel use the approved pond colour.
d.rectangle((394,260,504,342),fill=palette['soil'])
for y in range(274,342,16):d.line((400,y,500,y),fill=palette['furrow'],width=3)
for y in range(272,338,16):
    for x in range(408,502,16):
        d.line((x,y,x,y-5),fill=palette['leaf']);d.line((x-3,y-4,x,y-2,x+3,y-6),fill=palette['leafLight'],width=2)
block((24,16,8,6))
d.rectangle((376,253,386,349),fill=palette['rim']);d.rectangle((378,255,384,347),fill=palette['furrow']);block((23,16,1,6))
# Architecture frames the shared work area.
add('house-b',216,65,'Yasmin’s bakery',(13,4,6,6))
add('house-b',64,76,'Flour store',(4,4,5,7))
add('fruit-shop',410,75,'Hassan’s shop',(25,4,6,6))
add('bread-oven',312,124,'Working bread oven',(19,9,3,2),role='oven')
add('table',231,164,'Preparation table',(14,10,2,2),role='worktable')
add('table',270,233,'Bread counter',(16,14,3,2),role='counter')
add('well',112,218,'Courtyard well',(7,15,2,2),role='well')
add('fruit-stall',420,166,'Hassan’s delivery counter',(26,10,3,2),role='market')
add('tea-table',187,296,'Tea and rest',(11,19,2,2),role='rest')
add('laundry-line',254,57,'Laundry over the back lane')
add('banner',367,81,'Courtyard banner')
for key,x,y,foot in [('sack',80,158,(5,10,1,1)),('sack',96,155,(6,10,1,1)),('sack',285,160,(18,10,1,1)),('jar',294,178,(18,11,1,1)),('pot',375,154,(23,10,1,1)),('jar',478,164,(30,11,1,1)),('pot',355,236,(22,15,1,1))]:add(key,x,y,solid=foot)
for x,y in [(203,114),(351,202),(466,123)]:add('hanging-lantern',x,y,'Hanging lantern')
for x,y in [(16,10),(80,4),(140,0),(350,4),(480,0),(526,39),(3,113),(16,291),(80,346),(188,365),(306,357),(484,350),(535,288)]:
    add('palm',x,y,'Palm', (max(0,x//16+1),min(23,y//16+3),1,2))
for x,y in [(6,370),(111,376),(337,380),(511,362),(3,241),(539,179)]:add('rock',x,y,'Boundary rock',(x//16,y//16+1,2,2))
for x,y in [(36,187),(168,246),(329,275),(473,228),(161,345),(498,299)]:add('flower',x,y,'Flowers at the edge')
# Deliberate edge enclosure and isolated water collision, never rough prop scaling.
for x in range(W//16):blocks.add((x,0));blocks.add((x,H//16-1))
for y in range(H//16):blocks.add((0,y));blocks.add((W//16-1,y))
texture('ground',ground)
# Projected silhouettes make a consistent ground contact layer.
shadow=Image.new('RGBA',(W,H))
for p in props:
    if p['key'] in ['flower','banner','laundry-line','hanging-lantern']:continue
    im=load(OUT/(p['key']+'.png')).crop((0,0,p['w'],p['h']))
    mask=im.getchannel('A');sil=Image.new('RGBA',im.size,palette['shadow']);sil.putalpha(mask.point(lambda a:a*35//255))
    compressed=sil.resize((im.width,max(3,im.height//4)),Image.Resampling.NEAREST)
    shadow.alpha_composite(compressed,(p['x']+5,p['y']+p['h']-5))
texture('shadows',shadow)
world={'width':W,'height':H,'tile':16,'textures':textures,'props':props,'blocked':[list(p) for p in sorted(blocks)],'spawn':[16,13],
'actors':[{'id':'yasmin','name':'Yasmin','tile':[17,12]},{'id':'omar','name':'Omar','tile':[10,12]},{'id':'hassan','name':'Hassan','tile':[27,12]}],
'stations':[{'id':'well','name':'Draw water','tile':[8,17]},{'id':'bakery','name':'Yasmin’s bakery','tile':[17,12]},{'id':'counter','name':'Bread counter','tile':[18,16]},{'id':'market','name':'Hassan’s stall','tile':[27,12]},{'id':'rest','name':'Rest at the tea table','tile':[12,21]},{'id':'store','name':'Omar’s flour store','tile':[6,12]}],
'workplaces':{'mixing':[15,12],'baking':[20,12],'counter':[19,16],'flour':[6,12],'garden':[29,22],'home':[18,12]},
'lights':[{'x':218,'y':137,'radius':44},{'x':325,'y':160,'radius':53,'oven':True},{'x':362,'y':225,'radius':50},{'x':474,'y':145,'radius':47}], 'palette':palette}
# Every usable station must be walkable and connected to spawn.
walk=set();todo=[tuple(world['spawn'])]
while todo:
    p=todo.pop()
    if p in walk or p in blocks or not(0<=p[0]<W//16 and 0<=p[1]<H//16):continue
    walk.add(p);todo.extend([(p[0]+1,p[1]),(p[0]-1,p[1]),(p[0],p[1]+1),(p[0],p[1]-1)])
for station in world['stations']:assert tuple(station['tile']) in walk,station
for name,tile in world['workplaces'].items():assert tuple(tile) in walk,(name,tile)
(OUT/'world.json').write_text(json.dumps(world,indent=2)+'\n')
# Render actual placement data, with people, before the runtime implementation.
still=ground.copy();still.alpha_composite(shadow)
items=[]
for p in props:items.append((p['y']+p['h'],p['x'],p['y'],load(OUT/(p['key']+'.png')).crop((0,0,p['w'],p['h']))))
for a in [{'id':'player','tile':world['spawn']},*world['actors']]:
    x,y=a['tile'];items.append((y*16+16,x*16,y*16-8,load(OUT/(a['id']+'.png')).crop((0,0,16,24))))
for _,x,y,im in sorted(items,key=lambda v:v[0]):still.alpha_composite(im,(x,y))
still.resize((W*2,H*2),Image.Resampling.NEAREST).save(STILLS/'01-courtyard.png')
things=[{'name':p['name'],'kind':'world object','x':p['x']/16,'y':p['y']/16,'w':p['w']/16,'h':p['h']/16} for p in props]
things.extend({'name':a['id'],'kind':'person','x':a['tile'][0],'y':a['tile'][1]-.5,'w':1,'h':1.5} for a in [{'id':'player','tile':world['spawn']},*world['actors']])
(STILLS/'things.json').write_text(json.dumps({'screens':{'01-courtyard.png':{'label':'Working bakery courtyard, initial composition','squarePx':16,'zoom':2,'camera':[0,0],'things':things}}},indent=2)+'\n')
# Only existing vocabulary is exported. No invented pronunciation recordings.
vocab=json.loads((ROOT/'src/data/vocabulary.json').read_text())
(OUT/'words.json').write_text(json.dumps({v['id']:v for v in vocab if v['id'] in ['water_1','bread_1']},ensure_ascii=False,indent=2)+'\n')
print(f'Built native courtyard: {len(props)} placed objects, {len(walk)} reachable squares, 6 reachable stations.')
