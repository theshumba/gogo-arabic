"""District 4: The Souk (as-suq), 80x48 squares.

One centrepiece: a paved plaza with the fountain in the middle and stalls all round it. Three paved
lanes leave it: west to Palm Village (the bakery and the weaver), north to the Scholars' Quarter
(the fruit shop and the cloth merchant under banners and bunting), east through the big arch into
the caravanserai yard (the inn, camels, covered carts) and on to the Caravan Road. The blacksmith
works at the plaza's south-east corner.
"""
from pieces import *

HORSE = frame(K / 'base/animals/horse/horse-01.png', 0, 0, 32, 32)

KEY = 'souk'
COLS, ROWS = 80, 48
SPOT = (39, 24)
MOMENTS = [('fountain', 39, 24), ('bakery', 11, 24), ('yard', 66, 24)]
PLAZA = (400, 260, 480, 300)


def paving(sc):
    x, y, w, h = PLAZA
    sc.tile(PAVE, x, y, w, h)
    sc.tile(PAVE, 0, 380, 400, 64)          # west lane
    sc.tile(PAVE, 600, 0, 64, 260)          # north lane
    sc.tile(PAVE, 880, 380, 400, 64)        # east lane
    # a lighter worn strip down the middle of each lane and around the fountain
    sc.rect(0, 408, 400, 8, SAND_LIGHT); sc.rect(628, 0, 8, 260, SAND_LIGHT); sc.rect(880, 408, 400, 8, SAND_LIGHT)
    speckle(sc, seed=61, n=160, area=(0, 0, 400, 380)); speckle(sc, seed=62, n=120, area=(0, 444, 400, 768))
    speckle(sc, seed=63, n=100, area=(400, 0, 600, 260)); speckle(sc, seed=64, n=100, area=(664, 0, 1280, 380))
    speckle(sc, seed=65, n=160, area=(400, 560, 1280, 768)); speckle(sc, seed=66, n=80, area=(880, 444, 1280, 560))


def plaza(sc):
    x, y, w, h = PLAZA
    sc.add(vr('fountain'), 608, 372)
    # stalls round the fountain, each selling one kind of thing
    sc.add(STALLS['red'], 440, 290); stall_goods(sc, 440, 290, 'jars')
    sc.add(STALLS['green'], 780, 290); stall_goods(sc, 780, 290, 'fruit')
    sc.add(STALLS['orange'], 440, 480); stall_goods(sc, 440, 480, 'pots')
    sc.add(STALLS['blue'], 780, 480); stall_goods(sc, 780, 480, 'sacks')
    sc.add(vr('fruit-stall'), 600, 280)
    sc.add(vr('stall-blue'), 700, 500)
    sc.add(vr('jars'), 520, 520); sc.add(vr('crate-fruit-5'), 560, 526)
    for x2 in (420, 850):
        sc.add(vr('lamp-post'), x2, 270); sc.add(vr('lamp-post'), x2, 500)
    sc.add(vr('potted-palm'), 604, 540); sc.add(vr('potted-palm'), 660, 540)
    sc.add(vr('bench'), 520, 440); sc.add(vr('bench'), 720, 440)
    sc.ground(RUG_R, 650, 300)
    sc.add(CHICKEN, 700, 330)
    # goods laid out on rugs on the paving, a water seller, seats for the storyteller's circle
    sc.ground(RUGS[1], 480, 380); sc.add(GOLD_POTS[0], 486, 384, depth=420); sc.add(GOLD_POTS[2], 500, 388, depth=420); sc.add(JAR, 514, 384, depth=420)
    sc.ground(RUGS[4], 760, 380); sc.add(PSACK[3], 766, 384, depth=420); sc.add(PSACK[1], 780, 388, depth=420); sc.add(POT, 794, 384, depth=420)
    sc.add(WATER_SACK, 560, 300); sc.add(vr('bucket'), 576, 320)
    for x2, y2 in [(620, 470), (640, 480), (660, 470)]:
        sc.ground(LOG_SEAT, x2, y2)
    sc.add(vr('crate-fruit-1'), 520, 296); sc.add(vr('crate-fruit-2'), 536, 300)
    sc.add(vr('potted-palm'), 404, 262); sc.add(vr('potted-palm'), 860, 262)
    sc.add(vr('potted-palm'), 404, 530); sc.add(vr('potted-palm'), 860, 530)
    sc.add(CHICKEN2, 560, 500); sc.add(DUCK2, 640, 350, depth=390)
    sc.add(RUG_STAND, 560, 300); sc.add(vr('crate-fruit-3'), 690, 470); sc.add(vr('crate-fruit-1'), 706, 474); sc.add(PSACK[0], 722, 478)
    sc.add(STALLS['green'], 560, 460); stall_goods(sc, 560, 460, 'bread')
    sc.add(BARREL, 850, 330); sc.add(BARREL, 420, 460); sc.add(vr('jars'), 830, 340)
    sc.ground(RUG_G, 700, 420); sc.add(GOLD_POTS[1], 706, 424, depth=460); sc.add(JAR, 722, 426, depth=460); sc.add(PSACK[4], 738, 424, depth=460)
    sc.add(vr('signboard'), 640, 300)


