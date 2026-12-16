"""The Spring: natural oasis landmark where water emerges from the cliff.
Twin waterfalls, scalloped pool, causeway to the cave, healer's terrace, and grazing meadow.
"""
from lib import *

def build():
    s = Scene('The Spring')
    s.base(33)
    
    # Roads and approach paths
    s.road([(0, 30), (24, 30), (35, 32), (52, 30), (72, 30)], 3)
    s.road([(35, 48), (35, 32), (35, 25)], 3)
    s.road([(12, 13), (12, 40), (56, 40), (58, 15)], 2)
    
    # 1. THE FOCAL POINT: Sandstone Cliff & Waterfall Basin
    s.pool([(24, 7, 25, 18), (20, 12, 9, 10), (45, 13, 8, 9)], 'spring pool')
    s.tiles('cliff', 20, 6, 32, 6, 'sandstone escarpment')
    
    # Twin waterfalls with cave opening cut cleanly at native size
    falls = A['waterfall'].im.copy()
    fd = ImageDraw.Draw(falls)
    fd.rectangle((41, 66, 54, 79), fill=PAL['void'])
    fd.rectangle((42, 63, 53, 79), fill=PAL['void'])
    fd.rectangle((44, 61, 51, 79), fill=PAL['void'])
    s.obj(Art('twin waterfalls', 'water', falls), 33, 6, ground=True)
    s.record('cave mouth behind the falls', 'building', 33 * 16 + 41, 6 * 16 + 61, 14, 19, 'the bridge leads into the cave')
    
    # Elevated wooden causeway leading directly to the cave entrance
    s.bridge(35, 11, 2, 14)
    for x, y in [(23, 18), (26, 24), (47, 23), (50, 19), (44, 11)]:
        s.obj('reed', x, y)
    for x, y in [(29, 13), (42, 15), (31, 21), (45, 20), (24, 17)]:
        s.obj('lily', x, y, ground=True)
    s.obj('duck', 27, 17, note='swimming in the west inlet')
    
    # Travelers discovering the falls
    s.person('amal', 35, 16, 'up', note='about to cross the stones')
    s.person('noor', 39, 26, 'left', note='pointing out the path between the falls', bubble='!')
    s.obj('signpost', 32, 26, name='spring footpath')
    s.obj('bench', 41, 27, name='rest beside the spring')
    
    # 2. West Bank: Khadija's Herb Garden & Healer's House
    house(s, 'house-blue', 8, 9)
    garden(s, 5, 19, 12, 8)
    for x in [7, 10, 13]:
        for y in [21, 24]:
            flowers(s, x, y)
    s.obj('table', 17, 25, name='herb sorting table')
    pots(s, 17, 27)
    s.person('khadija', 16, 29, 'left', note='showing the herbs drying beside her garden', bubble='talk')
    s.person('salim', 10, 27, 'up', note='gathering leaves for Khadija')
    
    # 3. East Bank: Pastoral Fenced Meadow & Grazing Sheep
    garden(s, 57, 18, 10, 9)
    s.fence(56, 17, 12, 11)
    for x, y in [(58, 21), (62, 23), (65, 20)]:
        s.obj('sheep', x, y, note='grazing inside the meadow')
    s.obj('water-tub', 66, 25)
    s.person('layla', 61, 29, 'up', note='waiting at the meadow gate')
    house(s, 'house-small', 58, 7)
    
    # 4. South Outflow: Stream & Lower Reed Pond
    s.channel(45, 24, 1, 12)
    s.channel(45, 35, 14, 1)
    s.bridge(44, 29, 3, 3)
    s.ninepatch('pond9', 49, 36, 13, 8, 'reed pond')
    s.obj('jetty', 48, 37, name='reed pond landing')
    for x, y in [(53, 37), (57, 40), (59, 42), (51, 42)]:
        s.obj('reed', x, y)
    s.person('maryam', 47, 40, 'right', note='collecting clean water from the landing')
    pots(s, 44, 41)
    
    # Surrounding vegetation and rock outcrops
    for x, y in [(3, 31), (8, 35), (18, 33), (24, 39), (38, 36), (62, 33), (16, 6), (54, 4)]:
        s.obj('acacia', x, y)
        flowers(s, x + 1, y + 4)
    s.grove(2, 3, 5, 10)
    s.grove(64, 1, 5, 8)
    s.grove(4, 41, 39, 3, small=True)
    for x, y in [(18, 9), (53, 10), (23, 28), (41, 28), (22, 36), (37, 40)]:
        s.obj('rock-big', x, y)
    s.grove(5, 33, 8, 8, small=True)
    s.grove(18, 33, 8, 6, small=True)
    s.grove(55, 4, 8, 3, small=True)
    s.grove(58, 32, 9, 3, small=True)
    s.grove(3, 8, 3, 12, small=True)
    
    s.obj('bench', 26, 31)
    s.obj('bench', 39, 31)
    s.obj('palm', 28, 28)
    s.obj('palm', 42, 30)
    
    # Botanical study spot
    garden(s, 26, 36, 8, 6)
    s.obj('table', 28, 38, name='botanical study table')
    s.obj('book', 28.5, 38.2, depth=650)
    s.person('zahra', 31, 40, 'left', note='drawing the plants beside the spring')
    
    s.border()
    return s.finish(), (36, 12), [
        ((15, 25), 'Khadija on the herb bank', 'The healer works on dry land beside her enclosed herb garden.'),
        ((49, 37), 'The quiet reed pond', 'A lower pond receives the stream, with a dry landing for collecting water.')
    ]
