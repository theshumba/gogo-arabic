"""Palm Village: the warm, close-knit home district.
Built around a communal well square where paths cross and daily life begins.
"""
from lib import *

def build():
    s = Scene('Palm Village')
    s.base(11)
    
    # Connecting thoroughfares
    s.road([(36, 0), (36, 15), (36, 29), (25, 36), (25, 48)], 3)
    s.road([(0, 25), (23, 25), (47, 25), (62, 31), (72, 31)], 3)
    s.road([(14, 9), (14, 38), (61, 38)], 2)
    s.road([(14, 10), (54, 10), (61, 16), (61, 38)], 2)
    
    # 1. THE FOCAL POINT: Central Well Square
    s.tiles('tile-pave', 28, 20, 17, 10, 'well square')
    house(s, 'house-blue', 26, 13)
    house(s, 'house-tall', 41, 10)
    house(s, 'house-small', 26, 30)
    house(s, 'house-arch', 39, 32)
    s.obj('well', 34, 20, name='village well')
    stall(s, 'orange', 40, 22, ['bread', 'bread', 'jar'])
    s.obj('bench', 29, 27)
    s.obj('potted-palm', 29, 20)
    s.obj('potted-palm', 44, 28)
    
    # Key character moments around the well
    s.person('amal', 35, 26, 'up', note='arriving at the well square')
    s.person('fatima', 43, 26, 'left', note='offering fresh bread beside her stall', bubble='talk')
    s.person('hassan', 32, 24, 'right', note='waiting to fill his water jar')
    s.obj('jar', 31, 24, note='jar placed beside Hassan')
    s.obj('bucket', 36, 23, note='drawing bucket beside well')
    s.person('umm', 29, 19, 'down', note='calling Amal from the front step')
    
    # 2. Northwest starting lane & peaceful courtyard
    for k, x, y in [('house-blue', 6, 6), ('house-tall', 18, 3), ('house-small', 6, 28), ('house-b', 15, 30)]:
        house(s, k, x, y)
    s.grove(3, 22, 6, 4, seed=4)
    s.grove(20, 15, 4, 10, small=True)
    s.fence(5, 13, 6, 7)
    s.obj('rug-red', 6, 15, ground=True)
    s.obj('table', 8, 17, name='courtyard table')
    s.person('jaddah', 9, 19, 'left', note='folding a rug in her courtyard')
    s.obj('jar', 7, 18, note='courtyard water jar')
    s.obj('bench', 17, 16)
    
    # North exit to the Palm Groves
    s.person('tariq', 36, 8, note='keeping watch at the north road', bubble='...')
    s.obj('signpost', 38, 8, name='way to the Palm Groves')
    for x in [29, 40]:
        s.grove(x, 1, 3, 10, seed=x)
        
    # 3. East Pond and Kitchen Gardens
    s.ninepatch('pond9', 50, 14, 13, 11, 'village pond')
    s.obj('jetty', 49, 19, name='pond landing')
    for x, y in [(53, 17), (59, 20), (54, 22)]:
        s.obj('lily', x, y, ground=True)
    s.obj('duck', 56, 19, note='swimming in the pond')
    for x, y in [(50, 24), (60, 24), (62, 20)]:
        s.obj('reed', x, y)
    s.person('layla', 48, 23, 'right', note='watching ducks from the bank')
    
    house(s, 'house-small', 61, 7)
    house(s, 'house-blue', 61, 34)
    s.fence(50, 30, 9, 9)
    for y in [32, 35]:
        for x in range(51, 58):
            s.obj('carrot', x, y, ground=True, name='kitchen carrot row')
    s.obj('bucket', 58, 37)
    s.person('maryam', 61, 40, 'up', note='watering the kitchen garden')
    
    # 4. South Lane: Hen Yard and Wash Basin
    s.fence(6, 37, 12, 6)
    for x, y in [(8, 39), (12, 40), (16, 39)]:
        s.obj('hen', x, y, note='inside the household hen yard')
    s.person('bilal', 12, 42, 'up', note='feeding the hens')
    s.obj('sack', 7, 42, note='grain sack by fence')
    s.obj('water-tub', 16, 42, note='chicken watering trough')
    
    for x, y in [(31, 38), (32, 40), (34, 39)]:
        s.obj('water-tub', x, y, name='washing basin')
    s.person('nadia', 33, 41, 'left', note='rinsing household linens')
    s.obj('bench', 36, 41)
    s.obj('rug-blue', 39, 41, ground=True)
    
    # Landscaping, shade palms and flowers
    for x, y in [(3, 24), (19, 25), (23, 39), (45, 16), (47, 39), (65, 26)]:
        s.obj('acacia', x, y)
        flowers(s, x + 1, y + 4)
    s.grove(46, 3, 12, 5, small=True)
    s.grove(22, 42, 38, 2, small=True)
    for x, y in [(5, 24), (22, 10), (46, 29), (60, 27), (19, 42)]:
        pots(s, x, y)
        
    # Neighbourhood resting pockets
    garden(s, 17, 19, 7, 7)
    s.obj('bench', 18, 23)
    s.obj('palm-small', 21, 20)
    s.person('khalid', 19, 25, 'up', note='waiting in the shade on the way home')
    
    garden(s, 46, 9, 10, 4)
    s.obj('palm-small', 51, 9)
    s.grove(5, 3, 18, 2, small=True)
    s.grove(4, 32, 3, 4, small=True)
    s.grove(49, 39, 11, 3, small=True)
    s.grove(64, 16, 4, 10, small=True)
    s.fence(17, 3, 7, 7)
    s.fence(5, 28, 6, 7)
    
    for x, y in [(15, 12), (23, 29), (45, 31), (56, 27), (31, 36)]:
        s.obj('tuft', x, y, ground=True)
        flowers(s, x + 1, y + 1)
    s.obj('table', 18, 13, name="neighbour's work table")
    s.obj('jar', 18.5, 13.1, depth=242)
    s.obj('bench', 54, 27)
    s.obj('water-tub', 61, 29)
    
    s.border()
    return s.finish(), (35.5, 22.5), [
        ((14, 18), 'The little home lane', 'A shaded courtyard, a folded rug and a neighbour who knows your name.'),
        ((53, 31), 'Water for the kitchen garden', 'The pond, kitchen plots and hen yard are part of everyday village life.')
    ]
