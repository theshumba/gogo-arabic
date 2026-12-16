"""The Caravan Road: the great desert highway of departure and return.
Monumental obelisks, camel pens, traveler encampment, and ancient fort ruins.
"""
from lib import *

def build():
    s = Scene('The Caravan Road', 80, 52)
    s.base(66)
    
    # Curved desert highway showing gradual approach to the twin gate stones
    s.road([(28, 52), (28, 40), (39, 31), (39, 18), (44, 9), (44, 0)], 4)
    s.road([(0, 32), (28, 32), (55, 32), (80, 38)], 3)
    s.road([(10, 12), (29, 12), (39, 18)], 2)
    
    # Wagon wheel tracks along the road
    for y in range(18, 32):
        if y % 2 == 0:
            s.patch(38.5, y, .125, .6, 'sand-shadow', 'wagon wheel track')
            s.patch(40, y, .125, .6, 'sand-shadow', 'wagon wheel track')
            
    # 1. THE FOCAL POINT: Caravan Gateway & Departure Post
    s.obj('obelisk', 34, 17, name='west gate stone')
    s.obj('obelisk', 43, 17, name='east gate stone')
    s.obj('banner', 32, 18, name='caravan gate banner')
    s.obj('signpost', 44, 25, name='road directions')
    
    s.person('rashid', 39, 24, 'down', note='meeting travellers before the final road', bubble='...')
    s.person('amal', 39, 27, 'up', note='approaching Captain Rashid')
    s.obj('cart-covered', 36, 32, name='outbound supply wagon')
    
    # 2. West Camel Enclosure & Feed Station
    s.fence(6, 25, 19, 11)
    for x, y, k in [(9, 28, 'camel-rest'), (16, 29, 'camel'), (19, 32, 'camel-rest')]:
        s.obj(k, x, y, note='inside the camel pen')
    s.obj('water-tub', 8, 33)
    s.obj('water-tub', 10, 33)
    s.obj('sack', 22, 33)
    s.person('suhayb', 16, 36, 'up', note='bringing feed through the pen gate')
    
    # 3. Northwest Traveler Camp
    for x, y in [(7, 10), (18, 8), (23, 17)]:
        s.obj('tent', x, y)
        s.obj('rug-red', x + 1, y + 6, ground=True)
        pots(s, x + 4, y + 6)
    s.obj('fire', 16, 20, name='cooking fire')
    s.obj('mat', 18, 21)
    s.person('hassan', 15, 22, 'right', note='sharing travel news beside the cooking fire')
    s.person('noor', 21, 16, 'down', note='packing water before departure')
    
    # 4. East: Ancient Ruined Fort & Cellar Threshold
    house(s, 'house-arch', 58, 8)
    s.obj('arch-big', 58, 17, name='old fort entrance')
    for x in [54, 63, 68]:
        s.obj('pillar', x, 15, name='old fort pillar')
    for x in [53, 55, 57, 64, 66, 68]:
        s.obj('rock-big', x, 21, name='fallen fort wall')
    s.obj('chest', 65, 18, name='supplies recovered from the fort')
    s.person('abbas', 61, 22, 'up', note='studying the old doorway', bubble='?')
    s.road([(60, 23), (60, 32)], 2)
    
    # 5. Southeast: Oasis Outpost Water Stop
    s.ninepatch('pond9', 51, 36, 10, 7, 'caravan watering pool')
    s.obj('tent', 64, 34)
    s.obj('rug-blue', 65, 41, ground=True)
    s.obj('camel', 63, 43, name='camel beside the water stop')
    s.person('maryam', 61, 42, 'left', note='filling a jar from the dry bank')
    s.obj('jar', 61, 41)
    s.obj('bucket', 62, 41)
    s.obj('cart', 47, 39, name='water stop handcart')
    pots(s, 47, 42)
    
    # Natural desert barriers, dunes, cacti, dead trees
    for x, y in [(3, 3), (15, 2), (26, 5), (50, 4), (70, 4), (3, 40), (12, 44), (34, 43), (71, 26), (68, 46)]:
        for dx, dy in [(0, 0), (2, 1), (3, -1), (5, 0), (1, 2)]:
            s.obj('rock-big', x + dx, y + dy, name='rock ridge')
        s.obj('cactus', x + 1, y + 3)
        
    for x, y in [(4, 20), (30, 11), (47, 13), (53, 27), (72, 39), (37, 39), (20, 41)]:
        s.obj('dead-tree', x, y)
    for x, y in [(47, 33), (65, 31), (7, 40), (29, 23), (45, 44)]:
        s.drift(x, y, 7)
        
    # Windward rock fields
    for x, y, w, h in [
        (3, 5, 21, 3), (54, 3, 18, 3), (3, 42, 19, 6),
        (48, 26, 8, 4), (67, 23, 9, 5), (35, 44, 12, 5)
    ]:
        for yy in range(y, y + h, 3):
            for xx in range(x, x + w, 3):
                s.obj('rock-big', xx + ((xx * 7 + yy * 3) % 7) / 7, yy + ((xx * 3 + yy) % 5) / 8, name='windward rock field')
                
    s.obj('tent', 7, 39, name="late arrival's tent")
    pots(s, 13, 45)
    s.obj('bench', 31, 32)
    s.obj('cart', 21, 38, name='feed cart')
    s.obj('sack', 23, 39)
    s.obj('sack', 24, 39)
    s.obj('palm', 49, 36)
    s.obj('palm', 62, 36)
    s.fence(65, 39, 9, 8)
    s.obj('water-tub', 73, 43)
    s.obj('signpost', 29, 39, name='fork to the water stop')
    
    for x, y in [(27, 2), (44, 7), (48, 19), (3, 17), (30, 34), (42, 38), (19, 46), (73, 30)]:
        s.obj('dune', x, y, ground=True)
        
    s.border(desert=True)
    return s.finish(), (39.5, 23), [
        ((17, 28), 'The camp and the camel pens', 'Resting animals stay inside the pen; the feed and water are within reach.'),
        ((61, 19), 'The old fort doorway', 'A trail leaves the caravan road for the ruined fort and its cellar.')
    ]
