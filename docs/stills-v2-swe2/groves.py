"""District 2: Palm Groves (basatin an-nakhil). 72x48 squares.

One strong idea: a working date farm. A reservoir feeds irrigation channels that cut the map
into plots of young and tall palms; the storehouse and the farmer's hut sit by the west road.
Omar holds the harvest-counting trial by the crates.
"""
from lib import *

TW, TH = 72, 48
CENTRE = (36, 24)          # the bridge junction where the roads and channels cross
MOMENTS = [
    dict(name='harvest', cx=57, cy=11, amal=(54, 12, 'right'), lines=[
        ('كَمْ نَخْلَةً فِي الْبُسْتَانِ؟', 'ar'),
        ('Omar: How many palms are in the grove?', 'en')]),
    dict(name='reservoir', cx=37, cy=6, amal=(36, 9, 'up')),
    dict(name='channels', cx=22, cy=30, amal=(21, 33, 'up'), lines=[
        ('الْمَاءُ يَسْقِي النَّخِيلَ', 'ar'),
        ('Tahir: The water feeds the palms.', 'en')]),
]


def T(t):
    return t * 16


def build(amal=(6, 25, 'right')):
    sc = Scene.tiles(TW, TH, SAND)

    # ---- the reservoir in the north: the farm's heart
    sc.nine(POND, T(30), T(2), T(13), T(6))
    ripples(sc, T(31), T(3), T(10), T(3), 10, seed=11)
    for x, y in [(T(33), T(3)), (T(38), T(5))]:
        sc.ground(LILY, x, y)
    for i, x in enumerate((T(30) - 6, T(31), T(42) + 2, T(40))):
        sc.add(CATTAIL[i % 3], x, T(7) if i < 2 else T(2), depth=T(8))

    # ---- irrigation: main channel east-west, three feeders running south
    channel_h(sc, 0, T(20) + 6, T(TW))
    channel_v(sc, T(18) + 4, T(21), T(27))
    channel_v(sc, T(36), T(8), T(12) + 6)          # reservoir to main channel
    channel_v(sc, T(54) + 4, T(21), T(27))

    # ---- paths: west road in from the village, a spur north to the reservoir, south lane out
    sc.rect(0, T(24), T(72), 32, PATH)
    sc.rect(T(36), T(9), 32, T(11), PATH)
    sc.rect(T(36), T(26), 32, T(22), PATH)
    for x, y, w, h in [(4, 14, 4, 10), (56, 15, 6, 9), (26, 26, 8, 3), (60, 26, 8, 3),
                       (46, 22, 6, 2), (8, 26, 8, 3)]:
        sc.rect(T(x), T(y), T(w), T(h), PATH)
    plank_bridge(sc, T(36) - 4, T(20) + 1, 40, 20)    # spur crosses the main channel
    plank_bridge(sc, T(18) - 4, T(24) + 4, 40, 20)    # road crosses the west feeder
    plank_bridge(sc, T(54) - 4, T(24) + 4, 40, 20)    # road crosses the east feeder

    grains(sc, 9, 260, (0, 0, T(TW), T(TH)), SAND_DARK)
    grains(sc, 10, 110, (0, 0, T(TW), T(TH)), SAND_LIGHT)
    speckle(sc, seed=17, n=330)

    # ---- palm plots between the channels
    rows_north = [(4, 2), (8, 4), (12, 2), (16, 4), (12, 8), (20, 2), (24, 5), (48, 3), (52, 6), (60, 3), (64, 6), (68, 3),
                  (14, 11), (18, 14), (22, 11), (26, 14), (30, 11), (34, 14), (6, 12), (10, 15),
                  (42, 14), (46, 17), (50, 14), (62, 12), (66, 15), (26, 17)]
    for i, (x, y) in enumerate(rows_north):
        sc.add(PALM if i % 3 else PALM_S, T(x) - 24, T(y) - 22)
    rows_south = [(3, 28), (7, 30), (11, 28), (3, 34), (7, 36), (11, 34), (15, 30), (15, 36),
                  (21, 29), (25, 31), (29, 29), (33, 31), (21, 35), (25, 37), (29, 35), (33, 37),
                  (43, 28), (47, 30), (51, 28), (43, 34), (47, 36), (51, 34),
                  (57, 30), (61, 28), (65, 31), (57, 36), (61, 34), (65, 37), (69, 30)]
    for x, y in rows_south:
        sc.add(PALM_S if (x + y) % 3 == 0 else PALM, T(x) - 24, T(y) - 22)
    # tall palms along the north bank and the edges
    palms_row(sc, [-16, 30, 80, 130, 186, 240, 448, 500, 556, 612, 668, 724, 780, 836, 892, 948, 1004, 1060, 1116], -22)
    for x, y in [(-16, 70), (-14, 160), (-18, 250), (-16, 340), (-14, 430), (-18, 520), (-14, 610), (-16, 700)]:
        sc.add(PALM, x, y)
    for x, y in [(1136, 60), (1140, 150), (1134, 240), (1140, 330), (1136, 430), (1140, 520), (1134, 610), (1140, 700)]:
        sc.add(PALM if y % 3 else ACACIA, x, y)
    for x in (24, 120, 260, 420, 640, 820, 1000):
        sc.add(BIG_ROCK, x, T(45))
    sc.add(BIG_ROCK, T(69), T(44)); sc.add(DROCK_S, T(2), T(44))

    # ---- the farmstead, north-west: hut, chicken, pots
    sc.add(DHOUSE['1.3'], T(4), T(3))
    sc.add(CHICKEN, T(11), T(8)); sc.add(CHICKEN2, T(9), T(9))
    for i, (x, y) in enumerate([(T(4), T(9)), (T(5), T(9) + 4), (T(10), T(7))]):
        sc.add([POT, JAR, SACK][i], x, y)

    # ---- the storehouse and the harvest yard, north-east
    sc.add(load(MK / 'house-arch.png'), T(55), T(4))
    for i, n in enumerate((1, 2, 3, 5)):
        sc.add(V[f'crate-fruit-{n}'], T(51) + i * 15, T(12), depth=T(13))
    sc.add(V['crate-fruit-4'], T(52), T(11), depth=T(12))
    sc.add(SACK, T(58), T(12)); sc.add(SACK, T(59) + 8, T(12) + 6)
    sc.add(LADDER, T(54), T(3))
    sc.ground(DRUG[4], T(49), T(14))
    sc.add(V['cart'], T(8), T(22))

    # ---- a fallow plot and the date-drying yard
    sc.rect(T(22), T(38), T(12), T(5), SOIL)
    grains(sc, 12, 30, (T(22), T(38), T(34), T(43)), SOIL_DARK)
    for i, cx in enumerate(range(T(23), T(34), 15)):
        sc.add([WHEAT, CORN, WHEAT, CARROT][i % 4], cx, T(39) + (i % 2) * 14)
    sc.add(SCARECROW, T(31), T(40))
    fence_h(sc, T(22), T(37), 3); fence_v(sc, T(22), T(37) + 11, 1)

    # sheep pen, south-west, and the watchman's tent above it
    sc.add(TENT, T(2), T(31))
    sc.add(CAMPFIRE, T(7), T(35)); sc.ground(MAT, T(10), T(34))
    fence_h(sc, T(2), T(38), 3); fence_h(sc, T(2), T(43) + 4, 3)
    fence_v(sc, T(2), T(38) + 11, 1); fence_v(sc, T(12) - 2, T(38) + 11, 1)
    sc.add(SHEEP, T(4), T(40)); sc.add(flipx(SHEEP), T(7), T(41))
    sc.add(TROUGH, T(9), T(39))

    # shed leaves under the tall palms, tubs by the channels, a bucket by the reservoir
    for x, y in [(T(12) - 20, T(9)), (T(24) - 20, T(6)), (T(52) - 20, T(7)), (T(7) - 20, T(31)), (T(43) - 20, T(29))]:
        sc.ground(FALLEN, x, y)
    sc.add(V['water-tub'], T(24), T(18)); sc.add(V['bucket'], T(34), T(9))
    sc.add(JAR, T(53), T(15)); sc.add(POT, T(64), T(10))

    # flowers and dry grass beside the water
    for i, x in enumerate(range(T(2), T(70), 27)):
        sc.ground([FLOWER, DGRASS, FLOWER2][i % 3], x, T(19) if i % 2 else T(23))

    # ---- people
    put_person(sc, 'omar', 57, 13, 'left', bubble='...')      # the trial: counting the harvest
    put_person(sc, 'bilal', 55, 14, 'right', bubble='?')      # trying to count the crates
    put_person(sc, 'maryam', 20, 4, 'up')                     # holding the ladder for the picker
    put_person(sc, 'tahir', 19, 30, 'right')                  # watching the water come down
    put_person(sc, 'zahra', 47, 32, 'up')                     # picking in the south rows
    put_person(sc, 'nadia', 14, 24, 'right')                  # walking the west road with a basket
    put_person(sc, 'khalid', 40, 25, 'down')
    put_person(sc, 'amal', *amal[:2], amal[2])
    return sc


def render_all():
    build().render('d2-map', scale=2)
    for kind, tw, th, zoom in (('phone', 22, 12, 2), ('laptop', 30, 19, 3), ('monitor', 40, 22, 4)):
        build().shot(f'd2-{kind}', *CENTRE, tw, th, zoom)
    for m in MOMENTS:
        build(amal=m['amal']).shot(f"d2-moment-{m['name']}", m['cx'], m['cy'], 30, 19, 3,
                                   lines=m.get('lines'))


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    render_all()
