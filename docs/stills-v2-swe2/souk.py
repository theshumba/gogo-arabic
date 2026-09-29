"""District 4: The Souk (as-suq). 72x44 squares.

One strong idea: a paved market square round the fountain, shopfronts along the north side,
stalls in the lanes, crowds. Hassan the trader holds the trial beside his stall.
"""
from lib import *

TW, TH = 72, 44
CENTRE = (36, 24)          # the fountain
MOMENTS = [
    dict(name='fountain', cx=36, cy=24, amal=(34, 26, 'up'), lines=[
        ('بِكَمْ هٰذِهِ التُّمُورُ؟', 'ar'),
        ('Amal: How much are these dates?', 'en')]),
    dict(name='bakery', cx=21, cy=12, amal=(22, 15, 'up'), lines=[
        ('خُبْزٌ حَارٌّ!', 'ar'),
        ('Salim: Hot bread!', 'en')]),
    dict(name='east-lane', cx=58, cy=25, amal=(56, 27, 'right')),
]


def T(t):
    return t * 16


def build(amal=(36, 30, 'up')):
    sc = Scene.tiles(TW, TH, SAND)

    # ---- paving: a wide market square, a paved apron under the shopfronts, lanes out
    sc.tile(PAVE, T(8), T(12), T(56), T(16))
    sc.tile(PAVE, T(8), T(9), T(56), T(3))
    sc.tile(PAVE, T(18), T(28), T(36), T(6))
    sc.rect(0, T(20), T(8), 20, PATH); sc.rect(T(64), T(20), T(8), 20, PATH)
    sc.rect(T(34), T(34), T(4), T(10), PATH)
    sc.rect(T(6), T(34), T(4), T(10), PATH)
    grains(sc, 31, 200, (0, 0, T(TW), T(TH)), SAND_DARK)
    speckle(sc, seed=33, n=280)

    # ---- shopfronts along the north: the inn, the bakery, the fruit seller, the weaver, a house
    sc.add(V['tavern'], T(2), T(0) - 14)
    sc.add(V['house-b'], T(15), T(2))
    sc.add(V['fruit-shop'], T(25), T(1))
    sc.add(V['shop-2story'], T(38), T(0))
    sc.add(V['house-2story-b'], T(50), T(0))
    sc.add(V['house-small'], T(62), T(2))
    sc.add(V['banner'], T(33), T(4))
    sc.add(V['banner'], T(47), T(5))

    # the bakery front: hanging sign, a table of loaves, the oven, flour sacks
    sc.add(hanging_sign(BREAD), T(22) + 4, T(6))
    table_of_bread(sc, T(19), T(10), 3)
    sc.add(tannur(0, 0), T(24) + 4, T(9))
    sc.add(SACK, T(21), T(10)); sc.add(SACK, T(22) + 8, T(10) + 6)
    sc.add(BARREL, T(16), T(9))

    # ---- the fountain in the middle of the square
    sc.add(V['fountain'], T(33), T(17))
    for x in (T(30), T(44)):
        sc.add(V['lamp-post'], x, T(16))
    for i, x in enumerate((T(31), T(36), T(41))):
        sc.add(V['potted-palm'], x, T(24) + 4)

    # ---- stalls around the square
    sc.add(STALL['red'], T(12), T(14)); stall_goods(sc, T(12), T(14), 'jars')
    sc.add(STALL['green'], T(54), T(14)); stall_goods(sc, T(54), T(14), 'fruit')
    sc.add(STALL['orange'], T(24), T(21)); stall_goods(sc, T(24), T(21), 'sacks')
    sc.add(STALL['blue'], T(46), T(21)); stall_goods(sc, T(46), T(21), 'jars')
    sc.add(V['fruit-stall'], T(15), T(20))
    sc.add(V['cart-covered'], T(58), T(24))
    sc.add(V['jars'], T(66), T(22))
    sc.add(V['crate-fruit-2'], T(60), T(26)); sc.add(V['crate-fruit-3'], T(62), T(27))

    # bunting across the square
    sc.ground(V['bunting-1'], T(16), T(12)); sc.ground(V['bunting-2'], T(48), T(12))

    # ---- south of the square: a lane of houses, the arch, and the rug seller's display
    sc.add(DHOUSE['2.1'], T(12), T(34))
    sc.add(DHOUSE['1.1'], T(46), T(34))
    sc.add(V['arch-big'], T(27), T(36))
    sc.ground(DRUG[5], T(30), T(32))
    for i, x in enumerate((T(56), T(58) + 8, T(61))):
        sc.ground(DRUG[i], x, T(36) + (i % 2) * 6)
    sc.add(V['water-tub'], T(52), T(32))
    for i, (x, y) in enumerate([(T(14), T(33)), (T(24), T(35)), (T(44), T(33)), (T(57), T(32)),
                                (T(20), T(38)), (T(64), T(36)), (T(7), T(36))]):
        sc.add([POT, JAR, SACK][i % 3], x, y)
    sc.add(V['crate-fruit-5'], T(18), T(36)); sc.add(V['jars'], T(52), T(37))

    # ---- palms and rocks hold the edges
    palms_row(sc, [-14, 40, 100, 160, 220, 290, 700, 760, 820, 880, 940, 1000, 1060, 1120], -22)
    for x, y in [(-16, 60), (-14, 150), (-18, 240), (-16, 330), (-14, 420), (-12, 500), (-18, 590), (-14, 660)]:
        sc.add(PALM, x, y)
    for x, y in [(1136, 60), (1140, 150), (1134, 240), (1140, 330), (1136, 420), (1140, 500), (1134, 590), (1140, 660)]:
        sc.add(PALM if y % 3 else ACACIA, x, y)
    for x in (30, 140, 300, 470, 640, 830, 980, 1100):
        sc.add(BIG_ROCK, x, T(41))
    sc.add(DEAD_BUSH, T(70), T(33)); sc.add(DGRASS, T(2), T(36))

    # a camel waiting at the east lane mouth
    sc.add(CAMEL_REST, T(66), T(29)); sc.add(WATER_SACK, T(64), T(31))

    # ---- people: the souk is the busiest place
    put_person(sc, 'hassan', 15, 15, 'right', bubble='!')     # the trial: beside his stall
    put_person(sc, 'salim', 21, 12, 'down')                   # the baker by his loaves
    put_person(sc, 'zahra', 26, 22, 'up')                     # buying at the orange stall
    put_person(sc, 'hind', 48, 20, 'up')                      # at the spice stall
    put_person(sc, 'abbas', 31, 20, 'right')                  # by the fountain
    put_person(sc, 'sara', 40, 21, 'left')                    # watching the water
    put_person(sc, 'maryam', 56, 16, 'down')                  # at the fruit stall
    put_person(sc, 'nadia', 27, 25, 'right', bubble='?')
    put_person(sc, 'suhayb', 59, 25, 'left')                  # by the covered cart
    put_person(sc, 'jaddah', 35, 32, 'down')                  # crossing the south square
    put_person(sc, 'layla', 37, 33, 'down')
    put_person(sc, 'mustafa', 64, 27, 'up')                   # with the camel
    put_person(sc, 'amal', *amal[:2], amal[2])
    return sc


def render_all():
    build().render('d4-map', scale=2)
    for kind, tw, th, zoom in (('phone', 22, 12, 2), ('laptop', 30, 19, 3), ('monitor', 40, 22, 4)):
        build().shot(f'd4-{kind}', *CENTRE, tw, th, zoom)
    for m in MOMENTS:
        build(amal=m['amal']).shot(f"d4-moment-{m['name']}", m['cx'], m['cy'], 30, 19, 3,
                                   lines=m.get('lines'))


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    render_all()
