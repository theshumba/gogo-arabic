"""Oasis world compositions for Gemini 4 Argon (Look Bible + Romestead edition).
Coordinates are in native 16px squares.
"""
from renderer import *

ROLES = {
    'amal': 'Traveller and learner',
    'umm': 'Welcomes Amal home',
    'jaddah': 'Keeps the family stories',
    'fatima': 'Village shopkeeper',
    'maryam': 'Date harvest and sorting',
    'khadija': 'Spring healer',
    'noor': 'Bread maker',
    'saeed': 'Master baker at the oven',
    'zahra': 'Carpet and cloth weaver',
    'layla': 'Garden learner',
    'hassan': 'Market fruit trader',
    'rashid': 'Caravan captain',
    'tariq': 'Village guide',
    'ibrahim': 'Librarian and scholar',
    'huda': 'Kuttab teacher',
    'amina': 'Manuscript scribe',
    'omar': 'Water keeper and farmer',
    'salim': 'Grove irrigator',
    'bilal': 'Tends the village hens',
    'khalid': 'Library student',
    'abbas': 'Caravan quartermaster',
    'zayd': 'Potter and water carrier',
    'halima': 'Spice and herb seller',
    'yusuf': 'Young traveller',
}


def edge_groves(s):
    for args in [
        ('North palms', 2, 1, 18, 7, 4),
        ('East palms', 64, 3, 7, 12, 5),
        ('West shade', 1, 17, 7, 17, 7),
        ('South palms', 6, 40, 16, 7, 9),
        ('South gardens', 43, 42, 22, 5, 12),
    ]:
        s.cluster(*args)


def goods(s, x, y):
    s.place('sack', x, y, 'Stored grain')
    s.place('sack', x + 0.9, y + 0.25, 'Stored grain')
    s.place('jar', x + 1.8, y - 0.1, 'Sealed provisions')


def table(s, x, y, name, contents='bread'):
    t = s.place('table', x, y, name, note='Small world-scale objects rest within the tabletop')
    if contents == 'bread':
        for dx in [4, 13, 22]:
            s.attach('bread', t, dx, 2, 'Fresh loaf', '8 × 5 native pixels, on the counter')
    elif contents == 'book':
        s.attach('book', t, 6, 1, 'Open book', 'Native book on the writing surface')
        s.attach('ink', t, 18, 1, 'Ink and reed pen', 'On the writing surface')
    elif contents == 'tea':
        s.attach('dallah', t, 5, 0, 'Brass coffee pot', 'On the table surface')
        s.attach('cup', t, 17, 3, 'Clay cup', 'On the table surface')
        s.attach('cup', t, 23, 3, 'Clay cup', 'On the table surface')
    return t


