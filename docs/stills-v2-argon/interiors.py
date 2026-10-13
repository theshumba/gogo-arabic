"""Six furnished interiors built to the 13 Oct 2026 Look Bible (Pokémon HGSS/Platinum shell +
proportioned furniture checked against the 16x24 person).
Doorways, support surfaces, floor light beams and furniture share placement records.
"""
from PIL import Image, ImageDraw
from scenes import *
from art import register


def _shade(s, box, rgba):
    lay = Image.new('RGBA', (s.w, s.h), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rectangle(box, fill=rgba)
    s.img.alpha_composite(lay)


def _window_light(s, x_px, y_px, w_px=16, h_px=34, slant=10, alpha=46):
    lay = Image.new('RGBA', (s.w, s.h), (0, 0, 0, 0))
    ImageDraw.Draw(lay).polygon(
        [(x_px, y_px), (x_px + w_px, y_px), (x_px + w_px + slant, y_px + h_px), (x_px + slant, y_px + h_px)],
        fill=(255, 236, 184, alpha),
    )
    s.img.alpha_composite(lay)


def look_bible_room(s, x, y, w, h, name='Room'):
    """13 Oct 2026 Look Bible room shell:
    3-row patterned plaster wall with 8-point stars, ceiling beam, teal-and-gold tiled frieze,
    wooden wainscot with recessed panels and skirting, staggered plank floor with ambient shade,
    and an open threshold mat at the bottom.
    """
    ox, oy = px(x), px(y)
    pw, ph = px(w), px(h)
    wall_h = 3 * 16
    fy = oy + wall_h
    d = ImageDraw.Draw(s.img)

    # 1. Patterned plaster wall with soft vertical bands & eight-point stars
    for xx in range(ox, ox + pw):
        band = (xx - ox) // 4 % 2
        d.line([(xx, oy), (xx, fy - 1)], fill=(240, 206, 160, 255) if band else (233, 197, 151, 255))
    for xx in range(ox + 6, ox + pw - 4, 16):
        for yy in (oy + 14, oy + 30):
            cx, cy = xx + 2, yy
            d.point([(cx, cy - 1), (cx - 1, cy), (cx + 1, cy), (cx, cy + 1)], fill=(214, 168, 116, 255))
            d.point([(cx, cy)], fill=(196, 140, 92, 255))

    # 2. Ceiling beam and teal-and-gold tiled frieze
    d.rectangle([ox, oy, ox + pw - 1, oy + 3], fill=(96, 56, 40, 255))
    d.line([(ox, oy + 3), (ox + pw - 1, oy + 3)], fill=(140, 86, 56, 255))
    for xx in range(ox, ox + pw, 6):
        d.rectangle([xx, oy + 4, min(xx + 5, ox + pw - 1), oy + 7], fill=(44, 120, 128, 255))
        if xx + 3 < ox + pw:
            d.rectangle([xx + 2, oy + 5, xx + 3, oy + 6], fill=(240, 206, 120, 255))
    d.line([(ox, oy + 8), (ox + pw - 1, oy + 8)], fill=(200, 150, 100, 255))

    # 3. Wooden wainscot: top rail, recessed panels, dark skirting
    wy = fy - 13
    d.rectangle([ox, wy, ox + pw - 1, fy - 1], fill=(150, 90, 56, 255))
    d.line([(ox, wy), (ox + pw - 1, wy)], fill=(204, 140, 88, 255))
    d.line([(ox, wy + 1), (ox + pw - 1, wy + 1)], fill=(110, 62, 40, 255))
    for xx in range(ox + 3, ox + pw - 6, 12):
        d.rectangle([xx, wy + 4, xx + 8, fy - 5], outline=(124, 72, 44, 255))
    d.rectangle([ox, fy - 3, ox + pw - 1, fy - 1], fill=(92, 52, 36, 255))

    # 4. Staggered plank floor with seams and knots
    for row, yy in enumerate(range(fy, oy + ph, 8)):
        off = (row % 2) * 12
        for xx in range(ox - off, ox + pw, 24):
            col = (198, 136, 88, 255) if (xx // 24 + row) % 3 else (190, 128, 82, 255)
            d.rectangle([max(xx, ox), yy, min(xx + 23, ox + pw - 1), min(yy + 7, oy + ph - 1)], fill=col)
            if xx > ox:
                d.line([(xx, yy), (xx, min(yy + 7, oy + ph - 1))], fill=(150, 96, 62, 255))
        if yy + 7 < oy + ph:
            d.line([(ox, yy + 7), (ox + pw - 1, yy + 7)], fill=(164, 108, 70, 255))
        if row % 3 == 1:
            kx = ox + (37 + row * 11) % max(12, pw - 16)
            if yy + 3 < oy + ph:
                d.point([(kx, yy + 3)], fill=(150, 96, 62, 255))

    # 5. Ambient wall shading along top and side edges
    for i, a in enumerate((90, 60, 36, 18)):
        _shade(s, [ox, fy + i, ox + pw - 1, fy + i], (60, 30, 20, a))
        _shade(s, [ox + i, fy, ox + i, oy + ph - 1], (60, 30, 20, a))
        _shade(s, [ox + pw - 1 - i, fy, ox + pw - 1 - i, oy + ph - 1], (60, 30, 20, a))

    # 6. Crisp outer dark frame
    frame_ink = (14, 10, 18, 255)
    d.rectangle([ox - 3, oy - 3, ox + pw + 2, oy - 1], fill=frame_ink)
    d.rectangle([ox - 3, oy + ph, ox + pw + 2, oy + ph + 2], fill=frame_ink)
    d.rectangle([ox - 3, oy, ox - 1, oy + ph - 1], fill=frame_ink)
    d.rectangle([ox + pw, oy, ox + pw + 2, oy + ph - 1], fill=frame_ink)

    s.region(name + ' patterned wall', 'building', [ox, oy, pw, wall_h], 'Look Bible 3-row wall with frieze and wainscot')
    s.region(name + ' plank floor', 'ground', [ox, fy, pw, ph - wall_h], 'Staggered wooden plank floor')
    return fy


def add_window(s, x, y, fy):
    w_ob = s.place('arch-window', x, y, 'Arched window', 'prop', solid=False, note='Sky glass window in wall band', depth=1)
    _window_light(s, px(x) + 2, fy, 16, 34)
    return w_ob


def bedroom():
    """1. Palm Village interior: Amal's bedroom, built to the exact 13 Oct 2026 Look Bible."""
    s = Scene('village-interior', 20, 12, 'void')
    ox_sq, oy_sq = 5, 2
    fy = look_bible_room(s, ox_sq, oy_sq, 10, 8, 'Amal’s bedroom')

    add_window(s, ox_sq + 6.1, oy_sq + 0.6, fy)
    s.place(
        'painting-oasis',
        ox_sq + 3.0,
        oy_sq + 0.7,
        'Painting of the home oasis',
        'prop',
        solid=False,
        note='Readable 34×24 wall painting: palm, house, dune and sun',
        depth=1,
    )
    s.place('shelf-wide', ox_sq + 0.4, oy_sq + 1.4, 'Family bookshelf', 'building')

    desk = s.place('desk-big', ox_sq + 2.9, oy_sq + 1.75, 'Writing desk', 'prop', note='38×26 writing desk with knee space and drawers')
    s.attach('book', desk, 7, 1, 'Open book on desk')
    s.attach('ink', desk, 20, 1, 'Ink and pen on desk')
    s.attach('candle', desk, 28, 0, 'Brass candle on desk')
    s.place('stool-wood', ox_sq + 3.45, oy_sq + 3.15, 'Desk stool', 'prop')

    s.place('stair-well', ox_sq + 8.0, oy_sq + 2.6, 'Stairs down', 'prop', solid=False, note='Railed stairwell in the floor', depth=2)
    s.place('stair-mat', ox_sq + 7.05, oy_sq + 2.8, 'Red striped stair mat', 'ground', solid=False, depth=1)

    s.place('bed-big', ox_sq + 0.35, oy_sq + 5.0, 'Amal’s bed', 'prop', note='26×40 bed proportioned so a 16×24 person fits lying down')
    drw = s.place('drawers-small', ox_sq + 2.1, oy_sq + 5.0, 'Bedside drawers', 'prop')
    s.attach('jug', drw, 2, 0, 'Terracotta water jug on drawers')
    s.attach('cup', drw, 10, 1, 'Clay cup on drawers')

    s.place('chest-wood', ox_sq + 8.75, oy_sq + 4.9, 'Clothes chest', 'prop')
    s.place('rug-green', ox_sq + 3.5, oy_sq + 5.0, 'Woven bedroom rug', 'ground', solid=False)
    s.place('potted-tree', ox_sq + 8.85, oy_sq + 5.9, 'Potted bedroom tree', 'plant')

    s.person('amal', ox_sq + 4.0, oy_sq + 5.3, 'up', 'Ready to inspect five personal things before going downstairs')
    s.targets.append({'name': 'Stairs downstairs', 'point': [px(ox_sq + 7.5), px(oy_sq + 3.5)]})
    s.center = (s.w // 2, s.h // 2)
    return s


def farmstore():
    """2. Palm Groves interior: Omar & Maryam's date storehouse (Look Bible room shell)."""
    s = Scene('groves-interior', 24, 16, 'void')
    fy = look_bible_room(s, 2, 2, 20, 12, 'Date storehouse')
    for wx in [5.5, 15.5]:
        add_window(s, wx, 2.6, fy)
    s.place('shelf-wide', 3.0, 3.4, 'Seed and harvest ledger shelf', 'building')
    s.place('shovel', 5.2, 3.8, 'Channel spade against the wall')

    # Sacks and harvest crates stacked neatly against the side and back walls (never floating on open floor)
    for x, y in [(2.4, 5.2), (3.4, 5.2), (2.4, 6.4), (3.4, 6.4), (2.4, 7.6)]:
        s.place('sack', x, y, 'Packed grain sack against wall')
    for x, y in [(17.2, 4.8), (18.4, 4.8), (19.6, 4.8), (17.2, 6.1), (18.6, 6.1)]:
        s.place('vr-crate-fruit-2', x, y, 'Date harvest crate by loading wall')

    desk = s.place('desk-big', 9.5, 5.2, 'Tally desk', 'prop')
    s.attach('book', desk, 7, 1, 'Irrigation and harvest ledger')
    s.attach('ink', desk, 22, 1, 'Tally inkpot')

    cnt = s.place('counter-long', 13.5, 9.0, 'Date sorting counter', 'prop')
    s.attach('dates', cnt, 5, 0, 'Sorted amber dates on tray')
    s.attach('dates', cnt, 25, 0, 'Second tray of sorted dates')

    for x, y in [(13.5, 10.4), (16.8, 10.4)]:
        s.place('basket', x, y, 'Woven picking basket beside counter')
    s.place('trough', 2.5, 10.2, 'Tool washing trough against wall')
    s.place('vr-bucket', 4.6, 10.4, 'Washing bucket beside trough')
    s.place('rug-green', 9.2, 8.8, 'Storehouse mat', 'ground', solid=False)
    s.place('stair-mat', 11.2, 12.4, 'Door threshold mat', 'ground', solid=False)

    s.person('omar', 10.2, 7.3, 'up', 'Checking the morning water and harvest tally', bubble='...')
    s.person('maryam', 15.0, 8.6, 'down', 'Grading dates into trays on the counter')
    s.person('amal', 11.5, 11.0, 'up', 'Bringing the grove report to Omar')
    s.targets.append({'name': 'Storehouse exit', 'point': [px(12), px(13.2)]})
    s.center = (s.w // 2, s.h // 2)
    return s


def cave():
    """3. The Spring interior: Cave behind the waterfall."""
    s = Scene('spring-interior', 30, 19, 'void')
    s.patch('Cave sandstone floor', [(3, 3), (24, 3), (27, 6), (27, 13), (23, 16), (7, 16), (3, 12)], 'stoneLo')
    s.patch('Dry cave shelf', [(6, 6), (22, 6), (25, 8), (25, 13), (21, 15), (7, 15), (5, 12)], 'soil')
    for x in range(4, 25):
        s.place('cliff', x, 2, 'Cave back rock', 'building', foot=[0, 0, 16, 42], depth=0)
    s.pool('Inner spring pool', [(7, 7), (12, 7), (14, 9), (13, 12), (8, 12), (6, 10)])
    s.waterway('Water escaping beneath curtain', [(11, 12), (11, 15)], 1)
    s.path('Dry route behind the falls', [(26, 10), (23, 10), (20, 12), (17, 13), (15, 13)], 1.8)
    s.bridge('Dry bridge over cave outlet', 9.5, 12.8, 3, 2)

    curtain = Image.new('RGBA', (px(23), 40))
    for xx in range(0, curtain.width, 20):
        curtain.alpha_composite(AS['waterfall']['im'].crop((14, 20, 34, 60)), (xx, 0))
    register('cave-curtain', curtain, 'Native centre-water crop of owned Kenmi desert waterfall, repeated without scaling', [0, 0, 0, 0], shadow=False)
    s.place('cave-curtain', 4, 15, 'The falls seen from inside', 'water', 'Curtain of falling water beyond the dry walking ledge', solid=False, depth=999)

    for x, y in [(5, 6), (21, 5), (24, 7), (5, 12), (19, 8)]:
        s.place('rock2', x, y, 'Cave rock')
    s.place('chest-wood', 20, 6.5, 'Old explorer’s chest', 'prop')
    t_herb = table(s, 18.5, 9.2, 'Cave study table', 'tea')
    s.place('vr-bucket', 16.8, 11, 'Water sample bucket')
    s.person('khadija', 17.8, 11, 'left', 'Examining the pure inner spring water', bubble='!')
    s.person('amal', 15.8, 12.5, 'up', 'Standing on the dry stone ledge behind the falls')
    s.person('yusuf', 23.5, 10, 'left', 'Guarding the dry side entrance from the cliff ledge')
    s.region('Side cave entrance', 'ground', [px(25), px(9), px(2), px(3)], 'Connects to the dry east ledge outside')
    s.center = (s.w // 2, s.h // 2)
    return s


def bakery():
    """4. The Souk interior: Noor & Saeed's bakery (Look Bible room shell + counters)."""
    s = Scene('souk-interior', 24, 16, 'void')
    fy = look_bible_room(s, 2, 2, 20, 12, 'Noor’s bakery')
    for wx in [5.5, 14.5]:
        add_window(s, wx, 2.6, fy)
    s.place('shelf-wide', 2.8, 3.4, 'Ingredient jars and bowls shelf', 'building')
    s.place('clock', 5.0, 3.4, 'Baking-room clock', 'prop')

    # Flour sacks stacked against the left wall and beside the kneading bench
    for x, y in [(2.4, 5.4), (3.4, 5.4), (2.4, 6.6)]:
        s.place('sack', x, y, 'Flour sack against bakery wall')
    s.place('vr-water-tub', 6.4, 6.2, 'Dough water tub beside bench')
    s.place('vr-bucket', 6.5, 7.5, 'Clean water bucket')

    knead = s.place('table', 8.0, 6.5, 'Kneading bench', 'prop')
    for dx in [4, 15]:
        s.attach('dough', knead, dx, 2, 'Rolled dough round on bench')
    s.attach('bread', knead, 23, 2, 'Baked loaf sample')

    oven = s.place('oven', 16.5, 4.0, 'Clay bread oven under its flue', 'building')
    s.lights.append([oven['x'] + 16, oven['y'] + 36, 70])
    s.place('basket', 18.8, 5.8, 'Baking tools basket beside oven')

    cnt1 = s.place('counter-long', 12.5, 9.0, 'Cooling bread counter', 'prop')
    for dx in [5, 16, 27, 37]:
        s.attach('bread', cnt1, dx, 2, 'Warm loaf cooling on counter')

    cnt2 = s.place('counter-long', 7.5, 11.0, 'Serving counter', 'prop')
    for dx in [6, 18, 30]:
        s.attach('bread', cnt2, dx, 2, 'Fresh loaf ready for customers')
    s.attach('jug', cnt2, 39, 0, 'Water jug on counter')

    s.place('basket', 15.8, 9.2, 'Delivery basket beside cooling bread')
    s.place('rug-red', 5.5, 10.5, 'Baker’s woven mat', 'ground', solid=False)
    s.place('stair-mat', 11.2, 12.4, 'Bakery door mat', 'ground', solid=False)

    s.person('noor', 10.2, 7.6, 'left', 'Kneading dough beside flour and water', bubble='talk')
    s.person('saeed', 15.5, 7.2, 'right', 'Drawing warm loaves from the clay oven')
    s.person('fatima', 15.0, 11.0, 'up', 'Collecting baked loaves for her village shop')
    s.person('amal', 11.0, 12.4, 'up', 'Stepping up to the serving counter')
    s.targets.append({'name': 'Bakery threshold', 'point': [px(12), px(13.2)]})
    s.center = (s.w // 2, s.h // 2)
    return s


def library():
    """5. Scholars' Quarter interior: Ibrahim's Kuttab & Library (Look Bible room shell)."""
    s = Scene('scholars-interior', 26, 17, 'void')
    fy = look_bible_room(s, 2, 2, 22, 13, 'Kuttab and library')
    add_window(s, 12.2, 2.6, fy)
    s.place(
        'calligraphy-board',
        9.4,
        2.7,
        'Calligraphy wall board',
        'prop',
        solid=False,
        note='Readable 36×22 framed board in gold ink',
        depth=1,
    )
    for x in [3.0, 5.2, 7.4, 15.0, 17.2, 19.4, 21.6]:
        s.place('shelf-wide', x, 3.4, 'Library manuscript shelf', 'building')

    for x, y in [(5.5, 7.2), (14.5, 7.2), (5.5, 11.0), (14.5, 11.0)]:
        s.place('rug-green' if x < 10 else 'rug-blue', x - 0.3, y + 0.6, 'Reader’s mat', 'ground', solid=False)
        d_tbl = s.place('desk-big', x, y, 'Reading desk', 'prop')
        s.attach('book', d_tbl, 7, 1, 'Open vowelled manuscript')
        s.attach('ink', d_tbl, 21, 1, 'Scribe’s inkpot and reed pen')
        s.attach('candle', d_tbl, 29, 0, 'Reading candle')
        s.place('stool-wood', x + 0.6, y + 1.4, 'Reading stool', 'prop')

    lib_desk = s.place('counter-long', 19.5, 9.8, 'Librarian’s catalogue desk', 'prop')
    s.attach('book', lib_desk, 8, 1, 'Master catalogue register')
    s.attach('dallah', lib_desk, 34, 0, 'Scholar’s coffee pot')
    s.place('basket', 22.8, 10.6, 'Book-repair materials')

    s.person('ibrahim', 20.5, 11.4, 'up', 'Preparing a reading for a learner', bubble='talk')
    s.person('huda', 11.5, 8.2, 'down', 'Guiding students between the reading desks')
    s.person('khalid', 6.2, 9.0, 'up', 'Reading an open book at his desk')
    s.person('layla', 15.2, 9.0, 'up', 'Practising letters beside her open book')
    s.person('amal', 12.0, 12.2, 'up', 'Entering the central aisle of the library')

    s.place('potted-tree', 3.0, 12.5, 'Library corner tree', 'plant')
    s.place('potted-tree', 22.5, 12.5, 'Library corner tree', 'plant')
    s.place('stair-mat', 12.0, 13.4, 'Library entrance mat', 'ground', solid=False)
    s.targets.append({'name': 'Library threshold', 'point': [px(13), px(14.2)]})
    s.center = (s.w // 2, s.h // 2)
    return s


def tent():
    """6. Caravan Road interior: Captain Rashid's command tent with Look Bible furniture."""
    s = Scene('caravan-interior', 22, 16, 'void')
    s.patch('Tent woven walls', [(3, 3), (11, 1), (19, 3), (20, 13), (13, 14), (11, 13), (9, 14), (2, 13)], 'wood')
    s.patch('Woven tent floor', [(3, 5), (19, 5), (19, 13), (13, 13), (11, 12), (9, 13), (3, 13)], 'path')
    d = ImageDraw.Draw(s.img)
    for y in range(px(5), px(13), 4):
        d.line((px(3), y, px(19), y), fill=P['drift'])
    for x in [3.2, 10.8, 17.6]:
        s.place('tack', x, 3, 'Tent upright pillar and hanging tack')

    s.place('rug-red', 8.2, 7.0, 'Captain’s majlis rug', 'ground', solid=False)
    s.place('rug-blue', 3.8, 8.8, 'Sleeping alcove rug', 'ground', solid=False)
    for cx, cy in [(8.5, 7.3), (10.2, 7.3), (8.5, 9.2)]:
        s.place('cushion', cx, cy, 'Woven majlis floor cushion', 'prop', solid=False)

    s.place('bed-big', 4.2, 6.2, 'Captain’s travel bed', 'prop', note='Proportioned 26×40 travel bed')
    drw = s.place('drawers-small', 6.1, 6.2, 'Travel chest of drawers', 'prop')
    s.attach('jug', drw, 2, 0, 'Water jug')
    s.attach('candle', drw, 10, 0, 'Tent lantern candle')
    s.place('basket', 5.8, 10.2, 'Traveller’s packed basket')

    desk = s.place('desk-big', 12.2, 6.8, 'Route planning desk', 'prop')
    s.attach('book', desk, 6, 1, 'Caravan route atlas')
    s.attach('ink', desk, 19, 1, 'Captain’s compass and ink')
    s.attach('dallah', desk, 27, 0, 'Warm coffee pot for travellers')
    s.place('stool-wood', 12.9, 8.3, 'Captain’s stool', 'prop')

    # Travel provisions grouped against the back-right tent wall
    goods(s, 15.8, 5.2)
    s.place('chest-wood', 16.5, 6.8, 'Expedition strongbox')
    s.place('vr-water-tub', 7.2, 5.0, 'Drinking-water reserve')

    s.person('rashid', 12.9, 9.2, 'up', 'Reviewing the desert route before departure', bubble='talk')
    s.person('amal', 10.0, 10.2, 'right', 'Bringing the village and souk provisions')
    s.person('abbas', 16.0, 8.4, 'up', 'Checking sealed travel packs against the tent wall')
    s.rect('Open tent entrance', 9.5, 12, 3, 2, 'woodHi', border='woodLo')
    s.targets.append({'name': 'Tent entrance', 'point': [px(11), px(12.5)]})
    s.center = (s.w // 2, s.h // 2)
    return s


INTERIORS = {
    'village': bedroom,
    'groves': farmstore,
    'spring': cave,
    'souk': bakery,
    'scholars': library,
    'caravan': tent,
}
