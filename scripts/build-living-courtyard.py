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
texture('counter-table',load(ROOT/'public/assets/kenmi/base/buildings/house-decor/tables.png').crop((0,32,48,64)))
decor=load(ROOT/'public/assets/kenmi/base/buildings/house-decor/placeable-decoration.png')
def cut_decor(key,box):
    im=decor.crop(box);return texture(key,im.crop(im.getbbox()))
# These are world furnishings from the pack, not enlarged outlined inventory icons.
cut_decor('bread',(0,48,16,64))
cut_decor('carried-water',(96,0,112,16))
cut_decor('teapot',(128,48,144,64))
cut_decor('cup',(96,16,112,32))
texture('boundary-stone',load(ROOT/'public/assets/kenmi/desert/props/desert-rocks.png').crop((32,0,64,32)))
dough=Image.new('RGBA',(12,8));ImageDraw.Draw(dough).ellipse((0,1,11,7),fill='#f7d69b',outline='#975c3b');texture('dough',dough)
spec=importlib.util.spec_from_file_location('approved_samples',ROOT/'docs/stills-living-world/build.py')
samples=importlib.util.module_from_spec(spec);spec.loader.exec_module(samples)
for key,fn in [('bread-oven',samples.oven),('hanging-lantern',samples.lantern)]:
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
# Local ground contact rectangles, independent of sprite padding or elevated canopies.
# Every instance derives its collision from the same placement used to draw it.
ground_boxes={
    'house-b':(0,26,76,51), 'fruit-shop':(2,27,76,53),
    'bread-oven':(2,32,29,11), 'table':(1,10,30,13),
    'counter-table':(1,15,46,16), 'well':(3,30,25,17),
    'fruit-stall':(0,7,38,11), 'sack':(2,6,13,10),
    'jar':(1,5,14,11), 'pot':(3,6,12,10),
    'palm':(20,48,9,11), 'boundary-stone':(6,18,22,13),
    'banner':(0,52,5,9),
}
def add(key,x,y,name=None,**extra):
    m=textures[key];p={'key':key,'x':x,'y':y,'name':name or key,'w':m.get('frameWidth',m['width']),'h':m.get('frameHeight',m['height']),**extra};props.append(p)
    if key in ground_boxes:
        bx,by,bw,bh=ground_boxes[key]
        p['groundBox']=[x+bx,y+by,bw,bh]
        tx,ty=(x+bx)//16,(y+by)//16
        rect=[tx,ty,(x+bx+bw-1)//16-tx+1,(y+by+bh-1)//16-ty+1]
        block(rect);p['footprint']=rect;p['depth']=y+by+bh
    else:p['depth']=y+p['h']
    return p
def attach(parent,key,dx,dy,**extra):
    m=textures[key]
    item={'key':key,'x':parent['x']+dx,'y':parent['y']+dy,'w':m['width'],'h':m['height'],'depth':parent['depth']+.1,**extra}
    parent.setdefault('attachments',[]).append(item)
    return item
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
bakery=add('house-b',216,65,'Yasmin’s bakery',role='bakery-building')
store=add('house-b',64,76,'Flour store')
shop=add('fruit-shop',410,75,'Hassan’s shop')
add('bread-oven',312,124,'Working bread oven',role='oven')
prep=add('table',231,164,'Preparation table',role='worktable',surface=[2,1,28,13])
attach(prep,'dough',9,2,condition='mixing')
counter=add('counter-table',264,224,'Bread counter',role='counter',surface=[2,1,44,22])
for dx in [5,19,33]:attach(counter,'bread',dx,9,condition='bread')
add('well',112,218,'Courtyard well',role='well')
market=add('counter-table',416,160,'Hassan’s delivery counter',role='market',surface=[2,1,44,22])
for dx in [5,19,33]:attach(market,'bread',dx,9,condition='delivery')
# Tea belongs on a normal table in a furnished nook, never as a giant floor kettle.
ground.alpha_composite(load(MK/'rug-red.png'),(176,292))
tea=add('table',184,296,'Tea and rest',role='rest',surface=[2,1,28,13])
attach(tea,'teapot',6,1)
attach(tea,'cup',21,3)
# Supplies sit beside the building that uses them, with a clear front work lane.
for key,x,y,name in [('sack',116,144,'Flour beside the store'),('sack',128,146,'Flour delivery'),('sack',292,148,'Flour beside the oven'),('jar',306,168,'Baking water beside the oven')]:
    add(key,x,y,name)
# Wall brackets visibly begin on the masonry. Depth is inherited from the wall.
for wall,dx,dy in [(bakery,60,49),(store,60,49),(shop,61,51)]:
    lamp=add('hanging-lantern',wall['x']+dx,wall['y']+dy,'Wall lantern',support=wall['name'])
    lamp['depth']=wall['depth']+.2
add('banner',394,88,'Banner beside Hassan’s doorway')
for x,y in [(16,10),(80,4),(140,0),(350,4),(480,0),(526,39),(3,113),(16,291),(80,346),(188,365),(306,357),(484,350),(535,288)]:
    add('palm',x,y,'Palm')
for x,y in [(48,344),(80,355),(318,362),(349,375),(512,301),(527,325)]:add('boundary-stone',x,y,'Stone at the palm grove edge')
for x,y in [(100,258),(135,254),(171,319),(217,316),(488,343)]:add('flower',x,y,'Flowers beside the well, tea nook and garden')
# Deliberate edge enclosure and isolated water collision, never rough prop scaling.
for x in range(W//16):blocks.add((x,0));blocks.add((x,H//16-1))
for y in range(H//16):blocks.add((0,y));blocks.add((W//16-1,y))
texture('ground',ground)
# Projected silhouettes make a consistent ground contact layer.
shadow=Image.new('RGBA',(W,H))
for p in props:
    if p['key'] in ['flower','banner','hanging-lantern']:continue
    im=load(OUT/(p['key']+'.png')).crop((0,0,p['w'],p['h']))
    mask=im.getchannel('A');sil=Image.new('RGBA',im.size,palette['shadow']);sil.putalpha(mask.point(lambda a:a*35//255))
    compressed=sil.resize((im.width,max(3,im.height//4)),Image.Resampling.NEAREST)
    shadow.alpha_composite(compressed,(p['x']+5,p['y']+p['h']-5))
texture('shadows',shadow)
world={'width':W,'height':H,'tile':16,'textures':textures,'props':props,'blocked':[list(p) for p in sorted(blocks)],'spawn':[16,13],
'actors':[{'id':'yasmin','name':'Yasmin','tile':[17,12]},{'id':'omar','name':'Omar','tile':[10,12]},{'id':'hassan','name':'Hassan','tile':[27,12]}],
'stations':[{'id':'well','name':'Draw water','tile':[8,17]},{'id':'bakery','name':'Yasmin’s bakery','tile':[17,12]},{'id':'counter','name':'Bread counter','tile':[18,16]},{'id':'market','name':'Hassan’s stall','tile':[27,12]},{'id':'rest','name':'Rest at the tea table','tile':[12,20]},{'id':'store','name':'Omar’s flour store','tile':[6,12]}],
'workplaces':{'mixing':[15,12],'baking':[20,12],'counter':[19,16],'flour':[6,12],'garden':[29,22],'home':[18,12]},
'lights':[{'x':p['x']+9,'y':p['y']+18,'radius':44} for p in props if p['key']=='hanging-lantern']+[{'x':325,'y':160,'radius':53,'oven':True}], 'palette':palette}
# Every usable station must be walkable and connected to spawn.
walk=set();todo=[tuple(world['spawn'])]
while todo:
    p=todo.pop()
    if p in walk or p in blocks or not(0<=p[0]<W//16 and 0<=p[1]<H//16):continue
    walk.add(p);todo.extend([(p[0]+1,p[1]),(p[0]-1,p[1]),(p[0],p[1]+1),(p[0],p[1]-1)])
for station in world['stations']:assert tuple(station['tile']) in walk,station
for name,tile in world['workplaces'].items():assert tuple(tile) in walk,(name,tile)
# Structural art checks protect the relationships the first build missed.
for p in props:
    if 'surface' in p:
        sx,sy,sw,sh=p['surface']
        for item in p.get('attachments',[]):
            assert p['x']+sx <= item['x'] and item['x']+item['w'] <= p['x']+sx+sw,(p['name'],'overhanging item')
            assert p['y']+sy <= item['y'] and item['y']+item['h'] <= p['y']+sy+sh,(p['name'],'item outside tabletop')
    if p['key']=='hanging-lantern':
        support=next(q for q in props if q['name']==p['support'])
        assert support['x'] <= p['x']+1 < support['x']+support['w']
        assert support['y']+26 <= p['y']+1 < support['y']+support['h']
    if 'groundBox' in p:
        bx,by,bw,bh=p['groundBox']
        assert p['x']<=bx and bx+bw<=p['x']+p['w']
        assert p['y']<=by and by+bh<=p['y']+p['h']
        assert all((xx,yy) in blocks for yy in range(by//16,(by+bh-1)//16+1) for xx in range(bx//16,(bx+bw-1)//16+1))
assert textures['bread']['width']<=10 and textures['bread']['height']<=8
assert textures['carried-water']['width']<=8 and textures['carried-water']['height']<=10
(OUT/'world.json').write_text(json.dumps(world,indent=2)+'\n')
# Render actual placement data, with people, before the runtime implementation.
still=ground.copy();still.alpha_composite(shadow)
items=[]
for p in props:
    key='oven-cold' if p.get('role')=='oven' else p['key']
    items.append((p['depth'],p['x'],p['y'],load(OUT/(key+'.png')).crop((0,0,p['w'],p['h']))))
    for a in p.get('attachments',[]):
        if 'condition' not in a:items.append((a['depth'],a['x'],a['y'],load(OUT/(a['key']+'.png'))))
for a in [{'id':'player','tile':world['spawn']},*world['actors']]:
    x,y=a['tile'];items.append((y*16+16,x*16,y*16-8,load(OUT/(a['id']+'.png')).crop((0,0,16,24))))
for _,x,y,im in sorted(items,key=lambda v:v[0]):still.alpha_composite(im,(x,y))
still.resize((W*2,H*2),Image.Resampling.NEAREST).save(STILLS/'01-courtyard.png')
things=[{'name':p['name'],'kind':'world object','x':p['x']/16,'y':p['y']/16,'w':p['w']/16,'h':p['h']/16,'note':f"Ground contact: {p.get('groundBox','none')}; supported by {p.get('support','ground')}"} for p in props]
things.extend({'name':a['key'],'kind':'surface object','x':a['x']/16,'y':a['y']/16,'w':a['w']/16,'h':a['h']/16,'note':f"On {p['name']}"} for p in props for a in p.get('attachments',[]))
things.extend({'name':a['id'],'kind':'person','x':a['tile'][0],'y':a['tile'][1]-.5,'w':1,'h':1.5} for a in [{'id':'player','tile':world['spawn']},*world['actors']])
(STILLS/'things.json').write_text(json.dumps({'screens':{'01-courtyard.png':{'label':'Working bakery courtyard, initial composition','squarePx':16,'zoom':2,'camera':[0,0],'things':things}}},indent=2)+'\n')
# Only existing vocabulary is exported. No invented pronunciation recordings.
vocab=json.loads((ROOT/'src/data/vocabulary.json').read_text())
(OUT/'words.json').write_text(json.dumps({v['id']:v for v in vocab if v['id'] in ['water_1','bread_1']},ensure_ascii=False,indent=2)+'\n')
print(f'Built native courtyard: {len(props)} placed objects, {len(walk)} reachable squares, 6 reachable stations.')