def village():
    s = Scene('village')
    s.center = (px(32), px(26))
    # 1. Ground patches, terraces & planted garden beds first (never painting over roads)
    s.terrace('Northern homestead terrace', 21, 2, 28, 11, 'drift')
    s.patch('Home neighbourhood earth', [(10, 13), (44, 13), (46, 22), (45, 37), (30, 41), (12, 36)], 'drift')
    s.patch('Reservoir grassy bank', [(46, 19), (66, 20), (69, 34), (63, 40), (48, 39), (44, 31)], 'worn')
    for x, y, w, h in [
        (20, 20, 3, 5),
        (41.5, 20, 2.5, 4),
        (24, 32.5, 6, 3),
        (51, 21, 8, 3),
        (8.5, 18, 5, 4),
        (53, 37, 4, 4),
        (34.5, 4, 5, 6),
    ]:
        s.garden('Village planted pocket', x, y, w, h)

    # 2. Paved plazas, streets, and courtyard walls with aligned gates
    s.path('Village to groves', [(0, 27), (14, 27), (25, 28)], 3)
    s.path('Village to souk', [(32, 28), (45, 28), (48, 19), (72, 19)], 3)
    s.path('Home lane', [(32, 48), (32, 35), (32, 28), (32, 9), (42, 0)], 2.6, 'pave')
    s.path('Back lane', [(16, 27), (16, 17), (24, 17), (24, 10)], 2.2)
    s.path('Upper lane', [(61.5, 9), (61.5, 19)], 2)
    s.paving('The shared well court', 25, 24, 17, 8)
    s.path('Family door approach', [(26, 23), (26, 26), (29, 28)], 1.8, 'pave', stones=False)
    s.path('Fatima approach', [(37, 24), (37, 28)], 1.7, 'pave', stones=False)
    s.courtyard_wall(
        'Home compound wall',
        19,
        15,
        26,
        19,
        gates=[('south', 30, 4.5), ('west', 25.5, 4), ('east', 26, 4), ('north', 30, 4.5)],
    )

    # 3. Houses, well, and neighbourhood props
    s.house('house-blue', 22, 18, 'Amal’s home', 'Blue parapet identifies the family home')
    s.house('vr-fruit-shop', 36, 18, 'Fatima’s shop', 'Produce under a striped canopy; supplies enter at the side')
    s.house('house-tall', 43, 8, 'Terrace house')
    s.house('house-arch', 10, 10, 'Back-lane family house')
    s.house('vr-house-small', 14, 32, 'Salma’s home')
    s.house('house-blue', 38, 34, 'Neighbour’s blue house')
    s.house('vr-house-b', 53, 11, 'Pond keeper’s house')
    s.house('house-tall', 26, 3, 'Northern family house')
    s.house('house-arch', 5, 35, 'Garden house')
    s.house('vr-house-small', 58, 36, 'Pond-side home')
    s.house('house-blue', 59, 4, 'Upper lane house')

    s.place('well', 30, 23.5, 'Communal well', note='Shared village water at the heart of the court')
    s.place('vr-bucket', 32.5, 25.2, 'Bucket beside the well')
    s.place('vr-bench', 26, 30, 'Seat in the home court')
    s.lamp(40, 28)

    s.person('amal', 32, 28, 'up', 'First step leads toward Fatima, beyond the well')
    s.person('umm', 27, 24, 'left', 'Waiting by the home threshold', bubble='heart')
    s.person('fatima', 39.5, 25, 'left', 'Shopkeeper beside her reachable display', bubble='talk')
    s.person('tariq', 32, 12, 'down', 'Guide on the north road', bubble='!')
    s.person('jaddah', 17, 38, 'right', 'Outside her home')
    s.person('bilal', 12, 29, 'right', 'Tending the hens beside their feed basket')
    s.person('yusuf', 50, 20, 'left', 'Returning from the souk')
    s.person('layla', 26.5, 30.8, 'right', 'Waiting on the home court bench')

    s.place('basket', 11, 30, 'Hen feed basket')
    s.place('chicken', 9, 29, 'Kenmi hen', 'animal')
    s.place('chicken', 12.5, 30.5, 'Kenmi hen', 'animal')
    s.place('laundry', 16, 18, 'Clothes drying in the back lane', note='Two visible posts support the line')
    s.place('vr-water-tub', 15, 21, 'Wash tub below the clothesline')
    s.place('basket', 17, 21, 'Laundry basket')
    goods(s, 41.5, 23)
    s.place('vr-crate-fruit-1', 39, 24, 'Fatima’s incoming produce')
    s.place('basket', 38, 25, 'Shopping basket')
    s.place('vr-signboard', 35.8, 23.2, 'Fatima’s shop sign')
    s.place('plant-pot', 22.2, 22.4, 'Doorstep pot', 'plant')

    s.pool('Village reservoir', [(51, 25), (60, 25), (64, 28), (64, 33), (61, 36), (53, 36), (49, 32), (49, 28)])
    s.path('Reservoir footpath', [(44, 28), (47, 33), (49, 38), (59, 40)], 2)
    s.place('vr-bench', 47, 25, 'View over the reservoir')
    for x, y in [(50, 25), (61, 25), (64, 31), (59, 36), (51, 35)]:
        s.place('reed', x, y, 'Reservoir reed edge', 'plant', solid=False, foot=[0, 0, 0, 0])
    s.cluster('Water garden', 47, 37, 8, 5, 16)
    s.bed('Kitchen garden', 5, 9, 5, 7, 'carrot')
    s.bed('Neighbour herbs', 44, 35, 4, 5, 'corn')
    s.bed('Watered back garden', 48, 5, 4, 5, 'carrot')
    s.fence(5, 16, 6)
    s.fence(10, 23, 8, gap=(14, 17))
    s.fence(34, 33, 10, gap=(38, 41))
    s.fence(46, 10.5, 7)

    for x, y, key in [
        (19.5, 21.5, 'palm-royal'),
        (42, 22, 'palm-date'),
        (23, 30, 'palm-wide'),
        (34, 16.5, 'palm-small'),
        (35, 36.5, 'palm-royal'),
        (11, 33, 'acacia'),
        (51, 17.5, 'palm-date'),
        (56, 5.5, 'palm-royal'),
        (22, 7.5, 'palm'),
        (28.2, 16.8, 'palm-date'),
    ]:
        s.tree(x, y, key)
    for x, y in [(23, 24), (29, 23), (39, 31), (42, 33), (17, 37), (59, 39), (29, 21)]:
        s.place('flower', x, y, 'Flowers at the doorstep', 'plant', solid=False)
    edge_groves(s)
    s.place('waypost', 44, 20, 'Road sign to the souk')
    s.place('waypost', 8, 25, 'Road sign to the groves')
    s.targets += [
        {'name': 'Well drawing position', 'point': [px(31), px(27)]},
        {'name': 'Fatima display', 'point': [px(38), px(26)]},
    ]
    return s


