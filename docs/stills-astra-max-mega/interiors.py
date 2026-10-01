"""Six furnished interiors. Doorways, support surfaces and furniture share placement records."""
from scenes import *

def room(s,x,y,w,h,name='Room',floor='floor'):
 s.rect('Cutaway wall mass',x-.3,y-.3,w+.6,h+.6,'woodLo','building')
 # Exact source tiles are repeated, never magnified to make a room.
 for yy in range(px(y),px(y+h),16):
  for xx in range(px(x),px(x+w),16):s.img.alpha_composite(AS['wall' if yy<px(y+2) else floor]['im'],(xx,yy))
 s.region(name+' back wall','building',[px(x),px(y),px(w),32],'Cutaway view; measured support for wall fixtures')
 s.region(name+' floor','ground',[px(x),px(y+2),px(w),px(h-2)])
 s.lowwall('Back wall skirting',x,y+1.9,w)
 # An unblocked opening through the front border.
 s.rect('Open threshold',x+w/2-.6,y+h-.2,1.2,.6,'woodHi');s.targets.append({'name':'Exit threshold','point':[px(x+w/2),px(y+h-.7)]})
 return {'back':[px(x),px(y),px(w),32]}

def bedroom():
 s=Scene('village-interior',18,14,'void');room(s,2,2,14,10,'Amal’s bedroom')
 s.place('window',8,2.1,'Bedroom window','prop',solid=False,note='Fixed in the back wall')
 s.place('shelf',3,2.8,'Favourite books');s.place('clock',4.5,2.8,'Family clock')
 s.place('bed',13.5,4.6,'Amal’s bed');s.place('plant-pot',13.6,7,'Small plant','plant')
 table(s,8,5,'Personal writing desk','book');s.place('stool',8.5,6.4,'Desk stool')
 s.place('rug-green',6.5,8,'Bedroom rug','ground',solid=False)
 s.place('basket',11.5,10,'Packed travelling bag',note='Beside the exit, ready for the next morning')
 s.place('vr-signboard',6,3.2,'Small family keepsake')
 s.person('amal',7,6.6,'up','The room offers five personal things to inspect before leaving')
 s.center=(s.w//2,s.h//2);return s

def farmstore():
 s=Scene('groves-interior',24,16,'void');room(s,2,2,20,12,'Farm store')
 for x in [5,16]:s.place('window',x,2.1,'Store window',solid=False)
 s.place('shelf',3,3.3,'Seed records');s.place('shovel',4.5,4.2,'Spade against the rack')
 for x,y in [(3,7),(4,7),(3.5,8.2),(4.5,8.4),(3,10),(4,10)]:s.place('flour',x,y,'Stored milled grain')
 for x,y in [(17,5),(18,5),(19,5),(17,6.5),(18.5,6.5)]:s.place('vr-crate-fruit-2',x,y,'Harvest crates by loading door')
 table(s,10,6.5,'Seed sorting desk','book');table(s,15,9,'Harvest sorting table',None)
 for x,y in [(15.2,9),(17.5,10),(15,11)]:s.place('basket',x,y,'Harvest basket')
 s.place('trough',6,10,'Tool washing trough');s.place('vr-bucket',8.2,10.2,'Washing bucket')
 s.place('hay',19,11,'Animal feed');s.place('hay',18,11.3,'Animal feed')
 s.person('omar',10.5,8.3,'up','Checks seed records');s.person('maryam',14,9.5,'right','Sorts the delivered harvest');s.person('amal',11,11,'up')
 s.center=(s.w//2,s.h//2);return s

def cave():
 s=Scene('spring-interior',30,19,'void')
 s.patch('Cave sandstone floor',[(3,3),(24,3),(27,6),(27,13),(23,16),(7,16),(3,12)],'stoneLo')
 s.patch('Dry cave shelf',[(6,6),(22,6),(25,8),(25,13),(21,15),(7,15),(5,12)],'soil')
 for x in range(4,25):s.place('cliff',x,2,'Cave back rock','building',foot=[0,0,16,42],depth=0)
 s.pool('Inner spring pool',[(7,7),(12,7),(14,9),(13,12),(8,12),(6,10)])
 s.waterway('Water escaping beneath curtain',[(11,12),(11,15)],1)
 s.path('Dry route behind the falls',[(26,10),(23,10),(20,12),(17,13),(15,13)],1.7)
 s.bridge('Dry bridge over cave outlet',9.5,12.8,3,2)
 for x in [5,8,11,14,17,20,23]:s.place('waterfall',x,14,'Water curtain seen from behind','water','A view through the same falling water as outside',solid=False,depth=999)
 # Crop the curtain to the final canvas intentionally by constructing a native strip.
 s.items=[o for o in s.items if o['name']!='Water curtain seen from behind']
 curtain=Image.new('RGBA',(px(23),40))
 for xx in range(0,curtain.width,20):curtain.alpha_composite(AS['waterfall']['im'].crop((14,20,34,60)),(xx,0))
 register_key='cave-curtain';from art import register
 register(register_key,curtain,'Native centre-water crop of owned Kenmi desert waterfall, x14..34, y20..60, repeated without scaling',[0,0,0,0])
 s.place(register_key,4,15,'The falls seen from inside','water','Static curtain remains beyond the dry walking ledge',solid=False,depth=999)
 for x,y in [(5,6),(21,5),(24,7),(5,12),(19,8)]:s.place('rock2',x,y,'Cave rock')
 s.place('vr-bucket',17,11,'Water sample bucket');s.person('khadija',18,11,'left','Examining the inner pool');s.person('amal',16,12.5,'up');s.person('yusuf',24,10,'left','Dry side entrance from the ledge')
 s.region('Side cave entrance','ground',[px(25),px(9),px(2),px(3)],'Connects to the dry east ledge outside')
 s.center=(s.w//2,s.h//2);return s

def bakery():
 s=Scene('souk-interior',24,16,'void');room(s,2,2,20,12,'Noor’s bakery')
 for x in [5,15]:s.place('window',x,2.1,'Bakery wall window',solid=False)
 s.place('shelf',3,3.3,'Cups and dry ingredients');s.place('clock',4.6,3.3,'Baking-room clock')
 for x,y in [(3,7),(4,7),(3.6,8.3)]:s.place('flour',x,y,'Flour beside the preparation bench')
 s.place('vr-water-tub',5.3,7.5,'Dough water');s.place('vr-bucket',5.5,9,'Clean bucket')
 table(s,8,6.5,'Kneading table',None)
 # Small dough pieces use the same native loaf footprint, with a pale original colour.
 from art import register
 dough=AS['bread']['im'].copy();d=ImageDraw.Draw(dough);d.ellipse((0,0,7,4),fill=P['paper'],outline=P['stone'])
 register('dough',dough,'Original native dough, 8 by 5 pixels',[0,0,0,0])
 parent=s.items[-1]
 for dx in [4,15]:s.attach('dough',parent,dx,2,'Dough on kneading table')
 oven=s.place('oven',16,4.2,'Bread oven under its flue');s.lights.append([oven['x']+16,oven['y']+36,70])
 s.place('basket',18.5,7,'Baking tools basket')
 table(s,13,9,'Cooling counter');table(s,9,11,'Serving counter')
 s.place('basket',16,10.5,'Delivery basket beside cooling bread')
 s.place('rug-red',6,10.5,'Worker’s mat','ground',solid=False)
 s.person('noor',10,7.6,'left','Kneading beside flour and water');s.person('fatima',15,11,'up','Collecting baked loaves');s.person('amal',11,12.4,'up')
 s.center=(s.w//2,s.h//2);return s

def library():
 s=Scene('scholars-interior',26,17,'void');room(s,2,2,22,13,'Kuttab and library')
 for x in [3,4,5,8,9,10,17,18,19,20,21]:s.place('shelf',x,3,'Library shelf')
 s.place('window',12,2.1,'Reading-room window',solid=False)
 # Open central aisle; books sit on desks, never on the floor.
 for x,y in [(6,7),(15,7),(6,11),(15,11)]:
  s.place('rug-green' if x==6 else 'rug-blue',x-.5,y+.5,'Reader’s mat','ground',solid=False)
  table(s,x,y,'Reading desk','book');s.place('stool',x+.5,y+1.4,'Reading stool')
 table(s,20,10,'Librarian’s work desk','book');s.place('basket',22,10.7,'Book-repair materials')
 s.person('ibrahim',20,11.5,'up','Preparing a reading for a learner');s.person('khalid',6.5,9,'up','Reading an open book');s.person('layla',15.5,9,'up','Learning beside her own book');s.person('amal',12,12,'up')
 s.place('plant-pot',3,13,'Library plant','plant');s.place('plant-pot',22,13,'Library plant','plant')
 s.center=(s.w//2,s.h//2);return s

def tent():
 s=Scene('caravan-interior',22,16,'void')
 s.patch('Tent canvas',[(3,3),(11,1),(19,3),(20,13),(13,14),(11,13),(9,14),(2,13)],'wood')
 s.patch('Woven tent floor',[(3,5),(19,5),(19,13),(13,13),(11,12),(9,13),(3,13)],'path')
 d=ImageDraw.Draw(s.img)
 for y in range(px(5),px(13),4):d.line((px(3),y,px(19),y),fill=P['drift'])
 for x in [3,11,19]:s.place('tack',x,3,'Tent upright and hanging tack')
 s.place('rug-red',8,7,'Captain’s meeting rug','ground',solid=False);s.place('rug-blue',4,9,'Bedroll rug','ground',solid=False)
 s.place('bed',4.5,7,'Travel bed');s.place('basket',5.8,10,'Traveller’s packed basket')
 table(s,13,7,'Route planning table','book');s.place('stool',13.5,8.4,'Captain’s stool')
 goods(s,16,10);s.place('flour',16,11.5,'Food for the journey');s.place('vr-water-tub',7,5,'Drinking-water vessel')
 s.person('rashid',13.5,9.3,'up','Reviewing the route before departure');s.person('amal',10,10.2,'right');s.person('abbas',16,8.5,'down','Checking supplies')
 s.rect('Open tent entrance',9.5,12,3,2,'woodHi');s.targets.append({'name':'Tent entrance','point':[px(11),px(12.5)]})
 s.center=(s.w//2,s.h//2);return s

INTERIORS={'village':bedroom,'groves':farmstore,'spring':cave,'souk':bakery,'scholars':library,'caravan':tent}
