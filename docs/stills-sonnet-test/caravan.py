"""District 6: The Caravan Road (tariq al-qafila). Dunes, camel pens, the old fort ruins, the gate to the next world."""
from PIL import Image, ImageDraw
from lib import *

FENCE = K / 'base/outdoor-decoration/fences.png'
WALLS = K / 'desert/props/desert-fencewall.png'
OBELISK = load(MK / 'obelisk.png')
DEAD_TREE = load(K / 'desert/props/dead-tree.png')
HALF_DEAD = load(K / 'desert/props/halfdead-tree.png')
DEAD_BUSH = load(K / 'desert/props/dead-bush.png')
CACTUS = cut(K / 'desert/props/cactus.png', 41, 4, 13, 26)
CAMPFIRE = cut(K / 'desert/props/desert-campfire.png', 50, 2, 12, 13)
MAT = load(K / 'desert/props/sleeping-mat.png')
BONES = cut(K / 'desert/props/desert-bones.png', 125, 17, 25, 31)
TEMPLE_PARTS = K / 'desert/temple/temple-house-interior.png'

FH = cut(FENCE, 21, 3, 38, 11)      # two rails, three posts
FV = cut(FENCE, 5, 3, 6, 43)        # a run of post-and-rail, standing
FEND = cut(FENCE, 5, 51, 6, 11)     # a single post


def fence_h(sc, x, y, sections):
    for i in range(sections):
        sc.add(FH, x + i * 32, y, depth=y + 11)


def fence_v(sc, x, y, runs):
    for i in range(runs):
        sc.add(FV, x, y + i * 32, depth=y + i * 32 + 43)
    sc.add(FEND, x, y + runs * 32 + 11 - 11, depth=y + runs * 32 + 12)


def dune(sc, x, y, w, h):
    """A low dune: a lit crest and a shaded lee side, no outline."""
    d = ImageDraw.Draw(sc.img)
    d.ellipse([x, y, x + w, y + h], fill=SAND_LIGHT)
    d.ellipse([x + w // 5, y + h // 3, x + w + 1, y + h + 2], fill=SAND)
    d.arc([x, y, x + w, y + h], 200, 340, fill=(246, 204, 156, 255))
    d.line([(x + w // 3, y + h), (x + w - w // 6, y + h)], fill=SAND_DARK)


def caravan():
    sc = Scene(SAND)
    # dunes first, then the road across them
    for x, y, w, h in [(6, 84, 70, 18), (250, 116, 64, 16), (200, 150, 80, 20), (10, 170, 64, 14), (100, 60, 30, 10), (196, 62, 34, 10)]:
        dune(sc, x, y, w, h)
    sc.rect(128, 112, 64, 80, PATH)
    sc.rect(144, 0, 32, 116, PATH)
    for y in range(4, 192, 12):
        sc.rect(152, y, 1, 5, SAND_DARK); sc.rect(167, y, 1, 5, SAND_DARK)
    speckle(sc, seed=61, n=40)

    # beyond the gate the ground turns stony and grey: the edge of the next world
    stone = (176, 150, 128, 255)
    sc.rect(0, 0, 320, 18, (196, 150, 112, 255))
    sc.rect(0, 14, 320, 4, stone)
    sc.rect(144, 0, 32, 18, (214, 170, 132, 255))
    for x in (8, 40, 84, 214, 250, 296):
        sc.add(BIG_ROCK, x, -8)
    sc.add(DEAD_TREE, 62, -14); sc.add(HALF_DEAD, 268, -12); sc.add(DEAD_BUSH, 108, 4)
    # the gate: two standing stones either side of the road
    sc.add(OBELISK, 112, -14)
    sc.add(OBELISK, 176, -14)

    # the old fort: a ruined gate and wall on the right
    sc.add(cut(TEMPLE_PARTS, 48, 16, 32, 48), 254, 22)
    sc.add(cut(TEMPLE_PARTS, 0, 48, 80, 32), 232, 74)
    sc.add(cut(TEMPLE_PARTS, 48, 87, 32, 41), 256, 66, depth=110)
    sc.add(cut(TEMPLE_PARTS, 1, 84, 14, 43), 222, 66, depth=112)
    sc.add(cut(TEMPLE_PARTS, 17, 94, 14, 33), 296, 78)
    sc.add(cut(TEMPLE_PARTS, 33, 94, 14, 33), 306, 82)
    sc.add(CACTUS, 210, 84)

    # the camp: a tent, a fire, a mat
    sc.add(TENT, 8, 4)
    sc.add(CAMPFIRE, 72, 82)
    sc.add(MAT, 92, 78)
    sc.add(JAR, 96, 66); sc.add(SACK, 4, 96)

    # the camel pen
    fence_h(sc, 8, 112, 3)
    fence_h(sc, 8, 164, 3)
    fence_v(sc, 8, 112, 1)
    fence_v(sc, 106, 112, 1)
    sc.add(CAMEL_REST, 16, 128)
    sc.add(flipx(CAMEL), 56, 124)
    sc.add(vr('bucket'), 90, 150)

    # a cart waiting on the road and a camel to pull it
    sc.add(vr('cart-covered'), 240, 128)
    sc.add(flipx(CAMEL), 196, 122)
    sc.add(vr('signpost'), 196, 64)
    sc.add(BONES, 280, 154)

    for x, y in [(118, 120), (186, 168)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)

    put_person(sc, 'rashid', 9, 3, 'down', bubble='...')
    put_person(sc, 'suhayb', 7, 9, 'left')
    put_person(sc, 'amal', 9, 10, 'up')
    return sc.render('district-6-caravan')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    caravan()
