"""The whole Oasis world on one page: six districts, how they connect, the order they open in.

Composed at native 16 px on an 800x576 canvas (50x36 squares, the size of the Oasis in
src/data/oasisComposition.js) and scaled 2x as a whole, so the pixel size is one size across the
whole picture. Names and numbers are laid on top in the viewer.
"""
from PIL import Image, ImageDraw
from lib import *
from spring import waterfall_block, stepping_stone, frame, CATTAIL, CATTAIL2, LILY
from groves import channel_h, channel_v, plank_bridge, HUT, HOUSE_ARCH
from caravan import fence_h, fence_v, dune, OBELISK, DEAD_TREE, DEAD_BUSH, CACTUS, BONES, TEMPLE_PARTS

OW, OH = 800, 576
PAVE = load(MK / 'tile-pave.png')
CAMPFIRE = cut(K / 'desert/props/desert-campfire.png', 50, 2, 12, 13)

# where each district's label sits on the 800x576 canvas (native pixels): the viewer uses these
LABELS = {
    1: dict(x=130, y=548, en='Palm Village', ar='قَرْيَةُ النَّخِيلِ', opens='Where you start'),
    2: dict(x=130, y=354, en='The Palm Groves', ar='بَسَاتِينُ النَّخِيلِ', opens='Opens second'),
    3: dict(x=130, y=176, en='The Spring', ar='الْعَيْنُ', opens='Opens second, beside the Groves'),
    4: dict(x=394, y=552, en='The Souk', ar='السُّوقُ', opens='Opens third'),
    5: dict(x=394, y=262, en="The Scholars' Quarter", ar='حَيُّ الْعُلَمَاءِ', opens='Opens third, beside the Souk'),
    6: dict(x=672, y=548, en='The Caravan Road', ar='طَرِيقُ الْقَافِلَةِ', opens='Opens last'),
}
# the roads, as (x1, y1, x2, y2) centre points on the canvas, for the viewer's arrows
LINKS = [(1, 2, (110, 402, 110, 384)), (2, 3, (110, 200, 110, 190)), (1, 4, (250, 484, 272, 484)),
         (4, 5, (400, 300, 400, 282)), (4, 6, (520, 452, 548, 452)), (5, 6, (520, 154, 548, 154))]


def road(sc, x, y, w, h):
    sc.rect(x, y, w, h, PATH)


def pool_spring(sc):
    sc.nine(POND, 26, 2, 208, 138)
    sc.ground(waterfall_block(), 82, 18)
    for x, y in [(122, 116), (140, 124)]:
        sc.ground(frame(LILY, 1), x, y - 40)
    for x in (34, 50, 190, 206):
        sc.add(frame(CATTAIL, 0), x, 124)
    for x, y in [(30, 116), (216, 118)]:
        sc.add(frame(CATTAIL2, 0), x, y, depth=y + 16)
    for x, y in [(128, 126), (140, 116), (128, 106)]:
        sc.add(stepping_stone(), x, y, depth=y + 3)
    sc.add(PALM, -14, -20); sc.add(PALM, 236, -20); sc.add(PALM, 224, 66)
    sc.add(ACACIA, 0, 70)


def groves(sc):
    CY = 288
    channel_h(sc, 0, CY, 256)
    channel_v(sc, 104, 140, 150, 10)               # the stream that leaves the spring
    plank_bridge(sc, 92, CY - 4, 32, 20)
    sc.add(HUT, 12, 196)
    sc.add(HOUSE_ARCH, 126, 168)
    sc.add(PALM, -12, 150); sc.add(PALM, 236, 146)
    for x, y in [(4, 310), (44, 338), (150, 312), (190, 340), (222, 314), (14, 364), (200, 368), (52, 306)]:
        sc.add(PALM_S, x, y)
    sc.add(vr('crate-fruit-2'), 204, 262, depth=290); sc.add(vr('crate-fruit-3'), 220, 262, depth=290)
    sc.add(SACK, 236, 268, depth=290)


def village(sc):
    sc.rect(96, 386, 24, 30, PATH)
    sc.rect(20, 452, 226, 24, PATH)
    sc.add(load(MK / 'house-blue.png'), 20, 414)
    sc.add(load(MK / 'house-tall.png'), 150, 396)
    sc.add(load(MK / 'stall-orange.png'), 96, 436)
    sc.add(WELL, 124, 460)
    sc.nine(POND, 150, 524, 100, 52)
    sc.add(PALM, -14, 500); sc.add(PALM_S, 22, 538); sc.add(PALM_S, 232, 470)
    for x, y in [(22, 500), (110, 536)]:
        sc.add(BIG_ROCK, x, y)
    sc.add(vr('signpost'), 70, 392)


def souk(sc):
    sc.tile(PAVE, 280, 340, 232, 232)
    sc.add(vr('house-b'), 282, 290)
    sc.add(vr('tavern'), 404, 268)
    sc.add(vr('banner'), 372, 320, depth=388)
    sc.add(vr('fountain'), 368, 430)
    sc.add(stall('red'), 296, 440)
    sc.add(stall('green'), 456, 440)
    sc.add(stall('orange'), 456, 500)
    sc.add(vr('fruit-stall'), 302, 500)
    sc.add(vr('cart-covered'), 300, 530)


