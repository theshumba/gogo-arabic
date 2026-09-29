"""Interiors: the bakery (Souk), the kuttab (Scholars' Quarter), the cave behind the waterfall (Spring)."""
from PIL import Image, ImageDraw
from lib import *

DECOR = K / 'base/buildings/house-decor/indoor-decor.png'
TABLES = K / 'base/buildings/house-decor/tables.png'
SHELVES = K / 'base/buildings/house-decor/bookshelves.png'
LAMPS = K / 'base/buildings/house-decor/standing-lamps.png'
BARRELS = K / 'base/outdoor-decoration/barrels.png'
WALLS = K / 'base/buildings/houses-interiors/interior-walls.png'
FLOORS = K / 'base/buildings/houses-interiors/wood-floor-tiles.png'
WINDOWS = K / 'base/buildings/house-decor/windows-single.png'
PLACE = K / 'base/buildings/house-decor/placeable-decoration.png'
CAVE = K / 'base/tiles/cave'
DFALL = K / 'desert/tiles/desert-cliff-waterfall-1.png'

CLAY, CLAY_L, CLAY_D = (196, 132, 84, 255), (226, 166, 112, 255), (150, 96, 64, 255)
WOOD, WOOD_L, WOOD_D = (106, 61, 46, 255), (150, 96, 64, 255), (74, 41, 32, 255)


def room(sc, tx, ty, tw, th, floor=(32, 0), wall_rows=2):
    """A Pokémon-style room: back wall along the top, wooden floor, dark outside."""
    x, y, w, h = tx * 16, ty * 16, tw * 16, th * 16
    plaster = cut(WALLS, 16, 64, 16, 16, tight=False)
    trim_top = cut(WALLS, 16, 48, 16, 4, tight=False)
    sc.tile(plaster, x, y, w, wall_rows * 16)
    sc.tile(trim_top, x, y, w, 4)
    sc.rect(x, y + wall_rows * 16 - 3, w, 3, (176, 112, 74, 255))
    sc.tile(cut(FLOORS, floor[0], floor[1], 16, 16, tight=False), x, y + wall_rows * 16, w, h - wall_rows * 16)
    ink = (14, 10, 18, 255)
    sc.rect(x - 2, y - 2, w + 4, 2, ink); sc.rect(x - 2, y + h, w + 4, 2, ink)
    sc.rect(x - 2, y, 2, h, ink); sc.rect(x + w, y, 2, h, ink)


def window(sc, x, y):
    sc.ground(cut(WINDOWS, 0, 0, 32, 32), x, y)


def doormat(sc, x, y, w=32):
    sc.rect(x, y, w, 6, (166, 66, 50, 255))
    sc.rect(x + 2, y + 2, w - 4, 2, (212, 168, 67, 255))


def counter(w, h=14, top=4):
    im = Image.new('RGBA', (w, h))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w - 1, h - 1], fill=WOOD)
    d.rectangle([0, 0, w - 1, top - 1], fill=WOOD_L)
    for x in range(8, w - 4, 16):
        d.line([(x, top + 1), (x, h - 2)], fill=WOOD_D)
    d.rectangle([0, 0, w - 1, h - 1], outline=INK)
    return im


def wall_shelf(w):
    """A plank shelf fixed to the wall, with a shadow line beneath."""
    im = Image.new('RGBA', (w, 5))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w - 1, 2], fill=WOOD_L, outline=INK)
    d.line([(1, 4), (w - 2, 4)], fill=(0, 0, 0, 60))
    return im


