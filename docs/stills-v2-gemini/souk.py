"""The Souk: trading hub of the Oasis.
Central fountain plaza, diverse market stalls, bakery alley, and quiet caravanserai.
"""
from lib import *

def build():
    s = Scene('The Souk')
    s.base(44)
    
    # Roads and marketplace lanes
    s.road([(0, 26), (72, 26)], 4)
    s.road([(35, 0), (35, 48)], 3)
    for x in [14, 56]:
        s.road([(x, 8), (x, 41)], 3)
    for y in [12, 39]:
        s.road([(8, y), (64, y)], 3)
        
    # 1. THE FOCAL POINT: Central Fountain Plaza & Trade Stalls
    s.tiles('tile-pave', 23, 18, 26, 17, 'fountain market paving')
    s.obj('fountain', 34, 23, name='market fountain')
    
    # Four distinct market stalls
    for c, x, y, g in [
        ('red', 26, 20, ['jar', 'pot', 'jar']),
        ('orange', 42, 20, ['bread', 'bread', 'sack']),
        ('green', 26, 29, ['crate-fruit-1', 'crate-fruit-2', 'crate-fruit-3']),
        ('blue', 42, 29, ['jar', 'sack', 'pot'])
    ]:
        stall(s, c, x, y, g)
        
    house(s, 'fruit-shop', 24, 11)
    house(s, 'tavern', 40, 9)
    s.obj('banner', 48, 16, name='market banner')
    s.obj('bench', 32, 32)
    s.obj('bench', 38, 20)
    
    # Active traders and shoppers
    s.person('amal', 35, 29, 'up', note='arriving at the fountain')
    s.person('hassan', 40, 26, 'left', note='welcoming a new buyer', bubble='talk')
    s.person('fatima', 30, 31, 'left', note='choosing fruit for the shop')
    s.person('nadia', 29, 23, 'right', note='comparing two jars')
    s.person('jaddah', 43, 25, 'up', note='waiting beside the bread seller')
    s.person('yusuf', 33, 20, 'right', note='carrying a message to the inn')
    
    # 2. West Bakery Lane & Weaving Workshop
    house(s, 'house-b', 5, 13)
    house(s, 'shop-2story', 14, 11)
    s.obj('table', 7, 19, name='bread table')
    for x in [7, 8]:
        s.obj('bread', x, 18.8, depth=330, name='bread on the bakery table')
    s.person('saeed', 10, 21, 'left', note='selling the first warm loaves', bubble='!')
    s.person('maryam', 7, 22, 'up', note='collecting the family bread')
    pots(s, 6, 24)
    s.obj('cart', 19, 21, name='flour delivery cart')
    
    house(s, 'house-small', 6, 30)
    house(s, 'house-2story-a', 15, 30)
    s.obj('rug-red', 8, 36, ground=True, name='weaver display rug')
    s.obj('rug-blue', 11, 37, ground=True)
    s.person('zahra', 12, 36, 'left', note='laying out woven rugs')
    s.obj('bench', 15, 39)
    
    # 3. Eastern Caravanserai Yard
    s.tiles('tile-pave', 52, 17, 14, 16, 'caravanserai yard')
    house(s, 'big-house', 55, 8)
    s.obj('arch-big', 53, 31, name='caravanserai entrance')
    s.obj('cart-covered', 60, 22)
    s.obj('camel-rest', 60, 27, name='resting pack camel', note='resting inside the caravanserai')
    s.obj('water-tub', 64, 28)
    s.obj('bench', 53, 20)
    s.person('suhayb', 59, 29, 'right', note='watering the resting camel')
    for i in range(4):
        s.obj('crate-fruit-' + str(i + 1), 53 + i, 24, name='arriving produce')
    pots(s, 64, 20)
    
    # 4. Surrounding residences and workshops
    for k, x, y in [
        ('house-blue', 5, 4), ('house-small', 20, 3), ('house-2story-b', 46, 2),
        ('house-small', 58, 36), ('house-b', 43, 37), ('house-small', 25, 37)
    ]:
        house(s, k, x, y)
        
    for x, y in [(7, 10), (21, 8), (49, 9), (60, 43), (26, 43)]:
        s.obj('bench', x, y)
    for x, y in [(4, 26), (21, 32), (48, 29), (67, 13), (3, 40)]:
        s.obj('palm', x, y)
    for x in [24, 46]:
        for y in [19, 32]:
            s.obj('lamp-post', x, y)
    for x, y in [(11, 11), (27, 11), (56, 15)]:
        s.obj('bunting-1', x, y, name='bunting between shop fronts')
    for x, y in [(20, 28), (50, 35), (9, 40), (30, 7)]:
        flowers(s, x, y)
        
    for x, y, c in [(6, 8, 'green'), (19, 25, 'orange'), (51, 38, 'red')]:
        stall(s, c, x, y, ['crate-fruit-2', 'crate-fruit-3', 'sack'])
    for x, y in [(3, 7), (19, 4), (51, 4), (66, 36)]:
        s.obj('palm', x, y)
    garden(s, 10, 3, 9, 4)
    garden(s, 54, 3, 12, 4)
    s.fence(4, 30, 9, 9)
    s.obj('table', 5, 37, name="weaver's work table")
    s.person('amina', 55, 41, 'left', note="checking a trader's written list")
    s.obj('cart', 28, 6, name='produce cart behind the fruit shop')
    pots(s, 30, 8)
    s.obj('bench', 58, 34)
    s.obj('potted-palm', 62, 32)
    s.obj('table', 44, 43, name="potter's display")
    s.obj('pot', 45, 43.1, depth=730)
    for x, y in [(32, 35), (49, 25), (20, 17)]:
        s.obj('rug-green', x, y, ground=True, name="trader's display mat")
        
    s.border()
    return s.finish(), (35.5, 26), [
        ((13, 22), 'The first bread of the morning', 'The bread table faces the lane; the baker and customers stand beside it.'),
        ((58, 27), 'Inside the caravanserai gate', 'Produce arrives at the yard while the camel rests beside its water.')
    ]
