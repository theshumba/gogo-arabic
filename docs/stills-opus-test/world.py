"""Opus test: stills for the whole Oasis world (overview, six districts, three interiors).

Reuses the approved builder in docs/stills/ read-only. Run: python3 docs/stills-opus-test/world.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'stills'))
import sprites as S          # noqa: E402
import scenes as B           # noqa: E402

B.OUT = HERE / 'out'
K, VR, MK = B.K, B.VR, B.MK
load, cut, trim = B.load, B.cut, B.trim
SAND, PATH, SAND_DARK = B.SAND, B.PATH, B.SAND_DARK
PALM, PALM_S, ACACIA, ROCK, POT, JAR, SACK, BREAD = B.PALM, B.PALM_S, B.ACACIA, B.ROCK, B.POT, B.JAR, B.SACK, B.BREAD
put = B.put_person
INK = (44, 24, 21, 255)

# New villagers for the districts, drawn in the same style as the approved cast.
S.G_CAST.update({
    'saeed': dict(name='Saeed', note='baker · kufi', head='kufi', body='thobe', skin='tan',
                  h=(243, 237, 224), H=(201, 191, 168), g=(233, 218, 188), G=(196, 178, 146)),
    'huda':  dict(name='Ustadha Huda', note='teacher · khimar', head='hijab', body='abaya', skin='medium',
                  h=(58, 110, 96), H=(40, 80, 70), g=(90, 70, 60), G=(64, 50, 42), extras=['khimar']),
    'sami':  dict(name='Sami', note='camel herder · shemagh', head='shemagh', body='thobe', skin='deep',
                  h=(239, 232, 218), H=(196, 184, 160), g=(160, 120, 80), G=(120, 88, 58), p=(40, 40, 40), extras=['pattern']),
})
S.CAST.update(S.G_CAST)

DESERT_ROCK = trim(load(K / 'desert/props/desert-rocks.png').crop((0, 0, 32, 32)))
FERN = load(K / 'desert/props/desert-fern.png')
GRASS = load(K / 'desert/props/desert-grass-props.png').crop((0, 0, 16, 16))
LEAVES = load(K / 'desert/props/fallen-palm-leaves.png')
LADDER = load(K / 'desert/props/desert-ladder.png')
CLIFF_PILLAR = cut(K / 'desert/tiles/desert-cliff-tiles-1.png', 32, 32, 32, 64, tight=False)
DUNE = cut(K / 'desert/tiles/desert-cliff-tiles-1.png', 144, 80, 48, 48, tight=False)
RIPPLE = cut(K / 'desert/tiles/desert-cliff-tiles-1.png', 176, 96, 16, 16, tight=False)
PLANK = cut(K / 'desert/tiles/desert-cliff-tiles-1.png', 112, 16, 16, 16, tight=False)
POOL = cut(K / 'desert/tiles/desert-water-tiles-1.png', 48, 0, 48, 48, tight=False)
FALL = cut(K / 'desert/tiles/desert-cliff-waterfall-1.png', 0, 0, 64, 96, tight=False)
FARM = cut(K / 'base/tiles/farmland/farmland-tile.png', 16, 16, 16, 16, tight=False)
PAVE = load(MK / 'tile-pave.png')
TENT_BIG = load(K / 'base/buildings/buildings/tent/tent-big.png')
TENT_SMALL = load(K / 'base/buildings/buildings/tent/tent-small.png')
FENCEWALL = load(K / 'desert/props/desert-fencewall.png')
CAMPFIRE = cut(K / 'desert/props/desert-campfire.png', 0, 0, 16, 16)
RUGS = K / 'desert/props/desert-rugs.png'
CAMEL = trim(load(K / 'desert/animals/camel/camel-1.png').crop((0, 0, 32, 32)))
CAMEL_REST = load(MK / 'camel-rest.png')
SHEEP = load(MK / 'sheep.png').crop((0, 0, 32, 32))


def vr(name):
    return load(VR / f'{name}.png')


def speck(sc, seed, n=50):
    B.speckle(sc, seed=seed, n=n)


def channel(sc, x, y, w, h=8):
    """An irrigation channel: a narrow line of water with earth banks."""
    sc.rect(x, y - 2, w, 2, (176, 112, 74, 255))
    sc.rect(x, y, w, h, (26, 166, 181, 255))
    sc.rect(x, y + 1, w, 2, (120, 214, 226, 255))
    sc.rect(x, y + h, w, 2, (150, 94, 60, 255))


# ---------------------------------------------------------------- the overview map
def overview():
    """A Pokémon-style town map of the Oasis world: six districts, their roads, their order."""
    img = Image.new('RGBA', (320, 192), (236, 196, 138, 255))
    d = ImageDraw.Draw(img)
    for y in range(0, 192, 12):
        for x in range((y // 12 % 2) * 8, 320, 16):
            d.line([(x, y + 4), (x + 5, y + 4)], fill=(222, 178, 118, 255))
    water = (26, 166, 181, 255)
    d.ellipse([222, 58, 290, 100], fill=water, outline=INK)                 # the spring pool
    d.rectangle([236, 20, 276, 58], fill=(176, 112, 74, 255), outline=INK)   # cliff
    d.rectangle([252, 28, 260, 70], fill=(150, 220, 230, 255))               # waterfall
    road = (250, 222, 176, 255)
    for a, b in [((160, 160), (70, 118)), ((160, 160), (250, 110)), ((70, 118), (160, 96)), ((250, 110), (160, 96)),
                 ((160, 96), (110, 52)), ((110, 52), (190, 34)), ((190, 34), (200, 0))]:
        d.line([a, b], fill=INK, width=7); d.line([a, b], fill=road, width=5)

    def palm(x, y):
        d.line([(x, y), (x, y - 6)], fill=(120, 72, 48, 255), width=1)
        d.ellipse([x - 3, y - 9, x + 3, y - 5], fill=(58, 140, 70, 255), outline=(30, 80, 40, 255))

    for x in range(24, 118, 12):
        for y in (92, 106, 120, 134):
            palm(x + (y // 14 % 2) * 6, y)                                   # the groves
    for x, y in [(130, 170), (190, 172), (212, 150), (110, 150), (300, 140), (20, 40), (40, 60), (290, 150)]:
        palm(x, y)

    def house(x, y, roof):
        d.rectangle([x, y, x + 9, y + 7], fill=(230, 196, 150, 255), outline=INK)
        d.rectangle([x - 1, y - 3, x + 10, y], fill=roof, outline=INK)

    for x, y in [(150, 156), (164, 160), (170, 150)]:
        house(x, y, (47, 127, 134, 255))                                     # Palm Village
    for x, y in [(146, 88), (158, 92), (170, 86), (176, 98)]:
        house(x, y, (196, 106, 74, 255))                                     # the Souk
    d.rectangle([100, 40, 118, 54], fill=(245, 240, 227, 255), outline=INK)  # the mosque
    d.ellipse([103, 32, 115, 44], fill=(245, 240, 227, 255), outline=INK)
    d.rectangle([122, 30, 125, 54], fill=(245, 240, 227, 255), outline=INK)
    house(62, 112, (106, 61, 46, 255))                                       # farmer's hut
    for x, y in [(158, 30), (170, 36), (206, 40)]:
        d.polygon([(x, y + 8), (x + 5, y), (x + 10, y + 8)], fill=(233, 218, 188, 255), outline=INK)  # tents
    d.rectangle([188, 0, 212, 8], fill=(176, 112, 74, 255), outline=INK)    # the way on
    out = img.resize((1280, 768), Image.NEAREST)
    out.save(B.OUT / '01-overview.png')


# ---------------------------------------------------------------- district maps
def groves():
    sc = B.Scene(SAND)
    sc.rect(144, 0, 32, 192, PATH)
    for x in range(0, 128, 16):
        for y in range(128, 176, 16):
            sc.ground(FARM, x + 8, y)
    channel(sc, 0, 100, 320)
    for x in (144, 160):
        sc.ground(PLANK, x, 98)
    speck(sc, 21, 40)
    for row, y in enumerate((-30, 14, 58)):
        for x in range(-14 + (row % 2) * 20, 330, 42):
            if 120 < x < 176:
                continue
            sc.add(PALM, x, y)
    sc.add(PALM, 196, 104)
    sc.add(LADDER, 58, 26)
    sc.ground(LEAVES, 20, 112)
    sc.ground(LEAVES, 222, 150)
    for i, (x, y) in enumerate([(64, 170), (80, 172), (96, 168)]):
        sc.add([SACK, POT, SACK][i], x, y)
    sc.add(load(K / 'desert/houses/desert-house-1.1.png'), 236, 128)
    put(sc, 'omar', 13, 10, 'down', 'g', bubble='...')        # trial holder
    put(sc, 'bilal', 7, 7, 'right', 'g')
    put(sc, 'noor', 3, 9, 'down', 'g')
    put(sc, 'amal', 9, 9, 'up', 'g')
    return sc.render('02-groves-g')


def spring():
    sc = B.Scene(SAND)
    for x in range(-8, 330, 26):
        if 110 < x < 190:
            continue
        sc.ground(CLIFF_PILLAR, x, -16)
    sc.ground(FALL, 128, -24)
    sc.nine(POOL, 96, 72, 144, 64)
    speck(sc, 33, 40)
    for x, y in [(90, 70), (238, 70), (86, 120), (240, 118), (120, 136), (200, 136)]:
        sc.ground(FERN, x, y)
    sc.add(ROCK, 150, 112); sc.add(ROCK, 176, 118)
    for x, y in [(0, 60), (270, 60), (8, 130), (284, 128)]:
        sc.add(PALM, x, y)
    sc.add(ACACIA, 40, 150)
    for x, y in [(60, 100), (254, 150), (110, 160)]:
        sc.ground(B.FLOWER if x % 2 else B.FLOWER2, x, y)
    sc.rect(144, 140, 32, 52, PATH)
    put(sc, 'khadija', 4, 5, 'right', 'g', bubble='...')       # trial holder
    put(sc, 'maryam', 16, 9, 'left', 'g')
    put(sc, 'amal', 9, 10, 'up', 'g')
    return sc.render('03-spring-g')


def souk():
    sc = B.Scene(SAND)
    sc.rect(0, 96, 320, 36, PATH)
    sc.rect(144, 132, 32, 60, PATH)
    speck(sc, 44, 30)
    sc.add(vr('fruit-shop'), 2, 16)
    sc.add(vr('house-b'), 84, 20)
    sc.add(vr('signboard'), 126, 80)
    sc.add(BREAD, 125, 66, depth=200)
    sc.add(vr('tavern'), 206, -14)
    for x in (70, 180):
        sc.add(vr('lamp-post'), x, 56)
    for x in (24, 118, 216):
        sc.ground(vr('bunting-1' if x % 2 else 'bunting-2'), x, 90)
    sc.add(load(MK / 'stall-red.png'), 6, 138)
    sc.add(load(MK / 'stall-green.png'), 70, 138)
    sc.add(vr('stall-blue'), 196, 140)
    sc.add(load(MK / 'stall-orange.png'), 256, 138)
    for i, x in enumerate(range(18, 60, 14)):
        sc.add(vr(f'crate-fruit-{i + 1}'), x, 182, depth=250)
    sc.add(vr('jars'), 214, 182, depth=250)
    put(sc, 'hassan', 12, 6, 'down', 'g', bubble='...')        # trial holder
    put(sc, 'zahra', 4, 7, 'right', 'g')
    put(sc, 'abbas', 16, 6, 'left', 'g')
    put(sc, 'layla', 6, 6, 'down', 'g', bubble='heart')
    put(sc, 'saeed', 10, 7, 'left', 'g')
    put(sc, 'yusuf', 14, 7, 'up', 'g')
    put(sc, 'amal', 9, 10, 'up', 'g')
    return sc.render('04-souk-g')


def scholars():
    sc = B.Scene(SAND)
    sc.tile(PAVE, 64, 64, 192, 96)
    sc.rect(144, 160, 32, 32, PATH)
    speck(sc, 55, 20)
    sc.add(vr('house-2story-a'), 0, -20)
    sc.add(vr('mosque'), 120, -30)
    sc.add(vr('minaret'), 206, -28)
    sc.add(vr('big-house'), 236, 0)
    sc.add(vr('fountain'), 127, 92)
    for x in (72, 232):
        sc.add(vr('bench'), x, 140)
    for x, y in [(66, 64), (238, 64), (66, 146), (238, 146)]:
        sc.add(vr('potted-palm'), x, y)
    for x in (100, 206):
        sc.add(vr('pillar'), x, 58)
    sc.add(PALM, -12, 110); sc.add(PALM, 284, 110)
    put(sc, 'ibrahim', 17, 6, 'left', 'g', bubble='...')       # trial holder
    put(sc, 'huda', 2, 7, 'right', 'g')
    put(sc, 'khalid', 5, 8, 'up', 'g')
    put(sc, 'tariq', 7, 6, 'right', 'g')
    put(sc, 'amal', 9, 10, 'up', 'g')
    return sc.render('05-scholars-g')


def caravan():
    sc = B.Scene(SAND)
    import random
    rnd = random.Random(7)
    for cx, cy in [(40, 20), (270, 150), (20, 170), (150, 30), (230, 110)]:
        for _ in range(9):
            x, y = cx + rnd.randrange(-30, 30), cy + rnd.randrange(-18, 18)
            sc.rect(x, y, 6, 1, SAND_DARK); sc.rect(x + 6, y - 1, 3, 1, SAND_DARK); sc.rect(x - 2, y + 1, 2, 1, SAND_DARK)
    for i in range(8):
        sc.rect(152 + i * 20, 176 - i * 24, 32, 26, PATH)
    speck(sc, 66, 30)
    sc.add(TENT_BIG, 8, 40); sc.add(TENT_SMALL, 92, 56)
    sc.ground(cut(RUGS, 0, 0, 48, 32, tight=False), 30, 126)
    sc.add(CAMPFIRE, 74, 120)
    sc.add(CAMEL_REST, 100, 110); sc.add(CAMEL, 124, 140); sc.add(CAMEL, 40, 158)
    sc.add(FENCEWALL, 236, 16); sc.add(FENCEWALL, 268, 30)
    sc.add(DESERT_ROCK, 228, 60); sc.add(DESERT_ROCK, 296, 70)
    sc.add(vr('signpost'), 294, 0)
    sc.add(ACACIA, 180, 100)
    put(sc, 'rashid', 13, 5, 'down', 'g', bubble='...')        # trial holder, at the edge of the world
    put(sc, 'sami', 5, 9, 'right', 'g')
    put(sc, 'amal', 11, 9, 'up', 'g')
    return sc.render('06-caravan-g')


# ---------------------------------------------------------------- interiors
def oven():
    im = Image.new('RGBA', (40, 34))
    d = ImageDraw.Draw(im)
    d.ellipse([0, 2, 39, 40], fill=(186, 118, 76, 255), outline=INK)
    d.ellipse([4, 6, 35, 36], fill=(206, 138, 92, 255))
    d.rectangle([0, 26, 39, 33], fill=(160, 98, 62, 255), outline=INK)
    d.ellipse([12, 14, 27, 30], fill=(40, 20, 16, 255), outline=INK)
    d.ellipse([15, 20, 24, 29], fill=(236, 140, 50, 255))
    d.ellipse([17, 23, 22, 28], fill=(255, 214, 120, 255))
    return im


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


def bakery():
    sc = B.Scene(B.VOID)
    B.room(sc, 5, 2, 10, 8, floor=(0, 0))
    ox, oy = 80, 32
    sc.add(oven(), ox + 8, oy + 18)
    sc.add(oven(), ox + 112, oy + 18)
    counter = Image.new('RGBA', (80, 14))
    d = ImageDraw.Draw(counter)
    d.rectangle([0, 0, 79, 13], fill=(106, 61, 46, 255), outline=INK); d.rectangle([1, 1, 78, 3], fill=(150, 96, 64, 255))
    sc.add(counter, ox + 40, oy + 62)
    for x in range(ox + 44, ox + 116, 18):
        sc.add(BREAD, x, oy + 54, depth=oy + 80)
    for i, x in enumerate(range(ox + 8, ox + 60, 14)):
        sc.add(SACK if i % 2 else JAR, x, oy + 100)
    B.doormat(sc, ox + 64, oy + 122)
    put(sc, 'saeed', 9, 4, 'down', 'g')
    put(sc, 'amal', 9, 7, 'up', 'g')
    return sc.render('07-bakery-g')


def kuttab():
    sc = B.Scene(B.VOID)
    B.room(sc, 4, 2, 12, 8)
    ox, oy = 64, 32
    B.window(sc, ox + 24, oy + 2); B.window(sc, ox + 136, oy + 2)
    for x in (ox + 72, ox + 88, ox + 104):
        sc.add(cut(B.DECOR, 32, 64, 16, 32), x, oy + 2)
    rug = load(MK / 'rug-green.png')
    kids = ['layla', 'bilal', 'khalid', 'amal', 'yusuf', 'noor']
    for i, (col, row) in enumerate([(c, r) for r in range(2) for c in range(3)]):
        x, y = ox + 28 + col * 48, oy + 48 + row * 40
        sc.ground(rug, x - 12, y + 2)
        sc.add(low_desk(), x, y + 4, depth=y + 10)
        sc.add(lawh(), x + 7, y - 6, depth=y + 11)
        if kids[i] != 'noor':
            sc.add(B.person(kids[i], 'up', 'g'), x + 4, y + 10, depth=y + 40)
    put(sc, 'huda', 8, 4, 'down', 'g')
    return sc.render('08-kuttab-g')


def cave():
    sc = B.Scene((14, 10, 18, 255))
    floor = cut(K / 'base/tiles/cave/cave-floor-1.png', 32, 32, 16, 16, tight=False)
    wall = cut(K / 'base/tiles/cave/cave-walls.png', 0, 96, 48, 32, tight=False)
    x0, y0, w, h = 64, 16, 192, 160
    sc.tile(floor, x0, y0, w, h)
    sc.tile(wall, x0, y0, w, 32)
    sc.nine(POOL, x0 + 104, y0 + 60, 64, 48)
    sc.ground(cut(K / 'base/tiles/cave/cave-floor-decoration.png', 0, 0, 48, 16, tight=False), x0 + 16, y0 + 100)
    sc.ground(FALL.crop((16, 0, 48, 24)), x0 + 80, y0 + h - 24)
    sc.rect(x0 + 80, y0 + h - 2, 32, 2, (200, 240, 245, 255))
    sc.add(POT, x0 + 24, y0 + 44)
    sc.add(B.emote('!'), x0 + 27, y0 + 30, depth=999)
    put(sc, 'amal', 9, 8, 'up', 'g')
    return sc.render('09-cave-g')


def village_copy():
    return B.village('g', name='02a-village-g')


if __name__ == '__main__':
    B.OUT.mkdir(exist_ok=True)
    overview(); village_copy(); groves(); spring(); souk(); scholars(); caravan(); bakery(); kuttab(); cave()
    print(sorted(p.name for p in B.OUT.iterdir()))
