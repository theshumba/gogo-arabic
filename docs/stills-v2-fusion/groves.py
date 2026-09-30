"""District 2: The Palm Groves (basatin an-nakhil), 80x48 squares.

One idea: water. The stream from the Spring comes in at the top, drops into a holding pool, and a
main channel carries it across the whole district; feeder channels run down between the palm rows.
Left of the road the grove: rows of date palms on damp soil, pickers on ladders, baskets, fallen
leaves. Right of the road the farm: Omar's hut, the storehouse, wheat and corn, the camel pen and
the well. The road runs bottom (from the village) to top (to the Spring), crossing the channel on a
plank bridge where Omar stands.
"""
from pieces import *

KEY = 'groves'
COLS, ROWS = 80, 48
SPOT = (40, 22)
MOMENTS = [('bridge', 40, 20), ('harvest', 63, 10), ('ladder', 17, 9)]
CY = 352                      # the main channel's y
ROAD_X = 624


def grove(sc):
    """The palm rows west of the road, cut into plots by the feeder channels."""
    sc.rect(0, 0, 600, 768, SOIL)
    grains(sc, 21, 500, (0, 0, 600, 768), SOIL_DARK)
    grains(sc, 22, 200, (0, 0, 600, 768), SAND)
    rnd = random.Random(3)
    for _ in range(200):
        sc.ground(TUFTS[rnd.randrange(2)], rnd.randrange(0, 590), rnd.randrange(70, 700))
    for _ in range(40):
        x, y = rnd.randrange(0, 580), rnd.randrange(70, 690)
        sc.rect(x, y, rnd.randrange(3, 7), 1, SOIL_DARK); sc.rect(x + 2, y + 1, 3, 1, SOIL_DARK)
    for _ in range(14):
        sc.ground(DGRASS[rnd.randrange(3)], rnd.randrange(0, 580), rnd.randrange(70, 690))
    # the stream from the Spring: a holding pool at the top, a channel along the top of the grove,
    # feeders down between the rows, and a collecting channel along the bottom
    sc.nine(POOL, 352, 0, 96, 64)
    ripples(sc, 366, 12, 66, 36, 5, seed=2)
    channel_h(sc, 24, 60, 576, 10)
    channel_h(sc, 24, 700, 576, 10)
    for x in (176, 496):
        channel_v(sc, x, 70, CY - 70)
    channel_v(sc, 394, 64, CY - 64, 14)
    for x in (96, 256, 416, 576):
        channel_v(sc, x, CY + 12, 700 - CY - 12)
    sc.add(WROCK, 380, 66, depth=70)
    # plank crossings so every plot can be reached
    for x, y in [(170, 120), (490, 200), (90, 500), (250, 620), (410, 460), (570, 560), (388, 150), (170, 280)]:
        plank_bridge_v(sc, x, y, 22 if x != 388 else 26, 28)
    for x in (40, 300, 540):
        plank_bridge(sc, x, 56, 28, 18)
    # a low stone wall closes the grove along the bottom
    stone_wall_h(sc, 8, 736, 13)
    # the palms: tall rows above the channel, young rows below, none standing in water
    def clear(x, w, cxs):
        return not any(abs(x + w // 2 - cx) < 30 for cx in cxs) and not (ROAD_X - 50 < x < ROAD_X + 40)
    for row, y in enumerate((80, 150, 220, 285)):
        for x in range(4 + (row % 2) * 30, 590, 58):
            if clear(x, 40, (176, 496, 400)):
                sc.add((PALM, KPALM, PALM, KPALM_TALL)[rnd.randrange(4)], x, y + rnd.randrange(-8, 8))
    for row, y in enumerate((396, 470, 545, 620)):
        for x in range(10 + (row % 2) * 30, 590, 56):
            if clear(x, 32, (96, 256, 416, 576)):
                sc.add((PALM_S, PALM_S, KPALM)[rnd.randrange(3)], x, y + rnd.randrange(-8, 8))
    # harvest details: ladders up two palms, baskets, fallen leaves, a cart between the rows
    sc.add(LADDER, 274, 158, depth=200)
    sc.add(PSACK[0], 300, 190); sc.add(PSACK[0], 314, 194); sc.add(vr('crate-fruit-3'), 330, 186)
    sc.add(LADDER, 470, 630, depth=670)
    sc.add(PSACK[0], 500, 666); sc.add(vr('crate-fruit-1'), 440, 680)
    sc.add(vr('cart'), 320, 320)
    sc.ground(RUG_G, 40, 400); sc.add(vr('crate-fruit-2'), 44, 430); sc.add(vr('crate-fruit-4'), 60, 434); sc.add(PSACK[0], 78, 436)
    for x, y in [(40, 110), (540, 290), (30, 560), (330, 680), (560, 660), (200, 90), (120, 330), (460, 540)]:
        sc.ground(LEAVES, x, y)
    for x, y in [(70, 300), (450, 100), (540, 400), (60, 690), (230, 520), (350, 130)]:
        sc.ground(DGRASS[x % 3], x, y)
    sc.add(FROG, 108, 660, depth=700)
    sc.add(BUTTERFLY, 220, 470, depth=999)
    sc.add(CHICKEN, 150, 590); sc.add(CHICKEN2, 180, 610)
    flowers(sc, [(20, 330), (300, 236), (540, 470), (150, 720), (590, 20), (30, 30), (560, 720)])


def road(sc):
    sc.rect(ROAD_X, 0, 32, 768, PATH)
    for y in range(6, 760, 14):
        sc.rect(ROAD_X + 14, y, 4, 4, SAND_LIGHT)
    channel_h(sc, 0, CY, 1280)
    plank_bridge(sc, ROAD_X, CY - 4, 32, 20)
    exit_marks(sc, ROAD_X + 16, 4)
    exit_marks(sc, ROAD_X + 16, 736)
    sc.add(vr('signpost'), ROAD_X + 40, 20)
    sc.add(vr('signpost'), ROAD_X - 20, 728)


def farm(sc):
    """Omar's farm east of the road."""
    speckle(sc, seed=23, n=260, area=(660, 0, 1280, 768))
    # the yard: hut, storehouse, a lane between them
    sc.rect(ROAD_X + 32, 180, 560, 20, PATH)
    sc.rect(1050, 150, 20, 40, PATH)
    sc.add(DHOUSE['1.3'], 700, 60)
    sc.add(HOUSE['arch'], 1000, 40)
    sc.add(PALM, 1150, 30); sc.add(KPALM, 920, 20)
    for i, n in enumerate((1, 2, 3, 4)):
        sc.add(vr(f'crate-fruit-{n}'), 1090 + i * 15, 160, depth=200)
    sc.add(vr('crate-fruit-2'), 1104, 146, depth=199)
    sc.add(SACK, 1170, 170); sc.add(SACK, 1184, 176); sc.add(PSACK[2], 1160, 184)
    sc.add(vr('cart'), 900, 205)
    sc.add(WATER_SACK, 790, 130); sc.add(PSACK[3], 704, 150); sc.add(POT, 718, 152)
    sc.add(CHICKEN, 840, 150); sc.add(CHICKEN2, 866, 168)
    # wheat and corn, a scarecrow, hay
    farm_plot(sc, 700, 230, 144, 96, crop=WHEAT)
    farm_plot(sc, 880, 230, 144, 96, crop=CORN)
    sc.add(SCARECROW, 1060, 250)
    sc.add(HAY_LONG, 1050, 300); sc.add(HAY, 1090, 296); sc.add(HAY, 1074, 314)
    sc.add(vr('bucket'), 858, 320)
    # below the channel: the camel pen, the farm well, dates drying on mats
    pen(sc, 700, 420, 3, 2)
    sc.add(KCAMEL_EAT, 712, 444); sc.add(TROUGH, 760, 434); sc.add(HAY, 780, 470)
    sc.add(KWELL, 900, 420); sc.add(vr('bucket'), 936, 452)
    drift(sc, 990, 410, 200, 90)
    for x, y in [(1000, 430), (1050, 440), (1100, 430)]:
        sc.ground(MAT, x, y)
        for dx, dy in [(6, 4), (12, 8), (20, 3), (26, 9), (14, 12)]:
            sc.rect(x + dx, y + dy, 3, 2, (110, 52, 34, 255))
    sc.add(vr('crate-fruit-4'), 1150, 450); sc.add(SACK, 1170, 460)
    # the resting corner at the bottom right: shade, a rug, a fire that has gone out
    sc.add(ACACIA, 1080, 560); sc.add(PALM, 1180, 600)
    sc.ground(RUG_R, 1000, 620); sc.add(FIRE_OUT, 1060, 640); sc.add(JAR, 1050, 610)
    sc.add(LOG_SEAT, 980, 660)
    rock_line(sc, [(720, 560), (760, 700), (1220, 700), (860, 740), (700, 640)], seed=7)
    sc.add(DEAD_BUSH, 800, 690); sc.add(CACTUS_B, 880, 660); sc.add(ACACIA, 700, 640)
    sc.add(KCAMEL_WALK, 660, 560, depth=600); sc.add(CACTUS_FLOWER, 1240, 620)
    # a second plot of carrots, a sheep pen and a sorting table fill the yard below the pen
    farm_plot(sc, 700, 530, 144, 80, crop=CARROT)
    pen(sc, 880, 560, 2, 1)
    sc.add(KSHEEP, 892, 576); sc.add(KSHEEP_DOWN, 920, 584); sc.add(HAY, 900, 600)
    sc.add(TABLE, 1000, 500); sc.add(DATES, 1004, 492, depth=530); sc.add(DATES, 1018, 490, depth=530)
    sc.add(vr('crate-fruit-3'), 1040, 512)
    sc.add(DGRASS[0], 960, 700); sc.add(DGRASS[2], 990, 690)
    flowers(sc, [(690, 380), (1240, 380), (1210, 480), (700, 720), (1140, 520)])
    tuft_line(sc, [(680, 40), (1230, 120), (960, 380), (1230, 560), (900, 600), (1240, 740)], seed=8)


def people(sc):
    cast_people(sc, [
        ('omar', 40, 20, 'down', '!'),         # holds the trial, on the bridge
        ('bilal', 66, 12, 'up', '?'),          # trying to count the crates
        ('zahra', 61, 12, 'left'),            # come to buy dates
        ('maryam', 16, 11, 'up'),              # holding the ladder for the picker
        ('tahir', 28, 43, 'up'),               # at the foot of the second ladder
        ('hamza', 47, 29, 'left'),             # feeding the camel
        ('noor', 55, 28, 'right'),             # drawing water at the well
        ('sara', 61, 30, 'down'),              # turning the drying dates
        ('mustafa', 64, 40, 'right', '...'),   # resting on the rug in the shade
        ('khalid', 8, 42, 'right', '!'),       # has found the frog
        ('amal', 40, 45, 'up'),                # just in from the village
        ('jaddah', 44, 9, 'down'),             # at the hut door
        ('yusuf', 6, 8, 'left'),
        ('hind', 4, 27, 'down'),               # sorting dates on the rug               # gathering fallen leaves
    ])


def build():
    sc = Scene.grid(COLS, ROWS)
    grove(sc)
    road(sc)
    farm(sc)
    border(sc, gaps=[('top', 340, 460), ('top', 590, 690), ('bottom', 0, 690)], seed=31, rocks=False)
    people(sc)
    return sc


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    sc = build()
    render_full(sc, f'{KEY}-map')
    render_sizes(sc, KEY, *SPOT)
    for name, cx, cy in MOMENTS:
        render_moment(sc, f'{KEY}-{name}', cx, cy)
