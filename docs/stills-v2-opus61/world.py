"""Six original large district compositions. No scene from an earlier attempt is copied.

Coordinates are 16 px squares. Imported assets are never resized. Scenes are
assembled at native size before the complete scene or camera crop is scaled.
"""
import random
from functools import lru_cache
from PIL import Image, ImageDraw
from lib import *

PAVE = load(MK / 'tile-pave.png')
GRASS9 = load(MK / 'grass9.png')
DECK = load(MK / 'tile-deck.png')
FH = cut(K / 'base/outdoor-decoration/fences.png', 21, 3, 38, 11)
FV = cut(K / 'base/outdoor-decoration/fences.png', 5, 3, 6, 43)
FARM = cut(K / 'base/tiles/farmland/farmland-tile.png', 16, 16, 16, 16, False)
FALL = cut(K / 'desert/tiles/desert-cliff-waterfall-1.png', 0, 0, 96, 96, False)
CLIFF = Image.new('RGBA',(16,96))
CLIFF.alpha_composite(cut(K/'desert/tiles/desert-cliff-tiles-1.png',32,24,16,24,False))
for _y in range(24,96,16):
    CLIFF.alpha_composite(cut(K/'desert/tiles/desert-cliff-tiles-1.png',32,48,16,16,False),(0,_y))
DEAD = load(K / 'desert/props/dead-tree.png')
CACTUS = cut(K / 'desert/props/cactus.png', 41, 4, 13, 26)
FIRE = cut(K / 'desert/props/desert-campfire.png', 50, 2, 12, 13)
LEAVES = load(K / 'desert/props/fallen-palm-leaves.png')
CHICKEN = cut(K / 'base/animals/chicken/chicken-01.png', 0, 0, 16, 16)
DUCK = cut(K / 'base/animals/duck/duck-01.png', 0, 0, 16, 16)
BOOK = cut(K / 'base/buildings/house-decor/placeable-decoration.png', 83, 54, 9, 8)
TABLE = cut(K / 'base/buildings/house-decor/tables.png', 0, 8, 32, 24)
BARREL = cut(K / 'base/outdoor-decoration/barrels.png', 1, 11, 15, 21)


@lru_cache(None)
def art(name):
    return vr(name[3:]) if name.startswith('vr:') else load(MK / f'{name}.png')


