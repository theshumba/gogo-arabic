"""District 4: The Souk (as-suq). Paved lanes, stalls, the bakery door, Hassan the trader."""
from PIL import Image, ImageDraw
from lib import *

PAVE = load(MK / 'tile-pave.png')
TABLE = cut(K / 'base/buildings/house-decor/tables.png', 0, 8, 32, 24)


def hanging_sign(icon):
    """A bracket sign: a small dark bar and a board with the thing that is sold."""
    im = Image.new('RGBA', (20, 24))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1, 23], fill=(74, 41, 32, 255))
    d.rectangle([0, 0, 19, 1], fill=(74, 41, 32, 255))
    d.rectangle([3, 3, 19, 21], fill=(150, 96, 64, 255), outline=INK)
    im.alpha_composite(icon, (3, 4))
    return im


def stall_goods(sc, x, y, kind):
    """Goods lined along a stall's counter; x, y is the stall's top-left (48x48)."""
    base = y + 33
    if kind == 'jars':
        for i, it in enumerate([JAR, POT, JAR, POT]):
            sc.add(it, x + 4 + i * 10, base, depth=y + 49)
    elif kind == 'fruit':
        for i in range(3):
            sc.add(vr(f'crate-fruit-{i + 1}'), x + 2 + i * 15, base - 1, depth=y + 49)
    elif kind == 'sacks':
        for i, it in enumerate([SACK, SACK, JAR]):
            sc.add(it, x + 3 + i * 15, base, depth=y + 49)


def souk():
    sc = Scene(SAND)
    # the plaza and lanes
    sc.tile(PAVE, 48, 96, 224, 96)
    sc.tile(PAVE, 144, 80, 32, 30)
    sc.rect(0, 150, 48, 20, PATH); sc.rect(272, 150, 48, 20, PATH)
    speckle(sc, seed=31, n=40, area=(0, 0, 320, 104))
    speckle(sc, seed=32, n=6, area=(0, 104, 48, 192))
    speckle(sc, seed=33, n=6, area=(272, 104, 320, 192))

    # the row of shops along the top: bakery, fruit merchant, the inn
    sc.add(vr('house-b'), 6, 27)
    sc.add(vr('fruit-shop'), 94, 24)
    sc.add(vr('tavern'), 186, 0)
    sc.add(PALM, 296, -8)
    sc.add(vr('banner'), 172, 24, depth=118)
    sc.add(PALM, -8, -18); sc.add(PALM, 34, -22)

    # the bakery front: hanging sign, a table of bread, sacks of flour
    sc.add(hanging_sign(BREAD), 62, 60, depth=200)
    sc.add(TABLE, 8, 110)
    for i in range(2):
        sc.add(BREAD, 8 + i * 15, 98, depth=125)
    sc.add(SACK, 46, 96); sc.add(SACK, 56, 100)

    # stalls either side of the fountain
    sc.add(stall('red'), 56, 124)
    sc.add(stall('green'), 208, 124)
    stall_goods(sc, 56, 124, 'jars')
    stall_goods(sc, 208, 124, 'fruit')
    sc.add(vr('fruit-stall'), 8, 158)

    # the fountain in the middle
    sc.add(vr('fountain'), 127, 108)

    # the way east to the caravanserai yard: a camel and its keeper
    sc.add(CAMEL_REST, 272, 152)

    for x, y in [(50, 182), (246, 184)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)

    put_person(sc, 'hassan', 16, 8, 'left', bubble='!')
    put_person(sc, 'maryam', 3, 6, 'down')
    put_person(sc, 'nadia', 2, 9, 'right', bubble='?')
    put_person(sc, 'zahra', 7, 8, 'down')
    put_person(sc, 'jaddah', 12, 6, 'down')
    put_person(sc, 'layla', 11, 6, 'down')
    put_person(sc, 'suhayb', 16, 10, 'down')
    put_person(sc, 'amal', 9, 11, 'up', dy=-2)
    return sc.render('district-4-souk')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    souk()
