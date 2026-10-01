"""Native assets, measured supports, and small original world props. No source files changed."""
from pathlib import Path
import json,hashlib,importlib.util,sys
from PIL import Image,ImageDraw
sys.dont_write_bytecode=True
HERE=Path(__file__).resolve().parent; ROOT=HERE.parents[1]
K=ROOT/'public/assets/kenmi'; MK=ROOT/'docs/mockups/assets'; VR=ROOT/'public/assets/vectoraith'
P={'sand':'#e4a066','drift':'#edb67e','path':'#edba85','worn':'#d59660','soil':'#a96e49','soilHi':'#bd8652','stone':'#bd855e','stoneHi':'#e7b383','stoneLo':'#88553e','ink':'#38262a','paper':'#f5e4c1','wood':'#986140','woodHi':'#c68b58','woodLo':'#65422e','green':'#638448','leaf':'#9db65e','shade':'#375e43','water':'#00d1e0','waterD':'#00a3a8','waterL':'#6cebe0','red':'#a84f46','gold':'#d6b568','night':'#25263c','void':'#201d29'}
AS={}; PROV={}
def register(key,im,source,foot=None,surface=None,door=None,patches=None):
 if patches:
  for x,y,col in patches:im.putpixel((x,y),col)
 AS[key]={'im':im,'foot':foot or [2,max(0,im.height-7),max(1,im.width-4),5],'surface':surface,'door':door}
 PROV[key]=dict(source=source,nativeSize=list(im.size),footprint=AS[key]['foot'],surface=surface,door=door)
 return im

def load(key,path,crop=None,foot=None,surface=None,door=None,patches=None):
 src=Image.open(path).convert('RGBA');im=src.crop((crop[0],crop[1],crop[0]+crop[2],crop[1]+crop[3])) if crop else src.copy()
 if crop:assert crop[0]+crop[2]<=src.width and crop[1]+crop[3]<=src.height,key
 register(key,im,str(path.relative_to(ROOT)),foot,surface,door,patches)
 PROV[key].update(sourceSize=list(src.size),crop=crop,sha256=hashlib.sha256(path.read_bytes()).hexdigest(),licence='Owned Kenmi, licence register categories.kenmi' if 'kenmi' in str(path) or '/mockups/' in str(path) else 'Owned VectoRaith, licence register named pack',patches=patches)
 return im

def orig(key,w,h,fn,foot=None,surface=None,door=None):
 im=Image.new('RGBA',(w,h));fn(ImageDraw.Draw(im),im)
 register(key,im,'Original native drawing in art.py',foot,surface,door); return im