def scholars(sc):
    sc.tile(PAVE, 284, 130, 236, 136)
    sc.add(vr('house-small'), 268, 44)
    sc.add(vr('mosque'), 330, 0)
    sc.add(vr('minaret'), 416, 0)
    sc.add(vr('house-2story-a'), 452, 20)
    sc.tile(load(MK / 'tile-grass.png'), 290, 206, 80, 48)
    for i in range(3):
        sc.add(vr('hedge'), 288 + i * 29, 196)
    sc.add(vr('bench'), 312, 236)
    for i in range(3):
        sc.add(vr('water-tub'), 376 + i * 20, 150)
    sc.add(vr('potted-palm'), 344, 154); sc.add(vr('potted-palm'), 452, 158)
    sc.add(PALM, 500, -30)


def caravan(sc):
    dunes = [(552, 118, 70, 18), (712, 214, 64, 16), (700, 400, 80, 20), (556, 380, 64, 14), (706, 96, 34, 10)]
    for x, y, w, h in dunes:
        dune(sc, x, y, w, h)
    sc.rect(648, 0, 32, 576, PATH)
    for y in range(4, 576, 14):
        sc.rect(656, y, 1, 5, SAND_DARK); sc.rect(671, y, 1, 5, SAND_DARK)
    sc.rect(0 + 548, 0, 252, 18, (196, 150, 112, 255))
    sc.rect(548, 14, 252, 4, (176, 150, 128, 255))
    sc.rect(648, 0, 32, 18, (214, 170, 132, 255))
    for x in (564, 596, 742, 776):
        sc.add(BIG_ROCK, x, -8)
    sc.add(DEAD_TREE, 700, -14); sc.add(DEAD_BUSH, 610, 4)
    sc.add(OBELISK, 614, -14); sc.add(OBELISK, 690, -14)
    sc.add(TENT, 556, 46)
    sc.add(CAMPFIRE, 640 - 48, 142)
    sc.add(SACK, 552, 152)
    # the old fort
    sc.add(cut(TEMPLE_PARTS, 48, 16, 32, 48), 736, 92)
    sc.add(cut(TEMPLE_PARTS, 0, 48, 80, 32), 714, 144)
    sc.add(cut(TEMPLE_PARTS, 48, 87, 32, 41), 738, 136, depth=180)
    sc.add(cut(TEMPLE_PARTS, 1, 84, 14, 43), 706, 136, depth=182)
    sc.add(CACTUS, 700, 160)
    # the camel pens
    fence_h(sc, 554, 262, 3)
    fence_h(sc, 554, 316, 3)
    fence_v(sc, 554, 262, 1)
    fence_v(sc, 650 - 44 + 40, 262, 1)
    sc.add(CAMEL_REST, 562, 276)
    sc.add(flipx(CAMEL), 606, 272)
    # a cart waiting, another camp
    sc.add(flipx(CAMEL), 696, 350)
    sc.add(vr('cart-covered'), 740, 356)
    sc.add(vr('signpost'), 700, 300)
    sc.add(BONES, 730, 500)
    sc.add(TENT, 566, 430)
    sc.add(CAMPFIRE, 650 - 40, 500)
    sc.add(CACTUS, 706, 460); sc.add(CACTUS, 730, 470)


def overview():
    sc = Scene(SAND, OW, OH)
    # roads between the districts, in the order they open
    road(sc, 98, 140, 24, 60)           # 3 -> 2
    road(sc, 98, 376, 24, 44)           # 2 -> 1
    road(sc, 246, 458, 40, 24)          # 1 -> 4
    road(sc, 388, 268, 24, 74)          # 4 -> 5
    road(sc, 512, 440, 140, 24)         # 4 -> 6
    road(sc, 516, 142, 136, 24)         # 5 -> 6
    speckle(sc, seed=71, n=260, dark=0.45)

    pool_spring(sc)
    groves(sc)
    village(sc)
    souk(sc)
    scholars(sc)
    caravan(sc)

    # townspeople, then the trial holders (each marked with a "!")
    for key, tx, ty, d in [('fatima', 5, 28, 'right'), ('amal', 4, 26, 'right'), ('nadia', 18, 29, 'right'), ('zahra', 27, 28, 'left'), ('jaddah', 24, 33, 'up'), ('layla', 25, 33, 'up'),
                           ('idris', 18, 7, 'down'), ('khalid', 20, 13, 'right'), ('layla', 22, 14, 'left'), ('abbas', 24, 11, 'down'),
                           ('suhayb', 36, 21, 'left')]:
        put_person(sc, key, tx, ty, d)
    for key, tx, ty, d in [('tariq', 6, 24, 'down'), ('omar', 6, 16, 'down'), ('khadija', 5, 9, 'right'),
                           ('hassan', 22, 26, 'down'), ('ibrahim', 30, 8, 'down'), ('rashid', 41, 2, 'down')]:
        put_person(sc, key, tx, ty, d, bubble='!')
    return sc.render('overview-oasis', scale=2)


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    overview()
