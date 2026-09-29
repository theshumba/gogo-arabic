"""The Oasis world, as stills: one overview map, the six districts, and interiors.

Same method as docs/stills/scenes.py (copied here unchanged and imported for its helpers):
every scene is composed at the art's native 16 px size and only then scaled up 4x as a whole.
District and interior screens are 320x192 (20x12 squares); the overview is 640x384 (40x24).
Run: python3 docs/stills-opus-fresh-test/oasis.py  (writes out/*.png)
"""
import random
from pathlib import Path
from PIL import Image, ImageDraw
import scenes as B
import sprites as S

OUT = Path(__file__).resolve().parent / 'out'
K, VR, MK = B.K, B.VR, B.MK
load, trim, cut = B.load, B.trim, B.cut
SAND, SAND_DARK, PATH, VOID = B.SAND, B.SAND_DARK, B.PATH, B.VOID
SCALE = 4

WATER = (0, 209, 224, 255)
WATER_DEEP = (0, 163, 168, 255)
WATER_HI = (150, 236, 240, 255)
BANK = (183, 123, 98, 255)
BANK_DARK = (135, 89, 69, 255)
SOIL = (196, 128, 80, 255)
INK = (44, 24, 21, 255)


class Sc(B.Scene):
    def __init__(self, w=320, h=192, bg=SAND):
        self.w, self.h = w, h
        self.img = Image.new('RGBA', (w, h), bg)
        self.items = []

    def render(self, name):
        for _, x, y, im in sorted(self.items, key=lambda t: t[0]):
            self.img.alpha_composite(im, (x, y))
        out = self.img.resize((self.w * SCALE, self.h * SCALE), Image.NEAREST)
        out.save(OUT / f'{name}.png')
        return out


def person(sc, key, tx, ty, d='down', bubble=None):
    B.put_person(sc, key, tx, ty, d, 'g', bubble)


def balloon(sc, kind, x, y):
    sc.add(B.emote(kind), x, y, depth=999)


def frame(path, x, y, w, h):
    return trim(load(path).crop((x, y, x + w, y + h)))


