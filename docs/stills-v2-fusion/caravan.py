"""District 6: The Caravan Road (tariq al-qafila), 80x40 squares.

One centrepiece: the gate, two tall standing stones where the road leaves the Oasis at the top
right, with the grey stony ground of the next world beyond. The road comes in from the Souk on the
left, runs east across the dunes past the last well, the camel pens and the traders' camp, and
turns north to the gate, where Captain Rashid waits with the caravan lined up behind him. The old
fort sits in the bottom right, its walls broken, with something to find inside.
"""
from pieces import *

KEY = 'caravan'
COLS, ROWS = 80, 40
SPOT = (41, 15)
MOMENTS = [('gate', 60, 8), ('camp', 24, 10), ('fort', 66, 30)]
GX = 944                       # the road's x where it turns north to the gate
RY = 340                       # the road's y


def ground(sc):
    rnd = random.Random(5)
    for _ in range(40):
        w, h = rnd.randrange(60, 130), rnd.randrange(14, 26)
        dune(sc, rnd.randrange(-20, 1280 - w + 20), rnd.randrange(60, 640 - h), w, h)
    sc.rect(0, RY, GX + 64, 64, PATH)
    sc.rect(GX, 0, 64, RY + 64, PATH)
    road_dashes(sc, 0, RY, GX, 64, step=14)
    road_dashes(sc, GX, 0, 64, RY, step=14)
    speckle(sc, seed=101, n=460, dark=0.6)
    for _ in range(30):                                   # ripple lines in the sand
        x, y = rnd.randrange(0, 1260), rnd.randrange(60, 630)
        sc.rect(x, y, 8, 1, SAND_DARK); sc.rect(x + 8, y - 1, 4, 1, SAND_DARK); sc.rect(x - 3, y + 1, 3, 1, SAND_DARK)
    # beyond the gate the ground turns grey and stony: the edge of the next world
    sc.rect(0, 0, 1280, 30, GREY_SAND)
    sc.rect(0, 26, 1280, 6, STONE)
    sc.rect(GX, 0, 64, 32, ROAD)
    for x in (10, 60, 140, 220, 300, 400, 500, 620, 720, 820, 880, 1060, 1120, 1200, 1250):
        sc.add(BIG_ROCK, x, -8 + (x // 7 % 3) * 3)
    sc.add(DEAD_TREE, 340, -14); sc.add(HALF_DEAD, 800, -12); sc.add(DEAD_TREE, 1160, -14); sc.add(DEAD_BUSH, 560, 4); sc.add(DEAD_BUSH, 1230, 8)


def gate(sc):
    sc.add(OBELISK, GX - 40, -14)
    sc.add(OBELISK, GX + 72, -14)
    sc.add(vr('signpost'), GX + 80, 70)
    rock_line(sc, [(GX - 60, 60), (GX - 80, 100), (GX + 90, 130), (GX + 110, 60), (GX - 40, 200), (GX + 90, 240), (GX + 100, 320)], seed=3)
    sc.add(CACTUS, GX - 90, 40); sc.add(CACTUS_B, GX + 100, 160); sc.add(CACTUS_FLOWER, GX + 110, 280)
    # the caravan lined up on the road behind the captain
    sc.add(vr('cart-covered'), GX + 8, 110)
    sc.add(KCAMEL, GX + 12, 170, depth=210)
    sc.add(vr('cart-covered'), GX + 6, 220)
    sc.add(KCAMEL, GX + 12, 280, depth=320)
    sc.add(KCAMEL_WALK, GX + 8, 330, depth=370)
    sc.add(SACK, GX + 66, 200); sc.add(PSACK[2], GX + 68, 216); sc.add(WATER_SACK, GX - 14, 260)
    sc.add(BONES_S, GX + 90, 200); sc.add(DGRASS[1], GX - 40, 250); sc.add(DGRASS[2], GX + 96, 100)
    # east of the gate road: a rocky rise with a dead tree and a vulture's meal
    sc.add(BIG_ROCK, 1150, 120); sc.add(BIG_ROCK, 1210, 160); sc.add(DEAD_TREE, 1180, 60); sc.add(SKULL, 1120, 200)
    rock_line(sc, [(1100, 100), (1240, 220), (1140, 260), (1220, 300)], seed=12)
    sc.add(CACTUS_B, 1200, 240); sc.add(DEAD_BUSH, 1100, 300); sc.add(DGRASS[0], 1250, 130)


def well_station(sc):
    """The last well: a pool of water, palms, rugs for travellers, a low wall."""
    sc.nine(POND, 60, 90, 128, 80)
    ripples(sc, 76, 108, 96, 44, 6, seed=6)
    sc.add(CATTAIL[0], 56, 86, depth=102); sc.add(CATTAIL[2], 184, 160, depth=176); sc.ground(LILY[1], 120, 130)
    sc.add(KWELL, 210, 110); sc.add(vr('bucket'), 244, 140)
    sc.add(PALM, 30, 40); sc.add(PALM, 180, 40); sc.add(KPALM, 230, 170); sc.add(PALM_S, 40, 180); sc.add(ACACIA, 280, 80)
    sc.ground(RUGS[0], 80, 190); sc.ground(RUGS[3], 140, 200); sc.add(JAR, 128, 194); sc.add(GOLD_POTS[0], 192, 204)
    stone_wall_h(sc, 30, 250, 5)
    sc.add(TROUGH, 280, 190); sc.add(KCAMEL_EAT, 310, 140, depth=180); sc.add(CAMEL_REST, 360, 200)
    sc.add(DGRASS[0], 40, 220); sc.add(DGRASS[2], 270, 230)
    flowers(sc, [(20, 230), (260, 50), (310, 240)])
    exit_marks(sc, 10, RY + 32 - 4, vertical=False)
    sc.add(vr('signpost'), 40, 290)
    sc.add(vr('cart'), 330, 260); sc.add(SACK, 380, 280)


def pens(sc):
    """Two camel pens south of the road, and the keepers' shelter."""
    pen(sc, 60, 440, 4, 2)
    sc.add(CAMEL_REST, 76, 460); sc.add(flipx(KCAMEL), 130, 470, depth=510); sc.add(KCAMEL_EAT, 90, 506, depth=540)
    sc.add(TROUGH, 150, 530); sc.add(HAY, 170, 460); sc.add(HAY_LONG, 64, 534)
    pen(sc, 230, 440, 3, 2)
    sc.add(KCAMEL_WALK, 242, 460, depth=500); sc.add(CAMEL_REST, 270, 500); sc.add(TROUGH_V, 302, 460); sc.add(HAY, 250, 530)
    sc.add(WATER_SACK, 350, 460); sc.add(SACK, 354, 500); sc.add(PSACK[0], 366, 508)
    sc.add(TENT_SMALL, 380, 430); sc.add(FIRE_OUT, 400, 540); sc.ground(MAT, 420, 520)
    sc.add(vr('cart'), 20, 560); sc.add(BARREL, 30, 600)
    sc.add(ACACIA, 440, 560); sc.add(CACTUS_FLOWER, 200, 580); sc.add(DEAD_BUSH, 100, 600); sc.add(CACTUS_B, 300, 590)
    rock_line(sc, [(40, 430), (400, 430), (240, 620), (330, 610), (140, 590)], seed=7)
    sc.add(SCARAB, 180, 600); sc.add(DGRASS[1], 300, 560); sc.add(BONES_S, 460, 470)


def camp(sc):
    """The traders' camp north of the road: tents round a fire, rugs, cooking, camels resting."""
    sc.add(TENT, 440, 70); sc.add(TENT_BIG, 640, 40); sc.add(TENT_SMALL, 570, 100); sc.add(TENT, 780, 90)
    sc.add(FIRE, 610, 220); sc.ground(RUGS[2], 550, 210); sc.ground(RUGS[5], 640, 220)
    for x, y in [(570, 250), (650, 256), (610, 266)]:
        sc.ground(LOG_SEAT, x, y)
    sc.add(POT, 590, 206); sc.add(JAR, 670, 210); sc.add(PSACK[4], 654, 204)
    sc.ground(MAT, 460, 170); sc.ground(MAT, 500, 180)
    sc.add(WATER_SACK, 540, 160); sc.add(SACK, 700, 170); sc.add(SACK, 714, 176); sc.add(vr('crate-fruit-4'), 730, 170)
    sc.add(CAMEL_REST, 820, 190); sc.add(flipx(KCAMEL_EAT), 850, 250, depth=290)
    sc.add(vr('cart-covered'), 740, 230)
    sc.add(BARREL, 440, 220); sc.add(BARREL, 456, 226)
    sc.add(HAY, 880, 220); sc.add(TROUGH, 800, 280)
    sc.add(PALM, 400, 50); sc.add(PALM_S, 880, 70); sc.add(DEAD_TREE, 900, 150); sc.add(CACTUS_B, 500, 290)
    rock_line(sc, [(420, 300), (860, 310), (890, 100), (480, 40), (700, 300)], seed=8)
    sc.add(SCARAB, 700, 300); sc.add(BUTTERFLY, 540, 300, depth=999)
    sc.add(DGRASS[2], 430, 170); sc.add(DGRASS[0], 860, 300); sc.add(BONES_S, 400, 250)


def fort(sc):
    """The old fort, bottom right: the keep still standing, its walls broken, a chest inside the yard."""
    ox, oy = 1000, 440
    sc.add(load(MK / 'temple.png'), ox + 60, oy - 40)
    sc.add(cut(TEMPLE_PARTS, 0, 48, 80, 32), ox - 60, oy + 40)
    sc.add(cut(TEMPLE_PARTS, 48, 87, 32, 41), ox - 38, oy + 32, depth=oy + 76)
    sc.add(cut(TEMPLE_PARTS, 1, 84, 14, 43), ox - 72, oy + 32, depth=oy + 78)
    sc.add(cut(TEMPLE_PARTS, 17, 94, 14, 33), ox + 200, oy + 60)
    sc.add(cut(TEMPLE_PARTS, 33, 94, 14, 33), ox + 212, oy + 64)
    sc.add(WALL_V, ox - 80, oy + 90); sc.add(WALL_H, ox - 70, oy + 150); sc.add(WALL_H, ox + 40, oy + 150); sc.add(WALL_V, ox + 220, oy + 100)
    sc.add(CHEST, ox + 10, oy + 110)
    sc.add(TORCH, ox + 30, oy + 60); sc.add(TORCH, ox + 170, oy + 60)
    sc.add(GOLD_POTS[2], ox + 120, oy + 110); sc.add(PSACK[1], ox + 134, oy + 114); sc.add(LADDER, ox + 60, oy + 96, depth=oy + 140)
    sc.add(BONES, ox + 180, oy + 120); sc.add(SKULL, ox - 110, oy + 110); sc.add(BONES_S, ox + 240, oy + 30)
    sc.add(BIG_ROCK, ox - 120, oy + 20); sc.add(BIG_ROCK, ox + 250, oy + 160)
    sc.add(CACTUS, ox - 100, oy + 60); sc.add(CACTUS_B, ox + 250, oy + 100); sc.add(DEAD_BUSH, ox + 120, oy + 180); sc.add(HALF_DEAD, ox + 240, oy - 30)
    rock_line(sc, [(ox - 140, oy + 160), (ox + 270, oy + 60), (ox - 20, oy - 30), (ox + 100, oy + 190)], seed=9)
    sc.add(SCARAB, ox - 60, oy + 190); sc.add(DGRASS[1], ox + 200, oy + 190)
    # between the pens and the fort: open dunes with a lone acacia, bones, cactus and a signpost
    sc.add(ACACIA, 700, 500); sc.add(vr('signpost'), 620, 420); sc.add(BONES_S, 780, 590); sc.add(CACTUS_FLOWER, 860, 540)
    sc.add(DEAD_TREE, 540, 580); sc.add(KPALM, 480, 610); sc.add(PALM_S, 900, 600); sc.add(CACTUS_B, 600, 500); sc.add(CACTUS, 760, 440)
    rock_line(sc, [(500, 460), (660, 610), (860, 460), (580, 540), (820, 620)], seed=10)
    sc.add(SKULL, 720, 600); sc.add(vr('cart'), 800, 460); sc.add(flipx(KCAMEL), 850, 480, depth=520)
    sc.add(DGRASS[0], 560, 620); sc.add(DGRASS[2], 900, 500)
    # a second, smaller camp of nomads south of the road, and a rock field
    sc.add(TENT, 620, 470); sc.add(FIRE, 700, 560); sc.ground(RUGS[1], 640, 560); sc.ground(MAT, 740, 540)
    sc.add(LOG_SEAT, 690, 590); sc.add(POT, 730, 580); sc.add(WATER_SACK, 600, 580)
    sc.add(CAMEL_REST, 560, 520); sc.add(flipx(KCAMEL_WALK), 800, 540, depth=580)
    for x, y in [(880, 440), (910, 430), (940, 450), (900, 470), (870, 480)]:
        sc.add(SMALL_ROCKS[(x // 10) % len(SMALL_ROCKS)], x, y)
    sc.add(BIG_ROCK, 920, 500)


def people(sc):
    cast_people(sc, [
        ('rashid', 61, 4, 'down', '!'),         # holds the trial, in the gate
        ('hassan', 63, 10, 'left'),             # the trader checking his cart
        ('tahir', 56, 13, 'right'),             # loading sacks
        ('abbas', 58, 19, 'up'),                # the merchant walking up to the gate
        ('suhayb', 9, 30, 'right'),             # at the first pen
        ('hamza', 19, 30, 'left'),              # at the second pen
        ('mustafa', 37, 16, 'right', '...'),    # by the fire
        ('noor', 41, 16, 'left'),               # cooking at the fire
        ('zahra', 35, 12, 'down'),              # at the tent door
        ('omar', 45, 13, 'down'),               # a trader by his cart
        ('yusuf', 14, 9, 'left'),               # drawing water at the last well
        ('idris', 6, 12, 'right'),              # resting on the rug by the pool
        ('khalid', 72, 36, 'right', '!'),       # has found the bones
        ('bilal', 61, 32, 'right', '?'),        # peering into the fort
        ('layla', 65, 33, 'down'),              # has spotted the chest
        ('amal', 3, 23, 'right'),               # just in from the Souk
        ('maryam', 48, 26, 'up'),               # on the road east
        ('sara', 51, 30, 'left'),
        ('umm', 42, 35, 'right'),               # at the nomads' fire
        ('nadia', 46, 34, 'left'),               # by the camel and cart
    ])


def build():
    sc = Scene.grid(COLS, ROWS)
    ground(sc)
    gate(sc); well_station(sc); pens(sc); camp(sc); fort(sc)
    border(sc, gaps=[('top', -100, 1300), ('left', 320, 420)], seed=111,
           trees=[PALM, KPALM, DEAD_TREE, ACACIA, PALM_S, HALF_DEAD, CACTUS_B])
    people(sc)
    return sc


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    sc = build()
    render_full(sc, f'{KEY}-map')
    render_sizes(sc, KEY, *SPOT)
    for name, cx, cy in MOMENTS:
        render_moment(sc, f'{KEY}-{name}', cx, cy)
