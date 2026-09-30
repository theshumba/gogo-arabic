"""District 1: Palm Village (qaryat an-nakhil), 64x40 squares.

The approved opening screen sits in the middle as a fenced pocket (20x12): two homes, a stall, the
well and the pond, with Shaykh Tariq in the one gap north. Around it the rest of the village: the
neighbours' lane to the north-west, the big pond with its jetty to the north-east, the elders' house
and the sheep fold to the west, the date-drying yard to the east, reed water along the south.
"""
from pieces import *

KEY = 'village'
COLS, ROWS = 64, 40
OX, OY = 352, 352            # where the approved 320x192 pocket sits
SPOT = (32, 27)              # the well plaza, the first thing a new player sees
MOMENTS = [('gap', 31, 21), ('pond', 49, 12), ('lane', 13, 13)]


def pocket(sc):
    """The approved first screen, moved to (OX, OY) unchanged."""
    sc.rect(OX + 144, OY + 0, 32, 140, PATH)
    sc.rect(OX + 40, OY + 124, 216, 20, PATH)
    sc.rect(OX + 52, OY + 108, 16, 18, PATH)
    sc.rect(OX + 236, OY + 116, 16, 10, PATH)
    speckle(sc, seed=7, n=60, area=(OX, OY, OX + 320, OY + 192))
    for x in [-14, 16, 46, 80, 108]:
        sc.add(PALM, OX + x, OY - 22)
    for x in [184, 212, 244, 276, 300]:
        sc.add(PALM, OX + x, OY - 22)
    sc.add(PALM, OX - 20, OY + 40); sc.add(PALM, OX - 18, OY + 70); sc.add(PALM_S, OX - 8, OY + 140)
    sc.add(PALM, OX + 292, OY + 44); sc.add(ACACIA, OX + 262, OY + 150)
    sc.nine(POND, OX + 176, OY + 152, 96, 48)
    sc.add(PALM_S, OX + 140, OY + 146); sc.add(PALM_S, OX + 272, OY + 130)
    for x, y in [(10, 170), (112, 172)]:
        sc.add(BIG_ROCK, OX + x, OY + y)
    sc.add(HOUSE['blue'], OX + 24, OY + 30)
    sc.add(HOUSE['tall'], OX + 206, OY - 8)
    sc.add(STALLS['orange'], OX + 88, OY + 70)
    sc.add(WELL, OX + 172, OY + 76)
    sc.add(vr('signpost'), OX + 180, OY + 26)
    for i, (x, y) in enumerate([(106, 112), (112, 112), (122, 114)]):
        sc.add([POT, JAR, SACK][i], OX + x, OY + y)
    flowers(sc, [(OX + 78, OY + 152), (OX + 86, OY + 156), (OX + 232, OY + 108)])
    sc.ground(LILY[0], OX + 200, OY + 168); sc.ground(LILY[2], OX + 240, OY + 176)
    sc.add(DUCK, OX + 214, OY + 166, depth=OY + 200)
    sc.add(CHICKEN, OX + 40, OY + 112); sc.add(CHICKEN2, OX + 60, OY + 148)


