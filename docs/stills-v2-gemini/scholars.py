"""The Scholars' Quarter: intellectual and spiritual sanctuary of the Oasis.
Central mosque axis, open-air madrasa garden, library delivery yard, and reflecting pool.
"""
from lib import *

def build():
    s = Scene("The Scholars' Quarter")
    s.base(55)
    
    # Roads and courtyard approaches
    s.road([(36, 0), (36, 48)], 3)
    s.road([(0, 28), (72, 28)], 3)
    s.road([(14, 9), (14, 40), (61, 40), (61, 10), (14, 10)], 2)
    
    # 1. THE FOCAL POINT: Central Mosque & Paved Courtyard
    s.tiles('tile-pave', 25, 16, 25, 21, 'scholars courtyard')
    s.obj('mosque', 29, 16, name='courtyard mosque')
    s.obj('minaret', 35, 16, name='mosque minaret')
    s.obj('fountain', 40, 23, name='courtyard fountain')
    for x in [27, 46]:
        s.obj('pillar', x, 19)
        s.obj('potted-palm', x, 24)
        s.obj('bench', x, 31)
    for x in [29, 31, 33]:
        s.obj('water-tub', x, 24, name='washing basin beside the mosque')
        
    s.person('amal', 36, 27, 'up', note='approaching the library courtyard')
    s.person('ibrahim', 45, 27, 'left', note='greeting a student with an open book', bubble='talk')
    s.obj('book', 46, 27, name="Ibrahim's open book")
    s.person('tariq', 36, 24, 'down', note='leaving the mosque doorway')
    
    # 2. West School Garden & Open-Air Madrasa
    house(s, 'house-small', 10, 13)
    garden(s, 6, 21, 15, 13)
    for x, y in [(8, 24), (15, 24), (8, 29), (15, 29)]:
        s.obj('rug-blue', x, y, ground=True, name='student reading mat')
        s.obj('table', x + .5, y)
        s.obj('book', x + 1, y + .25, depth=(y + 2) * 16, name='open study book')
    s.person('huda', 13, 23, 'down', note='teaching under the palms', bubble='talk')
    s.person('bilal', 9, 26, 'up', note='reading at the garden desk')
    s.person('layla', 16, 26, 'up', note='listening to Huda')
    s.person('khalid', 9, 31, 'up', note='practising beside the open book')
    s.obj('bench', 17, 32)
    s.obj('palm', 4, 17)
    
    # 3. Eastern Library Archive & Delivery Yard
    house(s, 'house-2story-a', 53, 12)
    s.obj('cart', 54, 21, name='library delivery cart')
    s.obj('table', 59, 22, name='book sorting table')
    s.obj('book', 60, 22.2, depth=390)
    s.person('amina', 58, 24, 'up', note='checking the newly arrived books')
    garden(s, 54, 29, 13, 8)
    s.obj('bench', 56, 33)
    s.obj('bench', 63, 33)
    s.person('idris', 59, 33, 'left', note='discussing a passage in the quiet garden')
    s.person('abbas', 61, 33, 'right', note='visiting the library garden')
    
    # 4. South Reflecting Pool & Calligraphy Garden
    for k, x, y in [
        ('house-blue', 5, 5), ('house-b', 18, 3), ('house-small', 46, 3),
        ('house-tall', 60, 2), ('house-small', 7, 36), ('house-blue', 21, 36), ('house-b', 43, 37)
    ]:
        house(s, k, x, y)
        
    s.ninepatch('pond9', 32, 38, 8, 6, 'garden reflecting pool')
    for x, y in [(33, 42), (38, 42)]:
        s.obj('lily', x, y, ground=True)
    s.obj('bench', 29, 40)
    s.obj('bench', 40, 40)
    
    for x, y in [(3, 34), (18, 10), (23, 18), (48, 18), (65, 23), (53, 38)]:
        s.obj('palm', x, y)
    for x, y in [(27, 9), (42, 9), (18, 36), (46, 33)]:
        flowers(s, x, y)
    s.grove(6, 41, 19, 2, small=True)
    garden(s, 6, 9, 10, 3)
    garden(s, 45, 10, 7, 4)
    s.grove(17, 13, 6, 6, small=True)
    s.grove(42, 4, 3, 8, small=True)
    s.obj('palm', 25, 11)
    s.obj('palm', 39, 11)
    s.fence(6, 35, 8, 6)
    s.obj('bench', 18, 39)
    
    s.obj('table', 47, 32, name='outdoor copying table')
    s.obj('book', 47.5, 32.2, depth=554)
    s.person('noor', 47, 34, 'up', note='copying a word in the open air')
    for x, y in [(52, 31), (64, 29), (55, 36)]:
        s.obj('palm-small', x, y)
        
    s.border()
    return s.finish(), (36, 22), [
        ((14, 27), 'Reading in the school garden', 'Four low desks leave a clear aisle and space for the teacher.'),
        ((57, 25), 'Books arrive at the library', 'A delivery cart, sorting table and quiet reading garden belong to one place.')
    ]
