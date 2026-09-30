"""Six laptop-size interiors, assembled entirely from native Kenmi pieces."""
from lib import *
from world import TABLE,BARREL,BOOK,FALL

WALLS=K/'base/buildings/houses-interiors/interior-walls.png'
FLOORS=K/'base/buildings/houses-interiors/wood-floor-tiles.png'
DECOR=K/'base/buildings/house-decor/indoor-decor.png'
SHELVES=K/'base/buildings/house-decor/bookshelves.png'
PLACE=K/'base/buildings/house-decor/placeable-decoration.png'
LATEST=ROOT/'asset-library/art/kenmi-latest/Cute_Fantasy/Buildings/House_Decor'


def room():
    sc=Scene(VOID,w=480,h=304)
    sc.tile(cut(FLOORS,0,0,16,16,False),48,64,384,208)
    sc.tile(cut(WALLS,16,64,16,16,False),48,32,384,32)
    sc.tile(cut(WALLS,16,48,16,4,False),48,32,384,4)
    sc.rect(46,32,2,240,INK);sc.rect(432,32,2,240,INK)
    sc.rect(48,270,384,2,INK)
    sc.ground(load(MK/'rug-red.png'),224,254)
    for x in (80,352):
        sc.ground(cut(K/'base/buildings/house-decor/windows-single.png',0,0,32,32),x,34)
    return sc


def shelf(sc,x,y):sc.add(cut(SHELVES,17,1,30,30),x,y)
def table(sc,x,y):sc.add(TABLE,x,y)
def plant(sc,x,y):sc.add(cut(DECOR,32,96,16,32),x,y)
def rug(sc,name,x,y):sc.ground(load(MK/f'rug-{name}.png'),x,y)
def p(sc,key,x,y,d='down',bubble=None):put_person(sc,key,x,y,d,bubble)


def home():
    sc=room()
    for x in (152,184,216):shelf(sc,x,36)
    sc.add(cut(K/'base/buildings/house-decor/beds.png',0,0,32,32),370,78)
    table(sc,216,128);sc.add(BREAD,216,123,depth=153);sc.add(JAR,238,123,depth=153)
    rug(sc,'green',210,155);rug(sc,'blue',342,132)
    plant(sc,56,204);plant(sc,400,216)
    sc.add(cut(DECOR,0,64,16,32),56,82)
    sc.add(POT,112,75);sc.add(SACK,128,78)
    sc.add(vr('bench'),140,208)
    p(sc,'umm',14,6,'down','talk');p(sc,'amal',14,10,'up')
    p(sc,'jaddah',10,12,'right');p(sc,'yusuf',21,11,'left')
    return sc,'At home with Mum','Home stays small and safe, with a table, books and one reason to go outside.',dict(ar='بَيْتٌ',en='bayt · house',word=True)


def storehouse():
    sc=room()
    for x in (136,176,216,256,296):sc.add(vr('crate-fruit-3'),x,44)
    for x in (72,112,328,368):
        for y in (92,140,188):
            sc.add(vr('crate-fruit-2'),x,y);sc.add(SACK,x+16,y+5)
    for x in (184,248):
        table(sc,x,112);sc.add(vr('crate-fruit-4'),x+7,108,depth=140)
    sc.add(vr('cart'),328,227);sc.add(vr('bucket'),112,230)
    rug(sc,'green',216,172)
    p(sc,'salim',14,6,'down','talk');p(sc,'omar',17,10,'left')
    p(sc,'bilal',13,10,'right');p(sc,'amal',14,13,'up')
    return sc,'Inside the date storehouse','Crates and sacks frame a clear aisle where the harvest is counted.',dict(ar='تَمْرٌ',en='tamr · dates',word=True)