def north(sc):
    """The road north out of the pocket, the neighbours' lane on its left, the big pond on its right."""
    # the road: from Tariq's gap up to the district exit at the top edge
    sc.rect(496, 0, 32, 352, PATH)
    for y in range(8, 340, 14):
        sc.rect(510, y, 4, 4, SAND_LIGHT)
    exit_marks(sc, 496 + 16 - 16, 6)
    sc.add(vr('signpost'), 536, 28)
    # the lane west of the road, with three neighbours' houses facing it
    sc.rect(96, 200, 400, 24, PATH)
    sc.rect(150, 224, 20, 60, PATH); sc.rect(300, 224, 20, 60, PATH)
    speckle(sc, seed=11, n=70, area=(60, 60, 496, 350))
    sc.add(DHOUSE['1.2'], 96, 96)
    sc.add(DHOUSE['2.1'], 200, 60)
    sc.add(DHOUSE['1.4'], 330, 104)
    sc.add(ACACIA, 410, 110); sc.add(vr('bench'), 424, 176)
    sc.add(WATER_SACK, 186, 168); sc.add(BARREL, 296, 176)
    sc.add(PSACK[0], 120, 180); sc.add(PSACK[2], 134, 184)
    washing_line(sc, 232, 192, 60)
    sc.add(CHICKEN2, 260, 236); sc.add(CHICKEN, 284, 252); sc.add(CHICKEN, 240, 262)
    tuft_line(sc, [(110, 240), (170, 300), (350, 250), (400, 300), (450, 240), (80, 290)], seed=3)
    flowers(sc, [(112, 236), (444, 200), (470, 300), (200, 300)])
    # the small grove behind the lane: young palms on damp soil, hay ready for the animals
    sc.rect(64, 250, 160, 90, SOIL)
    grains(sc, 4, 30, (64, 250, 224, 340), SOIL_DARK)
    for x, y in [(70, 246), (118, 240), (166, 246), (94, 286), (142, 290), (190, 286)]:
        sc.add(PALM_S, x, y)
    sc.add(HAY_LONG, 74, 324); sc.add(HAY, 110, 322)
    # the big pond, east of the road: reeds, lilies, ducks, a jetty and a boat
    sc.nine(POND, 592, 64, 240, 144)
    ripples(sc, 620, 90, 180, 90, 14, seed=8)
    for i, (x, y) in enumerate([(600, 190), (624, 198), (800, 194), (824, 186), (598, 66), (820, 70)]):
        sc.add(CATTAIL[i % 3], x, y, depth=y + 16)
    for i, (x, y) in enumerate([(640, 100), (700, 150), (760, 96), (720, 110)]):
        sc.ground(LILY[i % 3], x, y)
    sc.ground(WGRASS, 660, 196); sc.ground(WGRASS, 780, 196)
    sc.add(DUCK, 690, 120, depth=300); sc.add(DUCK2, 740, 160, depth=300)
    sc.add(vr('jetty'), 560, 120)
    sc.add(BOAT, 600, 150, depth=300)
    sc.add(FROG, 830, 200)
    speckle(sc, seed=12, n=60, area=(528, 0, 1024, 350))
    # the vegetable garden between the pond and the pocket: carrots in rows and a scarecrow
    farm_plot(sc, 560, 240, 144, 64, crop=CARROT)
    sc.add(SCARECROW, 712, 236)
    sc.add(vr('bucket'), 548, 296); sc.add(POT, 552, 246)
    # the acacia corner beyond the pond, with a goose that has wandered off
    sc.add(ACACIA, 860, 100); sc.add(KPALM, 900, 180)
    sc.add(GOOSE, 880, 236)
    # the family date garden: young palms in rows on damp soil, a ladder against one
    sc.rect(820, 250, 176, 96, SOIL)
    grains(sc, 5, 40, (820, 250, 996, 346), SOIL_DARK)
    for x, y in [(826, 246), (874, 240), (922, 246), (850, 290), (898, 296), (946, 290), (970, 244)]:
        sc.add(PALM_S, x, y)
    sc.add(LADDER, 884, 258, depth=330)
    sc.add(vr('crate-fruit-2'), 830, 330); sc.add(SACK, 846, 334)
    flowers(sc, [(760, 320), (800, 240), (1000, 220)])
    # a shaded resting spot between the garden and the east road
    sc.add(PALM, 600, 330); sc.add(PALM, 640, 350)
    sc.ground(RUG_B, 690, 372); sc.add(GOLD_POTS[2], 740, 370); sc.add(JAR, 730, 380)


def west(sc):
    """The village oven, the elders' house with its rug and jars, and the sheep fold."""
    speckle(sc, seed=13, n=90, area=(0, 350, 352, 640))
    # the shared bread oven between the lane and the grove, with a table of loaves cooling
    drift(sc, 250, 250, 120, 70)
    tannur(sc, 300, 262)
    table_of_bread(sc, 330, 286, 2)
    sc.add(SACK, 284, 290); sc.add(PSACK[4], 262, 300)
    sc.add(FIRE_OUT, 270, 276)
    # the elders' house and a lane into the home side of the pocket
    sc.rect(60, 476, 332, 20, PATH)
    sc.add(HOUSE['arch'], 60, 352)
    sc.ground(RUG_G, 210, 446); sc.add(JAR, 262, 444); sc.add(GOLD_POTS[1], 276, 448); sc.add(POT, 250, 436)
    sc.add(KPALM, 200, 396)
    # the sheep fold
    pen(sc, 40, 520, 3, 2)
    sc.add(KSHEEP, 56, 540); sc.add(KSHEEP_DOWN, 110, 548); sc.add(SHEEP, 76, 556)
    sc.add(TROUGH, 100, 530); sc.add(HAY, 132, 584)
    sc.add(DGRASS[0], 60, 596); sc.add(DGRASS[1], 120, 540)
    # a dry corner: rocks, a dead bush, a butterfly
    rock_line(sc, [(200, 520), (230, 526), (300, 600), (170, 600)], seed=4)
    sc.add(DEAD_BUSH, 250, 590); sc.add(CACTUS_FLOWER, 290, 520)
    sc.add(BUTTERFLY, 216, 500, depth=999)
    flowers(sc, [(180, 596), (208, 610), (330, 520), (30, 380), (44, 470)])
    tuft_line(sc, [(30, 600), (150, 500), (330, 560), (260, 560), (20, 420), (300, 340), (400, 350), (470, 400), (420, 430)], seed=9)
    rock_line(sc, [(392, 372), (460, 356), (440, 420)], seed=6)
    flowers(sc, [(410, 392), (486, 372)])
    sc.add(CHICKEN2, 470, 404)


