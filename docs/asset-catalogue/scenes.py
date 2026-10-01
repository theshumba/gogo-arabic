"""Six purposeful original-only world corners with placement-derived things.json."""
from pathlib import Path
import json,sys,random,shutil
from PIL import Image,ImageDraw
from designs import DESIGNS
from art import draw,P
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[1];OUT=HERE/'out';FOLDER=OUT/'scenes';FOLDER.mkdir(parents=True,exist_ok=True)
sys.path.insert(0,str(ROOT/'docs/stills'));from sprites import cast_sprite
BY={d['id']:d for d in DESIGNS}
SCENES=[
('01-pottery-courtyard','The pottery courtyard','A wheel, drying pots and a working kiln, with space to walk between them.',[
('architecture-pointed-arch',0,0),('architecture-mashrabiya-window',240,0),('workshop-potters-wheel',104,66),('workshop-brick-kiln',225,46),('furniture-trestle-table',15,58),('vessel-amphora',18,65),('vessel-water-ewer',44,68),('vessel-storage-urn',192,104),('vessel-wide-basin',225,135),('street-stacked-crates',22,155),('tree-olive-tree',278,112)],[(158,148,'amal'),(92,114,'hassan')]),
('02-irrigation-garden','The irrigation garden','A scoop wheel feeds channels between crop beds. People stand on the paths.',[
('workshop-scoop-irrigation-wheel',260,60),('tree-date-palm',7,5),('tree-pomegranate-tree',269,149),('plant-wheat-ears',73,42),('plant-wheat-ears',107,42),('plant-barley-heads',151,42),('plant-flax-flowers',183,42),('plant-tomato-trellis',73,130),('plant-climbing-beans',115,130),('plant-cotton-shrub',163,130),('tool-watering-can',215,167),('street-grain-sacks',14,167)],[(237,111,'amal'),(97,104,'maryam')]),
('03-fishing-quay','The fishing quay','Net repair, drying fish and boats alongside a clear quay edge.',[
('coast-lateen-dhow',164,139),('coast-rowing-skiff',67,198),('coast-net-drying-frame',236,28),('coast-fish-drying-rack',161,24),('coast-capstan',92,144),('coast-fish-crate',141,111),('coast-shell-basket',181,111),('coast-rope-coil',211,102),('coast-lobster-pot',291,108),('street-street-lantern-post',17,37),('coast-wood-jetty',244,166)],[(87,93,'rashid'),(191,163,'amal')]),
('04-bakery-room','The bakery room','Preparation, baking and a shop counter arranged as different parts of one workplace.',[
('workshop-brick-kiln',231,34),('furniture-trestle-table',45,58),('bakery-rolling-dough',48,68),('bakery-flour-sieve',72,65),('furniture-shelf-unit',14,24),('furniture-trestle-table',105,155),('bakery-braided-loaf',107,164),('bakery-sesame-ring',130,164),('street-grain-sacks',291,74),('workshop-bread-kneading-trough',121,37),('vessel-water-ewer',215,141),('street-sweeping-broom',288,166)],[(190,108,'umm'),(105,213,'amal')]),
('05-scholar-study','The scholar’s study','Books, measuring instruments and a writing desk surround a quiet reading space.',[
('furniture-arched-bookcase',14,12),('furniture-arched-bookcase',53,12),('study-scroll-pigeonholes',275,19),('furniture-writing-desk',213,82),('study-open-book',214,87),('vessel-ink-bottle',241,85),('study-armillary-sphere',280,86),('textile-diamond-rug',120,158),('furniture-floor-cushion',107,118),('study-folding-bookstand',146,119),('plant-mint-pot',21,152),('furniture-low-stool',254,139),('study-map-case',306,147)],[(195,171,'amal'),(118,112,'tariq')]),
('06-caravan-yard','The caravan yard','A resting caravan, loading area and animal trough grouped around an open route.',[
('tree-acacia-umbrella',267,15),('street-hitching-rail',215,69),('street-hitching-rail',264,69),('animal-dromedary-camel',216,116),('animal-donkey',98,125),('street-stone-trough',265,173),('transport-covered-wagon',13,38),('transport-hay-wagon',90,35),('street-grain-sacks',24,100),('transport-travellers-trunk',30,157),('transport-donkey-panniers',86,186),('street-wayfinding-post',166,1)],[(162,127,'amal'),(78,99,'hassan')])]
assert all(name in BY for _,_,_,placements,_ in SCENES for name,_,_ in placements), 'Unknown placed design'
def floor(key):
 im=Image.new('RGBA',(352,256),'#e4a066');d=ImageDraw.Draw(im);rng=random.Random(47)
 if key in ('04-bakery-room','05-scholar-study'):
  d.rectangle((4,3,347,251),fill='#b77853',outline=P['dark']);d.rectangle((12,24,339,249),fill='#c99066')
  for y in range(30,252,16):
   d.line((12,y,339,y),fill='#bc815b')
   for x in range(16+(8 if y%32 else 0),337,32):d.line((x,y,x,y+15),fill='#bc815b')
  d.rectangle((158,237,194,255),fill='#e4a066')
 else:
  for n in range(400):
   x=rng.randrange(352);y=rng.randrange(256);d.line((x,y,x+rng.randrange(1,4),y),fill='#d59961' if n%3 else '#e8ac75')
  d.rectangle((0,0,351,7),fill=P['clay']);d.line((0,1,351,1),fill=P['light'])
 if key=='02-irrigation-garden':
  for x in (60,138,218):d.rectangle((x,27,x+8,229),fill=P['clay']);d.rectangle((x+2,29,x+6,227),fill=P['water'])
  d.rectangle((59,84,298,91),fill=P['water']);d.rectangle((271,85,278,151),fill=P['water'])
  for x in (74,154):
   for y in (35,128):d.rectangle((x,y,x+56,y+48),fill='#aa7048')
 if key=='03-fishing-quay':
  # Same approved pond colour, used only in this new study.
  d.rectangle((0,188,351,255),fill=P['water']);d.rectangle((0,182,351,188),fill=P['clay'])
  for x in range(0,352,16):d.line((x,182,x,188),fill=P['dark'])
 return im