def groves():
    s = Scene('groves')
    s.center = (px(38), px(22))
    s.patch('Irrigated earth', [(7, 12), (60, 12), (64, 33), (58, 42), (13, 43), (6, 32)], 'worn')
    s.terrace('Headworks stone terrace', 39, 4, 23, 10, 'drift')
    for x, y, w, h in [
        (11.5, 20, 9.5, 2.8),
        (11.5, 28, 10, 2.8),
        (26, 20, 8.5, 2.8),
        (26, 28, 8.5, 2.8),
        (26, 35, 8.5, 2.8),
        (56, 20, 4.5, 2.8),
        (56, 28, 4.5, 2.8),
    ]:
        s.garden('Date palm watering basin', x, y, w, h)

    s.path('Harvest road', [(0, 25), (18, 25), (38, 25), (61, 25), (72, 25)], 3)
    s.path('Headworks path', [(38, 47), (38, 30), (38, 15), (45, 11), (60, 11)], 2.5, 'pave')
    s.path('Farm store path', [(47, 11), (47, 15)], 2)
    s.path('Hut approach', [(12.5, 10), (12.5, 13.5), (38, 13.5)], 2)
    s.courtyard_wall(
        'Orchard compound wall',
        8,
        15,
        56,
        26,
        gates=[('west', 23.2, 3.8), ('east', 23.2, 3.8), ('north', 36.2, 3.8), ('south', 36.2, 3.8)],
    )

    s.pool('Headwater settling basin', [(49, 5), (59, 5), (61, 7), (61, 11), (58, 13), (50, 13), (48, 10), (48, 7)])
    s.waterway('Head channel', [(54, 12), (54, 17), (10, 17)], 1.2)
    for x in [10, 24, 54, 62]:
        s.waterway('Irrigation feeder', [(x, 17), (x, 39)], 0.65)
    s.waterway('Tail channel', [(10, 39), (62, 39)], 1)
    s.waterway('Spring feeder', [(54, 5), (54, 0)], 1.2)
    s.waterway('Sluice branch to young palms', [(33.5, 17), (35, 17), (35, 22)], 0.45)

    for x in [9, 23, 53, 61]:
        s.bridge('Harvest-road crossing', x - 0.3, 23.5, 2.6, 3)
    s.bridge('Headworks footbridge', 36.5, 15.7, 3, 2.6)
    s.bridge('Southern channel footbridge', 36.5, 37.7, 3, 2.6)

    s.place('sluice', 32.5, 15.4, 'Head sluice', 'prop', 'Lifted gate directs water towards the orchard')
    s.lowwall('Headworks stone apron', 30, 19.8, 4)
    s.place('vr-bucket', 35, 20, 'Bucket for clearing the feeder')
    s.house('house-arch', 42, 6, 'Farmer’s store', 'Water, sorting and cart loading are within sight')
    s.house('house-blue', 10, 5, 'Omar’s hut')
    s.house('vr-house-b', 58, 30, 'Harvest store')

    for ix, x in enumerate([12, 17, 27, 32, 57]):
        for iy, y in enumerate([17.5, 25.5, 32.5]):
            if y == 32.5 and x in (12, 17):
                continue
            s.tree(x, y, 'palm-royal' if (ix + iy) % 2 == 0 else 'palm-date', 'Tall date palm row')

    s.bed('Young wheat', 41, 20, 9, 4, 'wheat')
    s.bed('Cut wheat stubble', 41, 27.5, 9, 4, 'wheat')
    s.bed('Kitchen crops', 27, 8, 9, 5, 'carrot')
    s.bed('Seedlings', 42, 33, 8, 4, 'corn')
    s.place('hay', 47, 31.8, 'Harvested sheaf')
    s.place('hay', 48.2, 32.1, 'Second harvested sheaf')
    s.place('scarecrow', 50.5, 28.5, 'Crop bed scarecrow', 'prop')

    s.paving('Harvest sorting apron', 13, 30, 9, 7)
    t_sort = table(s, 16, 32, 'Sorting table', None)
    t_sort['surface'] = [px(16) + 2, px(32) - 2, 30, 12]
    s.place('dates', 16.3, 31.9, 'Picked dates on sorting tray', note='Tray remains on the sorting table', parent=t_sort['id'], solid=False, depth=t_sort['depth'] + 0.1)
    s.place('basket', 15, 33.5, 'Empty picking basket')
    s.place('vr-crate-fruit-2', 18.5, 33, 'Sorted dates in crate')
    s.place('vr-cart', 19, 35, 'Cart collecting the harvest')
    s.place('shovel', 34.5, 19, 'Channel worker’s spade')
    s.place('basket', 33, 20, 'Silt collected from the gate')
    goods(s, 49, 11.5)
    s.place('vr-cart', 48, 13.2, 'Farm supply cart')

    s.person('amal', 38, 24, 'up')
    s.person('omar', 36, 19, 'left', 'Working beside the sluice, feet on dry stone', bubble='talk')
    s.person('salim', 28, 22, 'right', 'Checking water flow along the orchard channel')
    s.person('maryam', 17, 34, 'up', 'Sorts picked dates into the crate')
    s.person('hassan', 49, 15.2, 'up', 'Collecting the loaded farm cart on the dry terrace')
    s.person('bilal', 29, 13.2, 'right', 'Learning to water the small crop bed')

    s.place('sheep', 63, 35, 'Kenmi sheep', 'animal')
    s.place('trough', 65, 33, 'Sheep drinking trough')
    s.fence(62, 38, 7)
    for a in [
        ('West windbreak', 1, 2, 6, 18, 2),
        ('North grove', 24, 1, 14, 6, 6),
        ('East windbreak', 65, 3, 6, 18, 7),
        ('South orchard', 12, 41, 18, 6, 17),
        ('Southern shade', 44, 41, 20, 6, 19),
    ]:
        s.cluster(*a)
    s.place('waypost', 5, 23, 'Village road sign')
    s.place('waypost', 64, 22, 'Road to the Spring')
    s.targets += [
        {'name': 'Sluice handle', 'point': [px(35), px(19)]},
        {'name': 'Harvest table', 'point': [px(17), px(34)]},
    ]
    return s