def east(sc):
    """The road east to the Souk and the date-drying yard beside it."""
    speckle(sc, seed=14, n=80, area=(672, 350, 1024, 640))
    sc.rect(672, 468, 352, 20, PATH)           # continues the pocket's east path to the map edge
    exit_marks(sc, 1000, 470 - 4, vertical=False)
    sc.add(vr('signpost'), 960, 430)
    # the yard: mats of dates drying in the sun, sacks, a cart and a trader's camel
    drift(sc, 700, 500, 200, 100)
    for i, (x, y) in enumerate([(704, 520), (752, 528), (800, 520)]):
        sc.ground(MAT, x, y)
        for dx, dy in [(6, 4), (12, 8), (20, 3), (26, 9), (14, 12)]:
            sc.rect(x + dx, y + dy, 3, 2, (110, 52, 34, 255))
    sc.add(vr('crate-fruit-1'), 860, 512); sc.add(vr('crate-fruit-4'), 876, 516)
    sc.add(SACK, 900, 530); sc.add(SACK, 892, 542)
    sc.add(vr('cart'), 720, 570)
    sc.add(CAMEL_REST, 800, 580)
    sc.add(KPALM, 940, 520); sc.add(PALM, 960, 380)
    # a small shaded corner north of the road, for people waiting for the market
    sc.add(ACACIA, 780, 380); sc.add(vr('bench'), 790, 430)
    sc.add(LOG_SEAT, 770, 440)
    flowers(sc, [(700, 410), (860, 440), (930, 600)])
    tuft_line(sc, [(690, 600), (960, 560), (880, 620), (700, 440)], seed=15)


def south(sc):
    """Reed water along the bottom: the pond's far shore, no way out this way."""
    sc.nine(POND, 300, 576, 300, 64)
    ripples(sc, 330, 596, 240, 30, 8, seed=16)
    for i, (x, y) in enumerate([(300, 560), (340, 566), (560, 562), (592, 568)]):
        sc.add(CATTAIL[i % 3], x, y, depth=y + 16)
    sc.ground(LILY[1], 400, 600); sc.ground(LILY[0], 520, 610)
    sc.add(BIG_ROCK, 260, 600); sc.add(BIG_ROCK, 620, 604)
    speckle(sc, seed=17, n=30, area=(352, 544, 672, 576))


def people(sc):
    cast_people(sc, [
        ('tariq', 31, 24, 'down', '...'),      # holds the trial, stands in the gap north
        ('fatima', 30, 29, 'down'),
        ('hassan', 35, 30, 'left', '!'),
        ('amal', 26, 29, 'right'),
        ('umm', 27, 27, 'down'),               # at the home door
        ('jaddah', 27, 11, 'right'),           # on the bench under the pergola
        ('maryam', 15, 12, 'down'),            # at her door in the lane
        ('bilal', 17, 15, 'right', '!'),       # chasing the chickens
        ('layla', 37, 8, 'up', 'heart'),       # watching the ducks from the jetty
        ('khalid', 35, 9, 'right'),            # on the jetty with a line in the water
        ('noor', 37, 18, 'down'),              # in the carrot garden
        ('sara', 45, 30, 'left', '?'),         # by the drying mats, asking what they are
        ('suhayb', 49, 36, 'up'),              # with the resting camel
        ('abbas', 49, 26, 'down'),             # waiting on the bench for the market
        ('nadia', 12, 28, 'right'),            # on the rug outside the elders' house
        ('tahir', 4, 34, 'right'),             # with the sheep
        ('hind', 17, 18, 'right'),             # baking at the village oven
        ('aisha', 24, 19, 'left'),             # waiting for the bread
        ('yusuf', 42, 24, 'down'),             # resting on the rug under the palms
    ])


def build():
    sc = Scene.grid(COLS, ROWS)
    speckle(sc, seed=1, n=320, dark=0.5)
    pocket(sc)
    north(sc); west(sc); east(sc); south(sc)
    border(sc, gaps=[('top', 470, 560), ('right', 440, 520), ('bottom', 270, 640)], seed=21)
    people(sc)
    return sc


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    sc = build()
    render_full(sc, f'{KEY}-map')
    render_sizes(sc, KEY, *SPOT)
    for name, cx, cy in MOMENTS:
        render_moment(sc, f'{KEY}-{name}', cx, cy)
