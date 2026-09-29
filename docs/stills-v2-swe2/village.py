"""District 1: Palm Village (qaryat an-nakhil). 60x40 squares.

One strong idea: a packed little village around the well plaza, fenced by palms, rocks and
the pond. Shaykh Tariq holds the north road. Details: a vegetable garden, a chicken yard,
Fatima's stall, a shaded seat, pots by every door.
"""
from lib import *

TW, TH = 60, 40
CENTRE = (33, 22)          # the well plaza at the road junction
MOMENTS = [
    dict(name='stall', cx=26, cy=20, amal=(26, 21, 'up'), lines=[
        ('تُمُورٌ طَازَجَةٌ يَا أَمَلُ!', 'ar'),
        ('Fatima: Fresh dates, Amal!', 'en')]),
    dict(name='north-road', cx=29, cy=8, amal=(29, 11, 'up'), lines=[
        ('مَنْ أَنْتِ يَا صَغِيرَةُ؟', 'ar'),
        ('Shaykh Tariq: Who are you, little one?', 'en')]),
    dict(name='pond', cx=49, cy=32, amal=(46, 29, 'right')),
]


def T(t):
    return t * 16


def build(amal=(29, 24, 'up')):
    sc = Scene.tiles(TW, TH, SAND)

    # ---- paths: north road into a main street, a south lane to the seat and the pond rim
    sc.rect(T(29), 0, 32, T(22), PATH)
    sc.rect(T(5), T(21), T(49), 32, PATH)
    sc.rect(T(29), T(22), 32, T(14), PATH)
    for x, y, w, h in [(12, 13, 4, 8), (7, 15, 4, 6), (43, 14, 4, 7), (49, 18, 4, 3),
                       (9, 23, 4, 4), (32, 30, 4, 4), (15, 21, 8, 2), (23, 20, 6, 1), (34, 21, 4, 1)]:
        sc.rect(T(x), T(y), T(w), T(h), PATH)
    grains(sc, 5, 200, (0, 0, T(TW), T(TH)), SAND_DARK)
    grains(sc, 6, 90, (0, 0, T(TW), T(TH)), SAND_LIGHT)
    speckle(sc, seed=7, n=300)

    # ---- the pond, south-east: the second anchor
    sc.nine(POND, T(40), T(29), T(17), T(8))
    ripples(sc, T(42), T(31), T(12), T(4), 14, seed=4)
    sc.add(V['jetty'], T(48) - 4, T(28) + 4)
    for i, (x, y) in enumerate([(T(40) - 6, T(30)), (T(41), T(36) + 4), (T(56) + 6, T(31)), (T(55), T(36))]):
        sc.add(CATTAIL[i % 3], x, y, depth=y + 16)
    for x, y in [(T(43), T(31)), (T(52), T(33)), (T(46), T(35))]:
        sc.ground(LILY, x, y)
    sc.add(DUCK, T(45), T(33))
    sc.add(PALM_S, T(39), T(28)); sc.add(PALM, T(57), T(26)); sc.add(PALM_S, T(58), T(36))

    # ---- houses around the street ring
    sc.add(load(MK / 'house-arch.png'), T(9), T(4))       # neighbour, north-west
    sc.add(load(MK / 'house-blue.png'), T(4), T(14))      # Amal's home
    sc.add(load(MK / 'house-tall.png'), T(41), T(3))      # the tall neighbour, north-east
    sc.add(DHOUSE['1.1'], T(48), T(13))                   # east row
    sc.add(V['house-small'], T(7), T(24))                 # south-west
    sc.add(DHOUSE['1.3'], T(33), T(30))                   # south, over the pond
    for x, y in [(T(9), T(19)), (T(17), T(20)), (T(45), T(12)), (T(51), T(19)), (T(12), T(26)), (T(36), T(29))]:
        sc.ground(FLOWER if (x + y) % 2 else FLOWER2, x, y)
    for i, (x, y) in enumerate([(T(8), T(18)), (T(9), T(18) + 4), (T(17), T(10)), (T(48), T(18)), (T(35), T(30))]):
        sc.add([POT, JAR, SACK][i % 3], x, y)

    # ---- the well plaza at the junction: stall, well, signpost, bench
    sc.add(STALL['orange'], T(23), T(17))
    stall_goods(sc, T(23), T(17), 'sacks')
    sc.add(WELL, T(34), T(19))
    sc.add(V['signpost'], T(32), T(21))
    sc.add(V['bench'], T(37), T(22))
    sc.add(JAR, T(36), T(20)); sc.add(POT, T(27), T(21))

    # ---- the vegetable garden, north-west: fenced, crops in rows, a scarecrow
    fence_h(sc, T(12), T(25), 3); fence_v(sc, T(12), T(26), 2)
    fence_h(sc, T(12), T(31) + 4, 3); fence_v(sc, T(22) - 6, T(26), 2)
    for i, cx in enumerate(range(T(13) + 4, T(22), 15)):
        sc.add([CARROT, WHEAT, CORN, WHEAT, CARROT][i % 5], cx, T(27))
        sc.add([WHEAT, CORN, CARROT, CORN, WHEAT][i % 5], cx, T(29))
    sc.add(SCARECROW, T(20), T(29))
    sc.add(V['water-tub'], T(13), T(33))

    # ---- the chicken yard by the house
    fence_h(sc, T(2), T(29), 2); fence_v(sc, T(2), T(30), 1)
    sc.add(CHICKEN, T(3), T(30)); sc.add(CHICKEN2, T(5), T(32)); sc.add(CHICKEN, T(4), T(33))

    # ---- the shaded seat at the end of the south lane
    sc.add(ACACIA, T(22), T(35))
    sc.ground(DRUG[0], T(25), T(36))
    sc.add(V['bench'], T(25), T(38) - 4); sc.add(JAR, T(28), T(37))

    # ---- the world fence: palms and rocks at every edge, gaps only at the two roads
    palms_row(sc, [-14, 20, 52, 84, 116, 150, 190, 230, 270, 310, 350, 390, 430], -22)
    palms_row(sc, [510, 550, 590, 630, 670, 710, 750, 790, 830, 870, 910], -22)
    for x, y in [(-16, 70), (-14, 150), (-18, 240), (-16, 330), (-14, 420), (-12, 500), (-18, 570)]:
        sc.add(PALM, x, y)
    for x, y in [(940, 60), (944, 150), (940, 240), (944, 330), (940, 500), (944, 570)]:
        sc.add(PALM if y % 3 else ACACIA, x, y)
    for x in (20, 90, 170, 280, 380):
        sc.add(BIG_ROCK, x, T(37))
    # a few palms inside the ring
    for x, y in [(T(19), T(12)), (T(37), T(8)), (T(55), T(6)), (T(3), T(35)), (T(26), T(32))]:
        sc.add(PALM if (x + y) % 3 else PALM_S, x, y)
    sc.add(DEAD_BUSH, T(57), T(16))
    sc.add(DGRASS, T(19), T(36)); sc.add(DGRASS, T(57), T(23))

    # a hand-cart waiting at the east road
    sc.add(V['cart'], T(55), T(19))

    # fill the corners: rugs and seats under a second acacia, a broken cart, dry tufts
    sc.add(ACACIA, T(46), T(9))
    sc.ground(DRUG[2], T(49), T(10))
    sc.add(V['bench'], T(50), T(12) - 6)
    sc.add(BONES, T(55), T(24))
    sc.add(DROCK_S, T(24), T(13)); sc.add(DROCK_S, T(14), T(34))
    for i, (x, y) in enumerate([(T(27), T(4)), (T(32), T(6)), (T(25), T(9)), (T(36), T(14)), (T(52), T(5)),
                 (T(2), T(22)), (T(18), T(34)), (T(30), T(38)), (T(44), T(27)), (T(38), T(37)),
                 (T(5), T(36)), (T(47), T(20))]):
        sc.ground(DGRASS if i % 2 else FLOWER, x, y)
    sc.ground(SMALL_ROCKS[0], T(16), T(17)); sc.ground(SMALL_ROCKS[2], T(41), T(24))
    sc.ground(SMALL_ROCKS[1], T(9), T(33)); sc.ground(SMALL_ROCKS[0], T(35), T(11))

    # ---- people
    put_person(sc, 'tariq', 29, 1, 'down', bubble='...')       # holds the north road, the trial
    put_person(sc, 'fatima', 26, 20, 'down')                   # at her stall
    put_person(sc, 'hassan', 33, 21, 'left', bubble='!')       # has noticed Amal
    put_person(sc, 'jaddah', 26, 37, 'right')                  # at the shaded seat
    put_person(sc, 'layla', 47, 28, 'down', bubble='!')        # watching the pond
    put_person(sc, 'maryam', 13, 12, 'down')                   # at her door
    put_person(sc, 'bilal', 16, 22, 'right')                   # by the garden gate
    put_person(sc, 'umm', 6, 19, 'down')                       # at home
    put_person(sc, 'amal', *amal[:2], amal[2])
    return sc


def render_all():
    build().render('d1-map', scale=2)
    for kind, tw, th, zoom in (('phone', 22, 12, 2), ('laptop', 30, 19, 3), ('monitor', 40, 22, 4)):
        build().shot(f'd1-{kind}', *CENTRE, tw, th, zoom)
    for m in MOMENTS:
        build(amal=m['amal']).shot(f"d1-moment-{m['name']}", m['cx'], m['cy'], 30, 19, 3,
                                   lines=m.get('lines'))


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    render_all()