# ---------------------------------------------------------------- the bakery
def clay_oven():
    """A domed clay bread oven with a glowing mouth and a chimney pipe. Drawn by hand: no oven art exists at 16 px."""
    im = Image.new('RGBA', (36, 40))
    d = ImageDraw.Draw(im)
    d.rectangle([14, 0, 21, 10], fill=(110, 96, 100, 255), outline=INK)
    d.line([(15, 2), (20, 2)], fill=(150, 138, 142, 255))
    d.rectangle([2, 28, 33, 39], fill=(132, 100, 80, 255), outline=INK)
    for x in range(6, 33, 8):
        d.line([(x, 29), (x, 38)], fill=(104, 76, 60, 255))
    d.line([(3, 33), (32, 33)], fill=(104, 76, 60, 255))
    d.ellipse([1, 6, 34, 36], fill=CLAY, outline=INK)
    d.arc([3, 8, 32, 34], 200, 300, fill=CLAY_L)
    d.arc([4, 9, 31, 35], 200, 290, fill=CLAY_L)
    d.rectangle([12, 21, 23, 33], fill=INK)
    d.rectangle([11, 22, 24, 32], fill=INK)
    d.rectangle([13, 23, 22, 32], fill=(120, 40, 24, 255))
    d.rectangle([15, 26, 20, 32], fill=(232, 120, 40, 255))
    d.rectangle([16, 28, 19, 32], fill=(252, 200, 84, 255))
    d.line([(9, 34), (26, 34)], fill=INK)
    for p in [(9, 15), (13, 11), (24, 11), (28, 16), (7, 22), (30, 23)]:
        im.putpixel(p, CLAY_D)
    return im


def bakery():
    sc = Scene(VOID)
    room(sc, 4, 2, 12, 8, floor=(0, 0))
    ox, oy = 64, 32
    # back wall: a shelf of jars and loaves, the oven, a window
    sc.ground(wall_shelf(64), ox + 6, oy + 24)
    for i, it in enumerate([JAR, POT]):
        sc.add(it, ox + 8 + i * 14, oy + 9, depth=oy + 25)
    for i in range(2):
        sc.add(BREAD, ox + 36 + i * 15, oy + 9, depth=oy + 25)
    sc.add(clay_oven(), ox + 58, oy + 20)
    window(sc, ox + 112, oy + 2)
    sc.add(cut(LAMPS, 3, 4, 11, 27), ox + 156, oy + 28)
    # flour sacks and barrels in the corners
    sc.add(SACK, ox + 6, oy + 62); sc.add(SACK, ox + 20, oy + 66); sc.add(SACK, ox + 10, oy + 78)
    sc.add(cut(BARRELS, 1, 11, 15, 21), ox + 172, oy + 60)
    sc.add(cut(BARRELS, 17, 13, 15, 19), ox + 172, oy + 84)
    # the counter, loaves set out either side of the baker
    sc.add(counter(112), ox + 40, oy + 70)
    for x in (42, 62, 118, 134):
        sc.add(BREAD, ox + x, oy + 58, depth=oy + 84)
    sc.add(load(MK / 'rug-red.png'), ox + 20, oy + 90, depth=0)
    doormat(sc, ox + 80, oy + 122)
    put_person(sc, 'maryam', 10, 5, 'down', bubble='talk')
    put_person(sc, 'nadia', 12, 8, 'left')
    put_person(sc, 'amal', 8, 8, 'up')
    return sc.render('interior-bakery')


# ---------------------------------------------------------------- the kuttab
def letters_slate():
    """A wooden slate with three syllables, ba, la, ma, each letter carrying a fatha, read right to left.
    Drawn by hand as pixel grids so nothing depends on font shaping. Alif is left out on purpose: it never
    takes a vowel mark itself, and ta and nun are left out because dots over a bowl read as a face."""
    W_, H_ = 76, 40
    im = Image.new('RGBA', (W_, H_))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W_ - 1, H_ - 1], fill=(120, 76, 52, 255), outline=INK)
    d.rectangle([3, 3, W_ - 4, H_ - 4], fill=(44, 78, 66, 255), outline=(74, 41, 32, 255))
    chalk = (250, 244, 226, 255)
    fatha = [".##", "##."]
    ba = [
        "...........##",
        "..........###",
        "#........###.",
        "##......###..",
        ".##########..",
        "..#######....",
    ]
    mim = [
        ".###.",
        "##.##",
        "##.##",
        ".###.",
        "..##.",
        "..##.",
        ".##..",
        ".##..",
    ]
    lam = [
        "....##",
        "....##",
        "....##",
        "....##",
        "....##",
        "....##",
        "....##",
        "....##",
        "....##",
        "...###",
        "..###.",
        "####..",
        "###...",
    ]

    def stamp(grid, ox, oy):
        for j, row in enumerate(grid):
            for i, ch in enumerate(row):
                if ch == '#':
                    im.putpixel((ox + i, oy + j), chalk)

    # right to left: ba (dot below), la, ma
    stamp(ba, 50, 18); stamp([".##", ".##"], 55, 26); stamp(fatha, 58, 13)
    stamp(lam, 34, 12); stamp(fatha, 36, 7)
    stamp(mim, 14, 17); stamp(fatha, 15, 11)
    return im


