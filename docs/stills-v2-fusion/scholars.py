"""District 5: The Scholars' Quarter (hayy al-'ulama'), 64x44 squares.

One centrepiece: the mosque and its minaret at the top, framing a paved courtyard with a fountain in
the middle, washing basins along the wall and lamps at the corners. West: the kuttab (letters
school) and its garden, where the children sit at low desks under the trees. East: Ibrahim's
library with its book cart, and the scholar's house. South: a quiet garden with a reflecting pool on
the way to the Souk. East road to the Caravan Road.
"""
from pieces import *

KEY = 'scholars'
COLS, ROWS = 64, 44
SPOT = (31, 17)
MOMENTS = [('courtyard', 31, 15), ('library', 51, 12), ('school', 11, 19)]
CX, CY0, CW, CH = 352, 176, 320, 192          # the courtyard


def low_desk():
    im = Image.new('RGBA', (24, 10))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 23, 5], fill=(150, 96, 64, 255), outline=INK)
    d.line([(2, 6), (2, 9)], fill=INK); d.line([(21, 6), (21, 9)], fill=INK)
    return im


def lawh():
    im = Image.new('RGBA', (10, 14))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 2, 9, 13], fill=(214, 170, 110, 255), outline=INK)
    d.rectangle([3, 0, 6, 2], fill=(214, 170, 110, 255), outline=INK)
    for y in (5, 8, 11):
        d.line([(2, y), (7, y)], fill=(60, 40, 30, 255))
    return im


def courtyard(sc):
    sc.tile(PAVE, CX, CY0, CW, CH)
    sc.tile(PAVE, 496, CY0 + CH, 32, 704 - CY0 - CH)         # the paved way south to the Souk
    sc.tile(PAVE, CX + CW, 296, 1024 - CX - CW, 32)           # and east to the Caravan Road
    sc.rect(CX + 6, CY0 + 6, CW - 12, 2, SAND_LIGHT); sc.rect(CX + 6, CY0 + 6, 2, CH - 12, SAND_LIGHT)
    sc.rect(CX + CW - 8, CY0 + 6, 2, CH - 12, SAND_LIGHT); sc.rect(CX + 6, CY0 + CH - 8, CW - 12, 2, SAND_LIGHT)
    # the mosque between two minarets, and a row of pillars along the courtyard's top edge
    sc.add(vr('minaret'), 436, 56)
    sc.add(vr('mosque'), 472, 56)
    sc.add(vr('minaret'), 556, 56)
    for x in (CX + 8, CX + 56, CX + CW - 24, CX + CW - 72):
        sc.add(vr('pillar'), x, CY0 - 16)
    sc.add(load(MK / 'fountain.png'), 496, 256)
    for i in range(3):
        sc.add(vr('water-tub'), 590 + i * 22, CY0 + 6)
    for x, y in [(CX + 4, CY0 + 30), (CX + CW - 20, CY0 + 30), (CX + 4, CY0 + CH - 40), (CX + CW - 20, CY0 + CH - 40)]:
        sc.add(vr('lamp-post'), x, y)
    for x, y in [(CX + 28, CY0 + 28), (CX + CW - 46, CY0 + 28), (CX + 28, CY0 + CH - 46), (CX + CW - 46, CY0 + CH - 46)]:
        sc.add(vr('potted-palm'), x, y)
    sc.add(vr('bench'), 400, 300); sc.add(vr('bench'), 590, 300)
    sc.ground(RUGS[2], 560, 210); sc.add(OPEN_BOOK, 566, 206, depth=250)
    sc.ground(RUG_G, 400, 214); sc.add(OPEN_BOOK, 408, 210, depth=250); sc.add(JAR, 430, 212, depth=250)
    sc.ground(RUGS[4], 420, 330); sc.add(OPEN_BOOK, 426, 326, depth=370)
    sc.ground(RUG_B, 590, 330); sc.add(OPEN_BOOK, 598, 326, depth=370)
    sc.add(vr('signboard'), 372, 130)
    exit_marks(sc, 512, 676); sc.add(vr('signpost'), 540, 660)
    exit_marks(sc, 1000, 312 - 4, vertical=False); sc.add(vr('signpost'), 960, 260)
    # the mosque's own garden either side of it: hedges, flowers, a few palms, a low wall
    hedge_run(sc, 300, 60, 4); hedge_run(sc, 616, 60, 4)
    flowers(sc, [(310, 90), (340, 100), (370, 90), (400, 110), (630, 90), (660, 100), (690, 90), (720, 110), (330, 140), (700, 140)])
    sc.add(PALM_S, 380, 90); sc.add(PALM_S, 640, 92)
    sc.add(KPALM, 300, 120); sc.add(KPALM, 720, 120)
    speckle(sc, seed=81, n=380, dark=0.5)