def west_lane(sc):
    """The bakery on the north side, the weaver on the south side, the way to Palm Village."""
    sc.add(vr('house-b'), 90, 290)
    sc.add(hanging_sign(BREAD), 150, 322, depth=420)
    table_of_bread(sc, 176, 350, 2)
    tannur(sc, 224, 344)
    sc.add(SACK, 100, 366); sc.add(SACK, 114, 370); sc.add(BARREL, 60, 340)
    sc.add(STALLS['red'], 300, 320); stall_goods(sc, 300, 320, 'bread')
    sc.add(DHOUSE['1.2'], 10, 170); sc.add(KPALM, 240, 200); sc.add(PALM, 340, 180)
    sc.add(vr('signboard'), 200, 260)
    # the animal market, north-west: a pen of sheep, a camel for sale, hay and a trough
    pen(sc, 120, 40, 3, 2)
    sc.add(KSHEEP, 136, 60); sc.add(KSHEEP_DOWN, 170, 80); sc.add(SHEEP, 150, 100); sc.add(KSHEEP, 190, 56)
    sc.add(TROUGH, 180, 110); sc.add(HAY, 128, 110); sc.add(HAY_LONG, 230, 36)
    sc.add(KCAMEL_EAT, 260, 90, depth=130); sc.add(HAY, 312, 106)
    sc.add(HORSE, 300, 40, depth=80)
    # the dyers' yard beside it: cloth drying on lines, pots of dye, the well they draw from
    washing_line(sc, 260, 150, 80); washing_line(sc, 360, 140, 60)
    sc.add(KWELL, 400, 80); sc.add(vr('bucket'), 436, 110)
    sc.add(GOLD_POTS[0], 280, 200); sc.add(GOLD_POTS[1], 296, 204); sc.add(POT, 312, 200); sc.add(JAR, 328, 206)
    sc.ground(RUG_B, 250, 220); sc.ground(RUG_R, 300, 226)
    # the weaver: carpets on stands, rugs laid out, a loom-shaped table
    sc.add(vr('house-small'), 160, 460)
    sc.add(RUG_STAND, 100, 470); sc.add(RUG_STAND, 250, 466)
    sc.ground(RUG_B, 40, 470); sc.ground(RUG_G, 300, 470); sc.ground(RUGS[0], 40, 520); sc.ground(RUGS[3], 300, 520)
    sc.add(STALLS['orange'], 330, 450); stall_goods(sc, 330, 450, 'rugs')
    sc.add(TABLE, 120, 560); sc.add(PSACK[3], 128, 552, depth=590); sc.add(PSACK[1], 144, 550, depth=590)
    exit_marks(sc, 12, 412 - 4, vertical=False)
    sc.add(vr('signpost'), 30, 350)
    # behind the shops: date palms, a rubbish corner of crates, a cat-sized gap of flowers
    for x2, y2 in [(20, 600), (330, 600), (60, 100), (40, 30), (380, 20)]:
        sc.add((PALM, KPALM, PALM_S)[x2 % 3], x2, y2)
    # the potters' corner south of the weaver: rows of pots, a kiln, a table of bowls
    drift(sc, 60, 610, 260, 110)
    tannur(sc, 90, 630)
    for i, (x2, y2) in enumerate([(130, 650), (146, 654), (162, 650), (178, 656), (194, 650), (130, 672), (150, 676), (170, 672), (190, 678)]):
        sc.add((POT, JAR, PSACK[1], GOLD_POTS[i % 3], PSACK[3])[i % 5], x2, y2)
    sc.add(TABLE, 230, 640); sc.add(PSACK[4], 236, 632, depth=670); sc.add(PSACK[4], 252, 630, depth=670)
    sc.add(vr('crate-fruit-2'), 280, 670); sc.add(vr('crate-fruit-3'), 296, 674); sc.add(BARREL, 312, 656)
    sc.add(KPALM, 340, 690); sc.add(PALM_S, 20, 690)
    rock_line(sc, [(360, 700), (20, 700), (380, 20)], seed=3)
    flowers(sc, [(30, 460), (370, 500), (10, 250), (200, 700), (380, 640)])
    tuft_line(sc, [(50, 130), (250, 120), (100, 690), (300, 680), (200, 220)], seed=4)


