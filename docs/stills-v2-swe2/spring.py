"""District 3: The Spring (al-'ayn). 64x46 squares.

One strong idea: the cliff with the double waterfall pouring into a wide pool, a cave mouth
between the falls, stepping stones out to it. Khadija keeps her herb place on the west bank;
sheep graze the east bank. The way in is from the south.
"""
from lib import *

TW, TH = 64, 46
CENTRE = (32, 30)          # the pool's south shore, where the bank paths meet
MOMENTS = [
    dict(name='falls', cx=32, cy=10, amal=(29, 14, 'up'), lines=[
        ('هٰذِهِ عَيْنُ الْوَاحَةِ', 'ar'),
        ('Khadija: This is the oasis spring.', 'en')]),
    dict(name='herb-bank', cx=13, cy=30, amal=(14, 33, 'up'), lines=[
        ('الْمَاءُ يَشْفِي', 'ar'),
        ('Khadija: Water heals.', 'en')]),
    dict(name='stones', cx=30, cy=22, amal=(29, 26, 'up')),
]


def T(t):
    return t * 16


def build(amal=(32, 40, 'up')):
    sc = Scene.tiles(TW, TH, SAND)

    # ---- the way in: a road from the south and a bank path round the pool
    sc.rect(T(31), T(24), 32, T(22), PATH)
    sc.rect(T(6), T(26), T(52), 20, PATH)
    for x, y, w, h in [(10, 22, 4, 5), (50, 22, 4, 5), (26, 26, 6, 2)]:
        sc.rect(T(x), T(y), T(w), T(h), PATH)
    grains(sc, 21, 240, (0, 0, T(TW), T(TH)), SAND_DARK)
    grains(sc, 22, 100, (0, 0, T(TW), T(TH)), SAND_LIGHT)
    speckle(sc, seed=23, n=320)

    # ---- the cliff across the top, and the double falls with the cave mouth
    sc.rect(0, 0, T(TW), T(4) + 8, (136, 82, 58, 255))
    for i, x in enumerate(range(-10, T(TW), 18)):
        if T(27) <= x <= T(35):
            continue
        sc.ground(PILLAR_ROCK, x, -16 + (i % 2) * 4)
    # the pool under the falls first
    sc.nine(POND, T(16), T(4), T(32), T(18))
    ripples(sc, T(18), T(9), T(28), T(10), 34, seed=8)
    # foam where the falls land
    for fx in (T(28) + 4, T(29) + 8, T(30), T(33) + 4, T(34) + 8, T(35)):
        sc.rect(fx, T(5) + 8 + (fx % 3) * 2, 8, 2, (230, 252, 252, 255))
        sc.rect(fx + 2, T(5) + 12, 5, 1, WATER_HI)
    sc.ground(waterfall_block(), T(27) - 4, T(0) - 8)   # 96px: two falls, cave mouth between

    # stepping stones out to the cave mouth
    for x, y in [(T(30), T(19)), (T(32), T(17) + 4, ), (T(33), T(15)), (T(31) + 4, T(13) + 6)]:
        sc.add(stepping_stone(), x, y, depth=y + 2)

    # ---- reed banks: cattails and water grass along the shore
    for i, (x, y) in enumerate([(T(16) - 6, T(8)), (T(15) - 4, T(14)), (T(16) - 8, T(20)), (T(48), T(8)),
                                (T(48) + 4, T(14)), (T(47) + 6, T(20)), (T(24), T(22)), (T(38), T(22))]):
        sc.add(CATTAIL[i % 3], x, y, depth=y + 16)
    for x, y in [(T(22), T(10)), (T(40), T(12)), (T(26), T(15)), (T(36), T(18)), (T(44), T(9))]:
        sc.ground(LILY, x, y)
    for x, y in [(T(19), T(12)), (T(45), T(16))]:
        sc.ground(WGRASS, x, y)
    sc.add(DUCK, T(21), T(14)); sc.add(FROG, T(42), T(19))

    # ---- Khadija's herb place on the west bank: rug, jars, a fenced herb patch
    sc.ground(load(MK / 'rug-green.png'), T(8), T(28))
    sc.add(JAR, T(7), T(27)); sc.add(POT, T(11), T(28)); sc.add(SACK, T(13), T(27))
    sc.add(V['signpost'], T(14), T(26))
    fence_h(sc, T(3), T(33), 3); fence_v(sc, T(3), T(34), 1)
    fence_h(sc, T(3), T(38) + 4, 3); fence_v(sc, T(13) - 2, T(34), 1)
    for i, cx in enumerate(range(T(4) + 2, T(12), 14)):
        sc.add(FERN, cx, T(35) + (i % 2) * 12)

    # ---- sheep on the east bank, one drinking
    sc.add(SHEEP, T(52), T(24)); sc.add(flipx(SHEEP), T(56), T(27))
    sc.add(SHEEP, T(54), T(30))
    sc.add(KCAMEL, T(49), T(12))                            # a camel drinking at the far bank
    fence_h(sc, T(52), T(33), 3); fence_v(sc, T(52), T(34), 1)
    fence_h(sc, T(52), T(38) + 4, 3); fence_v(sc, T(64) - 6, T(34), 1)
    sc.add(TROUGH, T(54), T(34))

    # ---- the world fence: cliff to the north, palms and rocks elsewhere
    palms_row(sc, [-16, 30, 80, 130, 190, 240, 300, 560, 620, 680, 740, 800, 860, 920, 980], -6)
    for x, y in [(-16, 120), (-14, 200), (-18, 290), (-16, 380), (-14, 470), (-18, 560), (-14, 650)]:
        sc.add(PALM, x, y)
    for x, y in [(1008, 100), (1012, 190), (1006, 280), (1012, 370), (1008, 460), (1012, 550), (1006, 640)]:
        sc.add(PALM if y % 3 else ACACIA, x, y)
    for x in (20, 110, 210, 420, 560, 700, 840, 950):
        sc.add(BIG_ROCK, x, T(43))
    for x, y in [(T(2), T(22)), (T(61), T(22)), (T(24), T(30)), (T(40), T(30)), (T(60), T(38)), (T(2), T(41))]:
        sc.add(DROCK_S if (x + y) % 2 else BIG_ROCK, x, y)
    for x, y in [(T(12), T(21)), (T(52), T(21)), (T(27), T(29)), (T(37), T(29)), (T(8), T(41)),
                 (T(45), T(35)), (T(21), T(37)), (T(58), T(26)), (T(48), T(40))]:
        sc.ground(FLOWER if (x + y) % 3 else FLOWER2, x, y)
    for x, y in [(T(10), T(23)), (T(55), T(23)), (T(35), T(27)), (T(17), T(40)), (T(50), T(42))]:
        sc.ground(DGRASS, x, y)

    # a shaded rest spot south of the pool
    sc.add(ACACIA, T(23), T(33))
    sc.ground(DRUG[1], T(26), T(34))
    sc.add(V['bench'], T(27), T(36) - 4); sc.add(JAR, T(29), T(35))

    # ---- fill the south meadow: a small palm stand, a herb-drying rack, rock piles
    for x, y in [(T(36), T(34)), (T(40), T(36)), (T(44), T(33)), (T(47), T(38)), (T(18), T(41)),
                 (T(6), T(24)), (T(58), T(23))]:
        sc.add(PALM_S if (x + y) % 2 else PALM, x - 24, y - 22)
    sc.add(LADDER, T(34), T(41))
    sc.ground(DRUG[3], T(44), T(41))
    sc.add(V['water-tub'], T(41), T(40)); sc.add(SACK, T(46), T(42)); sc.add(POT, T(48), T(41))
    sc.add(FALLEN, T(38), T(37)); sc.ground(FALLEN, T(20), T(40))
    for i, x in enumerate(range(T(4), T(60), 21)):
        sc.ground([FLOWER, DGRASS, FLOWER2][i % 3], x, T(38) + (i % 2) * T(2))

    # ---- people
    put_person(sc, 'khadija', 9, 30, 'right', bubble='talk')  # the trial: the healer by her herbs
    put_person(sc, 'noor', 12, 31, 'left', bubble='?')
    put_person(sc, 'khalid', 30, 24, 'up', bubble='!')        # has spotted the stepping stones
    put_person(sc, 'layla', 55, 29, 'left')                   # watching the sheep
    put_person(sc, 'tahir', 27, 35, 'right')                  # resting in the shade
    put_person(sc, 'amal', *amal[:2], amal[2])
    return sc


def render_all():
    build().render('d3-map', scale=2)
    for kind, tw, th, zoom in (('phone', 22, 12, 2), ('laptop', 30, 19, 3), ('monitor', 40, 22, 4)):
        build().shot(f'd3-{kind}', *CENTRE, tw, th, zoom)
    for m in MOMENTS:
        build(amal=m['amal']).shot(f"d3-moment-{m['name']}", m['cx'], m['cy'], 30, 19, 3,
                                   lines=m.get('lines'))


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    render_all()