def spring():
    s = Scene('spring', 64, 48)
    s.center = (px(41), px(21))
    s.patch('Rocky northern shelf', [(2, 3), (56, 3), (60, 14), (55, 19), (43, 21), (20, 21), (6, 18)], 'stone')
    s.patch('Sheltered pool bank', [(10, 20), (49, 19), (53, 30), (47, 36), (20, 35), (12, 29)], 'drift')
    s.terrace('Healer sanctuary terrace', 42, 32, 13, 11, 'drift')
    for x, y, w, h in [(16, 24, 4, 4), (38, 30.5, 4.5, 2.5), (12, 35, 4, 3), (32, 39, 4, 4)]:
        s.garden('Damp spring bank', x, y, w, h)

    s.path('Groves to the Spring', [(0, 35), (17, 35), (25, 31), (33, 30), (48, 29), (55, 25), (64, 25)], 2.8)
    s.path('Pool approach', [(33, 30), (33, 26)], 2.2, 'pave')
    s.path('Right bank cave route', [(48, 29), (48, 22), (45, 20), (45, 18)], 2.2, 'pave')
    s.pool('Spring pool', [(23, 20), (26, 18), (40, 18), (44, 21), (44, 25), (40, 28), (29, 28), (24, 26), (21, 23)])

    for x in range(14, 48):
        s.place('cliff-top', x, 11, 'Cliff crown', 'ground', solid=False, depth=0)
        s.place('cliff', x, 13, 'Cliff face', 'building', foot=[0, 0, 16, 46], depth=1)
        s.place('cliff', x, 15, 'Lower cliff stratum', 'building', foot=[0, 0, 16, 35], depth=1)
    for x in [27, 35]:
        s.place('waterfall', x, 12, 'Waterfall into the pool', 'water', solid=False, depth=2)
    s.place('cave', 42, 15, 'Cave mouth on the dry ledge', 'building', 'Dry side entrance beside the falls', solid=False, depth=3)
    for i in range(5):
        s.rect('Stone stair tread', 46.2, 20 - i * 0.4, 2, 0.35, 'stoneHi', border='stoneLo')
    s.bridge('Cave ledge crossing', 41, 18.1, 5, 1.6)
    s.place('vr-bench', 18, 27, 'Quiet pool seat')
    s.lowwall('Pool resting ledge', 18, 29, 3)

    s.waterway('Stream leaving the pool', [(34, 28), (34, 36), (28, 39), (28, 48)], 1.2)
    s.bridge('Stream footbridge', 32.3, 28.6, 3.4, 2.8)
    s.pool('Lower reed pool', [(18, 38), (23, 36), (29, 37), (31, 40), (28, 44), (21, 44), (17, 41)])
    s.path('Reed-bank loop', [(17, 35), (13, 39), (13, 44), (22, 46), (34, 44), (42, 40)], 2)

    s.person('amal', 46, 25.5, 'up')
    s.person('khadija', 22, 31, 'right', 'Collecting water from the accessible bank', bubble='talk')
    s.person('layla', 36.5, 29, 'left', 'A first look at the falls', bubble='!')
    s.person('yusuf', 46, 23, 'up', 'The dry path invites a cave visit')
    s.person('halima', 47.2, 39.5, 'right', 'Sorting dried mountain herbs at the table')

    s.house('house-blue', 48, 33, 'Khadija’s refuge')
    s.bed('Healer’s herb beds', 43, 36, 3.8, 5.5, 'carrot')
    table(s, 48, 39, 'Herb preparation table', 'tea')
    s.place('basket', 49, 40.5, 'Herbs waiting to sort')
    for x, y in [(20, 23), (23, 26), (29, 28), (40, 28), (43, 24)]:
        s.place('reed', x, y, 'Reeds at the pool margin', 'plant', solid=False, foot=[0, 0, 0, 0])
    for x, y in [(28, 23), (35, 25)]:
        s.place('lily', x, y, 'Floating lily pad', 'plant', solid=False, foot=[0, 0, 0, 0])
    s.place('vr-bucket', 24, 31, 'Healer’s water bucket')
    for a in [
        ('West bank palms', 6, 21, 9, 12, 8),
        ('Lower palms', 34, 38, 7, 8, 5),
        ('Eastern acacias', 54, 18, 8, 13, 9),
        ('South west grove', 2, 39, 8, 8, 2),
        ('High palms', 3, 3, 9, 10, 3),
    ]:
        s.cluster(*a)
    for x, y in [(18, 18), (49, 14), (12, 31), (39, 31), (31, 35), (45, 30), (52, 28), (13, 20)]:
        s.place('rock2', x, y, 'Bank stone')
    for x, y in [(18, 25), (19, 26), (40, 31)]:
        s.place('flower', x, y, 'Bank flowers', 'plant', solid=False)
    s.tree(19, 24.5, 'palm-date')
    s.tree(40, 30, 'palm-royal')
    s.tree(16, 31, 'acacia')
    s.tree(56, 38, 'palm-date')
    s.targets += [
        {'name': 'Dry cave approach', 'point': [px(45), px(20)]},
        {'name': 'Pool viewing edge', 'point': [px(33), px(30)]},
    ]
    return s