OPEN_BOOK_TINY = cut(PLACE, 83, 54, 9, 8)


def reading_stand():
    """A folding wooden rahl with an open book on it. Drawn by hand."""
    im = Image.new('RGBA', (18, 20))
    d = ImageDraw.Draw(im)
    d.line([(2, 19), (15, 8)], fill=WOOD_D, width=2)
    d.line([(15, 19), (2, 8)], fill=WOOD_D, width=2)
    d.rectangle([0, 3, 17, 10], fill=(243, 237, 224, 255), outline=INK)
    d.line([(9, 3), (9, 10)], fill=(200, 189, 166, 255))
    for y in (5, 7):
        d.line([(2, y), (7, y)], fill=(120, 96, 70, 255)); d.line([(11, y), (16, y)], fill=(120, 96, 70, 255))
    return im


def kuttab():
    sc = Scene(VOID)
    room(sc, 4, 2, 12, 8, floor=(0, 0))
    ox, oy = 64, 32
    window(sc, ox + 8, oy + 2)
    sc.ground(letters_slate(), ox + 48, oy + 4)
    sc.add(cut(SHELVES, 17, 1, 30, 30), ox + 150, oy + 2, depth=oy + 34)
    sc.add(cut(LAMPS, 3, 4, 11, 27), ox + 30, oy + 28)
    sc.add(reading_stand(), ox + 168, oy + 44)
    # two rows of low desks on woven mats, an aisle down the middle
    for y in (oy + 50, oy + 84):
        for x in (ox + 16, ox + 136):
            sc.add(cut(TABLES, 65, 11, 30, 21), x, y, depth=y + 21)
    for x in (ox + 10, ox + 130):
        sc.ground(load(MK / 'rug-blue.png'), x, oy + 60)
    sc.add(OPEN_BOOK_TINY, ox + 144, oy + 84 + 6, depth=oy + 130)
    sc.add(vr('potted-palm'), ox + 172, oy + 96)
    doormat(sc, ox + 80, oy + 122)
    put_person(sc, 'idris', 12, 4, 'down', bubble='talk')
    put_person(sc, 'khalid', 5, 6, 'up')
    put_person(sc, 'layla', 13, 6, 'up')
    put_person(sc, 'bilal', 5, 8, 'up')
    put_person(sc, 'amal', 8, 8, 'up')
    return sc.render('interior-kuttab')


