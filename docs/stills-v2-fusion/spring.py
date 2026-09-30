"""District 3: The Spring (al-'ayn), 64x44 squares.

One centrepiece: a cliff runs along the whole top, two waterfalls drop between three rock pillars
into a wide pool, and stepping stones lead out across the water to the cave mouth in the middle
pillar. West bank: Khadija the healer's hut and herb garden. East bank: the sheep meadow, a camel
drinking, a ladder up to the ledge. The stream leaves the pool southwards, widens into a reed marsh
with a plank walk, and goes on to the Groves. The road in is at the bottom left.
"""
from pieces import *

KEY = 'spring'
COLS, ROWS = 64, 44
SPOT = (32, 10)
MOMENTS = [('stones', 32, 11), ('herbs', 9, 22), ('marsh', 46, 37)]
BEEHIVE = frame(K / 'base/animals/bee/bee-hive.png', 0, 0, 16, 32)
BEE = frame(K / 'base/animals/bee/bee-flying-animation.png', 0, 0, 16, 16)
PX, PY, PW, PH = 400, 40, 224, 176            # the pool
SX = 505                                       # the stream's x


def cliff_and_pool(sc):
    sc.rect(0, 0, 1024, 64, CLIFF_FACE)
    sc.rect(0, 60, 1024, 6, (110, 66, 48, 255))
    rnd = random.Random(4)
    for x in range(-10, 1030, 18):
        if 446 <= x < 538:
            continue
        sc.ground(PILLAR_ROCK, x, -18 + (x // 18 % 2) * 4)
    sc.nine(POND, PX, PY, PW, PH)
    ripples(sc, PX + 24, PY + 70, PW - 48, PH - 100, 22, seed=9)
    sc.ground(waterfall_block(), 464, 0)
    # foam where the falls hit the water
    for x in range(470, 560, 6):
        sc.rect(x, 112 + (x // 6 % 2) * 2, 4, 1, WATER_L)
        sc.rect(x + 2, 118 + (x // 6 % 3), 3, 1, WATER_L)
    # stepping stones from the south bank up to the cave mouth
    for x, y in [(500, 200), (514, 186), (502, 170), (514, 152), (504, 136), (512, 120)]:
        sc.add(stepping_stone(), x, y, depth=y + 2)
    for i, (x, y) in enumerate([(420, 170), (440, 186), (590, 100), (596, 176), (426, 96), (580, 150), (470, 190), (560, 60)]):
        sc.ground(LILY[i % 3], x, y)
    sc.add(DUCK, 440, 130, depth=400); sc.add(DUCK2, 570, 130, depth=400)
    sc.add(WROCK, 416, 66, depth=90); sc.add(WROCK, 600, 190, depth=210); sc.add(WROCK, 470, 150, depth=170)
    # reeds along the shore
    for i, (x, y) in enumerate([(402, 206), (426, 212), (598, 210), (616, 202), (398, 110), (612, 120), (404, 50), (612, 60)]):
        sc.add(CATTAIL[i % 3], x, y, depth=y + 16)
    sc.ground(WGRASS, 460, 214); sc.ground(WGRASS, 560, 212)
    sc.add(FROG, 600, 216, depth=250)
    # the strips of bank beside the pool: rocks, palms, a bench to sit and watch the falls
    rock_line(sc, [(330, 100), (360, 160), (340, 240), (650, 90), (680, 240), (660, 150)], seed=12)
    sc.add(PALM, 320, 200); sc.add(KPALM, 660, 300); sc.add(PALM_S, 340, 320)
    sc.add(vr('bench'), 350, 280); sc.add(vr('bench'), 640, 350)
    flowers(sc, [(330, 140), (380, 300), (660, 60), (690, 320), (700, 380)])
    # the stream south from the pool, and the stone bridge where the bank path crosses it
    channel_v(sc, SX, PY + PH, 704 - PY - PH, 14)
    sc.ground(DBRIDGE_V, SX - 17, 388)


def west_bank(sc):
    """Khadija's hut and herb garden."""
    speckle(sc, seed=41, n=140, area=(0, 66, 320, 460))
    sc.rect(60, 400, 1024 - 120, 20, PATH)                 # the bank path along the south shore
    sc.rect(176, 420, 32, 284, PATH)                        # the road in from the Groves
    for y in range(426, 700, 14):
        sc.rect(190, y, 4, 4, SAND_LIGHT)
    exit_marks(sc, 192, 676)
    sc.add(vr('signpost'), 216, 660)
    sc.add(DHOUSE['2.3'], 40, 90)
    sc.rect(120, 220, 20, 180, PATH)
    # beds of herbs and flowers, a washing pool, jars, a drying table
    farm_plot(sc, 160, 120, 96, 48)
    for x, y in [(168, 112), (200, 116), (232, 112), (176, 136), (212, 138), (240, 134)]:
        sc.add(FERN, x, y, depth=y + 16)
    farm_plot(sc, 160, 190, 96, 48)
    flowers(sc, [(168, 200), (184, 196), (200, 202), (216, 196), (232, 204), (172, 220), (192, 222), (216, 220), (236, 218)])
    sc.nine(POOL, 40, 250, 64, 48)
    sc.add(JAR, 30, 300); sc.add(POT, 46, 304); sc.add(PSACK[3], 62, 302); sc.add(GOLD_POTS[0], 78, 306)
    sc.ground(RUG_G, 150, 300); sc.add(TABLE, 150, 330); sc.add(FERN, 156, 318, depth=360); sc.add(FLOWER, 176, 320, depth=360)
    sc.add(vr('bucket'), 110, 262)
    sc.add(PALM, 240, 300); sc.add(ACACIA, 250, 60); sc.add(KPALM, 20, 340)
    sc.add(BUTTERFLY, 200, 180, depth=999)
    tuft_line(sc, [(20, 130), (30, 220), (120, 380), (280, 380), (290, 230), (300, 120)], seed=3)
    rock_line(sc, [(10, 380), (290, 340), (280, 90)], seed=5)


def east_bank(sc):
    """The sheep meadow, the drinking camel and the ladder up the cliff."""
    speckle(sc, seed=42, n=140, area=(704, 66, 1024, 460))
    grass_patch(sc, 760, 200, 176, 112, seed=3)
    for x, y in [(740, 180), (930, 240), (760, 316), (900, 320)]:
        sc.ground(GRASS_BLOB, x, y)
    sc.add(KSHEEP, 790, 230); sc.add(KSHEEP_DOWN, 850, 260); sc.add(SHEEP, 880, 220); sc.add(KSHEEP, 800, 280)
    sc.add(TROUGH, 900, 280)
    sc.add(KCAMEL, 626, 90, depth=134)                     # drinking at the bank
    sc.add(flipx(KCAMEL_EAT), 628, 170, depth=210)
    rock_line(sc, [(760, 120), (820, 150), (880, 110)], seed=9)
    sc.add(ACACIA, 940, 90); sc.add(PALM, 730, 330); sc.add(KPALM, 980, 330)
    sc.add(LADDER, 990, 40, depth=100)                     # the way up to the ledge
    rock_line(sc, [(740, 160), (960, 170), (980, 390), (720, 380)], seed=6)
    sc.add(BIG_ROCK, 950, 380)
    sc.add(GOOSE, 720, 300)
    flowers(sc, [(740, 200), (960, 240), (980, 300), (760, 380)])
    tuft_line(sc, [(720, 130), (960, 130), (940, 340), (740, 420)], seed=4)


def south(sc):
    """The reed marsh where the stream widens, and the honey corner."""
    speckle(sc, seed=43, n=220, area=(0, 420, 1024, 704))
    # the marsh, with the stream running through it
    sc.nine(POND, 560, 520, 320, 128)
    ripples(sc, 580, 540, 280, 90, 16, seed=11)
    for i, (x, y) in enumerate([(562, 508), (590, 500), (860, 506), (830, 498), (560, 630), (600, 636), (850, 640), (700, 500), (760, 640)]):
        sc.add(CATTAIL[i % 3], x, y, depth=y + 16)
    for i, (x, y) in enumerate([(620, 560), (700, 600), (800, 550), (760, 580)]):
        sc.ground(LILY[i % 3], x, y)
    sc.ground(WGRASS, 660, 640); sc.ground(WGRASS, 820, 636)
    plank_bridge_v(sc, 640, 540, 20, 110); plank_bridge(sc, 640, 592, 180, 20)      # the plank walk
    sc.add(FROG, 690, 620, depth=700); sc.add(FROG, 830, 560, depth=620)
    sc.add(DUCK, 740, 540, depth=700)
    sc.add(vr('bucket'), 620, 500)
    sc.add(PALM, 900, 560); sc.add(ACACIA, 560, 660); sc.add(KPALM, 940, 640)
    # above the marsh, a resting camel and its keeper's things
    sc.add(CAMEL_REST, 900, 440); sc.add(PSACK[0], 950, 460); sc.add(WATER_SACK, 966, 440)
    sc.add(PALM, 600, 430); sc.add(KPALM, 780, 440)
    # west of the road in: a shaded bench under palms where the elders sit
    sc.add(PALM, 60, 440); sc.add(PALM, 110, 460)
    sc.add(vr('bench'), 90, 500); sc.add(JAR, 140, 470)
    # the honey corner, west of the road in
    sc.add(BEEHIVE, 60, 560); sc.add(BEEHIVE, 90, 568)
    sc.add(BEE, 78, 540, depth=999); sc.add(BEE, 110, 552, depth=999)
    flowers(sc, [(40, 600), (60, 610), (90, 606), (120, 600), (140, 620), (30, 640), (70, 650), (110, 660)])
    sc.add(JAR, 130, 560); sc.add(GOLD_POTS[2], 144, 564)
    sc.add(KPALM, 20, 460); sc.add(PALM, 120, 640)
    rock_line(sc, [(30, 660), (150, 520), (300, 500), (400, 640), (460, 460)], seed=7)
    sc.add(BIG_ROCK, 280, 600); sc.add(DEAD_BUSH, 330, 560); sc.add(CACTUS_FLOWER, 420, 560)
    sc.add(ACACIA, 380, 460)
    sc.ground(RUG_B, 300, 500); sc.add(POT, 344, 500)
    stone_wall_h(sc, 230, 470, 4)
    flowers(sc, [(240, 640), (440, 520), (470, 660)])
    tuft_line(sc, [(250, 460), (350, 640), (480, 600), (960, 690), (920, 460), (500, 680)], seed=8)


def people(sc):
    cast_people(sc, [
        ('khadija', 7, 21, 'right', 'talk'),   # holds the trial, in her herb garden
        ('noor', 7, 17, 'down'),                # filling a jar at the small pool
        ('layla', 31, 11, 'up', '!'),           # out on the stepping stones
        ('khalid', 30, 14, 'right'),            # on the bank, watching her
        ('amal', 31, 23, 'up'),                 # on the bank path
        ('idris', 6, 30, 'right'),             # an elder walking the bank
        ('hamza', 52, 17, 'left'),              # with the sheep
        ('maryam', 60, 6, 'up'),                # at the foot of the ladder
        ('sara', 40, 35, 'right', '?'),         # has spotted a frog from the plank walk
        ('abbas', 46, 37, 'left'),              # on the plank walk
        ('yusuf', 5, 36, 'right'),              # at the beehives
        ('tahir', 12, 41, 'up'),
        ('suhayb', 60, 29, 'left'),             # with the resting camel                # coming in from the Groves
        ('nadia', 21, 32, 'down'),              # resting on the rug
    ])


def build():
    sc = Scene.grid(COLS, ROWS)
    cliff_and_pool(sc)
    west_bank(sc); east_bank(sc); south(sc)
    border(sc, gaps=[('top', -100, 1100), ('bottom', 150, 240), ('bottom', 480, 900)], seed=51)
    people(sc)
    return sc


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    sc = build()
    render_full(sc, f'{KEY}-map')
    render_sizes(sc, KEY, *SPOT)
    for name, cx, cy in MOMENTS:
        render_moment(sc, f'{KEY}-{name}', cx, cy)