def souk():
    s = Scene('souk')
    s.center = (px(35), px(25))
    s.patch('Market quarter worn earth', [(10, 6), (61, 6), (64, 36), (56, 43), (14, 42), (7, 24)], 'worn')
    for x, y, w, h in [
        (22.5, 20, 2.5, 4.5),
        (45.5, 29.5, 3, 4),
        (27, 35.5, 6.5, 3),
        (45.5, 18, 2.5, 4),
        (8.5, 20, 2.5, 6),
        (50, 32, 8, 2),
    ]:
        s.garden('Market planted edge', x, y, w, h)

    s.path('Village to fountain', [(0, 28), (20, 28), (34, 28)], 3.2, 'pave')
    s.path('Fountain to scholars', [(34, 28), (46, 28), (49, 17), (49, 0)], 3.2, 'pave')
    s.path('Caravan trading lane', [(34, 28), (56, 28), (72, 28)], 3.2, 'pave')
    s.paving('Fountain market court', 25, 20, 20, 15)
    s.path('Bakers lane', [(19, 28), (19, 13), (31, 13)], 2.5, 'pave')
    s.path('Weavers lane', [(37, 35), (37, 43), (55, 43)], 2.5, 'pave')
    s.courtyard_wall(
        'Grand Souk enclosure',
        7,
        3,
        54,
        37,
        gates=[('west', 26, 4.2), ('east', 26, 4.2), ('north', 47, 4.2), ('south', 35, 4.2)],
    )

    s.house('vr-fruit-shop', 28, 14, 'Hassan’s fruit shop')
    s.house('vr-shop-2story', 39, 13, 'Textile merchants')
    s.house('vr-house-b', 14, 16, 'Noor’s bakery', 'A flour store feeds the oven, a bread counter faces the street')
    s.house('vr-tavern', 52, 15, 'Merchants’ caravanserai')
    s.house('vr-big-house', 8, 4, 'Grain warehouse')
    s.house('vr-house-small', 23, 5, 'Zayd’s pottery workshop')
    s.house('vr-house-small', 43, 5, 'Scribes’ shop')
    s.house('vr-house-b', 53, 35, 'Weavers’ house')
    s.house('house-arch', 12, 35, 'Market family house')

    s.place('vr-fountain', 33, 24, 'Market fountain', 'water', 'Communal centre with a clear ring path')
    table(s, 19, 23, 'Bakery bread counter', 'bread')
    s.place('vr-signboard', 21.6, 22.5, 'Bread counter sign')
    oven = s.place('oven', 16, 21, 'Courtyard bread oven', note='Small clay oven beside the flour store')
    s.lights.append([oven['x'] + 16, oven['y'] + 36, 72])
    s.place('sack', 14, 23, 'Flour sack')
    s.place('sack', 14.8, 23.3, 'Second flour sack')
    s.place('vr-bucket', 15.1, 24.5, 'Baking water')
    s.place('basket', 20.7, 24.3, 'Empty bread basket')
    s.place('vr-cart', 13, 28, 'Flour delivery cart')
    s.place('hay', 14, 29, 'Grain bundles in unloading bay')

    counter = table(s, 29, 22, 'Produce counter', None)
    counter['surface'] = [counter['x'] + 2, counter['y'] - 2, 30, 12]
    s.attach('dates', counter, 5, -2, 'Date tray on the produce counter')
    s.place('vr-crate-fruit-1', 28, 23.5, 'Produce crate beside the counter')
    s.place('vr-crate-fruit-2', 31, 23, 'Incoming fruit crate')
    s.place('vr-crate-fruit-3', 30, 24, 'Second produce crate')

    s.place('loom', 39, 36, 'Zahra’s working loom', note='Cloth on its frame; finished rugs and supplies beside it')
    s.place('rug-red', 41, 38, 'Finished rug', 'ground', solid=False)
    s.place('rug-blue', 40, 31, 'Weaver’s finished rug display', 'ground', solid=False)
    s.place('laundry', 41, 34, 'Rugs drying on a supported line')
    s.place('basket', 38, 38, 'Yarn basket')

    s.place('jar', 29, 11, 'Finished water jar')
    s.place('pot', 30, 11.5, 'Small finished pot')
    s.place('pot', 24, 11.5, 'Freshly fired pot')
    s.place('vr-water-tub', 22.8, 11, 'Potter’s water')
    s.place('vr-bench', 38, 30, 'Seat beside the fountain')
    s.place('vr-bench', 28, 32, 'Market meeting seat')
    for x, y in [(24, 24), (42, 27), (18, 30), (47, 32), (34, 17)]:
        s.lamp(x, y)

    s.person('amal', 35, 28, 'up')
    s.person('hassan', 32, 22.5, 'left', 'Trading at the produce counter', bubble='talk')
    s.person('noor', 18, 24.5, 'right', 'Serving bread from the reachable side')
    s.person('saeed', 15.5, 23.5, 'right', 'Tending the outdoor clay oven')
    s.person('maryam', 21.5, 25, 'left', 'Buying bread after the harvest')
    s.person('zahra', 38, 36.5, 'right', 'Working the loom from its left side')
    s.person('zayd', 27.5, 11.5, 'right', 'Checking freshly fired clay jars')
    s.person('abbas', 50, 29, 'left', 'Quartermaster arranging caravan supplies')
    s.person('jaddah', 29, 31, 'right', 'Resting after shopping')
    s.person('khalid', 38, 25, 'left', 'Meeting a friend at the fountain')

    goods(s, 53, 26)
    s.place('vr-cart-covered', 57, 29, 'Covered trader’s cart')
    goods(s, 59, 32)
    for a in [
        ('Western boundary palms', 1, 3, 5, 18, 2),
        ('South palms', 3, 41, 13, 6, 3),
        ('North boundary palms', 32, 0.5, 10, 4, 6),
        ('East windbreak', 65, 7, 6, 15, 11),
        ('South east palms', 60, 40, 10, 7, 12),
    ]:
        s.cluster(*a)
    for x, y, key in [
        (23, 18.5, 'palm-royal'),
        (46, 20.5, 'palm-date'),
        (25, 34.5, 'palm-small'),
        (44, 33.5, 'palm-small'),
        (62, 15, 'acacia'),
        (34, 38.5, 'palm-royal'),
        (4, 28.5, 'palm-date'),
    ]:
        s.tree(x, y, key)
    s.fence(8, 33, 13, gap=(17, 21))
    s.fence(49, 33, 14, gap=(54, 58))
    s.targets += [
        {'name': 'Bakery customer place', 'point': [px(20), px(26)]},
        {'name': 'Loom side', 'point': [px(38), px(37)]},
    ]
    return s


