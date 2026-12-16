"""Six connected interiors at laptop size (30x19 squares).
Clear walking spaces, purposeful furniture, believable work tools, and no clutter on floors.
"""
from lib import *

def room(label, cave=False):
    s = Scene(label, 30, 19, bg=PAL['void'])
    s.tiles('cave-floor' if cave else 'floor', 3, 5, 24, 12, 'room floor')
    s.tiles('cave-wall' if cave else 'plaster', 3, 2, 24, 3, 'back wall')
    s.patch(3, 16.8, 24, .2, 'wood', 'front wall rim')
    s.patch(14, 16.8, 2, .2, 'path', 'door threshold')
    if not cave:
        for x in [4, 24]:
            s.obj('window', x, 2, ground=True)
    return s

def village():
    s = room('Home above the little lane')
    # Family bookshelves against back wall
    for x in [10, 12, 14]:
        s.obj('shelf', x, 3, name='family bookshelf')
        
    # Sleeping alcove
    s.obj('bed', 22, 6, name="Amal's bed")
    s.obj('rug-blue', 21, 10, ground=True)
    
    # Breakfast table with bread and water jug on top
    s.obj('table', 6, 7, name='breakfast table')
    s.obj('bread', 6.5, 7.1, depth=145)
    s.obj('jar', 8, 7.4, depth=145)
    s.obj('bench', 6, 9)
    s.obj('lamp', 4, 6)
    
    # Central family carpet
    s.obj('rug-green', 13, 10, ground=True, name='family rug')
    
    # Family interaction with clear routes
    s.person('umm', 9, 9, 'left', note='setting out breakfast', bubble='talk')
    s.person('amal', 14, 12, 'up', note='coming downstairs to Mum')
    s.person('yusuf', 19, 11, 'left', note='waiting for breakfast')
    
    # Storage neatly placed against walls
    pots(s, 4, 13)
    s.obj('table', 22, 14)
    s.obj('book', 22.5, 14.2, depth=255)
    s.obj('potted-palm', 24, 12)
    s.obj('bench', 7, 14)
    return s.finish()

def groves():
    s = room('The date storehouse')
    # Orderly stacks of date harvest crates against walls
    for x in [5, 7, 9, 21, 23, 25]:
        s.obj('crate-fruit-3', x, 5, name='date storage crate')
        s.obj('crate-fruit-4', x, 6.5, name='date storage crate')
    for x in [7, 10, 20, 23]:
        s.obj('crate-fruit-4', x, 4, name='upper storage crate')
    for x in [6, 8, 10, 20, 22, 24]:
        s.obj('sack', x, 11, name='packed harvest sack')
        
    # Central sorting tables
    for x in [11, 16]:
        s.obj('table', x, 8, name='sorting table')
        s.obj('crate-fruit-1', x + .5, 8.2, depth=160)
        
    s.person('omar', 14, 8, 'down', note='checking the morning harvest', bubble='...')
    s.person('zahra', 18, 10, 'up', note='sorting dates into baskets')
    s.person('amal', 14, 13, 'up', note='bringing the tally to Omar')
    
    s.obj('cart', 22, 13, name='empty harvest cart')
    pots(s, 4, 14)
    s.obj('bucket', 10, 13)
    s.obj('rug-green', 12, 14, ground=True)
    return s.finish()