# Existing approved crop dimensions are preserved, never individually resized.
for key in ['palm','palm-small','acacia','pot','jar','sack','well','flower','flower2','tuft','tuft2','house-blue','house-arch','house-tall','house-big','rug-red','rug-green','rug-blue','tent','obelisk','wheat','corn','carrot','scarecrow','pond9','tile-pave','tile-grass','tile-deck']:
 im=Image.open(MK/(key+'.png'));w,h=im.size
 foot=None;door=None
 if key in ['palm','palm-small']:foot=[w//2-3,h-19,6,9]
 if key=='acacia':foot=[w//2-5,h-22,10,12]
 if key.startswith('house'):foot=[6,h-30,w-12,27];door=[w//2,h-1]
 if key=='house-blue':door=[40,h-1]
 if key=='tent':foot=[5,h-24,w-10,22];door=[w//2,h-1]
 load(key,MK/(key+'.png'),foot=foot,door=door)
for key in ['house-small','house-b','big-house','fruit-shop','shop-2story','tavern','mosque','minaret','arch-big','fountain','lamp-post','potted-palm','bench','signboard','water-tub','bucket','hedge','crate-fruit-1','crate-fruit-2','crate-fruit-3','cart','cart-covered','pillar','signpost','banner']:
 im=Image.open(VR/(key+'.png'));w,h=im.size
 building=key in ['house-small','house-b','big-house','fruit-shop','shop-2story','tavern','mosque','minaret']
 foot=[3,h-27,w-6,25] if building else None
 door=([w//2,h-1] if building and key!='minaret' else None)
 if key in ['house-small','house-b']:door=[20,h-1]
 if key=='mosque':door=[40,h-1]
 if key=='fountain':foot=[6,h-24,w-12,21]
 if key=='lamp-post':foot=[3,h-6,7,5]
 load('vr-'+key,VR/(key+'.png'),foot=foot,door=door)
# Native atlas frames with known rectangles.
for key,file,box,foot in [
 ('palm-wide','desert/props/palm-tree-2.png',(32,0,32,48),[12,31,7,9]),
 ('palm-tall','desert/props/palm-tree-1.png',(48,0,48,64),[21,32,6,10]),
 ('rock','desert/props/desert-rocks.png',(0,0,16,16),[3,8,10,5]),
 ('rock2','desert/props/desert-rocks.png',(19,4,10,9),[0,5,10,4]),
 ('cactus','desert/props/cactus.png',(32,0,32,32),[10,23,13,7]),
 ('reed','base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/cattail-1-anim.png',(0,0,16,16),[6,13,5,3]),
 ('trough','base/outdoor-decoration/water-troughs.png',(16,0,32,16),[2,8,28,7]),
 ('hay','base/outdoor-decoration/hay-bales.png',(0,0,16,16),[2,8,12,6]),
 ('barrel','base/outdoor-decoration/barrels.png',(0,0,16,32),[2,22,12,7]),
 ('shelf','base/buildings/house-decor/indoor-decor.png',(32,64,16,32),[1,20,14,11]),
 ('clock','base/buildings/house-decor/indoor-decor.png',(0,64,16,32),[1,20,14,11]),
 ('bed','base/buildings/house-decor/beds.png',(32,32,16,32),[1,9,14,22]),
 ('plant-pot','base/buildings/house-decor/indoor-decor.png',(64,112,16,16),[4,11,8,4]),
 ('window','base/buildings/house-decor/windows-single.png',(0,0,32,32),[0,0,0,0]),
 ('floor','base/buildings/houses-interiors/wood-floor-tiles.png',(32,0,16,16),[0,0,0,0]),
 ('wall','base/buildings/houses-interiors/interior-walls.png',(16,64,16,16),[0,0,0,0]),
 ('cliff','desert/tiles/desert-cliff-tiles-1.png',(32,32,16,48),[0,0,16,48]),
 ('cliff-top','desert/tiles/desert-cliff-tiles-1.png',(32,0,16,32),[0,0,16,32]),
 ('waterfall','desert/tiles/desert-cliff-waterfall-1.png',(0,0,48,96),[0,0,48,96]),
 ('cave','base/tiles/cliff/stone-cliff-1-cave-entrance.png',(0,0,48,48),[0,0,0,0]),
 ]:load(key,K/file,box,foot)
# Existing animals, with only facial marks filled using the adjacent coat colour.
load('camel',K/'desert/animals/camel/camel-1.png',(0,0,48,32),[14,22,19,6],patches=[(11,7,(230,156,105,255)),(12,7,(230,156,105,255)),(8,9,(230,156,105,255))])
load('chicken',K/'base/animals/chicken/chicken-01.png',(0,0,32,32),[11,20,8,3],patches=[(14,14,(255,255,255,255)),(14,15,(255,255,255,255))])
load('sheep',K/'base/animals/sheep/sheep-01.png',(0,0,32,32),[9,19,14,3],patches=[(9,12,(71,71,71,255)),(12,12,(71,71,71,255)),(9,13,(71,71,71,255)),(12,13,(71,71,71,255))])
# Reuse the approved cast definitions without importing another builder's side effects.
spec=importlib.util.spec_from_file_location('approved_cast',ROOT/'docs/stills/sprites.py');cast=importlib.util.module_from_spec(spec);spec.loader.exec_module(cast)
for key in cast.G_CAST:
 for direction in ['down','up','left','right']:
  im=cast.cast_sprite(key,'side' if direction in ['left','right'] else direction)
  if direction=='left':im=im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
  register('person-'+key+'-'+direction,im,'docs/stills/sprites.py G_CAST '+key,[4,19,8,4])
# Approved sample frame crops. Rebuilding these samples is not a dependency.
for key,name,size in [('oven','bread-oven',(32,48)),('loom','weaving-loom',(32,40)),('laundry','laundry-line',(48,32))]:
 path=ROOT/'docs/stills-living-world/out/original-assets'/(name+'.png')
 load(key,path,(0,0,*size),foot=[3,size[1]-12,size[0]-6,9]);PROV[key]['licence']='Gogo original, approved 1 October samples'

def table(d,im):
 d.rectangle((2,10,4,16),fill=P['woodLo']);d.rectangle((27,10,29,16),fill=P['woodLo'])
 d.rectangle((0,0,31,12),fill=P['wood'],outline=P['ink']);d.line((2,2,29,2),fill=P['woodHi'])
 d.line((1,10,30,10),fill=P['woodLo'])
orig('table',32,18,table,[1,8,30,9],[2,1,28,8])
def bread(d,im):
 d.ellipse((0,0,7,4),fill='#dda15f',outline='#754430');d.line((2,1,2,2),fill='#f5d093');d.line((5,1,5,2),fill='#f5d093')
orig('bread',8,5,bread,[0,0,0,0])
def book(d,im):
 d.polygon([(0,0),(4,1),(8,0),(8,6),(4,7),(0,6)],fill=P['paper'],outline=P['woodLo']);d.line((4,2,4,6),fill=P['gold']);d.line((1,3,3,3),fill=P['stoneLo']);d.line((5,3,7,3),fill=P['stoneLo'])
orig('book',9,8,book,[0,0,0,0])
def tray(d,im):
 d.rectangle((0,0,17,9),fill=P['woodLo'],outline=P['ink']);d.rectangle((1,1,16,7),fill=P['gold'])
 for x in [3,7,11,14]:d.ellipse((x,2,x+2,5),fill='#7d4935');d.point((x,2),fill='#ad704a')
orig('dates',18,10,tray,[1,6,16,3])
def smallbasket(d,im):
 d.rectangle((1,3,12,10),fill='#b5824c',outline=P['woodLo']);d.arc((2,0,11,6),180,360,fill=P['woodLo'])
 for y in [5,8]:d.line((2,y,11,y),fill=P['gold'])
orig('basket',14,12,smallbasket,[1,6,12,5])
def sack(d,im):
 d.ellipse((1,3,12,14),fill='#d5bd8c',outline=P['woodLo']);d.line((4,3,9,3),fill=P['wood']);d.rectangle((4,1,9,3),fill=P['woodHi']);d.line((3,6,3,10),fill=P['paper'])
orig('flour',14,16,sack,[2,9,10,6])
def board(d,im):
 d.rectangle((0,0,21,7),fill=P['wood'],outline=P['ink']);d.rectangle((10,8,12,18),fill=P['woodLo']);d.line((2,2,19,2),fill=P['woodHi']);d.polygon([(6,4),(15,4),(13,2),(17,4),(13,6),(15,4)],fill=P['paper'])
orig('waypost',22,20,board,[10,17,3,3])
def stool(d,im):
 d.rectangle((2,4,3,9),fill=P['woodLo']);d.rectangle((9,4,10,9),fill=P['woodLo']);d.rectangle((0,0,12,5),fill=P['woodHi'],outline=P['woodLo'])
orig('stool',14,11,stool,[1,4,11,6],[1,1,10,3])
def potter(d,im):
 d.ellipse((1,14,30,24),fill=P['woodLo']);d.rectangle((13,9,17,19),fill=P['wood']);d.ellipse((0,4,31,14),fill=P['woodHi'],outline=P['woodLo']);d.ellipse((9,0,20,10),fill=P['stone'],outline=P['woodLo']);d.ellipse((11,0,18,4),fill=P['woodLo'])
orig('wheel',32,26,potter,[4,15,24,9])
def gate(d,im):
 for x in [0,36]:
  d.rectangle((x,0,x+5,24),fill=P['wood'],outline=P['woodLo']);d.rectangle((x,2,x+5,4),fill=P['gold'])
 d.rectangle((3,4,38,7),fill=P['woodHi'],outline=P['woodLo']);d.line((7,8,7,21),fill=P['woodLo']);d.line((32,8,32,21),fill=P['woodLo'])
orig('sluice',42,26,gate,[0,17,6,8])
def lamp(d,im):
 d.rectangle((2,0,4,40),fill=P['woodLo']);d.line((4,1,16,1),fill=P['woodLo'],width=2);d.line((16,1,16,6),fill=P['woodLo'])
 d.polygon([(12,7),(19,7),(20,9),(19,18),(16,21),(12,18),(11,9)],fill=P['woodLo'])
 d.rectangle((13,9,18,17),fill=P['gold']);d.rectangle((15,10,16,16),fill=P['paper']);d.rectangle((0,39,6,42),fill=P['stoneLo'])
orig('post-lamp',22,44,lamp,[0,39,7,4])
def peg(d,im):
 d.rectangle((1,0,3,21),fill=P['woodLo']);d.line((3,3,15,3),fill=P['woodLo'],width=2);d.arc((6,4,14,16),0,340,fill=P['gold'],width=2)
orig('tack',18,24,peg,[1,19,3,4])
def shovel(d,im):
 d.line((5,0,5,18),fill=P['woodLo'],width=2);d.polygon([(1,16),(8,16),(8,21),(5,25),(1,21)],fill='#748584',outline=P['ink']);d.line((2,1,8,1),fill=P['woodLo'])
orig('shovel',11,26,shovel,[1,19,8,6])
def fence(d,im):
 for x in [0,16,32]:d.rectangle((x,0,x+3,14),fill=P['woodLo']);d.point((x+1,1),fill=P['woodHi'])
 for y in [4,10]:d.rectangle((1,y,34,y+2),fill=P['woodHi']);d.line((1,y+2,34,y+2),fill=P['woodLo'])
orig('fence',36,16,fence,[0,11,36,4])
def archruin(d,im):
 for x in [0,49]:
  d.rectangle((x,0,x+14,63),fill=P['stone'],outline=P['stoneLo'])
  for y in range(6,63,10):d.line((x,y,x+14,y),fill=P['stoneLo']);d.line((x+2,y+1,x+12,y+1),fill=P['stoneHi'])
 d.rectangle((5,0,59,13),fill=P['stone'],outline=P['stoneLo']);d.rectangle((15,0,46,4),fill=P['stoneHi'])
orig('ruin-gate',64,66,archruin,[0,49,15,15],door=[32,64])

def export():
 # Only patched/derived native pieces are exported here, the original library is never edited.
 for key in ['camel','chicken','sheep','bread','book','dates','basket','flour','table','post-lamp','wheel','sluice','waypost','ruin-gate']:
  AS[key]['im'].save(HERE/'derived'/(key+'.png'))
 (HERE/'art-provenance.json').write_text(json.dumps(PROV,indent=2)+'\n')