class District(Scene):
    def __init__(self, key, title, size, focus, idea, seed):
        super().__init__(SAND, size[0] * 16, size[1] * 16)
        self.key, self.title, self.size, self.focus, self.idea = key, title, size, focus, idea
        self.solid = Image.new('1', (self.w, self.h))
        self.water = Image.new('1', (self.w, self.h))
        self.people = []
        self.rng = random.Random(seed)
        self.seed = seed
        # Low sand drifts with stepped edges; no differently sized source pixels.
        d = ImageDraw.Draw(self.img)
        for _ in range(100):
            x, y = self.rng.randrange(self.w), self.rng.randrange(self.h)
            rw, rh = self.rng.randrange(20, 80), self.rng.randrange(5, 15)
            d.polygon([(x,y),(x+rw//4,y-2),(x+rw-8,y-2),(x+rw,y+2),
                       (x+rw-8,y+rh),(x+8,y+rh),(x,y+rh-3)], fill=SAND_LIGHT)
            d.line([(x+10,y+rh),(x+rw-12,y+rh)], fill=SAND_DARK)
        for _ in range(1500):
            x,y = self.rng.randrange(self.w-3),self.rng.randrange(self.h-2)
            self.rect(x,y,2,1,SAND_DARK)

    def mask(self, box, kind='solid'):
        ImageDraw.Draw(getattr(self, kind)).rectangle(box, fill=1)

    def flush(self):
        balloons=[item for item in self.items if item[0]>=998]
        self.items=[item for item in self.items if item[0]<998]
        super().flush()
        self.no_balloons=self.img.copy()
        self.balloon_boxes=[]
        for _,x,y,im in balloons:
            self.img.alpha_composite(im,(x,y))
            self.balloon_boxes.append((x,y,x+im.width,y+im.height))

    def prop(self, im, tx, ty, block=True, ground=False):
        if isinstance(im, str):
            im = art(im)
        x,y = round(tx*16),round(ty*16)
        if ground:
            self.ground(im,x,y)
        else:
            self.add(im,x,y)
        if block:
            self.mask((x,y,x+im.width-1,y+im.height-1))
        return im

    def path(self, x,y,w,h,paved=False):
        x,y,w,h = (v*16 for v in (x,y,w,h))
        self.rect(x-2,y-2,w+4,h+4,SAND_LIGHT)
        self.rect(x,y,w,h,PATH)
        if paved:
            self.tile(PAVE,x,y,w,h)
        else:
            for yy in range(y+8,y+h,16):
                for xx in range(x+8,x+w,24):
                    self.rect(xx,yy,3,1,SAND_DARK)

    def pond(self,x,y,w,h):
        self.nine(POND,x*16,y*16,w*16,h*16)
        self.mask((x*16+12,y*16+12,(x+w)*16-13,(y+h)*16-13),'water')
        self.mask((x*16,y*16,(x+w)*16-1,(y+h)*16-1))

    def grass(self,x,y,w,h):
        self.tile(load(MK/'tile-grass.png'),x*16,y*16,w*16,h*16)

    def fence(self,x,y,w,h,gap=2):
        # A real post-and-rail asset, with a southern walkable opening.
        for xx in range(x*16,(x+w)*16-24,32):
            self.add(FH,xx,y*16)
            if abs(xx-(x+w/2)*16) > gap*16:
                self.add(FH,xx,(y+h)*16)
        for yy in range(y*16,(y+h)*16-20,32):
            for xx in (x*16,(x+w)*16):
                self.add(FV,xx,yy)

    def edge(self, palms=True):
        for row in range(2 if palms else 1):
            for x in range(0,self.size[0],3):
                if abs(x-self.size[0]//2)>3:
                    self.prop(PALM if palms else BIG_ROCK,x,row*2)
                    self.prop(PALM_S if palms else BIG_ROCK,x,self.size[1]-3-row*2)
            for y in range(4,self.size[1]-4,3):
                if abs(y-self.size[1]//2)>3:
                    self.prop(PALM if palms else BIG_ROCK,row*2,y)
                    self.prop(PALM if palms else BIG_ROCK,self.size[0]-3-row*2,y)

    def home_cluster(self,x,y,name='vr:house-small'):
        self.prop(name,x,y)
        self.prop(PALM_S,x+5,y+1)
        self.prop(POT,x+4,y+5)
        self.prop(JAR,x+5,y+5)
        self.flowers(x,y+6,4)
        self.path(x+2,y+5,2,3)

    def rest_garden(self,x,y,w=8,h=6):
        self.grass(x,y,w,h)
        self.fence(x,y,w,h)
        self.prop(PALM_S,x+1,y+1)
        self.prop(PALM_S,x+w-3,y+1)
        self.prop('vr:bench',x+3,y+h-1)
        self.flowers(x+2,y+h-2,5)

    def palm_plot(self,x,y,w,h,small=False):
        for row, yy in enumerate(range(y,y+h,4)):
            for xx in range(x+(row%2),x+w,4):
                self.prop(PALM_S if small else PALM,xx,yy)

    def crates(self,x,y,n=3):
        for i in range(n):
            self.prop(f'vr:crate-fruit-{i%5+1}',x+i,y+(i%2)*.3)

    def goods(self,x,y):
        for i,im in enumerate((JAR,POT,SACK,BARREL)):
            self.prop(im,x+i,y+(i%2)*.4)

    def flowers(self,x,y,n=5):
        for i in range(n):
            self.prop(FLOWER if i%2 else FLOWER2,x+i*.7,y+(i%2)*.5,False,True)

    def person(self,key,x,y,direction='down',bubble=None,role=''):
        # A character may only stand on clear ground, never under a prop or in water.
        candidates=sorted([(x+dx,y+dy) for dx in range(-3,4) for dy in range(-3,4)],
                          key=lambda p:(abs(p[0]-x)+abs(p[1]-y),abs(p[0]-x)))
        requested=(x,y)
        for xx,yy in candidates:
            box=(xx*16+1,yy*16-8,xx*16+15,yy*16+15)
            if not (1<=xx<self.size[0]-1 and 2<=yy<self.size[1]-2):continue
            if self.solid.crop(box).getbbox() or self.water.crop(box).getbbox():continue
            if any(abs(xx-p['x'])+abs(yy-p['y'])<1.6 for p in self.people):continue
            x,y=xx,yy
            break
        else:
            raise AssertionError((self.key,key,requested,'no clear standing square'))
        put_person(self,key,x,y,direction,bubble)
        self.people.append(dict(key=key,x=x,y=y,role=role,requested=requested))

    def dress(self,n=260):
        # Tufts occupy clear sand only. Water and paved ground stay clean.
        tufts=[load(MK/'tuft.png'),load(MK/'tuft2.png')]
        for _ in range(n*3):
            x,y=self.rng.randrange(16,self.w-32),self.rng.randrange(16,self.h-32)
            if self.solid.crop((x,y,x+16,y+16)).getbbox():
                continue
            if self.img.getpixel((x+8,y+8)) not in (SAND,SAND_LIGHT):
                continue
            self.ground(tufts[self.rng.randrange(2)],x,y)


def village():
    sc=District('village','Palm Village',(72,48),(36,24),
                'A well at the meeting of four home lanes, with a sheltered first neighbourhood.',11)
    sc.path(33,0,5,48);sc.path(0,24,72,4)
    sc.path(29,21,15,10,True)
    sc.path(8,12,55,3);sc.path(8,37,55,3)
    for x in (12,55): sc.path(x,11,3,30)
    sc.edge()
    # Home lanes, deliberately separate from the larger public centre.
    for name,x,y in [('house-blue',8,5),('house-tall',19,3),('vr:house-b',43,6),
                     ('vr:house-small',55,5),('house-blue',7,29),('vr:house-b',18,31),
                     ('vr:house-small',43,32),('house-tall',57,29)]:
        sc.prop(name,x,y)
        sc.goods(x+1,y+6)
    sc.prop(WELL,34,20);sc.prop('stall-orange',41,19)
    sc.prop('vr:bench',27,21);sc.prop('vr:bench',28,29)
    sc.prop('vr:signpost',37,16);sc.prop('vr:potted-palm',25,19)
    sc.prop('vr:potted-palm',46,29);sc.crates(45,22)
    sc.pond(51,17,15,9)
    sc.prop('vr:jetty',50,20,False);sc.prop(DUCK,61,21,False)
    sc.palm_plot(3,17,8,8,True);sc.palm_plot(59,39,8,5,True)
    sc.grass(5,39,20,5);sc.fence(5,39,20,5)
    for x,y in [(9,41),(15,42),(20,41)]:sc.prop(SHEEP,x,y)
    sc.prop('vr:water-tub',23,42)
    for x,y in [(25,6),(28,7),(44,39),(39,36),(65,7)]:sc.prop(PALM,x,y)
    for x,y in [(10,15),(49,30),(26,34),(61,15)]:sc.flowers(x,y)
    sc.prop(CHICKEN,13,18);sc.prop(CHICKEN,15,19)
    sc.prop('rug-red',17,18,False,True);sc.prop('vr:bench',17,17)
    sc.home_cluster(25,15,'house-blue');sc.home_cluster(45,14,'vr:house-small')
    sc.home_cluster(25,32,'vr:house-small');sc.home_cluster(48,35,'vr:house-b')
    sc.home_cluster(10,19,'vr:house-small')
    sc.rest_garden(18,5,10,7);sc.rest_garden(42,5,10,7)
    sc.palm_plot(26,36,7,7,True);sc.palm_plot(40,36,8,7,True)
    sc.palm_plot(6,7,3,8,True);sc.palm_plot(63,7,5,8,True)
    for key,x,y,d,b,r in [('amal',36,26,'up',None,'Arriving at the well'),
        ('fatima',44,24,'left','!','Giving directions from her stall'),
        ('umm',13,14,'right',None,'Waiting outside home'),
        ('yusuf',16,15,'left',None,'Returning with an errand'),
        ('jaddah',18,20,'down','talk','Telling a story beside the rug'),
        ('layla',22,21,'left',None,'Listening to Jaddah'),
        ('hassan',40,27,'left',None,'Bringing a basket to the well'),
        ('nadia',29,24,'right',None,'Meeting Hassan'),
        ('maryam',54,26,'up',None,'Collecting water at the landing'),
        ('bilal',13,43,'right',None,'Feeding the sheep'),
        ('tariq',35,10,'down','...','Holding the northern district trial'),
        ('ranya',46,41,'right',None,'Checking the flowers by her home')]:
        sc.person(key,x,y,d,b,r)
    sc.dress()
    return sc,[(16,19,'A story on the doorstep','Family stories beside a woven rug.'),
               (54,27,'The pond landing','Water collection and a quiet way back home.')]


def groves():
    sc=District('groves','The Palm Groves',(80,52),(39,26),
                'Water branches through a working orchard, with bridges connecting harvest yards.',22)
    sc.path(36,0,6,52);sc.path(0,26,80,4)
    sc.path(6,12,67,3);sc.path(6,41,67,3)
    # Actual Kenmi banks and water, not recoloured water rectangles.
    sc.pond(5,22,70,3)
    for x in (18,58):sc.pond(x,8,3,35)
    for x,y,w,h in [(35,21,8,5),(17,11,5,5),(57,11,5,5),(17,40,5,5),(57,40,5,5)]:
        slat=cut(K/'desert/tiles/desert-cliff-tiles-1.png',144,16,16,16,False)
        sc.tile(slat,x*16,y*16,w*16,h*16)
        ImageDraw.Draw(sc.solid).rectangle((x*16,y*16,(x+w)*16-1,(y+h)*16-1),fill=0)
        ImageDraw.Draw(sc.water).rectangle((x*16,y*16,(x+w)*16-1,(y+h)*16-1),fill=0)
    sc.edge()
    for x,y,w,h in [(5,4,12,7),(24,3,10,8),(45,4,11,7),(64,4,11,7),
                     (5,31,11,8),(24,31,10,7),(45,31,11,7),(64,31,10,8)]:
        sc.palm_plot(x,y,w,h)
    for x,y in [(6,16),(24,16),(46,16),(64,16),(6,45),(27,45),(47,45)]:
        sc.tile(FARM,x*16,y*16,7*16,3*16)
        for xx in range(x,x+7,2):sc.prop('carrot',xx,y-.5)
    sc.prop('house-arch',60,12);sc.prop('vr:house-small',7,12)
    sc.prop('vr:cart',44,26);sc.crates(45,29,5);sc.goods(29,25)
    sc.prop('vr:fruit-stall',31,30);sc.prop('vr:cart-covered',63,42)
    sc.prop('vr:bucket',34,24);sc.prop('vr:signpost',42,19)
    sc.fence(24,32,10,7)
    sc.home_cluster(25,11,'vr:house-small');sc.home_cluster(47,11,'vr:house-small')
    sc.palm_plot(24,19,9,3,True);sc.palm_plot(46,19,9,3,True)
    sc.palm_plot(34,33,3,7,True);sc.palm_plot(42,34,3,6,True)
    sc.prop('vr:cart',10,41);sc.crates(11,44,4)
    sc.prop('vr:fruit-stall',67,29);sc.goods(72,28)
    sc.rest_garden(65,44,10,4)
    for x,y in [(10,20),(29,11),(54,40),(70,30)]:sc.prop(LEAVES,x,y,False,True)
    for key,x,y,d,b,r in [('amal',39,28,'up',None,'Crossing the harvest bridge'),
        ('omar',41,26,'left','!','Explaining how irrigation works'),
        ('bilal',33,28,'right',None,'Counting crates'),
        ('zahra',49,28,'left',None,'Sorting the harvest beside the cart'),
        ('noor',13,29,'up',None,'Checking the feeder channel'),
        ('maryam',27,29,'right',None,'Measuring water into jars'),
        ('nadia',64,22,'left',None,'Opening the storehouse'),
        ('hassan',68,42,'left',None,'Collecting the loaded cart'),
        ('yusuf',20,15,'down',None,'Crossing the small bridge'),
        ('khadija',50,43,'up',None,'Gathering herbs at the crop beds')]:sc.person(key,x,y,d,b,r)
    sc.dress(300)
    return sc,[(65,23,'The date storehouse','The harvest becomes baskets, counting and a delivery.'),
               (19,15,'Follow the water','A small crossing reveals where the orchard gets its water.')]


def spring():
    sc=District('spring','The Spring',(72,52),(35,12),
                'Twin waterfalls gather in one large basin, with a stone island and paths around the shore.',33)
    sc.path(32,29,6,23);sc.path(7,29,57,4);sc.path(7,13,4,30);sc.path(60,13,4,30)
    sc.pond(18,13,37,17)
    # A central double fall in a continuous cliff ledge.
    for x in range(14,59):
        if 33<=x<=38:continue
        sc.prop(CLIFF,x,7)
    sc.prop(FALL,33,7,False)
    # The two waterfall columns end in the basin, not on sand.
    cavearch=Image.new('RGBA',(32,48),VOID)
    cavearch.alpha_composite(cut(K/'desert/tiles/desert-cliff-tiles-1.png',64,32,32,48,False))
    sc.add(cavearch,35*16,9*16,depth=209)
    sc.path(32,26,7,3,True)
    bridge=cut(K/'desert/tiles/desert-cliff-tiles-1.png',144,16,16,16,False)
    sc.tile(bridge,35*16,13*16,2*16,14*16)
    # The walk to the cave is a solid boardwalk, separated from the pool.
    ImageDraw.Draw(sc.solid).rectangle((35*16,13*16,37*16-1,27*16-1),fill=0)
    ImageDraw.Draw(sc.water).rectangle((35*16,13*16,37*16-1,27*16-1),fill=0)
    # Crossing and island are dry walking surfaces.
    ImageDraw.Draw(sc.solid).rectangle((32*16,23*16,39*16-1,29*16-1),fill=0)
    ImageDraw.Draw(sc.water).rectangle((32*16,23*16,39*16-1,29*16-1),fill=0)
    sc.edge()
    sc.palm_plot(4,4,8,8);sc.palm_plot(61,4,8,8)
    sc.palm_plot(6,35,10,10,True);sc.palm_plot(57,36,10,10,True)
    sc.prop('vr:house-small',6,17);sc.prop('vr:fish-shop',60,18)
    sc.prop('vr:jetty',52,25,False);sc.prop('vr:boat',46,26,False)
    sc.prop('vr:net-rack',60,27);sc.prop('vr:fish-rack',64,27)
    sc.prop('rug-green',14,31,False,True);sc.goods(14,34)
    sc.prop('vr:bench',41,33);sc.prop('vr:signpost',30,34)
    cattail= cut(K/'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/cattail-1-anim.png',0,0,16,16)
    lily=cut(K/'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/lillypad-green-1-anim.png',0,0,16,16)
    for x,y in [(19,27),(22,28),(48,28),(53,22),(53,25)]:sc.prop(cattail,x,y,False)
    for x,y in [(24,18),(27,23),(44,20),(46,24)]:sc.prop(lily,x,y,False,True)
    for x,y in [(27,20),(49,17)]:sc.prop(DUCK,x,y,False)
    sc.grass(20,37,30,10)
    for x,y in [(22,39),(26,43),(43,40),(46,45)]:sc.prop(SHEEP,x,y)
    for x,y in [(18,35),(39,37),(52,34),(58,46)]:sc.flowers(x,y)
    sc.prop('vr:water-tub',29,44);sc.prop('vr:bench',34,42)
    sc.home_cluster(8,36,'vr:house-small');sc.home_cluster(57,37,'vr:house-b')
    sc.palm_plot(17,2,14,4,True);sc.palm_plot(40,2,14,4,True)
    sc.prop('vr:bench',28,32);sc.prop('vr:potted-palm',23,32)
    sc.rest_garden(7,26,10,5)
    for key,x,y,d,b,r in [('amal',35,16,'up',None,'Approaching the waterfall on the boardwalk'),
        ('khadija',15,33,'right','talk','Teaching about the herbs beside the spring'),
        ('noor',19,33,'left',None,'Asking Khadija about a plant'),
        ('layla',39,31,'left','?','Watching the falls from the bank'),
        ('rashid',57,29,'left',None,'Checking the fishing landing'),
        ('suhayb',27,44,'right',None,'Bringing animals to the water tub'),
        ('jaddah',43,35,'left',None,'Resting on the bank walk'),
        ('bilal',30,38,'up',None,'Following the garden path')]:sc.person(key,x,y,d,b,r)
    sc.dress(230)
    return sc,[(16,33,'Herbs beside the bank','See the plant before meeting its Arabic word.'),
               (58,30,'The fishing landing','Nets, reeds and a boat give the water a purpose.')]


def souk():
    sc=District('souk','The Souk',(72,48),(36,23),
                'A fountain square joins three distinct shopping lanes and a caravanserai yard.',44)
    sc.path(29,17,15,16,True);sc.path(0,25,72,5,True)
    sc.path(34,0,5,48,True);sc.path(6,11,60,3,True);sc.path(6,38,60,3,True)
    for x in (12,55):sc.path(x,12,3,30,True)
    sc.edge()
    sc.prop('vr:fountain',34,20)
    for name,x,y in [('vr:fruit-shop',21,10),('vr:shop-2story',43,7),
        ('vr:tavern',54,4),('vr:house-b',6,5),('vr:house-2story-b',9,30),
        ('vr:big-house',53,31),('vr:house-small',24,34),('vr:fish-shop',43,34)]:sc.prop(name,x,y)
    # Keep traders beside their counters, never hidden behind awnings.
    for colour,x,y,kind in [('red',27,24,'jars'),('green',43,24,'fruit'),
                           ('orange',18,18,'spice'),('blue',52,18,'cloth'),
                           ('green',22,30,'fruit'),('red',44,30,'jars')]:
        sc.prop(f'stall-{colour}',x,y)
        if kind=='fruit':sc.crates(x,y+3)
        else:sc.goods(x,y+3)
    sc.prop(TABLE,7,11);sc.prop(BREAD,7,10.7,False);sc.prop(BREAD,8,10.7,False)
    sc.goods(7,13);sc.prop('vr:banner',32,13);sc.prop('vr:banner',39,13)
    sc.prop('vr:bench',30,31);sc.prop('vr:bench',39,31)
    sc.prop('vr:cart-covered',57,25);sc.prop(CAMEL_REST,61,24)
    sc.crates(57,28,4);sc.goods(64,30)
    sc.prop('vr:fruit-stall',17,39);sc.prop('rug-blue',58,17,False,True)
    for x,y in [(5,18),(5,24),(65,18),(65,37),(24,42),(49,43)]:sc.prop(PALM_S,x,y)
    for x,y in [(25,17),(48,17),(29,35),(42,35)]:sc.prop('vr:potted-palm',x,y)
    sc.home_cluster(6,17,'vr:house-small');sc.home_cluster(58,13,'vr:house-small')
    sc.home_cluster(16,5,'vr:house-b');sc.home_cluster(44,4,'vr:house-small')
    sc.home_cluster(18,32,'vr:house-b');sc.home_cluster(47,31,'vr:house-small')
    sc.prop('vr:fruit-shop',28,10)
    sc.prop('vr:shop-2story',40,9)
    sc.prop('stall-blue',31,17);sc.prop('stall-orange',38,17)
    sc.goods(31,20);sc.crates(39,20)
    sc.prop('vr:fruit-stall',31,29);sc.crates(38,30)
    sc.rest_garden(6,39,12,5);sc.rest_garden(57,39,10,5)
    sc.palm_plot(24,3,10,5,True);sc.palm_plot(39,39,12,5,True)
    for key,x,y,d,b,r in [('amal',36,27,'up',None,'Finding the fountain at the crossing'),
        ('hassan',47,27,'left','!','Leading the market trial beside his counter'),
        ('fatima',31,27,'left',None,'Serving the pottery stall'),
        ('maryam',10,14,'left','talk','Offering warm bread outside the bakery'),
        ('nadia',8,16,'up',None,'Buying bread'),
        ('zahra',56,22,'right',None,'Showing cloth on a rug'),
        ('noor',60,21,'left',None,'Looking at cloth'),
        ('jaddah',41,30,'left',None,'Meeting a neighbour at the fountain'),
        ('layla',38,31,'up',None,'Waiting beside Jaddah'),
        ('omar',25,34,'right',None,'Delivering dates to the fruit stall'),
        ('suhayb',63,28,'left',None,'Checking a resting camel'),
        ('rashid',57,30,'up',None,'Preparing the caravan cart'),
        ('yusuf',18,41,'right',None,'Completing a small shopping errand'),
        ('umm',44,40,'right',None,'Walking home from the fish shop')]:sc.person(key,x,y,d,b,r)
    sc.dress(130)
    return sc,[(10,16,'Bread before the journey','The baker shows the loaf, then the learner asks for it.'),
               (60,29,'The caravanserai yard','Deliveries, a resting camel and a cart about to leave.')]


def scholars():
    sc=District('scholars',"The Scholars' Quarter",(72,48),(36,21),
                'The mosque and minaret frame a fountain courtyard between school and library gardens.',55)
    sc.path(28,17,19,16,True);sc.path(0,26,72,4,True);sc.path(34,0,5,48,True)
    sc.path(8,13,55,3,True);sc.path(8,38,55,3,True)
    for x in (12,58):sc.path(x,15,3,24,True)
    sc.edge()
    sc.prop('vr:mosque',28,15);sc.prop('vr:minaret',33,15)
    sc.prop('vr:house-small',20,12);sc.prop('vr:house-2story-a',47,10)
    sc.prop('vr:house-b',7,6);sc.prop('vr:house-2story-b',59,6)
    sc.prop('vr:house-small',9,32);sc.prop('vr:house-b',58,32)
    sc.prop('vr:fountain',39,20)
    for x in (28,30,32):sc.prop('vr:water-tub',x,23)
    for x,y in [(30,14),(42,14),(29,31),(43,31)]:sc.prop('vr:potted-palm',x,y)
    sc.grass(5,19,17,6);sc.grass(52,19,15,6)
    sc.grass(20,35,13,9);sc.grass(40,35,13,9)
    for x,y,w in [(5,19,17),(52,19,15),(20,35,13),(40,35,13)]:
        for xx in range(x,x+w,2):sc.prop('vr:hedge',xx,y)
    for x,y in [(9,23),(55,23),(25,41),(45,41)]:sc.prop('vr:bench',x,y)
    sc.prop('vr:cart',54,31);sc.prop('vr:signboard',23,17)
    sc.prop('vr:signboard',47,18);sc.goods(62,30)
    sc.prop(TABLE,26,27);sc.prop(BOOK,26.5,27,False)
    sc.prop(TABLE,43,27);sc.prop(BOOK,43.5,27,False)
    for x,y in [(14,22),(20,32),(48,32),(59,23)]:sc.flowers(x,y)
    sc.home_cluster(18,4,'vr:house-small');sc.home_cluster(45,4,'vr:house-b')
    sc.home_cluster(18,30,'vr:house-b');sc.home_cluster(47,31,'vr:house-small')
    sc.palm_plot(22,7,10,6,True);sc.palm_plot(39,7,7,6,True)
    sc.rest_garden(7,39,10,5);sc.rest_garden(58,39,9,5)
    sc.prop('vr:bench',37,18);sc.prop('vr:potted-palm',44,18)
    for key,x,y,d,b,r in [('amal',36,26,'up',None,'Arriving between mosque, school and library'),
        ('ibrahim',49,26,'left','talk','Welcoming readers outside the library'),
        ('idris',24,24,'right',None,'Taking pupils from school to the garden'),
        ('khalid',12,24,'right',None,'Showing a word to Bilal'),
        ('bilal',15,24,'left',None,'Reading with Khalid'),
        ('layla',19,27,'up',None,'Following Idris'),
        ('abbas',44,29,'left',None,'Reading at the outdoor table'),
        ('zahra',27,29,'up',None,'Practising at the outdoor table'),
        ('tariq',40,26,'down',None,'Meeting visitors at the courtyard'),
        ('khadija',46,40,'left',None,'Gathering in the quiet garden'),
        ('noor',29,40,'right',None,'Reading in the school garden'),
        ('jaddah',57,25,'left',None,'Resting near the library')]:sc.person(key,x,y,d,b,r)
    sc.dress(150)
    return sc,[(49,29,'Books reach the street','Reading belongs in a lived place, beside the library.'),
               (14,27,'The school garden','Children practise together outside the classroom.')]


def caravan():
    sc=District('caravan','The Caravan Road',(88,52),(43,20),
                'Twin standing stones mark the road ahead, between working camel pens and a ruined fort.',66)
    sc.path(39,0,8,52);sc.path(5,26,76,4);sc.path(8,41,70,3)
    sc.path(12,12,60,3)
    for y in range(2,52,2):
        sc.rect(42*16,y*16,1,8,SAND_DARK);sc.rect(44*16,y*16,1,8,SAND_DARK)
    sc.edge(False)
    sc.prop('obelisk',37,14);sc.prop('obelisk',47,14)
    # The first world gives way to stone country after the northern gate.
    sc.path(39,0,8,10,True)
    sc.prop('temple',64,5);sc.prop('vr:arch-big',67,17)
    sc.prop('vr:pillar',63,19);sc.prop('vr:pillar',74,19)
    sc.goods(65,22);sc.prop('chest',76,16)
    for x,y in [(60,11),(77,10),(61,21),(76,23)]:sc.prop(BIG_ROCK,x,y)
    sc.prop('tent',10,8);sc.prop('tent',22,7);sc.prop('tent',58,33)
    sc.prop('rug-red',16,17,False,True);sc.prop(FIRE,20,18)
    sc.goods(11,16);sc.goods(25,16)
    sc.fence(8,23,23,13,3)
    sc.fence(53,23,24,8,3)
    for x,y,im in [(11,26,CAMEL_REST),(19,27,CAMEL),(26,31,CAMEL_REST),
                  (57,25,CAMEL),(68,26,CAMEL_REST)]:sc.prop(im,x,y)
    sc.prop('vr:water-tub',10,34);sc.prop('vr:water-tub',27,25)
    sc.prop('vr:cart-covered',49,31);sc.prop('vr:cart',31,37)
    sc.crates(32,40,5);sc.goods(49,35);sc.prop('vr:signpost',47,22)
    sc.prop('rug-blue',61,40,False,True);sc.prop(FIRE,65,41)
    for x,y in [(7,6),(31,10),(55,8),(80,33),(12,42),(73,43)]:sc.prop(DEAD,x,y)
    for x,y in [(33,21),(52,16),(79,15),(6,37),(76,39),(26,44),(52,45)]:sc.prop(CACTUS,x,y)
    for x,y in [(32,17),(80,44),(57,46)]:sc.prop(BIG_ROCK,x,y)
    # Dune ridges enclose camps and make the stretches between work areas worth exploring.
    for x,y,w,h in [(7,3,28,4),(52,3,12,3),(7,44,23,4),(50,46,27,3)]:
        for xx in range(x,x+w,2):sc.prop(BIG_ROCK,xx,y+(xx%3)*.5)
        for xx in range(x+1,x+w,3):sc.prop(CACTUS,xx,y+h)
    sc.prop('tent',28,5);sc.goods(30,12)
    sc.prop('tent',10,37);sc.prop('rug-green',18,42,False,True)
    sc.prop('vr:cart-covered',35,25);sc.crates(32,27)
    sc.prop(CAMEL_REST,49,23);sc.prop('vr:water-tub',48,26)
    sc.prop('vr:bench',48,20);sc.prop('vr:banner',34,16)
    sc.prop('vr:banner',50,16);sc.prop('vr:signpost',39,22)
    for key,x,y,d,b,r in [('amal',43,24,'up',None,'Seeing the northern gate for the first time'),
        ('rashid',43,21,'down','...','Holding the final district trial at the gate'),
        ('suhayb',32,30,'left',None,'Inspecting the open camel pen'),
        ('hassan',52,33,'left',None,'Checking supplies before departure'),
        ('omar',31,41,'right',None,'Delivering provisions to the loading yard'),
        ('nadia',18,20,'right','talk','Explaining the route beside the campfire'),
        ('yusuf',24,20,'left',None,'Listening to the route instructions'),
        ('noor',68,24,'up','?','Finding the old fort entrance'),
        ('tariq',64,42,'left',None,'Meeting the caravan at the last tent')]:sc.person(key,x,y,d,b,r)
    sc.dress(350)
    return sc,[(31,32,'The camel keeper','Sleeping and standing camels, water tubs and a keeper at work.'),
               (70,24,'The old fort','A stone arch leads to a cellar and a small discovery.')]


BUILDERS=[village,groves,spring,souk,scholars,caravan]