def school(sc):
    """The kuttab and its garden, west of the courtyard."""
    sc.add(vr('house-2story-a'), 110, 100)
    sc.rect(186, 210, 134, 20, PATH)
    grass_patch(sc, 60, 250, 230, 130, seed=4)
    hedge_run(sc, 50, 236, 8)
    hedge_run(sc, 44, 250, 10, vertical=True)
    sc.add(ACACIA, 200, 240); sc.add(PALM, 60, 330)
    # low desks in two rows with slates, the teacher's stool, a bench for waiting parents
    for i, (col, row) in enumerate([(c, r) for r in range(2) for c in range(3)]):
        x, y = 100 + col * 44, 290 + row * 40
        sc.ground(RUG_G, x - 12, y + 2)
        sc.add(low_desk(), x, y + 4, depth=y + 10)
        sc.add(lawh(), x + 7, y - 6, depth=y + 11)
    sc.add(vr('bench'), 240, 340)
    sc.add(LOG_SEAT, 130, 262)
    sc.add(vr('signboard'), 200, 170)
    # behind the school: the teacher's small house, a well, chickens
    sc.add(DHOUSE['1.4'], 40, 400)
    sc.add(KWELL, 160, 420); sc.add(vr('bucket'), 196, 452)
    sc.add(CHICKEN, 100, 500); sc.add(CHICKEN2, 130, 520)
    sc.add(PALM, 20, 40); sc.add(KPALM, 240, 40); sc.add(PALM_S, 300, 90); sc.add(ACACIA, 40, 560)
    sc.add(KPALM, 260, 470); sc.add(PALM, 220, 560)
    rock_line(sc, [(30, 620), (150, 600), (280, 640), (300, 20)], seed=3)
    flowers(sc, [(70, 390), (250, 400), (30, 640), (120, 650), (200, 620), (280, 520), (60, 60)])
    tuft_line(sc, [(20, 200), (300, 440), (170, 560), (260, 600), (10, 500)], seed=5)


def library(sc):
    """Ibrahim's library and the scholar's house, east of the courtyard."""
    sc.add(vr('big-house'), 760, 120)
    sc.rect(672, 230, 100, 20, PATH); sc.rect(800, 216, 20, 24, PATH)
    sc.add(vr('cart'), 830, 226); sc.add(OPEN_BOOK, 838, 212, depth=270); sc.add(OPEN_BOOK, 854, 216, depth=270)
    sc.add(vr('signboard'), 740, 200)
    sc.add(vr('lamp-post'), 730, 250); sc.add(vr('lamp-post'), 900, 250)
    # a reading corner under the palms: rugs, books, jars of ink
    sc.add(PALM, 900, 130); sc.add(KPALM, 960, 210); sc.add(PALM, 780, 40); sc.add(ACACIA, 880, 40)
    sc.ground(RUGS[1], 880, 260); sc.add(OPEN_BOOK, 886, 254, depth=300); sc.add(JAR, 910, 256, depth=300)
    sc.ground(RUG_B, 940, 268); sc.add(OPEN_BOOK, 950, 262, depth=310)
    sc.add(TABLE, 700, 260); sc.add(OPEN_BOOK, 706, 252, depth=300); sc.add(PSACK[3], 722, 250, depth=300)
    stone_wall_h(sc, 760, 70, 2); sc.add(KWELL, 980, 60); sc.add(vr('bucket'), 1000, 100)
    # the scholar's house south of the east road, with a walled garden
    sc.add(vr('house-2story-b'), 800, 380)
    stone_wall_h(sc, 740, 520, 5); sc.add(WALL_V, 740, 460)
    sc.ground(RUG_R, 760, 480); sc.add(GOLD_POTS[2], 806, 480)
    sc.add(vr('potted-palm'), 880, 500); sc.add(vr('potted-palm'), 900, 510)
    sc.add(ACACIA, 940, 400); sc.add(PALM, 960, 560); sc.add(KPALM, 760, 600)
    sc.add(vr('bench'), 860, 560)
    rock_line(sc, [(720, 650), (980, 660), (990, 100), (720, 60)], seed=6)
    flowers(sc, [(730, 340), (990, 360), (740, 700), (900, 660), (950, 460), (740, 270)])
    tuft_line(sc, [(720, 120), (990, 240), (900, 700), (740, 440), (980, 600)], seed=7)
    sc.add(DUCK, 700, 330, depth=380)