def scholars():
    s = Scene('scholars')
    s.center = (px(35), px(21))
    s.patch('Quiet quarter earth', [(8, 8), (61, 8), (65, 35), (55, 43), (15, 42), (6, 24)], 'drift')
    for x, y, w, h in [
        (21, 21.5, 4, 3),
        (45.5, 21, 4, 3),
        (28.5, 28.5, 4, 3.5),
        (38, 29.5, 5, 3),
        (47.5, 25, 2.5, 4),
    ]:
        s.garden('Quiet courtyard garden', x, y, w, h)

    s.path('Souk approach', [(35, 48), (35, 32), (35, 24)], 3.2, 'pave')
    s.path('Spring path', [(0, 26), (21, 26), (35, 26)], 2.5, 'pave')
    s.path('Caravan lane', [(35, 29), (56, 29), (72, 23)], 2.5, 'pave')
    s.path('Library garden loop', [(27, 29), (27, 34), (33, 34), (42, 35), (47, 31)], 2, 'pave')
    s.paving('Mosque courtyard', 23, 19, 25, 14)
    s.courtyard_wall(
        'Scholars sanctuary wall',
        20,
        10,
        31,
        24,
        gates=[('south', 33, 4.2), ('west', 24.5, 3.8), ('east', 27.5, 3.8)],
    )

    s.house('vr-mosque', 33, 11, 'Courtyard mosque', 'Exterior from the owned pack; central dome and arched hall')
    s.place('vr-minaret', 29.8, 11, 'Minaret', 'building', note='Tall call-to-prayer tower over the quiet court')
    s.house('vr-house-small', 22, 15, 'The kuttab', 'Reading room opens onto the court')
    s.house('vr-big-house', 42, 12, 'Ibrahim’s library')
    s.house('vr-house-b', 12, 6, 'Teacher’s house')
    s.house('house-arch', 52, 5, 'Visiting scholars’ house')
    s.house('vr-house-b', 53, 34, 'Bookbinder’s house')

    s.place('vr-fountain', 34, 23, 'Courtyard fountain', 'water', 'Ablution and gathering fountain in the paved court')
    for x, y in [(24, 22), (26, 22), (43, 21), (46, 21)]:
        s.place('vr-potted-palm', x, y, 'Courtyard planter', 'plant')
    for x, y in [(25, 27), (43, 28)]:
        s.place('vr-bench', x, y, 'Reading court bench')

    s.paving('Garden reading terrace', 13, 31, 15, 10)
    for x, y in [(14, 31), (17, 31), (20, 31), (25, 31), (14, 39), (17, 39), (23, 39), (26, 39)]:
        s.place('vr-hedge', x, y, 'Low garden boundary', 'plant')
    table(s, 18, 35, 'Outdoor reading table', 'book')
    s.place('stool', 18.4, 36.3, 'Reader’s stool')
    s.place('rug-green', 23, 34, 'Story circle rug', 'ground', solid=False)
    s.tree(11, 32, 'acacia')
    s.tree(28, 34, 'palm-royal')
    s.tree(49, 23.5, 'palm-date')
    s.place('basket', 26, 35, 'Garden tools kept at the bed edge')
    s.bed('Teaching herb bed', 28.5, 36.2, 4.5, 4.5, 'carrot')
    s.place('vr-cart', 48, 20, 'Book delivery cart')
    s.place('basket', 50, 21, 'Bound paper bundles')
    s.place('vr-signboard', 42, 20, 'Library entrance sign')
    s.place('flower', 23, 24, 'Courtyard flowers', 'plant', solid=False)
    s.place('flower2', 46, 23, 'Courtyard flowers', 'plant', solid=False)

    s.person('amal', 33, 25.5, 'up')
    s.person('ibrahim', 42, 24.5, 'left', 'Welcomes a reader outside the library', bubble='talk')
    s.person('huda', 23.5, 20.5, 'down', 'Kuttab teacher welcoming young readers')
    s.person('amina', 45, 25.5, 'left', 'Carrying copied pages from the library')
    s.person('tariq', 32, 21, 'down', 'Crossing the mosque court')
    s.person('khalid', 19, 36.7, 'up', 'Reading at the garden table')
    s.person('layla', 25, 36, 'left', 'Learning beside the planted garden')
    s.person('khadija', 30.5, 41.8, 'up', 'Explaining the useful herbs')

    for x, y in [(22, 26), (46, 27), (27, 37)]:
        s.lamp(x, y)
    for a in [
        ('West garden boundary', 2, 6, 7, 16, 3),
        ('North palms', 29, 1, 17, 7, 6),
        ('Eastern boundary', 64, 5, 7, 16, 12),
        ('South west garden', 3, 40, 15, 7, 5),
        ('South east garden', 43, 41, 21, 6, 16),
    ]:
        s.cluster(*a)
    s.place('waypost', 56, 26, 'Road to the caravan gate')
    s.targets += [
        {'name': 'Library greeting place', 'point': [px(42), px(25.5)]},
        {'name': 'Outdoor lesson', 'point': [px(24), px(37)]},
    ]
    return s