def north_lane(sc):
    """The fruit shop and the cloth merchant, banners across the lane, the way to the Scholars' Quarter."""
    sc.add(vr('fruit-shop'), 480, 60)
    sc.add(vr('shop-2story'), 690, 30)
    sc.add(vr('banner'), 618, 40, depth=300)
    for x2, y2 in [(470, 200), (700, 200)]:
        sc.ground(vr('bunting-1' if x2 < 600 else 'bunting-2'), x2, y2)
    sc.add(vr('crate-fruit-1'), 500, 150); sc.add(vr('crate-fruit-4'), 516, 154); sc.add(vr('crate-fruit-2'), 532, 150)
    sc.ground(RUG_R, 700, 160); sc.ground(RUG_B, 750, 166); sc.add(RUG_STAND, 800, 120)
    sc.add(vr('lamp-post'), 580, 160); sc.add(vr('lamp-post'), 680, 160)
    exit_marks(sc, 632, 6)
    sc.add(vr('signpost'), 672, 24)
    sc.add(PALM, 420, 10); sc.add(ACACIA, 820, 20); sc.add(KPALM, 880, 200); sc.add(PALM, 400, 200)
    sc.add(vr('cart'), 420, 120); sc.add(DUCK, 900, 100)
    flowers(sc, [(430, 230), (860, 240), (440, 60)])
    rock_line(sc, [(560, 220), (880, 60)], seed=5)


def east_yard(sc):
    """Through the big arch: the caravanserai yard, the inn, camels and covered carts, the way to the Caravan Road."""
    sc.add(vr('arch-big'), 880, 360, depth=430)
    drift(sc, 940, 200, 300, 160); drift(sc, 960, 460, 280, 120)
    sc.add(vr('tavern'), 1000, 90)
    sc.add(vr('banner'), 980, 200, depth=320)
    sc.add(TABLE, 1000, 230); sc.add(BREAD, 1004, 222, depth=260); sc.add(PSACK[3], 1020, 220, depth=260)
    sc.add(TABLE, 1130, 230); sc.add(PSACK[4], 1136, 222, depth=260); sc.add(JAR, 1152, 220, depth=260)
    sc.add(vr('bench'), 1060, 250); sc.add(BARREL, 1120, 180); sc.add(BARREL, 1136, 186)
    sc.add(vr('lamp-post'), 960, 240); sc.add(vr('lamp-post'), 1180, 240)
    sc.ground(RUGS[2], 1040, 260)
    # north of the inn: the guests' horses and a stone wall round the back
    pen(sc, 1130, 40, 2, 1); sc.add(HORSE, 1140, 56, depth=100); sc.add(flipx(HORSE), 1170, 62, depth=104); sc.add(HAY, 1150, 84)
    sc.add(DHOUSE['1.1'], 840, 60); sc.add(KWELL, 900, 200); sc.add(vr('bucket'), 936, 230)
    sc.add(PSACK[2], 850, 150); sc.add(JAR, 866, 154)
    sc.add(vr('cart-covered'), 960, 300); sc.add(vr('cart-covered'), 1140, 300)
    sc.add(KCAMEL, 1040, 300, depth=340); sc.add(CAMEL_REST, 1180, 460); sc.add(flipx(KCAMEL), 1200, 320, depth=360)
    sc.add(FIRE, 1100, 340); sc.ground(RUGS[5], 1060, 350); sc.add(LOG_SEAT, 1120, 356)
    sc.add(vr('lamp-post'), 900, 340); sc.add(vr('lamp-post'), 900, 450)
    sc.add(vr('bench'), 940, 450); sc.add(HORSE, 1180, 400, depth=440)
    sc.add(vr('crate-fruit-2'), 960, 470); sc.add(vr('crate-fruit-4'), 976, 474); sc.add(SACK, 992, 478)
    sc.add(GOLD_POTS[0], 1150, 520); sc.add(PSACK[3], 1166, 524); sc.add(JAR, 1182, 520)
    sc.ground(RUGS[3], 1120, 540); sc.add(FIRE_OUT, 1130, 560)
    sc.add(flipx(KCAMEL_WALK), 1000, 470)
    sc.add(TROUGH, 1090, 480); sc.add(HAY, 1130, 490); sc.add(WATER_SACK, 1230, 480)
    for i, x2 in enumerate((1000, 1016, 1032, 1048)):
        sc.add((SACK, PSACK[0], SACK, PSACK[2])[i], x2, 520 + (i % 2) * 6)
    sc.add(vr('crate-fruit-3'), 1070, 524); sc.add(BARREL, 1090, 506)
    sc.add(DHOUSE['4.1'], 1000, 580)                     # the stable behind the yard
    pen(sc, 900, 600, 2, 1); sc.add(flipx(KSHEEP), 910, 620); sc.add(KSHEEP_DOWN, 940, 616); sc.add(TROUGH, 916, 650)
    sc.add(PALM, 1220, 60); sc.add(KPALM, 940, 60); sc.add(ACACIA, 1200, 600); sc.add(PALM, 900, 640)
    exit_marks(sc, 1250, 412 - 4, vertical=False)
    sc.add(vr('signpost'), 1230, 350)
    rock_line(sc, [(900, 560), (1240, 560), (920, 240), (1250, 250)], seed=6)
    flowers(sc, [(910, 300), (1250, 200), (940, 700), (1250, 700)])
    tuft_line(sc, [(920, 140), (1180, 230), (900, 700), (1230, 640), (960, 620)], seed=7)


