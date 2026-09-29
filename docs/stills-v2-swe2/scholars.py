"""District 5: The Scholars' Quarter (hayy al-'ulama'). 68x44 squares.

One strong idea: the mosque and its minaret framing a paved courtyard with a fountain, the
library to the east, the kuttab to the west, a quiet school garden to the south. Ibrahim the
librarian holds the trial at the library door.
"""
from lib import *

TW, TH = 68, 44
CENTRE = (34, 19)          # the courtyard fountain
MOMENTS = [
    dict(name='library', cx=51, cy=12, amal=(49, 14, 'right'), lines=[
        ('اِقْرَأْ بِتَأَنٍّ', 'ar'),
        ('Ibrahim: Read carefully.', 'en')]),
    dict(name='courtyard', cx=34, cy=20, amal=(33, 22, 'up')),
    dict(name='garden', cx=13, cy=33, amal=(14, 31, 'up'), lines=[
        ('الْعِلْمُ نُورٌ', 'ar'),
        ('Aisha: Knowledge is light.', 'en')]),
]


def T(t):
    return t * 16


def build(amal=(34, 26, 'up')):
    sc = Scene.tiles(TW, TH, SAND)

    # ---- paving: the courtyard and the walks to each door
    sc.tile(PAVE, T(16), T(12), T(36), T(12))
    sc.tile(PAVE, T(6), T(14), T(10), T(6))
    sc.tile(PAVE, T(52), T(14), T(10), T(6))
    sc.rect(0, T(22), T(16), 20, PATH); sc.rect(T(52), T(22), T(16), 20, PATH)
    sc.rect(T(32), T(24), T(4), T(20), PATH)
    for x, y, w, h in [(8, 20, 8, 2), (52, 20, 8, 2), (30, 10, 8, 2), (12, 25, 6, 3), (50, 25, 6, 3)]:
        sc.rect(T(x), T(y), T(w), T(h), PATH)
    grains(sc, 41, 220, (0, 0, T(TW), T(TH)), SAND_DARK)
    speckle(sc, seed=43, n=280)

    # ---- the mosque and minaret, the library east, the kuttab west
    sc.add(V['minaret'], T(23), T(0))
    sc.add(V['mosque'], T(28), T(0))
    sc.add(V['big-house'], T(52), T(1))                       # Ibrahim's library
    sc.add(V['house-2story-a'], T(2), T(2))                   # the kuttab
    sc.add(V['house-2story-b'], T(42), T(2))
    sc.add(V['signboard'], T(18), T(10))

    # wudu basins along the mosque wall, potted palms by the door, lamps on the court
    for i in range(3):
        sc.add(V['water-tub'], T(30) + i * 22, T(11))
    for x in (T(26), T(42)):
        sc.add(V['potted-palm'], x, T(10))
    for x in (T(20), T(48)):
        sc.add(V['lamp-post'], x, T(13))

    # the courtyard fountain, ringed with hedges and benches
    sc.add(V['fountain'], T(32), T(15))
    for x in (T(29), T(41)):
        hedge_run(sc, x, T(23), 1)
    for x in (T(20), T(44)):
        hedge_run(sc, x, T(12), 2)
    for x in (T(24), T(40)):
        sc.add(V['bench'], x, T(21))
    sc.ground(DRUG[4], T(27), T(19)); sc.ground(DRUG[0], T(38), T(19))
    for x, y in [(T(19), T(21)), (T(49), T(21)), (T(30), T(22)), (T(38), T(22))]:
        sc.ground(FLOWER if (x + y) % 2 else FLOWER2, x, y)

    # ---- the library steps: a book left open, a cart of books, jars
    sc.add(V['cart'], T(55), T(14))
    sc.add(JAR, T(60), T(12)); sc.add(POT, T(62), T(13))
    sc.add(BOOKSHELF, T(58), T(6))
    sc.add(OPEN_BOOK, T(54), T(16), depth=T(17))

    # ---- the school garden, south-west: lawn, hedges, benches, low desks under a tree
    sc.tile(GRASS_T, T(4), T(28), T(18), T(8))
    hedge_run(sc, T(4), T(27), 2)
    hedge_run(sc, T(19), T(27), 2)
    for x in (T(6), T(14)):
        sc.add(V['bench'], x, T(34))
    sc.add(ACACIA, T(10), T(29))
    for x, y in [(T(3), T(37)), (T(12), T(38)), (T(21), T(36))]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)
    for x in (T(7), T(16)):
        sc.add(V['potted-palm'], x, T(30))

    # ---- a quiet cloister walk south-east: pillars, planters, a bench, a rug for reading
    for x in (T(46), T(52), T(58)):
        sc.add(V['pillar'], x, T(30))
    sc.add(V['bench'], T(49), T(33))
    sc.ground(DRUG[1], T(55), T(36))
    for x, y in [(T(44), T(32)), (T(56), T(34)), (T(62), T(31))]:
        sc.add(V['potted-palm'], x, y)
    sc.add(OPEN_BOOK, T(50), T(34), depth=T(35)); sc.add(JAR, T(61), T(33))
    # palms fill the gaps between the buildings up top
    for x, y in [(T(11), T(1)), (T(18), T(2)), (T(40), T(4)), (T(50), T(6)), (T(63), T(5))]:
        sc.add(PALM_S if (x + y) % 2 else PALM, x - 20, y - 18)

    # ---- the world fence
    palms_row(sc, [-14, 40, 100, 160, 560, 620, 680, 740, 800, 860, 920, 980, 1040], -22)
    for x, y in [(-16, 60), (-14, 150), (-18, 240), (-16, 330), (-14, 420), (-12, 500), (-18, 590), (-14, 660)]:
        sc.add(PALM, x, y)
    for x, y in [(1072, 60), (1076, 150), (1070, 240), (1076, 330), (1072, 420), (1076, 500), (1070, 590), (1076, 660)]:
        sc.add(PALM if y % 3 else ACACIA, x, y)
    for x in (30, 160, 300, 460, 620, 780, 940, 1040):
        sc.add(BIG_ROCK, x, T(41))
    sc.add(DGRASS, T(2), T(22)); sc.add(FLOWER, T(65), T(24))

    # ---- people
    put_person(sc, 'ibrahim', 55, 12, 'left', bubble='...')   # the trial: at the library door
    put_person(sc, 'aisha', 12, 25, 'right')                  # bringing the children
    put_person(sc, 'khalid', 13, 27, 'up')
    put_person(sc, 'bilal', 10, 28, 'up')
    put_person(sc, 'idris', 32, 18, 'right')                  # an elder crossing the courtyard
    put_person(sc, 'zahra', 38, 19, 'left')
    put_person(sc, 'sara', 45, 26, 'down')                    # reading on the cloister bench
    put_person(sc, 'amal', *amal[:2], amal[2])
    return sc


def render_all():
    build().render('d5-map', scale=2)
    for kind, tw, th, zoom in (('phone', 22, 12, 2), ('laptop', 30, 19, 3), ('monitor', 40, 22, 4)):
        build().shot(f'd5-{kind}', *CENTRE, tw, th, zoom)
    for m in MOMENTS:
        build(amal=m['amal']).shot(f"d5-moment-{m['name']}", m['cx'], m['cy'], 30, 19, 3,
                                   lines=m.get('lines'))


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    render_all()