def south_garden(sc):
    """The quiet garden either side of the paved way south: a reflecting pool, flowers, shade."""
    sc.nine(POOL, 336, 430, 128, 96)
    ripples(sc, 356, 456, 90, 50, 8, seed=4)
    sc.ground(LILY[0], 360, 470); sc.ground(LILY[2], 420, 490)
    for i, (x, y) in enumerate([(330, 424), (452, 428), (334, 516), (446, 520)]):
        sc.add(CATTAIL[i % 3], x, y, depth=y + 16)
    sc.add(DUCK2, 396, 476, depth=530)
    sc.add(vr('bench'), 384, 550)
    sc.add(ACACIA, 560, 440); sc.add(PALM, 600, 520); sc.add(KPALM, 340, 580)
    sc.add(vr('bench'), 560, 520); sc.ground(RUG_G, 580, 560); sc.add(OPEN_BOOK, 586, 556, depth=600)
    hedge_run(sc, 540, 610, 4)
    flowers(sc, [(350, 620), (380, 640), (410, 620), (440, 640), (470, 620), (560, 660), (600, 680), (640, 660), (340, 660)])
    stone_wall_h(sc, 330, 690, 3); stone_wall_h(sc, 560, 690, 3)
    sc.add(BUTTERFLY, 420, 600, depth=999); sc.add(BUTTERFLY, 600, 640, depth=999)
    # the calligrapher's workshop, south-east: a table of pens and ink, books drying on a rug
    sc.add(DHOUSE['1.1'], 880, 590)
    sc.add(TABLE, 820, 620); sc.add(OPEN_BOOK, 826, 612, depth=660); sc.add(GOLD_POTS[1], 842, 610, depth=660)
    sc.ground(RUGS[0], 760, 640); sc.add(OPEN_BOOK, 766, 636, depth=680); sc.add(OPEN_BOOK, 782, 640, depth=680); sc.add(JAR, 798, 636, depth=680)
    # the students' house, south-west, with a shaded yard
    sc.add(DHOUSE['2.1'], 200, 520)
    sc.ground(RUG_R, 100, 590); sc.add(PSACK[3], 140, 586); sc.add(TABLE, 60, 600); sc.add(OPEN_BOOK, 66, 592, depth=640)
    sc.add(PALM, 160, 640); sc.add(KPALM, 300, 600)
    rock_line(sc, [(600, 600), (330, 420), (680, 560)], seed=8)
    # flower beds either side of the way south, and palms to shade the pool
    farm_plot(sc, 560, 400, 96, 32); flowers(sc, [(566, 404), (582, 408), (598, 404), (614, 408), (630, 404), (646, 408)])
    farm_plot(sc, 560, 460, 96, 32); flowers(sc, [(566, 464), (582, 468), (598, 464), (614, 468), (630, 464), (646, 468)])
    sc.add(PALM, 300, 400); sc.add(KPALM, 470, 400); sc.add(PALM_S, 300, 470)
    sc.add(ACACIA, 700, 380); sc.add(vr('bench'), 690, 450); sc.add(LOG_SEAT, 730, 470)
    sc.add(KSHEEP, 640, 560); sc.add(KSHEEP_DOWN, 670, 580)
    # between the school garden and the courtyard: a row of young palms and a low wall
    for x, y in [(300, 200), (300, 260), (300, 320)]:
        sc.add(PALM_S, x, y)
    stone_wall_h(sc, 60, 200, 5)
    sc.add(vr('cart'), 300, 540); sc.add(OPEN_BOOK, 308, 528, depth=580)
    tuft_line(sc, [(340, 400), (660, 420), (680, 680), (330, 440)], seed=9)


def people(sc):
    put_person(sc, 'ibrahim', 50, 15, 'down', item=OPEN_BOOK)   # holds the trial, at the library door
    cast_people(sc, [
        ('idris', 10, 13, 'down'),              # the teacher at the kuttab door
        ('aisha', 8, 17, 'down'),               # teaching the children in the garden
        ('khalid', 7, 19, 'up'), ('layla', 10, 19, 'up'), ('bilal', 12, 19, 'up', '?'),
        ('sara', 8, 22, 'up'), ('yusuf', 11, 22, 'up'),
        ('tariq', 31, 11, 'down'),              # the shaykh at the mosque door
        ('abbas', 36, 13, 'right'),             # at the washing basins
        ('jaddah', 25, 19, 'right'),            # sitting on the bench by the fountain
        ('noor', 36, 14, 'down'),               # reading on the rug
        ('umm', 37, 19, 'left'),                # on the east bench
        ('omar', 26, 14, 'down'),               # reading on the west rug
        ('hind', 27, 21, 'up'),                 # on the south-west rug
        ('fatima', 38, 21, 'up'),               # on the south-east rug
        ('zahra', 56, 17, 'down'),              # reading under the palms
        ('mustafa', 48, 14, 'left'),            # at the book cart
        ('hassan', 55, 33, 'left'),             # calling at the scholar's house
        ('nadia', 30, 34, 'right'),             # by the reflecting pool
        ('amal', 32, 40, 'up'),                 # coming up from the Souk
        ('khadija', 11, 26, 'right'),           # at the well behind the school
        ('suhayb', 53, 40, 'left'),             # at the calligrapher's table
        ('rashid', 6, 37, 'down'),              # visiting the students' house
    ])


def build():
    sc = Scene.grid(COLS, ROWS)
    courtyard(sc)
    school(sc); library(sc); south_garden(sc)
    border(sc, gaps=[('bottom', 470, 560), ('right', 270, 360)], seed=91)
    people(sc)
    return sc


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    sc = build()
    render_full(sc, f'{KEY}-map')
    render_sizes(sc, KEY, *SPOT)
    for name, cx, cy in MOMENTS:
        render_moment(sc, f'{KEY}-{name}', cx, cy)