def smithy(sc):
    """The blacksmith at the plaza's south-east corner."""
    sc.add(DHOUSE['3.2'], 700, 580)
    sc.add(anvil(), 660, 640); sc.add(FIRE, 640, 616); sc.add(BARREL, 620, 660); sc.add(vr('bucket'), 690, 660)
    sc.add(TORCH, 830, 600)
    sc.ground(LOG_SEAT, 660, 690)
    # south of the plaza: the spice sellers' corner with sacks and jars, and shade to sit in
    sc.add(STALLS['green'], 440, 600); stall_goods(sc, 440, 600, 'pots')
    for i, x2 in enumerate((500, 516, 532, 548)):
        sc.add((PSACK[0], PSACK[4], PSACK[2], JAR)[i], x2, 660 + (i % 2) * 5)
    sc.add(GOLD_POTS[0], 566, 662); sc.add(GOLD_POTS[1], 580, 666)
    sc.add(ACACIA, 560, 690); sc.add(PALM, 880, 580); sc.add(KPALM, 420, 700); sc.add(PALM, 900, 720)
    sc.add(vr('bench'), 600, 600); sc.ground(RUG_G, 590, 640)
    sc.add(CHICKEN2, 780, 720)
    rock_line(sc, [(480, 720), (860, 700)], seed=8)
    flowers(sc, [(420, 580), (870, 660), (600, 740)])


def people(sc):
    cast_people(sc, [
        ('hassan', 44, 21, 'left', '!'),       # holds the trial, beside the fruit stall by the fountain
        ('salim', 11, 23, 'down'),              # the baker at his door
        ('nadia', 18, 25, 'left', '?'),         # asking the price of bread
        ('maryam', 10, 30, 'right'),            # the weaver, at her carpets
        ('hind', 30, 39, 'down'),               # the spice seller
        ('zahra', 29, 20, 'down'),              # at the jar stall
        ('jaddah', 33, 30, 'up'),               # by the bench near the fountain
        ('layla', 36, 26, 'up', 'heart'),       # watching the water
        ('abbas', 47, 28, 'left'),              # on the other bench
        ('khalid', 41, 33, 'down'),             # by the little stall
        ('bilal', 32, 9, 'right'),              # under the bunting
        ('aisha', 38, 11, 'down'),              # buying fruit in the north lane
        ('umm', 46, 12, 'left'),                # at the cloth merchant
        ('suhayb', 63, 20, 'down'),             # with the camels in the yard
        ('tahir', 41, 40, 'left'),              # the blacksmith's helper at the anvil
        ('sara', 60, 32, 'up'),                 # watching the camels
        ('amal', 4, 25, 'right'),               # just arrived from the village
        ('omar', 8, 8, 'right'),                # selling a sheep at the animal market
        ('hamza', 20, 6, 'left'),               # holding the horse
        ('noor', 17, 13, 'down'),               # hanging cloth to dry
        ('fatima', 26, 6, 'down'),              # drawing water at the dyers' well
        ('yusuf', 36, 30, 'up'),                # storyteller's circle
        ('idris', 43, 28, 'down'),              # in the plaza, by the bread stall
        ('khadija', 33, 20, 'right'),           # at the fruit stall by the fountain
        ('rashid', 70, 22, 'left'),
        ('mustafa', 66, 14, 'down', '...'),
    ])


def build():
    sc = Scene.grid(COLS, ROWS)
    paving(sc)
    plaza(sc); west_lane(sc); north_lane(sc); east_yard(sc); smithy(sc)
    border(sc, gaps=[('left', 360, 470), ('top', 590, 690), ('right', 360, 470)], seed=71)
    people(sc)
    return sc


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    sc = build()
    render_full(sc, f'{KEY}-map')
    render_sizes(sc, KEY, *SPOT)
    for name, cx, cy in MOMENTS:
        render_moment(sc, f'{KEY}-{name}', cx, cy)