# ---------------------------------------------------------------- the cave behind the waterfall
def water_curtain(w, h):
    """The waterfall seen from behind: streaks of falling water in the oasis pond's own cyans, darker where
    it arcs over the top and foamy where it lands."""
    import random
    rnd = random.Random(5)
    im = Image.new('RGBA', (w, h), (0, 186, 204, 255))
    d = ImageDraw.Draw(im)
    x = 0
    while x < w:
        cw = rnd.choice((1, 2, 2, 3))
        col = rnd.choice([WATER, WATER, WATER_L, WATER_D, (0, 176, 194, 255), (150, 236, 240, 255)])
        y = rnd.randrange(0, 8)
        while y < h:
            run = rnd.randrange(6, 24)
            if rnd.random() < 0.75:
                d.rectangle([x, y, x + cw - 1, min(h - 1, y + run)], fill=col)
            y += run + rnd.randrange(2, 9)
        x += cw + rnd.choice((0, 1, 2))
    for j in range(10):
        d.line([(0, j), (w, j)], fill=(0, 140 + j * 4, 162 + j * 3, 255 - j * 12))
    d.rectangle([0, h - 5, w, h], fill=(150, 236, 240, 255))
    for i in range(0, w, 5):
        d.rectangle([i, h - 7 - (i * 7 % 3), i + 2, h - 5], fill=(230, 252, 252, 255))
    for i in range(0, 6):
        d.rectangle([0, 10 + i * 8, 2, 14 + i * 8], fill=(0, 150, 170, 255))
        d.rectangle([w - 3, 10 + i * 8, w, 14 + i * 8], fill=(0, 150, 170, 255))
    return im


def cave():
    sc = Scene(VOID)
    x0, y0, tw, th = 64, 32, 192, 128
    floor = load(CAVE / 'cave-floor-1.png').crop((0, 0, 16, 16))
    sc.tile(floor, x0, y0 + 48, tw, th - 48)
    wall = load(CAVE / 'cave-walls.png')
    col, col2 = wall.crop((0, 96, 16, 128)), wall.crop((16, 96, 32, 128))
    sc.rect(x0, y0, tw, 48, (52, 30, 34, 255))
    for i, x in enumerate(range(x0, x0 + tw, 16)):
        if x < x0 + 40 or x >= x0 + tw - 40:
            sc.ground(col if i % 2 else col2, x, y0 + 16)
    # the curtain of water, seen from behind, and the light it throws on the floor
    cx, cw = x0 + 40, tw - 80
    sc.rect(cx - 2, y0 + 12, cw + 4, 62, (44, 24, 21, 255))
    sc.ground(water_curtain(cw, 58), cx, y0 + 14)
    for x, y in [(6, 84), (40, 92), (72, 82), (104, 90), (128, 84), (24, 100), (90, 98)]:
        sc.rect(cx + x, y0 + y, 3, 1, (150, 236, 240, 255))
    for i in range(0, cw, 16):
        sc.add(SMALL_ROCKS[(i // 16) % len(SMALL_ROCKS)], cx + i + 2, y0 + 64, depth=y0 + 76)
    sc.rect(x0, y0 + 74, tw, 1, (44, 24, 21, 255))
    # a still pool at the back-left, rimmed with the same rock as the oasis pond
    sc.nine(POND, x0 + 8, y0 + 96, 64, 32)
    # a passage into the second room on the right
    sc.rect(x0 + tw - 16, y0 + 82, 16, 40, (150, 98, 72, 255))
    sc.rect(x0 + tw - 14, y0 + 84, 14, 36, (26, 16, 22, 255))
    # things to find: herbs and jars, a chest, a lantern, a mat
    sc.add(JAR, x0 + 110, y0 + 108); sc.add(POT, x0 + 126, y0 + 110); sc.add(SACK, x0 + 96, y0 + 110)
    sc.add(load(MK / 'chest.png'), x0 + 144, y0 + 84)
    sc.add(cut(K / 'base/outdoor-decoration/lantern.png', 2, 0, 11, 16), x0 + 122, y0 + 82)
    sc.add(SMALL_ROCKS[0], x0 + 84, y0 + 118); sc.add(SMALL_ROCKS[-1], x0 + 150, y0 + 120)
    ink = (14, 10, 18, 255)
    sc.rect(x0 - 2, y0 - 2, tw + 4, 2, ink); sc.rect(x0 - 2, y0 + th, tw + 4, 2, ink)
    sc.rect(x0 - 2, y0, 2, th, ink); sc.rect(x0 + tw, y0, 2, th, ink)
    put_person(sc, 'noor', 9, 8, 'left', bubble='?')
    put_person(sc, 'amal', 7, 7, 'up')
    return sc.render('interior-cave')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    bakery(); kuttab(); cave()