all_screens={};cards=[]
for key,title,note,placements,people in SCENES:
 frames=[];things=[]
 for name,x,y in placements:
  d=BY[name];im=draw(d);things.append(dict(name=d['name'],kind=d['family'],x=x/16,y=y/16,w=im.width/16,h=im.height/16,note=d['id']))
 for x,y,person in people:things.append(dict(name=person,kind='person',x=x/16,y=y/16,w=1,h=1.5,note='Approved faceless cast'))
 for f in range(12):
  im=floor(key)
  layers=[(y+draw(BY[name]).height,x,y,draw(BY[name],f)) for name,x,y in placements]+[(y+24,x,y,cast_sprite(person,'down')) for x,y,person in people]
  for _,x,y,sprite in sorted(layers,key=lambda x:x[0]):im.alpha_composite(sprite,(x,y))
  frames.append(im)
 frames[0].save(FOLDER/(key+'.png'));frames[0].save(FOLDER/(key+'.webp'),save_all=True,append_images=frames[1:],duration=100,loop=0,lossless=True)
 all_screens[key+'.png']=dict(label=title,squarePx=16,zoom=1,camera=[0,0],things=things)
 cards.append(dict(name=title,note=note,url='out/scenes/'+key+'.webp',still='out/scenes/'+key+'.png',things=things))
(FOLDER/'things.json').write_text(json.dumps({'screens':all_screens},indent=2)+'\n');(OUT/'scenes.json').write_text(json.dumps(cards,indent=2)+'\n');print('6 scenes with placement metadata')

review=ROOT/'docs/stills-library-corners';(review/'out').mkdir(parents=True,exist_ok=True)
for key in all_screens:shutil.copyfile(FOLDER/key,review/'out'/key)
(review/'things.json').write_text(json.dumps({'screens':all_screens},indent=2)+'\n')
