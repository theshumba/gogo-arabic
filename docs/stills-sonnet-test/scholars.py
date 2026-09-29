"""District 5: The Scholars' Quarter (hayy al-'ulama'). Mosque courtyard, school garden, the library door."""
from PIL import Image, ImageDraw
from lib import *

PAVE = load(MK / 'tile-pave.png')
DECO = K / 'base/buildings/house-decor/placeable-decoration.png'


def icon16(im):
    out = Image.new('RGBA', (16, 16))
    out.alpha_composite(im, ((16 - im.width) // 2, (16 - im.height) // 2))
    return out


OPEN_BOOK = icon16(cut(DECO, 83, 54, 9, 8))


def hedge_run(sc, x, y, n, vertical=False):
    h = vr('hedge')
    for i in range(n):
        if vertical:
            sc.add(h, x, y + i * 13)
        else:
            sc.add(h, x + i * 29, y)


def scholars():
    sc = Scene(SAND)
    # courtyard paving in front of the mosque, with a paved walk to each door
    sc.tile(PAVE, 96, 100, 128, 92)
    sc.tile(PAVE, 224, 100, 96, 32)
    sc.tile(PAVE, 0, 100, 96, 32)
    sc.rect(0, 132, 96, 20, PATH); sc.rect(224, 132, 96, 20, PATH)
    speckle(sc, seed=41, n=44, area=(0, 0, 320, 100))
    speckle(sc, seed=42, n=10, area=(0, 132, 96, 192))
    speckle(sc, seed=43, n=10, area=(224, 132, 320, 192))

    # the buildings: kuttab on the left, the mosque and its minaret, the library on the right
    sc.add(vr('house-small'), 12, 26)
    sc.add(vr('mosque'), 104, 0)
    sc.add(vr('minaret'), 190, 0)
    sc.add(vr('house-2story-a'), 236, -3)
    sc.add(vr('signboard'), 74, 80)
    sc.add(PALM, -10, -18); sc.add(PALM, 296, -22)

    # wudu basins along the mosque wall, and potted palms by the door
    for i in range(3):
        sc.add(vr('water-tub'), 116 + i * 22, 118)
    sc.add(vr('potted-palm'), 92, 90); sc.add(vr('potted-palm'), 188, 96)

    # the school garden: a lawn with a hedge along its back, a bench, and the students
    sc.tile(load(MK / 'tile-grass.png'), 16, 136, 80, 48)
    for i in range(3):
        sc.add(vr('hedge'), 12 + i * 29, 124)
    sc.add(vr('bench'), 40, 166)
    for x, y in [(4, 176), (104, 180)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)

    # the library steps: a cart of books and sacks by the door
    sc.add(vr('cart'), 246, 128)
    sc.add(JAR, 296, 112); sc.add(POT, 288, 116)

    put_person(sc, 'ibrahim', 14, 8, 'right', item=OPEN_BOOK)
    put_person(sc, 'khalid', 2, 9, 'right')
    put_person(sc, 'bilal', 4, 9, 'left')
    put_person(sc, 'layla', 5, 10, 'left')
    put_person(sc, 'idris', 2, 6, 'down')
    put_person(sc, 'abbas', 12, 9, 'down')
    put_person(sc, 'zahra', 7, 9, 'right')
    put_person(sc, 'amal', 10, 11, 'up', dy=-2)
    return sc.render('district-5-scholars')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    scholars()