def caravan():
    s = Scene('caravan', 88, 48)
    s.center = (px(37), px(23))
    s.patch('Wind shaped sand', [(6, 3), (33, 5), (42, 14), (46, 28), (36, 41), (10, 43), (2, 34)], 'drift')
    s.terrace('Old fort sandstone plateau', 60, 7, 22, 20, 'stone')
    s.garden('Shade at the water trough', 40, 31, 5, 2)

    s.path('The caravan road', [(0, 33), (22, 33), (37, 28), (37, 17), (45, 9), (48, 0)], 3.5)
    s.path('Fort track', [(39, 29), (56, 29), (68, 22), (68, 19)], 2.5)
    s.paving('Gate approach', 33, 18, 9, 10)
    s.paving('Old fort court', 64, 16, 13, 8)
    s.paving('Loading bay', 27, 27, 8, 8)
    s.lowwall('Gate west enclosure', 26, 19, 7)
    s.lowwall('Gate east enclosure', 42, 19, 6)

    s.place('ruin-gate', 34.5, 15, 'The Oasis departure gate', 'building', 'Two solid piers frame the dry road', foot=[0, 49, 15, 15])
    s.region('Departure gate right pier', 'building', [px(34.5) + 49, px(15) + 49, 15, 15], 'Same native gate asset; two open piers')
    s.place('obelisk', 31, 13, 'Western waystone', 'building')
    s.place('obelisk', 41, 13, 'Eastern waystone', 'building')
    s.house('tent', 24, 20, 'Captain Rashid’s tent', 'Travel shelter faces the loading court')
    s.house('tent', 44, 26.5, 'Travellers’ tent')
    s.place('rug-red', 25, 24, 'Tent threshold rug', 'ground', solid=False)

    s.place('vr-cart-covered', 30, 28, 'Loaded caravan cart')
    goods(s, 28, 29)
    goods(s, 32, 31)
    s.place('tack', 25, 26, 'Harness rack')
    s.place('basket', 26.5, 27, 'Travel provisions')
    s.place('basket', 45, 31, 'Travellers’ supper basket')
    s.place('tack', 41, 23, 'Camel tether rail')
    s.place('tack', 44, 24.5, 'Pack camel tether rail')
    s.place('camel', 39, 24, 'Kenmi camel ready to leave', 'animal', 'Existing owned animal, facial marks removed')
    s.place('camel', 42, 25.5, 'Kenmi pack camel', 'animal')
    s.place('camel-rest', 49.5, 31.5, 'Resting camel in the shade', 'animal')
    s.place('trough', 41, 29, 'Camel water trough')
    s.place('hay', 39, 30, 'Feed at the trough')

    # Camel care pen placed north of the Caravan Road (y=21..29) so the road at y=33 stays completely clear
    s.fence(12, 21, 11)
    s.fence(12, 29, 11, gap=(16, 20))
    for y in [22, 24, 26, 28]:
        s.place('tack', 12, y, 'Pen post')
    s.place('camel', 15.5, 24, 'Kenmi resting-yard camel', 'animal')
    s.place('camel', 19.5, 25.5, 'Kenmi camel at care pen', 'animal')
    s.place('trough', 14, 27, 'Pen water trough')
    s.place('hay', 14, 24, 'Camel feed')

    s.person('amal', 37, 27, 'up')
    s.person('rashid', 36, 22, 'down', 'Captain awaits the departing traveller', bubble='!')
    s.person('abbas', 32, 30, 'up', 'Checking the loaded cart')
    s.person('hassan', 28, 32, 'right', 'Hands over the market provisions')
    s.person('yusuf', 43, 28, 'up', 'Waiting beside the camels')
    s.person('omar', 17.5, 28, 'up', 'Tending the camel yard')

    s.place('ruin-gate', 67, 12, 'Old fort gateway', 'building', foot=[0, 49, 15, 15])
    for x in [63, 66, 72, 75]:
        for y in [9, 23]:
            s.place('rock2', x, y, 'Fallen fort masonry')
    for x in [63, 75]:
        for y in range(11, 23, 2):
            s.place('cliff', x, y, 'Ruined fort wall', 'building', foot=[0, 0, 16, 40])
    s.rect('Fort cellar stone surround', 70, 19, 2.5, 2.1, 'stoneHi', border='stoneLo')
    s.rect('Recessed cellar opening', 70.2, 19.2, 2.1, 1.75, 'woodLo')
    for i, col in enumerate(['woodLo', 'stoneLo', 'stone', 'stone', 'stoneHi']):
        s.rect('Descending cellar tread', 70.2, 19.45 + i * 0.28, 2.1, 0.26, col, border='woodLo')
    s.place('vr-signboard', 72.5, 20, 'Cellar entry marker')
    s.place('basket', 66, 21, 'Archaeologist’s basket')
    s.person('tariq', 69, 22, 'right', 'Investigating the old route beyond the fort', bubble='?')

    s.tree(50, 30, 'acacia')
    s.tree(10, 19, 'palm-royal')
    s.tree(9, 37.5, 'palm-date')
    s.tree(22, 22.5, 'palm-date')
    s.tree(47.5, 24.5, 'palm-royal')
    for a in [
        ('Western shelter palms', 2, 20, 7, 10, 4),
        ('Southern grove', 21, 40, 14, 7, 7),
        ('Eastern desert plants', 78, 31, 8, 15, 11),
        ('North dunes', 53, 2, 11, 7, 14),
    ]:
        s.cluster(*a, trees=a[0] in ['Western shelter palms', 'Southern grove'])
    for x, y in [(10, 9), (18, 13), (53, 19), (58, 37), (67, 34), (76, 3), (44, 39), (31, 8)]:
        s.place('cactus', x, y, 'Desert cactus', 'plant')
    for x, y in [(16, 5), (20, 9), (56, 25), (61, 34), (72, 36), (79, 28), (42, 10)]:
        s.place('rock2', x, y, 'Wind exposed stone')
    for x, y in [(25, 28), (44, 32)]:
        s.lamp(x, y, 'Travel camp lamp')
    s.place('waypost', 8, 31, 'Road back to the Oasis')
    s.place('waypost', 56, 27, 'Old fort sign')
    s.targets += [
        {'name': 'Gate opening', 'point': [px(36.5), px(20)]},
        {'name': 'Camel care place', 'point': [px(41), px(31)]},
        {'name': 'Cellar approach', 'point': [px(71), px(23)]},
    ]
    return s


DISTRICTS = [
    ('village', 'Palm Village', village),
    ('groves', 'Palm Groves', groves),
    ('spring', 'The Spring', spring),
    ('souk', 'The Souk', souk),
    ('scholars', 'Scholars’ Quarter', scholars),
    ('caravan', 'Caravan Road', caravan),
]


def finish(s):
    s.texture_ground()
    return s