# ---------------------------------------------------------------- pieces
PALM, PALM_S, ACACIA = B.PALM, B.PALM_S, B.ACACIA
ROCK, ROCK_BIG = B.ROCK, B.ROCK_BIG
POT, JAR, SACK, POND, WELL = B.POT, B.JAR, B.SACK, B.POND, B.WELL
FLOWER, FLOWER2, BREAD = B.FLOWER, B.FLOWER2, B.BREAD
TUFT, TUFT2 = load(MK / 'tuft.png'), load(MK / 'tuft2.png')
PAVE = load(MK / 'tile-pave.png')
DECK = load(MK / 'tile-deck.png')
CAMEL, CAMEL_REST = load(MK / 'camel.png'), load(MK / 'camel-rest.png')
SHEEP = load(MK / 'sheep.png')
TENT = load(MK / 'tent.png')
CHEST = load(MK / 'chest.png')
DROCK = trim(load(K / 'desert/props/desert-rocks.png').crop((0, 0, 32, 32)))
DROCK_S = frame(K / 'desert/props/desert-rocks.png', 32, 0, 32, 32)
BONES = frame(K / 'desert/props/desert-bones.png', 0, 96, 64, 32)
SKULL = frame(K / 'desert/props/desert-bones.png', 96, 48, 32, 32)
DEAD_TREE = load(K / 'desert/props/dead-tree.png')
CACTUS = frame(K / 'desert/props/cactus.png', 0, 0, 32, 32)
FALLEN = load(K / 'desert/props/fallen-palm-leaves.png')
LADDER = load(K / 'desert/props/desert-ladder.png')
WATER_SACK = load(K / 'desert/props/water-sack-on-stick.png')
MAT = load(K / 'desert/props/sleeping-mat.png')
DRUG = [frame(K / 'desert/props/desert-rugs.png', x, y, 48, 32) for y in (0, 32, 64) for x in (0, 48)]
CAMPFIRE = frame(K / 'desert/props/desert-campfire.png', 0, 0, 16, 16)
KCAMEL = frame(K / 'desert/animals/camel/camel-1.png', 0, 0, 48, 32)
KCAMEL_WALK = frame(K / 'desert/animals/camel/camel-1.png', 96, 32, 48, 32)
KCAMEL_EAT = frame(K / 'desert/animals/camel/camel-1.png', 96, 64, 48, 32)
DUCK = frame(K / 'base/animals/duck/duck-01.png', 0, 0, 32, 32)
FROG = frame(K / 'base/animals/frog/frog-01.png', 0, 0, 32, 32)
CHICKEN = frame(K / 'base/animals/chicken/chicken-01.png', 0, 0, 32, 32)
CHICKEN2 = frame(K / 'base/animals/chicken/chicken-03.png', 0, 0, 32, 32)
SCARAB = frame(K / 'desert/animals/scarab/scarab-black.png', 0, 0, 16, 16)
CATTAIL = [frame(K / f'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/cattail-{i}-anim.png', 0, 0, 16, 16) for i in (1, 2, 3)]
LILY = frame(K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/lillypad-green-1-anim.png', 0, 0, 16, 16)
FENCE_SHEET = K / 'base/outdoor-decoration/fences.png'
TROUGH = frame(K / 'base/outdoor-decoration/water-troughs.png', 16, 0, 32, 16)
BARREL = frame(K / 'base/outdoor-decoration/barrels.png', 0, 0, 16, 32)
DGRASS = frame(K / 'desert/props/desert-grass-props.png', 0, 0, 16, 16)
FERN = load(K / 'desert/props/desert-fern.png')
DHOUSE = {n: load(K / f'desert/houses/desert-house-{n}.png') for n in ('1.1', '1.2', '1.3', '1.4', '2.1', '2.3', '3.1', '3.2', '4.2')}
FENCEWALL = load(K / 'desert/props/desert-fencewall.png')
WFALL = load(K / 'desert/tiles/desert-cliff-waterfall-2.png')
PILLAR_ROCK = WFALL.crop((37, 0, 59, 80))
_px = PILLAR_ROCK.load()
for _y in range(PILLAR_ROCK.height):
    for _x in range(PILLAR_ROCK.width):
        _r, _g, _b, _a = _px[_x, _y]
        if _a and _b > _r:
            _px[_x, _y] = (0, 0, 0, 0)
CAVE_W = K / 'base/tiles/cave/cave-walls.png'
PLANTER = frame(K / 'base/buildings/house-decor/planters.png', 96, 32, 32, 32)
BOOKS = K / 'base/buildings/house-decor/bookshelves.png'
TABLES = K / 'base/buildings/house-decor/tables.png'
PLACE = K / 'base/buildings/house-decor/placeable-decoration.png'
OPEN_BOOK = cut(PLACE, 80, 48, 16, 16)
BOWL = cut(PLACE, 112, 32, 16, 16)
SHELF_TALL = cut(BOOKS, 0, 0, 16, 32)
SHELF_WIDE = cut(BOOKS, 16, 0, 32, 32)
V = {n: load(VR / f'{n}.png') for n in (
    'mosque', 'minaret', 'fountain', 'fruit-shop', 'shop-2story', 'tavern', 'house-b', 'house-small', 'big-house',
    'house-2story-a', 'house-2story-b', 'stall-blue', 'fruit-stall', 'cart', 'cart-covered', 'bunting-1', 'bunting-2',
    'banner', 'jars', 'crate-fruit-1', 'crate-fruit-2', 'crate-fruit-3', 'crate-fruit-4', 'lamp-post', 'pillar',
    'potted-palm', 'hedge', 'bench', 'signpost', 'signboard', 'bucket', 'water-tub', 'arch-big')}
STALL = {c: load(MK / f'stall-{c}.png') for c in ('red', 'green', 'orange', 'blue')}


def ground_noise(sc, seed, n, area):
    B.speckle(sc, seed=seed, n=n, area=area)


def palm(sc, x, y, small=False):
    sc.add(PALM_S if small else PALM, x, y)


def channel(sc, x, y, w, h):
    """An irrigation channel: mud banks, water, a few ripples (they move in the game)."""
    sc.rect(x, y, w, h, BANK)
    sc.rect(x + 1, y + 1, w - 2, h - 2, BANK_DARK)
    sc.rect(x + 2, y + 2, w - 4, h - 4, WATER_DEEP)
    sc.rect(x + 2, y + 3, w - 4, h - 5, WATER)
    rnd = random.Random(x * 31 + y)
    horizontal = w > h
    for _ in range(max(w, h) // 14):
        if horizontal:
            rx, ry = rnd.randrange(x + 4, x + w - 7), y + h // 2
            sc.rect(rx, ry, 3, 1, WATER_HI)
        else:
            rx, ry = x + w // 2 - 1, rnd.randrange(y + 4, y + h - 5)
            sc.rect(rx, ry, 1, 3, WATER_HI)


def ripples(sc, x, y, w, h, n, seed=1):
    rnd = random.Random(seed)
    for _ in range(n):
        rx, ry = rnd.randrange(x, x + w - 4), rnd.randrange(y, y + h)
        sc.rect(rx, ry, 4, 1, WATER_HI)
        sc.rect(rx + 1, ry + 1, 2, 1, WATER_HI)


def planks(sc, x, y, w, h):
    for yy in range(y, y + h, 16):
        for xx in range(x, x + w, 16):
            sc.ground(DECK.crop((0, 0, min(16, x + w - xx), min(16, y + h - yy))), xx, yy)


def fence_h(sc, x, y, n):
    rail = load(FENCE_SHEET).crop((16, 0, 32, 16))
    for i in range(n):
        sc.add(rail, x + i * 16, y)


def fence_v(sc, x, y, n):
    post = load(FENCE_SHEET).crop((0, 16, 16, 32))
    for i in range(n):
        sc.add(post, x, y + i * 16)


def tannur(sc, x, y, depth=None):
    """A clay bread oven (tannur), drawn at 16 px like the counter in the approved shop."""
    im = Image.new('RGBA', (22, 22))
    d = ImageDraw.Draw(im)
    d.ellipse([0, 3, 21, 26], fill=(176, 104, 64, 255), outline=INK)
    d.rectangle([0, 19, 21, 21], fill=(0, 0, 0, 0))
    d.line([(1, 18), (20, 18)], fill=INK)
    d.rectangle([2, 12, 19, 17], fill=(150, 86, 52, 255))
    d.ellipse([6, 1, 15, 6], fill=(64, 32, 22, 255), outline=INK)
    d.pieslice([6, 10, 15, 24], 180, 360, fill=(60, 26, 18, 255), outline=INK)
    d.rectangle([8, 14, 13, 17], fill=(255, 150, 50, 255))
    d.point([(9, 13), (12, 13), (10, 12)], fill=(255, 210, 90, 255))
    d.point([(4, 8), (16, 9), (5, 14)], fill=(206, 136, 90, 255))
    sc.add(im, x, y, depth)


def table_of_bread(sc, x, y, n=3, gap=()):
    top = Image.new('RGBA', (16 * n + 4, 12))
    d = ImageDraw.Draw(top)
    d.rectangle([0, 0, top.width - 1, 9], fill=(150, 96, 64, 255), outline=INK)
    d.rectangle([2, 10, 3, 11], fill=INK); d.rectangle([top.width - 4, 10, top.width - 3, 11], fill=INK)
    sc.add(top, x, y + 8)
    for i in range(n):
        if i not in gap:
            sc.add(BREAD, x + 2 + i * 16, y - 2, depth=y + 21)


def sign_panel(sc, x, y, w=24, h=12):
    im = Image.new('RGBA', (w, h + 6))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w - 1, h - 1], fill=(106, 61, 46, 255), outline=INK)
    d.rectangle([2, 2, w - 3, h - 3], fill=(150, 96, 64, 255))
    d.rectangle([w // 2 - 1, h, w // 2, h + 5], fill=INK)
    sc.add(im, x, y)


# ---------------------------------------------------------------- 1 · Palm Village
def palm_village():
    sc = Sc()
    sc.rect(144, 0, 32, 140, PATH)
    sc.rect(40, 124, 216, 20, PATH)
    sc.rect(52, 108, 16, 18, PATH)
    sc.rect(236, 116, 16, 10, PATH)
    ground_noise(sc, 7, 60, (0, 0, 320, 192))
    B.palms_row(sc, [-14, 16, 46, 80, 108], -22)
    B.palms_row(sc, [184, 212, 244, 276, 300], -22)
    sc.add(PALM, -20, 40); sc.add(PALM, -18, 70); sc.add(PALM_S, -8, 140)
    sc.add(PALM, 292, 44); sc.add(ACACIA, 262, 150)
    sc.nine(POND, 176, 152, 96, 48)
    ripples(sc, 196, 170, 60, 14, 5, seed=4)
    sc.ground(LILY, 244, 168)
    for i, x in enumerate((178, 262)):
        sc.ground(CATTAIL[i], x, 150)
    sc.add(PALM_S, 140, 146)
    for x, y in [(10, 170), (112, 172)]:
        sc.add(DROCK, x, y)
    sc.add(load(MK / 'house-blue.png'), 24, 30)
    sc.add(load(MK / 'house-tall.png'), 206, -8)
    sc.add(load(MK / 'stall-orange.png'), 88, 70)
    sc.add(WELL, 172, 76)
    sc.add(V['signpost'], 180, 26)
    for i, (x, y) in enumerate([(106, 112), (112, 112), (122, 114)]):
        sc.add([POT, JAR, SACK][i], x, y)
    for x, y in [(78, 152), (86, 156), (232, 108)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)
    sc.add(CHICKEN, 16, 104); sc.add(CHICKEN2, 34, 116)
    sc.add(V['bench'], 100, 150)
    person(sc, 'tariq', 9, 2, 'down', '...')         # the trial: he holds the north road
    person(sc, 'fatima', 8, 7, 'down')
    person(sc, 'jaddah', 5, 9, 'right')               # out by the bench
    person(sc, 'layla', 13, 8, 'down', 'heart')       # watching the pond
    person(sc, 'maryam', 15, 7, 'down')               # at her own door
    person(sc, 'amal', 4, 7, 'right')
    return sc.render('d1-palm-village')


# ---------------------------------------------------------------- 2 · The Palm Groves
def palm_groves():
    sc = Sc()
    sc.rect(0, 0, 184, 192, SOIL)
    ground_noise(sc, 21, 40, (184, 0, 320, 192))
    sc.rect(200, 0, 32, 192, PATH)            # the path north toward the Spring
    sc.rect(232, 112, 56, 20, PATH)           # into the farm yard
    # the channels: fed from the north, one along each row of palms (water moves in the game)
    channel(sc, 186, 0, 10, 132)
    for y in (58, 122):
        channel(sc, 0, y, 192, 10)
    channel(sc, 0, 186, 192, 10)
    # palms in rows, each on dry ground between channels
    for row, top in enumerate((-8, 56, 120)):
        for i, x in enumerate(range(-8, 140, 40)):
            if (row, i) == (1, 1):
                continue
            palm(sc, x + (row % 2) * 8, top)
    sc.add(LADDER, 110, 72)                   # someone is up a palm
    sc.add(FALLEN, 12, 100); sc.add(FALLEN, 150, 32)
    for x in (44, 54):
        sc.add(SACK, x, 100)
    sc.add(V['bucket'], 70, 104)
    # the farm yard: Omar's hut, the storehouse, dates drying on mats
    sc.add(DHOUSE['1.1'], 240, -26)
    sc.add(DHOUSE['1.4'], 282, 34)
    sc.ground(MAT, 244, 140); sc.ground(MAT, 272, 146)
    for x, y in [(248, 144), (254, 148), (276, 150), (284, 152), (262, 146)]:
        sc.rect(x, y, 3, 2, (110, 52, 34, 255))
    for i, x in enumerate(range(240, 300, 14)):
        sc.add(V[f'crate-fruit-{1 + i % 4}'], x, 88)
    sc.add(SACK, 300, 96); sc.add(SACK, 304, 104)
    sc.add(CHICKEN, 290, 168)
    sc.add(TUFT, 250, 176)
    person(sc, 'omar', 16, 6, 'left', '!')     # the trial: counting the harvest
    person(sc, 'bilal', 14, 7, 'right', '?')   # trying to count the crates
    person(sc, 'maryam', 5, 6, 'up')           # holding the ladder for the date picker
    person(sc, 'tahir', 13, 3, 'left')         # watching the water come down the channel
    person(sc, 'amal', 13, 10, 'up')
    return sc.render('d2-palm-groves')


# ---------------------------------------------------------------- 3 · The Spring
def spring():
    sc = Sc()
    ground_noise(sc, 33, 50, (0, 80, 320, 192))
    sc.rect(144, 150, 32, 42, PATH)
    # the cliff: rock columns along the top, the double waterfall in the middle
    sc.rect(0, 0, 320, 60, (136, 82, 58, 255))
    for x in range(-10, 330, 18):
        if 104 <= x <= 200:
            continue
        sc.ground(PILLAR_ROCK, x, -18 + (x // 18 % 2) * 4)
    # the pool first, so the falls pour into it
    sc.nine(POND, 80, 48, 160, 96)
    ripples(sc, 100, 90, 120, 40, 12, seed=9)
    sc.ground(WFALL.crop((0, 0, 96, 80)), 112, -8)
    # stepping stones out to the falls: the way behind them
    for x, y in [(212, 124), (222, 108), (216, 92), (204, 78)]:
        sc.ground(load(K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-rocks/rock-3-water-anim.png').crop((0, 0, 16, 16)), x, y)
    # reeds and lilies on the banks
    for i, (x, y) in enumerate([(80, 60), (84, 76), (80, 116), (228, 60), (232, 124), (96, 132), (120, 134)]):
        sc.ground(CATTAIL[i % 3], x, y)
    for x, y in [(120, 100), (170, 118), (150, 96)]:
        sc.ground(LILY, x, y)
    sc.add(DUCK, 132, 104)
    sc.add(FROG, 164, 112)
    # the banks
    palm(sc, -12, 50); palm(sc, 16, 104, True); palm(sc, 270, 44); palm(sc, 292, 110)
    sc.add(ACACIA, -24, 136); palm(sc, 242, 140, True)
    for x, y in [(32, 64), (58, 150), (260, 100)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)
    sc.add(DROCK, 44, 170); sc.add(DROCK_S, 264, 170)
    sc.add(KCAMEL, 244, 72)                     # a camel drinking at the far bank
    sc.add(JAR, 44, 124); sc.add(POT, 50, 134)  # the healer's jars of herbs
    sc.add(FERN, 28, 142); sc.add(FERN, 38, 152)
    person(sc, 'khadija', 4, 8, 'right', '...')  # the trial: the healer by the water
    person(sc, 'noor', 4, 5, 'down')             # come to fill a jar
    person(sc, 'khalid', 12, 9, 'up', '!')       # he has spotted the stones
    person(sc, 'amal', 10, 10, 'up')
    return sc.render('d3-spring')


# ---------------------------------------------------------------- 4 · The Souk
def souk():
    sc = Sc()
    sc.tile(PAVE, 0, 80, 320, 112)
    sc.rect(0, 76, 320, 4, PATH)
    # shopfronts along the top: the inn, the bakery, the fruit seller, the weaver
    sc.add(V['tavern'], -4, -30)
    sc.add(V['house-b'], 108, 4)
    sc.add(V['fruit-shop'], 188, 2)
    sc.add(V['house-small'], 270, 6)
    sc.add(V['banner'], 256, 20)
    # the bakery's front: a table of loaves beside the door, the oven next to it
    table_of_bread(sc, 156, 88, 2)
    tannur(sc, 212, 82)
    # the fountain at the middle of the square
    sc.add(V['fountain'], 88, 114)
    # stalls around the square
    sc.add(STALL['red'], 8, 100)
    sc.add(JAR, 58, 124); sc.add(POT, 60, 134); sc.add(SACK, 58, 144)
    sc.add(STALL['green'], 262, 104)
    sc.add(V['fruit-stall'], 216, 156)
    sc.add(V['cart-covered'], 168, 158)
    for i, x in enumerate(range(8, 56, 14)):
        sc.add([SACK, SACK, JAR, POT][i], x, 172)
    sc.add(V['crate-fruit-2'], 262, 170); sc.add(V['crate-fruit-3'], 278, 172)
    sc.add(V['jars'], 288, 160)
    person(sc, 'hassan', 15, 7, 'down', '!')     # the trial: beside his stall
    person(sc, 'salim', 12, 5, 'down')           # the baker beside his table of loaves
    person(sc, 'zahra', 10, 7, 'up')             # buying bread
    person(sc, 'hind', 2, 9, 'up')               # at the spice stall
    person(sc, 'abbas', 13, 8, 'left')           # by the fountain
    person(sc, 'sara', 11, 8, 'left')            # watching the water
    person(sc, 'amal', 9, 11, 'up')
    return sc.render('d4-souk')


# ---------------------------------------------------------------- 5 · The Scholars' Quarter
def scholars():
    sc = Sc()
    ground_noise(sc, 51, 40, (0, 0, 320, 192))
    sc.tile(PAVE, 72, 96, 176, 64)
    sc.rect(144, 160, 32, 32, PATH)
    sc.rect(40, 116, 32, 20, PATH); sc.rect(248, 110, 32, 20, PATH)
    sc.add(V['minaret'], 86, -14)
    sc.add(V['mosque'], 120, -12)
    sc.add(V['house-2story-a'], -2, 2)            # the kuttab
    sc.add(V['big-house'], 220, -4)               # Ibrahim's library
    # the courtyard: a fountain, lamps
    sc.add(load(MK / 'fountain.png'), 144, 110)
    for x in (80, 226):
        sc.add(V['lamp-post'], x, 100)
    sc.add(OPEN_BOOK, 262, 96)                    # a book left open on the library step
    # the school garden
    sc.add(V['hedge'], 4, 150); sc.add(V['hedge'], 36, 150)
    sc.add(V['potted-palm'], 8, 118); sc.add(V['potted-palm'], 72, 150)
    sc.add(PLANTER, 270, 146); sc.add(PLANTER, 296, 150)
    sc.add(V['bench'], 280, 170)
    palm(sc, 280, 104, True)
    for x, y in [(10, 176), (30, 172), (52, 178)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)
    person(sc, 'ibrahim', 15, 6, 'down', '...')   # the trial: at the library door
    person(sc, 'aisha', 3, 6, 'right')            # bringing the children to the kuttab
    person(sc, 'khalid', 4, 7, 'up')
    person(sc, 'bilal', 2, 7, 'up')
    person(sc, 'idris', 11, 7, 'left')            # an elder crossing the courtyard
    person(sc, 'amal', 9, 10, 'up')
    return sc.render('d5-scholars-quarter')


# ---------------------------------------------------------------- 6 · The Caravan Road
def caravan_road():
    sc = Sc()
    for x, y, w, h in [(40, 160, 48, 32), (72, 128, 64, 40), (120, 96, 72, 40), (176, 56, 56, 48), (216, 0, 40, 64)]:
        sc.rect(x, y, w, h, PATH)
    ground_noise(sc, 61, 60, (0, 0, 320, 192))
    # the old fort ruins, top left: broken walls, fallen blocks
    wall_h, wall_v = FENCEWALL.crop((16, 0, 64, 16)), FENCEWALL.crop((0, 0, 16, 64))
    sc.add(wall_h, 0, 8); sc.add(wall_h.crop((0, 0, 32, 16)), 64, 8)
    sc.add(wall_v, 100, 0); sc.add(wall_v.crop((0, 16, 16, 48)), 0, 28)
    sc.add(wall_h.crop((16, 0, 48, 16)), 24, 64)
    for x, y in [(52, 30), (116, 58), (10, 70)]:
        sc.add(DROCK, x, y)
    sc.add(BONES, 138, 164)
    # the camel pen
    fence_h(sc, 8, 100, 5)
    fence_v(sc, 0, 100, 5); fence_v(sc, 88, 100, 3)
    fence_h(sc, 8, 168, 5)
    sc.add(KCAMEL_EAT, 10, 118); sc.add(CAMEL_REST, 30, 140)
    sc.add(TROUGH, 44, 110)
    # the traders' tents
    sc.add(TENT, 244, 70)
    sc.add(CAMPFIRE, 280, 164)
    sc.ground(DRUG[0], 232, 152)
    sc.add(WATER_SACK, 300, 152)
    sc.add(S.flip(KCAMEL_WALK), 150, 118)        # a camel walking the road
    sc.add(DEAD_TREE, 276, -8); sc.add(CACTUS, 150, 16); sc.add(DGRASS, 110, 150)
    sc.add(SCARAB, 190, 170)
    sc.add(V['signpost'], 196, 24)
    person(sc, 'rashid', 14, 2, 'down', '!')     # the trial: the captain at the way out
    person(sc, 'hamza', 4, 8, 'left')            # the camel driver, in the pen
    person(sc, 'mustafa', 16, 10, 'right')       # a traveller resting by the fire
    person(sc, 'amal', 6, 10, 'up')
    return sc.render('d6-caravan-road')


# ---------------------------------------------------------------- interiors
def bakery():
    sc = Sc(bg=VOID)
    B.room(sc, 4, 2, 12, 8, floor=(0, 0))
    ox, oy = 64, 32
    B.window(sc, ox + 64, oy + 2); B.window(sc, ox + 160, oy + 2)
    # two clay ovens against the back wall, loaves cooling on a shelf beside them
    tannur(sc, ox + 8, oy + 22); tannur(sc, ox + 32, oy + 22)
    shelf = Image.new('RGBA', (40, 6))
    ImageDraw.Draw(shelf).rectangle([0, 0, 39, 5], fill=(106, 61, 46, 255), outline=INK)
    sc.ground(shelf, ox + 104, oy + 20)
    for i in range(2):
        sc.ground(BREAD, ox + 107 + i * 18, oy + 6)
    sc.add(BARREL, ox + 146, oy + 18)
    sc.add(SACK, ox + 166, oy + 30); sc.add(SACK, ox + 170, oy + 42)
    sc.add(BOWL, ox + 20, oy + 48)
    # the counter: Salim behind it, loaves on top
    table_of_bread(sc, ox + 56, oy + 56, 5, gap=(1, 2))
    B.doormat(sc, ox + 80, oy + 122)
    person(sc, 'salim', 8, 5, 'down', 'heart')
    person(sc, 'zahra', 11, 7, 'up')
    person(sc, 'amal', 8, 7, 'up')
    return sc.render('i1-bakery')


def kuttab():
    sc = Sc(bg=VOID)
    B.room(sc, 3, 2, 14, 8, floor=(32, 0))
    ox, oy = 48, 32
    # the board: letters go on in the viewer, so the Arabic is typeset, not pixel-guessed
    board = Image.new('RGBA', (80, 26))
    d = ImageDraw.Draw(board)
    d.rectangle([0, 0, 79, 25], fill=(106, 61, 46, 255)); d.rectangle([2, 2, 77, 23], fill=(46, 64, 52, 255))
    sc.ground(board, ox + 72, oy + 4)
    sc.add(SHELF_WIDE, ox + 8, oy + 2); sc.add(SHELF_TALL, ox + 40, oy + 2)
    sc.add(SHELF_TALL, ox + 168, oy + 2); sc.add(SHELF_WIDE, ox + 184, oy + 2)
    sc.add(cut(B.DECOR, 32, 96, 16, 32), ox + 204, oy + 90)
    # low desks in two rows, children sitting behind them on rugs
    desk = Image.new('RGBA', (40, 12))
    dd = ImageDraw.Draw(desk)
    dd.rectangle([0, 0, 39, 8], fill=(150, 96, 64, 255), outline=INK)
    dd.line([(1, 2), (38, 2)], fill=(186, 128, 84, 255))
    dd.rectangle([2, 9, 4, 11], fill=INK); dd.rectangle([35, 9, 37, 11], fill=INK)
    sc.ground(DRUG[2], ox + 48, oy + 66); sc.ground(DRUG[3], ox + 128, oy + 66)
    for x in (ox + 52, ox + 132):
        sc.add(desk, x, oy + 54, depth=0)
        sc.add(OPEN_BOOK, x + 4, oy + 50, depth=1); sc.add(OPEN_BOOK, x + 20, oy + 50, depth=1)
    person(sc, 'aisha', 9, 4, 'down')
    person(sc, 'khalid', 7, 6, 'up')
    person(sc, 'sara', 8, 6, 'up')
    person(sc, 'layla', 12, 6, 'up')
    person(sc, 'bilal', 13, 6, 'up', '?')
    person(sc, 'amal', 10, 8, 'up')
    B.doormat(sc, ox + 96, oy + 122)
    return sc.render('i2-kuttab')


def cave():
    sc = Sc(bg=VOID)
    x0, y0, w, h = 48, 8, 224, 128
    floor = cut(K / 'base/tiles/cave/cave-floor-middle.png', 0, 0, 16, 16, tight=False)
    sc.tile(floor, x0, y0, w, h)
    face = load(CAVE_W).crop((0, 96, 48, 128))
    sc.tile(face, x0, y0, w, 32)
    # the second room, through an arch in the back wall
    sc.ground(load(K / 'base/tiles/cave/cave-doorway-1.png').crop((0, 12, 32, 48)), x0 + 160, y0)
    pebbles = load(K / 'base/tiles/cave/cave-floor-decoration.png')
    for i, (x, y) in enumerate([(x0 + 96, y0 + 80), (x0 + 176, y0 + 64), (x0 + 124, y0 + 40)]):
        sc.ground(pebbles.crop((16 * (i % 3), 0, 16 * (i % 3) + 16, 16)), x, y)
    # a still pool with a stone rim
    sc.rect(x0 + 16, y0 + 44, 48, 48, WATER_DEEP)
    sc.rect(x0 + 18, y0 + 48, 44, 40, (0, 150, 190, 255))
    sc.nine(load(CAVE_W).crop((0, 0, 48, 48)), x0 + 8, y0 + 36, 64, 64)
    ripples(sc, x0 + 26, y0 + 58, 30, 20, 3, seed=3)
    deco = K / 'base/outdoor-decoration/cave-decorations.png'
    for x, y in [(x0 + 96, y0 + 34), (x0 + 204, y0 + 50), (x0 + 84, y0 + 86)]:
        sc.add(cut(deco, 0, 16, 16, 16), x, y)
    sc.add(cut(deco, 16, 0, 16, 16), x0 + 196, y0 + 84)
    torch = cut(K / 'base/other/lantern-torch.png', 0, 0, 16, 32)
    sc.add(torch, x0 + 70, y0 + 4); sc.add(torch, x0 + 136, y0 + 4)
    sc.add(CHEST, x0 + 140, y0 + 34)
    # the back of the waterfall: the way you came in, light coming through it
    fall = WFALL.crop((12, 4, 34, 26))
    for i in range(0, w, 22):
        sc.ground(fall.crop((0, 0, min(22, w - i), 22)), x0 + i, y0 + h - 22)
    ink = (14, 10, 18, 255)
    sc.rect(x0 - 2, y0 - 2, w + 4, 2, ink); sc.rect(x0 - 2, y0 + h, w + 4, 2, ink)
    sc.rect(x0 - 2, y0, 2, h, ink); sc.rect(x0 + w, y0, 2, h, ink)
    sc.add(FROG, x0 + 70, y0 + 80)
    person(sc, 'amal', 9, 5, 'up', '?')
    return sc.render('i3-cave')


# ---------------------------------------------------------------- the overview
def overview():
    """The whole Oasis on one screen: the same art at the same pixel size, laid out as a route."""
    sc = Sc(640, 384)
    ground_noise(sc, 71, 220, (0, 0, 640, 384))
    # the roads: village north to the crossroads (Shaykh Tariq), west to the Groves, east to the
    # Spring, north into the Souk and the Scholars' Quarter, then east and out on the Caravan Road
    for x, y, w, h in [(304, 216, 32, 120), (96, 216, 352, 24), (416, 216, 32, 96), (96, 216, 32, 40),
                       (304, 136, 32, 88), (240, 136, 64, 24), (336, 136, 16, 24),
                       (448, 112, 128, 24), (544, 0, 32, 136)]:
        sc.rect(x, y, w, h, PATH)
    # 1 · Palm Village, bottom middle
    sc.add(load(MK / 'house-blue.png'), 216, 262)
    sc.add(DHOUSE['1.3'], 344, 246)
    sc.add(load(MK / 'stall-orange.png'), 248, 332)
    sc.add(WELL, 344, 322)
    sc.nine(POND, 368, 336, 80, 48)
    ripples(sc, 384, 350, 48, 16, 3, seed=5)
    for x, y in [(180, 250), (176, 320), (430, 262), (450, 300), (208, 350), (280, 358)]:
        palm(sc, x, y, small=(x % 3 == 0))
    # 2 · the Palm Groves, bottom left
    sc.rect(0, 256, 184, 128, SOIL)
    sc.rect(96, 256, 32, 128, PATH)
    channel(sc, 170, 248, 10, 136)
    for y in (312, 372):
        channel(sc, 0, y, 176, 10)
    planks(sc, 96, 312, 32, 10); planks(sc, 96, 372, 32, 10)
    for top in (248, 312):
        for x in (-8, 28, 124):
            palm(sc, x, top - 2)
    for x in (-8, 28, 124):
        palm(sc, x, 368)
    for i, x in enumerate(range(8, 88, 16)):
        sc.add(V[f'crate-fruit-{1 + i % 4}'], x, 240)
    # 2 · the Spring, bottom right
    sc.rect(464, 216, 176, 44, (136, 82, 58, 255))
    for x in range(456, 650, 18):
        if 520 <= x <= 600:
            continue
        sc.ground(PILLAR_ROCK, x, 190 + (x // 18 % 2) * 4)
    sc.nine(POND, 480, 256, 144, 96)
    sc.ground(WFALL.crop((0, 0, 96, 80)), 520, 190)
    ripples(sc, 496, 300, 110, 40, 8, seed=6)
    for x, y in [(480, 280), (608, 300), (500, 336)]:
        sc.ground(CATTAIL[x % 3], x, y)
    palm(sc, 600, 340, True); sc.add(ACACIA, 420, 330)
    # 3 · the Souk, top left
    sc.tile(PAVE, 16, 80, 240, 96)
    sc.add(V['tavern'], 8, -30)
    sc.add(V['house-b'], 118, 4)
    sc.add(V['fruit-shop'], 196, 2)
    sc.add(V['fountain'], 104, 96)
    sc.add(STALL['red'], 24, 96); sc.add(STALL['green'], 196, 104); sc.add(STALL['blue'], 24, 146)
    sc.add(V['cart-covered'], 186, 150)
    # 3 · the Scholars' Quarter, top middle
    sc.tile(PAVE, 304, 96, 144, 40)
    sc.add(V['minaret'], 300, -16)
    sc.add(V['mosque'], 334, -12)
    sc.add(V['house-small'], 408, 22)
    sc.add(load(MK / 'fountain.png'), 360, 98)
    # 4 · the Caravan Road, top right, leaving for the next world
    fence_h(sc, 488, 20, 3); fence_v(sc, 480, 20, 4); fence_h(sc, 488, 76, 3)
    sc.add(KCAMEL_EAT, 488, 34)
    sc.add(TENT, 584, 20)
    sc.add(CAMEL_REST, 592, 128)
    sc.add(V['signpost'], 526, 8)
    # the world's edge: rocks and a dead tree between districts
    for x, y in [(0, 190), (40, 196), (214, 190), (452, 170), (620, 180)]:
        sc.add(DROCK, x, y)
    # the six people who hold the trials, each standing where theirs is held
    person(sc, 'tariq', 19, 13, 'down')
    person(sc, 'omar', 6, 15, 'down')
    person(sc, 'khadija', 28, 18, 'right')
    person(sc, 'hassan', 9, 9, 'down')
    person(sc, 'ibrahim', 26, 7, 'down')
    person(sc, 'rashid', 34, 1, 'down')
    person(sc, 'amal', 19, 19, 'up')
    return sc.render('00-oasis-overview')


def cast_sheet():
    keys = list(S.G_CAST)
    per = 12
    rows = (len(keys) + per - 1) // per
    img = Image.new('RGBA', (8 + per * 54, rows * 40 + 8), SAND)
    for i, k in enumerate(keys):
        x, y = 8 + (i % per) * 54, 8 + (i // per) * 40
        for j, dirn in enumerate(('down', 'side', 'up')):
            img.alpha_composite(S.cast_sprite(k, dirn), (x + j * 16, y))
    img.resize((img.width * 4, img.height * 4), Image.NEAREST).save(OUT / 'cast.png')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    overview()
    palm_village(); palm_groves(); spring(); souk(); scholars(); caravan_road()
    bakery(); kuttab(); cave()
    cast_sheet()
    print(sorted(p.name for p in OUT.iterdir()))
