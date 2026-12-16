from lib import *
def build():
 s=Scene('The Palm Groves');s.base(22)
 s.road([(35,0),(35,48)],3);s.road([(0,26),(72,26)],3)
 s.road([(8,11),(64,11)],2);s.road([(7,39),(65,39)],2)
 # Irrigation forms a branching network, with a broad crossing at the harvest yard.
 s.channel(4,21,64,1);s.channel(18,5,1,38);s.channel(51,5,1,38)
 for y in [11,36]:
  s.channel(4,y,14,1);s.channel(52,y,16,1)
 for x in [9,34,60]:s.bridge(x,20,3,3)
 for y in [10,25,38]:s.bridge(17,y,3,3);s.bridge(50,y,3,3)
 # Mature plots have working lanes between the rows, not palms on the water.
 for x,y,w,h in [(4,4,12,5),(22,3,9,14),(40,3,8,14),(55,3,11,5),(4,26,12,8),(23,29,9,8),(41,29,7,9),(55,27,11,7)]:s.grove(x,y,w,h,seed=x+y)
 # Harvest focal point tucked around the centre bridge.
 house(s,'house-arch',39,13)
 s.obj('cart',39,24,name='harvest cart')
 for i in range(5):s.obj('crate-fruit-'+str(i%5+1),43+i,22,name='sorted dates')
 pots(s,48,24)
 s.person('omar',36,23,'down',note='directing the harvest at the crossing',bubble='talk')
 s.person('amal',35,27,'up',note='bringing an empty basket to Omar')
 s.person('zahra',44,25,'up',note='sorting crates beside the storehouse')
 s.person('bilal',39,27,'right',note='counting the loaded crates')
 s.obj('bucket',33,23)
 # West farmyard and young palms; right side vegetable beds.
 house(s,'house-blue',7,13);pots(s,12,19)
 s.obj('bench',8,19);s.person('noor',11,20,'down',note='bringing lunch to the grove workers')
 for x in [6,9,12]:
  for y in [38,42]:s.obj('palm-small',x,y,name='young date palm')
 house(s,'house-small',56,13);s.obj('scarecrow',65,19)
 for x0,y0 in [(56,38),(24,39)]:
  s.patch(x0,y0,8,4,'earth','tilled harvest beds')
  for x in range(x0,x0+8):
   for y in [y0,y0+2]:s.obj('wheat',x,y,ground=True,name='ripe grain row')
 # A quiet packing station and nursery with equipment at its point of use.
 s.obj('rug-green',23,23,ground=True,name='sorting mat')
 for x in [23,24,26]:s.obj('crate-fruit-3',x,24)
 s.person('salim',27,25,'left',note='sorting the last of the morning harvest')
 s.obj('cart',59,35);pots(s,65,35)
 s.person('maryam',61,37,'up',note='checking the seed sacks before planting')
 for x,y in [(3,17),(15,39),(29,20),(48,38),(63,9)]:
  s.obj('tuft',x,y,ground=True);s.obj('rock',x+1,y+1);flowers(s,x,y+2)
 s.fence(22,29,10,8);s.fence(55,27,12,7)
 s.grove(4,8,12,1,small=True);s.grove(55,8,12,1,small=True)
 # Working plots are dense, with paths wide enough for a loaded handcart.
 for x,y in [(23,16),(42,10),(8,31),(57,30)]:
  s.obj('sack',x,y);s.obj('bucket',x+1,y+.5)
 s.obj('cart-covered',27,12,name='empty orchard wagon')
 s.person('idris',31,18,'left',note="collecting the school's date delivery")
 s.fence(55,38,12,5);s.obj('scarecrow',65,39)
 s.border()
 return s.finish(),(35.5,25.5),[((44,22),'The harvest belongs together','Dates, sacks and a waiting cart sit beside the storehouse.'),((12,33),'From young palms to full baskets','Young trees grow beside the older grove, with a crossing for every working path.')]
