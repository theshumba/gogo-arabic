"""District 2: The Palm Groves (basatin an-nakhil). Date palms in rows, irrigation channels, the farm."""
from PIL import Image, ImageDraw
from lib import *

DECK = load(MK / 'tile-deck.png')
SCARECROW = load(MK / 'scarecrow.png')
HOUSE_ARCH = load(MK / 'house-arch.png')
HUT = load(K / 'desert/houses/desert-house-1.3.png')


def channel_h(sc, x, y, w, h=12):
    """A stone-lipped irrigation channel running left to right."""
    sc.rect(x, y - 2, w, h + 4, (196, 132, 84, 255))
    sc.rect(x, y - 1, w, 1, (240, 190, 138, 255))
    sc.rect(x, y, w, h, WATER_D)
    sc.rect(x, y + 1, w, h - 2, WATER)
    for i in range(x + 4, x + w - 6, 22):
        sc.rect(i, y + 3, 6, 1, WATER_L)
        sc.rect(i + 9, y + 7, 5, 1, WATER_L)
    sc.rect(x, y + h, w, 1, (135, 89, 69, 255))


def channel_v(sc, x, y, h, w=10):
    sc.rect(x - 2, y, w + 4, h, (196, 132, 84, 255))
    sc.rect(x - 1, y, 1, h, (240, 190, 138, 255))
    sc.rect(x, y, w, h, WATER_D)
    sc.rect(x + 1, y, w - 2, h, WATER)
    for j in range(y + 4, y + h - 4, 18):
        sc.rect(x + 3, j, 1, 5, WATER_L)
        sc.rect(x + 6, j + 8, 1, 4, WATER_L)
    sc.rect(x + w, y, 1, h, (135, 89, 69, 255))


def plank_bridge(sc, x, y, w=32, h=20):
    """A plank crossing: planks lie across the way you walk, with a dark rail either side."""
    sc.rect(x, y, w, h, (150, 96, 64, 255))
    for j in range(2, h, 4):
        sc.rect(x, y + j, w, 1, (106, 61, 46, 255))
    sc.rect(x, y, 3, h, (74, 41, 32, 255)); sc.rect(x + w - 3, y, 3, h, (74, 41, 32, 255))
    sc.rect(x, y, w, 1, INK); sc.rect(x, y + h - 1, w, 1, INK)


def groves():
    sc = Scene(SAND)
    sc.rect(144, 0, 32, 192, PATH)

    # irrigation: a main channel across, feeder channels running down between the palm rows
    CY = 106
    channel_h(sc, 0, CY, 320)
    channel_v(sc, 62, CY + 12, 80)
    channel_v(sc, 248, CY + 12, 80)
    plank_bridge(sc, 144, CY - 4, 32, 20)

    # damp ground beside the water, greener with tufts
    speckle(sc, seed=51, n=44, dark=0.35)
    tufts = [load(MK / 'tuft.png'), load(MK / 'tuft2.png')]
    for i, x in enumerate(range(6, 316, 27)):
        sc.ground(tufts[i % 2], x, 92 if i % 2 else 124)

    # the fence and the grove: tall date palms along the top and sides
    for x in (-14, 112, 300):
        sc.add(PALM, x, -22)
    for x in (-8,):
        sc.add(PALM, x, 32)
    sc.add(PALM, 296, 28)
    # the farmer's hut, and the storehouse with its big doors
    sc.add(HUT, 24, 14)
    sc.add(HOUSE_ARCH, 190, -16)

    # below the channel: rows of young date palms
    for x, y in [(2, 126), (28, 154), (78, 124), (104, 152), (182, 124), (208, 152), (262, 126), (288, 154)]:
        sc.add(PALM_S, x, y)

    # harvest by the storehouse: crates of dates and sacks
    for i, n in enumerate((1, 2, 3)):
        sc.add(vr(f'crate-fruit-{n}'), 236 + i * 15, 80, depth=100)
    sc.add(vr('crate-fruit-4'), 244, 65, depth=99)
    sc.add(SACK, 300, 82); sc.add(SACK, 286, 86)
    sc.add(vr('cart'), 96, 66)

    for x, y in [(130, 134), (182, 170)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)

    put_person(sc, 'omar', 9, 5, 'down', bubble='...')
    put_person(sc, 'bilal', 11, 5, 'right', bubble='!')
    put_person(sc, 'zahra', 10, 8, 'left')
    put_person(sc, 'amal', 9, 10, 'up')
    return sc.render('district-2-groves')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    groves()
