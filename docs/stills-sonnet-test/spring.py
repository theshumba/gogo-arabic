"""District 3: The Spring (al-'ayn). Pool, waterfall, reed banks, the cave mouth between the falls."""
from PIL import Image, ImageDraw
from lib import *

DFALL = K / 'desert/tiles/desert-cliff-waterfall-1.png'
CATTAIL = K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/cattail-1-anim.png'
CATTAIL2 = K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/cattail-3-anim.png'
LILY = K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/lillypad-green-1-anim.png'
WGRASS = K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/water-grass-1-anim.png'


def waterfall_block(cave=True):
    """96x96 of Kenmi's desert waterfall: two falls between three rock pillars, with a cave mouth in the middle pillar."""
    blk = load(DFALL).crop((0, 0, 96, 96))
    if cave:
        d = ImageDraw.Draw(blk)
        # the middle pillar is x 37..58; cut a dark arch into its face, framed by the pillar's own rock
        ink, deep, mid = (44, 24, 21, 255), (36, 20, 28, 255), (66, 38, 40, 255)
        d.rectangle([41, 66, 54, 79], fill=deep)
        d.rectangle([42, 63, 53, 65], fill=deep)
        d.rectangle([43, 61, 52, 62], fill=deep)
        d.line([(40, 66), (40, 79)], fill=ink); d.line([(55, 66), (55, 79)], fill=ink)
        d.line([(41, 65), (42, 62)], fill=ink); d.line([(54, 65), (53, 62)], fill=ink)
        d.line([(43, 60), (52, 60)], fill=ink)
        d.rectangle([44, 72, 51, 79], fill=mid)
        d.line([(41, 80), (54, 80)], fill=(162, 107, 83, 255))
    return blk


def stepping_stone():
    im = Image.new('RGBA', (14, 9))
    d = ImageDraw.Draw(im)
    d.ellipse([0, 1, 13, 8], fill=(150, 98, 72, 255))
    d.ellipse([0, 0, 13, 6], fill=(228, 166, 114, 255), outline=(135, 89, 69, 255))
    d.line([(3, 2), (7, 2)], fill=(245, 200, 150, 255))
    return im


def frame(path, i=0, size=16):
    return load(path).crop((i * size, 0, i * size + size, size))


def spring():
    sc = Scene(SAND)
    # paths first: the way in from the south, a bank walk round the pool
    sc.rect(144, 132, 32, 60, PATH)
    sc.rect(0, 150, 320, 18, PATH)
    speckle(sc, seed=21, n=46)

    # the pool, with the falls set into it
    sc.nine(POND, 80, 0, 160, 144)
    sc.ground(waterfall_block(), 112, 16)
    # more open water below the falls, drawn plain, so the pool reads as deep
    # (pond9 already gives the water and the rocky rim)

    # stepping stones from the south bank to the cave mouth
    for x, y in [(150, 128), (164, 116), (150, 105), (164, 96)]:
        sc.add(stepping_stone(), x, y, depth=y + 2)

    # reed banks: cattails and water grass along the shore
    for x in (80, 96, 226, 240):
        sc.add(frame(CATTAIL, 0), x, 132, depth=133)
    for x, y in [(68, 132), (84, 140), (236, 140), (250, 130)]:
        sc.add(frame(CATTAIL2, 0), x, y, depth=y + 16)
    for x in (100, 214):
        sc.add(frame(WGRASS, 0), x, 130, depth=132)

    # fence of palms, acacias and rocks
    for x in (-18, 12, 42):
        sc.add(PALM, x, -22)
    for x in (256, 284, 304):
        sc.add(PALM, x, -22)
    sc.add(PALM, -14, 44)
    sc.add(PALM, 292, 50); sc.add(ACACIA, 258, 72)
    for x, y in [(6, 166), (72, 174), (250, 172), (296, 168)]:
        sc.add(BIG_ROCK, x, y)

    # Khadija's herb spot on the west bank: jars, a rug, a bundle of herbs
    sc.ground(load(MK / 'rug-green.png'), 14, 138)
    sc.add(JAR, 8, 128); sc.add(POT, 24, 132); sc.add(SACK, 46, 128)
    sc.add(vr('signpost'), 82, 154)

    # sheep on the east bank, one drinking
    sc.add(SHEEP, 268, 112)
    sc.add(flipx(SHEEP), 290, 128)
    for i, (x, y) in enumerate([(104, 44), (216, 60), (132, 118), (196, 122)]):
        sc.ground(frame(LILY, i % 3), x, y)

    for x, y in [(114, 156), (196, 160), (232, 156)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)

    put_person(sc, 'khadija', 3, 9, 'right', bubble='talk')
    put_person(sc, 'noor', 11, 10, 'right', bubble='?')
    put_person(sc, 'layla', 13, 10, 'left')
    put_person(sc, 'amal', 9, 10, 'up')
    return sc.render('district-3-spring')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    spring()