def spring():
    s = room('Behind the falling water', cave=True)
    # Shimmering curtain of falling water seen from behind
    water = B.load(K / 'desert/tiles/desert-cliff-waterfall-1.png').crop((16, 0, 32, 64))
    curtain = Art('falling water seen from behind', 'water', water)
    for x in range(9, 21):
        s.obj(curtain, x, 2, ground=True)
        
    s.ninepatch('pond9', 10, 6, 10, 4, 'cave catch pool')
    for x in range(9, 22, 2):
        s.obj('rock-big', x, 10, name='stone lip below the falls')
    for x, y in [(4, 7), (24, 7), (5, 12), (22, 13), (6, 15)]:
        s.obj('rock-big', x, y, name='cave rock')
        
    s.obj('chest', 23, 10, name="old travellers' chest")
    s.obj('lamp', 21, 10, name="explorer's lantern")
    s.obj('rug-blue', 19, 14, ground=True, name='dry resting mat')
    pots(s, 22, 15)
    
    s.person('amal', 14, 12, 'up', note='watching the waterfall from its dry ledge')
    s.person('noor', 18, 12, 'left', note='pointing out the curtain of water', bubble='!')
    s.patch(26, 9, 1, 3, 'void', 'passage to the second chamber')
    return s.finish()

def souk():
    s = room('The bakery before the market opens')
    # Baking furnaces on back wall
    for x in [5, 9]:
        s.obj('furnace', x, 4, name='bakery oven')
    for x in [18, 20, 22]:
        s.obj('table', x, 4, name='mixing bench')
        s.obj('jar', x + .5, 4.1, depth=105)
        
    # Bread cooling and counter tables
    for x in [7, 9, 11, 17, 19, 21]:
        s.obj('table', x, 9, name='bread counter')
        s.obj('bread', x + .45, 9.1, depth=178)
    for x in [4, 5, 7, 23, 24, 25]:
        s.obj('sack', x, 13, name='flour sack')
        
    s.person('saeed', 14, 8, 'down', note='bringing the next tray from the oven', bubble='talk')
    s.person('amal', 14, 12, 'up', note='asking for bread at the counter')
    s.person('fatima', 20, 13, 'left', note='collecting bread for her village stall')
    
    s.obj('rug-red', 11, 14, ground=True)
    s.obj('water-tub', 25, 8)
    s.obj('jar', 23, 8)
    s.obj('bench', 5, 15)
    return s.finish()

def scholars():
    s = room("Ibrahim's reading room")
    # Extensive book collections along the back wall
    for x in range(7, 23, 2):
        s.obj('shelf', x, 3, name='library bookshelf')
        
    # Quiet reading desks with prayer carpets
    for x, y in [(6, 8), (21, 8), (6, 12), (21, 12)]:
        s.obj('rug-blue', x - .5, y + 1, ground=True, name='reading mat')
        s.obj('table', x, y, name='reading desk')
        s.obj('book', x + .6, y + .2, depth=(y + 2) * 16)
        
    s.person('ibrahim', 14, 7, 'down', note='welcoming the new reader', bubble='talk')
    s.person('amina', 22, 10, 'up', note='checking a copied passage')
    s.person('khalid', 7, 10, 'up', note='reading at his own desk')
    s.person('amal', 14, 12, 'up', note="waiting for Ibrahim's next book")
    
    for x in [4, 25]:
        s.obj('lamp', x, 8)
        s.obj('potted-palm', x, 14)
    s.obj('bench', 12, 15)
    return s.finish()

def caravan():
    s = room('The old fort cellar', cave=True)
    for x in [5, 8, 20, 23]:
        s.obj('pillar', x, 5, name='cellar support pillar')
    for x, y in [(4, 10), (6, 14), (24, 10), (22, 14)]:
        pots(s, x, y)
        
    s.obj('chest', 22, 7, name="sealed travellers' chest")
    s.obj('table', 13, 8, name='route planning table')
    s.obj('book', 13.7, 8.2, depth=166)
    s.obj('rug-red', 12, 11, ground=True, name='camp in the dry cellar')
    s.obj('mat', 19, 13)
    s.obj('lamp', 10, 8, name='cellar lantern')
    
    s.person('rashid', 16, 9, 'left', note='looking over the onward route', bubble='...')
    s.person('amal', 14, 13, 'up', note='bringing the recovered route book')
    s.person('abbas', 23, 9, 'up', note='examining the old chest')
    for x in [4, 8, 24]:
        s.obj('rock-big', x, 15, name='fallen masonry')
    return s.finish()