def cave():
    sc=Scene(VOID,w=480,h=304)
    floor=cut(K/'base/tiles/cave/cave-floor-1.png',0,0,16,16,False)
    wall=cut(K/'base/tiles/cave/cave-walls.png',0,96,48,32,False)
    sc.tile(floor,48,64,384,208);sc.tile(wall,48,32,384,48)
    # Waterfall frames are assembled as a curtain at native size, seen from behind.
    waterstrip=FALL.crop((16,0,32,80))
    for x in range(144,336,16):sc.ground(waterstrip,x,32)
    sc.nine(POND,168,100,160,64)
    for x,y in [(56,112),(80,126),(374,116),(398,139),(71,221),(380,226)]:sc.add(BIG_ROCK,x,y)
    sc.add(load(MK/'chest.png'),368,174)
    sc.add(cut(K/'base/outdoor-decoration/lantern.png',2,0,11,16),346,178)
    sc.add(JAR,102,171);sc.add(POT,118,173);sc.add(SACK,89,177)
    sc.add(vr('signboard'),390,92)
    sc.rect(48,270,384,2,INK)
    p(sc,'noor',18,12,'left','?');p(sc,'amal',14,12,'up')
    return sc,'Behind the waterfall','A stone rim keeps the pool separate from the path to the second room.',dict(ar='مَاءٌ',en='maa · water',word=True)


def bakery():
    sc=room()
    kitchen=LATEST/'Kitchen.png'
    # The tile pack supplies ovens and worktops, no invented oven illustration.
    for x in (128,208,288,320):table(sc,x,68)
    for x in (176,256):
        sc.add(cut(LATEST/'Kitchen_Furniture.png',48,0,16,32),x,60)
        sc.add(cut(LATEST/'Kitchen_Furniture.png',96,0,16,32),x,32,depth=64)
    for x in (68,92):
        for y in (108,137,167):sc.add(SACK,x,y)
    for x in range(152,328,32):
        table(sc,x,132);sc.add(BREAD,x+8,127,depth=156)
    for y in (106,138,170):sc.add(BARREL,392,y)
    rug(sc,'red',296,199);plant(sc,58,219)
    p(sc,'saeed',14,6,'down', 'talk');p(sc,'maryam',20,11,'left')
    p(sc,'nadia',11,11,'right');p(sc,'amal',14,12,'up')
    return sc,'The bakery workroom','Real ovens, flour sacks and a bread counter, with the baker visible beside his work.',dict(ar='خُبْزٌ',en='khubz · bread',word=True)


def kuttab():
    sc=room()
    for x in (144,176,208,240,272,304):shelf(sc,x,36)
    # Clear central aisle, desks beside students rather than on top of them.
    for x in (104,320):
        for y in (105,169):
            rug(sc,'blue',x-8,y+8);table(sc,x,y)
            sc.add(BOOK,x+10,y+4,depth=y+24)
    plant(sc,56,224);plant(sc,400,224)
    p(sc,'huda',14,6,'down','talk');p(sc,'khalid',6,9,'up')
    p(sc,'layla',20,9,'up');p(sc,'bilal',6,13,'up');p(sc,'yusuf',20,13,'up')
    p(sc,'amal',14,12,'up')
    return sc,'The kuttab','Books, four reading desks and a teacher, with space to approach each subject.',dict(ar='كِتَابٌ',en='ki-taab · book',word=True)


def cellar():
    sc=Scene(VOID,w=480,h=304)
    floor=cut(K/'base/tiles/cave/cave-floor-1.png',0,0,16,16,False)
    wall=cut(K/'base/tiles/cave/cave-walls.png',0,96,48,32,False)
    sc.tile(floor,48,64,384,208);sc.tile(wall,48,32,384,32)
    for x in (64,96,128,336,368,400):
        sc.add(BARREL,x,82);sc.add(SACK,x,112)
    sc.add(load(MK/'chest.png'),344,182)
    rug(sc,'red',104,172);rug(sc,'blue',244,172)
    sc.add(JAR,110,168);sc.add(POT,128,170)
    sc.add(cut(K/'base/outdoor-decoration/lantern.png',2,0,11,16),306,126)
    sc.add(vr('cart'),72,225)
    p(sc,'hamza',15,7,'down','...');p(sc,'amal',14,12,'up');p(sc,'rashid',19,11,'left')
    return sc,'The fort cellar','An old store under the fort, with supplies, a chest and a guard who knows its history.',None


BUILDERS=[home,storehouse,cave,bakery,kuttab,cellar]
