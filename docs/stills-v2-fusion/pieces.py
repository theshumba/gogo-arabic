"""Shared art and small builders for the big district maps.

Everything is cut from art already on disk at its native 16 px size (Kenmi, VectoRaith and the
approved mockup pieces). The small drawn pieces (channels, planks, dunes, signs) are the ones from
Sonnet's Oasis stills, kept as they were because Melusi liked them.
"""
import random
from PIL import Image, ImageDraw
from lib import *

# ---------------------------------------------------------------- colours
SOIL = (196, 128, 80, 255)          # tilled or damp earth in the groves
SOIL_DARK = (176, 112, 74, 255)
STONE = (176, 150, 128, 255)        # the grey ground past the world's edge
GREY_SAND = (196, 150, 112, 255)
ROAD = (214, 170, 132, 255)
LIP = (196, 132, 84, 255)           # stone lip of a channel
EDGE = (135, 89, 69, 255)
CLIFF_FACE = (136, 82, 58, 255)


def frame(path, x, y, w, h, tight=True):
    return cut(path, x, y, w, h, tight=tight)


# ---------------------------------------------------------------- ground tiles
PAVE = load(MK / 'tile-pave.png')
GRASS = load(MK / 'tile-grass.png')
GRASS9 = load(MK / 'grass9.png')
DECK = load(MK / 'tile-deck.png')
FARM9 = frame(K / 'base/tiles/farmland/farmland-tile.png', 0, 0, 48, 48, tight=False)
GRASS_BLOB = frame(K / 'desert/tiles/desert-grass.png', 0, 48, 32, 32, tight=False)   # a round patch of grass on sand
POOL = frame(K / 'desert/tiles/desert-water-tiles-1.png', 48, 0, 48, 48, tight=False)   # rock-rimmed pool, nine-slice
CLIFF1 = K / 'desert/tiles/desert-cliff-tiles-1.png'
CLIFF_PILLAR = frame(CLIFF1, 32, 32, 32, 64, tight=False)
DFALL = K / 'desert/tiles/desert-cliff-waterfall-1.png'
WFALL2 = load(K / 'desert/tiles/desert-cliff-waterfall-2.png')
PILLAR_ROCK = WFALL2.crop((37, 0, 59, 80))
_px = PILLAR_ROCK.load()
for _y in range(PILLAR_ROCK.height):
    for _x in range(PILLAR_ROCK.width):
        _r, _g, _b, _a = _px[_x, _y]
        if _a and _b > _r:
            _px[_x, _y] = (0, 0, 0, 0)
DBRIDGE_V = frame(K / 'desert/tiles/desert-bridge.png', 96, 0, 48, 64)

# ---------------------------------------------------------------- trees and plants
KPALM = frame(K / 'desert/props/palm-tree-2.png', 32, 0, 48, 48)      # a second palm, with its shadow
KPALM_TALL = frame(K / 'desert/props/palm-tree-1.png', 48, 0, 48, 64)
DEAD_TREE = load(K / 'desert/props/dead-tree.png')
HALF_DEAD = load(K / 'desert/props/halfdead-tree.png')
DEAD_BUSH = load(K / 'desert/props/dead-bush.png')
CACTUS = frame(K / 'desert/props/cactus.png', 41, 4, 13, 26)
CACTUS_B = frame(K / 'desert/props/cactus.png', 0, 0, 32, 32)
CACTUS_FLOWER = frame(K / 'desert/props/cactus.png', 160, 32, 32, 32)
FERN = load(K / 'desert/props/desert-fern.png')
DGRASS = [frame(K / 'desert/props/desert-grass-props.png', x, 0, 16, 16) for x in (0, 16, 32)]
LEAVES = load(K / 'desert/props/fallen-palm-leaves.png')
TUFTS = [load(MK / 'tuft.png'), load(MK / 'tuft2.png')]
WHEAT, CORN, CARROT = load(MK / 'wheat.png'), load(MK / 'corn.png'), load(MK / 'carrot.png')
SCARECROW = load(MK / 'scarecrow.png')
WP = K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/'
CATTAIL = [frame(WP / f'cattail-{i}-anim.png', 0, 0, 16, 16) for i in (1, 2, 3)]
LILY = [frame(WP / 'lillypad-green-1-anim.png', i * 16, 0, 16, 16) for i in range(3)]
WGRASS = frame(WP / 'water-grass-1-anim.png', 0, 0, 16, 16)
WROCK = frame(K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-rocks/rock-3-water-anim.png', 0, 0, 16, 16)

# ---------------------------------------------------------------- animals
DUCK = frame(K / 'base/animals/duck/duck-01.png', 0, 0, 32, 32)
DUCK2 = frame(K / 'base/animals/duck/duck-01.png', 32, 0, 32, 32)
GOOSE = frame(K / 'base/animals/goose/goose-01.png', 0, 0, 32, 32)
CHICKEN = frame(K / 'base/animals/chicken/chicken-01.png', 0, 0, 32, 32)
CHICKEN2 = frame(K / 'base/animals/chicken/chicken-03.png', 0, 0, 32, 32)
FROG = frame(K / 'base/animals/frog/frog-01.png', 0, 0, 32, 32)
KSHEEP = frame(K / 'base/animals/sheep/sheep-01.png', 0, 0, 32, 32)
KSHEEP_DOWN = frame(K / 'base/animals/sheep/sheep-01.png', 0, 32, 32, 32)
KCAMEL = frame(K / 'desert/animals/camel/camel-1.png', 0, 0, 48, 32)
KCAMEL_WALK = frame(K / 'desert/animals/camel/camel-1.png', 96, 32, 48, 32)
KCAMEL_EAT = frame(K / 'desert/animals/camel/camel-1.png', 96, 64, 48, 32)
SCARAB = frame(K / 'desert/animals/scarab/scarab-black.png', 0, 0, 16, 16)
BUTTERFLY = frame(K / 'base/animals/butterfly/butterfly.png', 0, 0, 16, 16)

# ---------------------------------------------------------------- props
PSACK = [frame(K / 'desert/props/desert-pots-sacks.png', i * 16, 0, 16, 16) for i in range(5)]
GOLD_POTS = [frame(K / 'desert/props/golden-pots.png', i * 16, 0, 16, 16) for i in range(3)]
FIRE = frame(K / 'desert/props/fire-pit.png', 32, 0, 16, 16)
FIRE_OUT = frame(K / 'desert/props/fire-pit.png', 0, 0, 16, 16)
CAMPFIRE = frame(K / 'desert/props/desert-campfire.png', 50, 2, 12, 13)
HAY = frame(K / 'base/outdoor-decoration/hay-bales.png', 0, 0, 16, 16)
HAY_LONG = frame(K / 'base/outdoor-decoration/hay-bales.png', 16, 0, 32, 16)
TROUGH = frame(K / 'base/outdoor-decoration/water-troughs.png', 16, 0, 32, 16)
TROUGH_V = frame(K / 'base/outdoor-decoration/water-troughs.png', 0, 0, 16, 32)
BARREL = frame(K / 'base/outdoor-decoration/barrels.png', 0, 0, 16, 32)
KWELL = load(K / 'base/outdoor-decoration/well.png')
RUGS = [frame(K / 'desert/props/desert-rugs.png', x, y, 48, 32) for y in (0, 32, 64) for x in (0, 48)]
RUG_R, RUG_G, RUG_B = load(MK / 'rug-red.png'), load(MK / 'rug-green.png'), load(MK / 'rug-blue.png')
MAT = load(K / 'desert/props/sleeping-mat.png')
BONES = frame(K / 'desert/props/desert-bones.png', 125, 17, 25, 31)
BONES_S = frame(K / 'desert/props/desert-bones.png', 0, 0, 32, 32)
SKULL = frame(K / 'desert/props/desert-bones.png', 96, 48, 32, 32)
LADDER = load(K / 'desert/props/desert-ladder.png')
WATER_SACK = load(K / 'desert/props/water-sack-on-stick.png')
OBELISK = load(MK / 'obelisk.png')
TENT_BIG = load(K / 'base/buildings/buildings/tent/tent-big.png')
TENT_SMALL = load(K / 'base/buildings/buildings/tent/tent-small.png')
CHEST = load(MK / 'chest.png')
BOAT = load(MK / 'boat.png')
RUG_STAND = load(MK / 'pergola.png')          # a carpet hung on a pole: the weaver's sign
LOG_SEAT = frame(K / 'base/outdoor-decoration/camp-decor.png', 16, 0, 16, 16)
TORCH = frame(K / 'base/other/lantern-torch.png', 0, 0, 16, 32)
TEMPLE_PARTS = K / 'desert/temple/temple-house-interior.png'
FENCEWALL = load(K / 'desert/props/desert-fencewall.png')
WALL_H = FENCEWALL.crop((16, 0, 64, 16))
WALL_V = FENCEWALL.crop((0, 0, 16, 64))
FENCE = K / 'base/outdoor-decoration/fences.png'
FH = frame(FENCE, 21, 3, 38, 11)      # two rails, three posts
FV = frame(FENCE, 5, 3, 6, 43)        # a run of post-and-rail, standing
FEND = frame(FENCE, 5, 51, 6, 11)     # a single post
SFENCE = K / 'base/outdoor-decoration/stone-fence-small.png'
FOODS = K / 'base/icons/outline/food-icons-outline.png'
DECO = K / 'base/buildings/house-decor/placeable-decoration.png'
TABLE = frame(K / 'base/buildings/house-decor/tables.png', 0, 8, 32, 24)
DHOUSE = {n: load(K / f'desert/houses/desert-house-{n}.png') for n in
          ('1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '4.4')}
HOUSE = {n: load(MK / f'house-{n}.png') for n in ('blue', 'tall', 'arch', 'big', 'lime', 'stone')}
FISHER_HOUSE = load(MK / 'fisher-house.png')
STALLS = {c: load(MK / f'stall-{c}.png') for c in ('red', 'green', 'orange', 'blue')}


def icon16(im):
    out = Image.new('RGBA', (16, 16))
    out.alpha_composite(im, ((16 - im.width) // 2, (16 - im.height) // 2))
    return out


OPEN_BOOK = icon16(cut(DECO, 83, 54, 9, 8))
DATES = cut(FOODS, 0, 0, 16, 16, tight=False)


# ---------------------------------------------------------------- water
def channel_h(sc, x, y, w, h=12):
    """A stone-lipped irrigation channel running left to right."""
    sc.rect(x, y - 2, w, h + 4, LIP)
    sc.rect(x, y - 1, w, 1, SAND_LIGHT)
    sc.rect(x, y, w, h, WATER_D)
    sc.rect(x, y + 1, w, h - 2, WATER)
    for i in range(x + 4, x + w - 6, 22):
        sc.rect(i, y + 3, 6, 1, WATER_L)
        sc.rect(i + 9, y + 7, 5, 1, WATER_L)
    sc.rect(x, y + h, w, 1, EDGE)


def channel_v(sc, x, y, h, w=10):
    sc.rect(x - 2, y, w + 4, h, LIP)
    sc.rect(x - 1, y, 1, h, SAND_LIGHT)
    sc.rect(x, y, w, h, WATER_D)
    sc.rect(x + 1, y, w - 2, h, WATER)
    for j in range(y + 4, y + h - 4, 18):
        sc.rect(x + 3, j, 1, 5, WATER_L)
        sc.rect(x + 6, j + 8, 1, 4, WATER_L)
    sc.rect(x + w, y, 1, h, EDGE)


def plank_bridge(sc, x, y, w=32, h=20):
    """A plank crossing: planks lie across the way you walk, with a dark rail either side."""
    sc.rect(x, y, w, h, (150, 96, 64, 255))
    for j in range(2, h, 4):
        sc.rect(x, y + j, w, 1, (106, 61, 46, 255))
    sc.rect(x, y, 3, h, (74, 41, 32, 255)); sc.rect(x + w - 3, y, 3, h, (74, 41, 32, 255))
    sc.rect(x, y, w, 1, INK); sc.rect(x, y + h - 1, w, 1, INK)


def plank_bridge_v(sc, x, y, w=20, h=32):
    sc.rect(x, y, w, h, (150, 96, 64, 255))
    for i in range(2, w, 4):
        sc.rect(x + i, y, 1, h, (106, 61, 46, 255))
    sc.rect(x, y, w, 3, (74, 41, 32, 255)); sc.rect(x, y + h - 3, w, 3, (74, 41, 32, 255))
    sc.rect(x, y, 1, h, INK); sc.rect(x + w - 1, y, 1, h, INK)


def ripples(sc, x, y, w, h, n, seed=1):
    rnd = random.Random(seed)
    for _ in range(n):
        rx, ry = rnd.randrange(x, x + w - 4), rnd.randrange(y, y + h)
        sc.rect(rx, ry, 4, 1, WATER_L)
        sc.rect(rx + 1, ry + 1, 2, 1, WATER_L)


def waterfall_block(cave=True):
    """96x96 of Kenmi's desert waterfall: two falls between three rock pillars, with a cave mouth in the middle pillar."""
    blk = load(DFALL).crop((0, 0, 96, 96))
    if cave:
        d = ImageDraw.Draw(blk)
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


# ---------------------------------------------------------------- ground dressing
def dune(sc, x, y, w, h):
    """A low dune: a lit crest and a shaded lee side, no outline."""
    d = ImageDraw.Draw(sc.img)
    d.ellipse([x + 3, y + 4, x + w + 3, y + h + 4], fill=SAND_DARK)
    d.ellipse([x, y, x + w, y + h], fill=SAND_LIGHT)
    d.ellipse([x + w // 5, y + h // 3, x + w + 1, y + h + 2], fill=SAND)
    d.arc([x, y, x + w, y + h], 200, 340, fill=(248, 212, 166, 255), width=2)
    d.line([(x + w // 3, y + h + 1), (x + w - w // 6, y + h + 1)], fill=SAND_DARK)


def drift(sc, x, y, w, h):
    """A soft lighter patch of sand, the kind that makes a plaza or a yard read as ground, not paint."""
    ImageDraw.Draw(sc.img).ellipse([x, y, x + w, y + h], fill=SAND_LIGHT)


def road_dashes(sc, x, y, w, h, step=12):
    """The Caravan Road's centre line: paired dark dashes down a wide road."""
    if h > w:
        for yy in range(y + 4, y + h - 4, step):
            sc.rect(x + w // 2 - 8, yy, 1, 5, SAND_DARK); sc.rect(x + w // 2 + 7, yy, 1, 5, SAND_DARK)
    else:
        for xx in range(x + 4, x + w - 4, step):
            sc.rect(xx, y + h // 2 - 8, 5, 1, SAND_DARK); sc.rect(xx, y + h // 2 + 7, 5, 1, SAND_DARK)


def tuft_line(sc, pts, seed=1):
    rnd = random.Random(seed)
    for x, y in pts:
        sc.ground(TUFTS[rnd.randrange(2)], x, y)


def flowers(sc, pts):
    for x, y in pts:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)


def grass_patch(sc, x, y, w, h, seed=1):
    """A meadow: round grass patches overlapping on a jittered grid, so the edge is soft, not a box."""
    rnd = random.Random(seed)
    for yy in range(y, y + h - 24, 14):
        for xx in range(x, x + w - 24, 15):
            sc.ground(GRASS_BLOB, xx + rnd.randrange(-4, 4), yy + rnd.randrange(-4, 4))


def farm_plot(sc, x, y, w, h, crop=None, rows=None):
    """A tilled plot, with a crop standing in rows if given."""
    sc.nine(FARM9, x, y, w, h)
    if crop is not None:
        for yy in range(y + 4, y + h - 12, 16):
            for xx in range(x + 4, x + w - 8, 16):
                sc.add(crop, xx, yy - 16 + 8, depth=yy + 8)


# ---------------------------------------------------------------- fences and walls
def fence_h(sc, x, y, sections):
    for i in range(sections):
        sc.add(FH, x + i * 32, y, depth=y + 11)


def fence_v(sc, x, y, runs):
    for i in range(runs):
        sc.add(FV, x, y + i * 32, depth=y + i * 32 + 43)
    sc.add(FEND, x, y + runs * 32, depth=y + runs * 32 + 12)


def pen(sc, x, y, w_sections, h_runs):
    """A closed post-and-rail pen with a gap for the gate on the bottom rail."""
    fence_h(sc, x, y, w_sections)
    fence_v(sc, x, y, h_runs)
    fence_v(sc, x + w_sections * 32 - 6, y, h_runs)
    fence_h(sc, x, y + h_runs * 32 + 8, w_sections - 1)


def hedge_run(sc, x, y, n, vertical=False):
    h = vr('hedge')
    for i in range(n):
        if vertical:
            sc.add(h, x, y + i * 13)
        else:
            sc.add(h, x + i * 29, y)


def stone_wall_h(sc, x, y, n):
    """A continuous low wall: end caps from the desert wall sheet, the middle piece repeated between."""
    left, mid, right = FENCEWALL.crop((16, 0, 32, 16)), FENCEWALL.crop((32, 0, 48, 16)), FENCEWALL.crop((48, 0, 64, 16))
    im = Image.new('RGBA', (n * 48, 16))
    im.alpha_composite(left, (0, 0))
    for i in range(1, n * 3 - 1):
        im.alpha_composite(mid, (i * 16, 0))
    im.alpha_composite(right, (n * 48 - 16, 0))
    sc.add(im, x, y, depth=y + 14)


def rock_line(sc, pts, seed=2):
    rnd = random.Random(seed)
    for x, y in pts:
        sc.add(SMALL_ROCKS[rnd.randrange(len(SMALL_ROCKS))], x, y)


def palms(sc, pts, kind=None):
    for i, (x, y) in enumerate(pts):
        im = kind if kind is not None else (PALM, KPALM, PALM, PALM_S)[i % 4]
        sc.add(im, x, y)


def border(sc, gaps=(), seed=5, trees=None, rocks=True):
    """Fence the whole map with palms (and the odd acacia and rock) so no edge is open sand.

    gaps: list of (side, start, end) in native px along that side where nothing is placed (exits).
    """
    rnd = random.Random(seed)
    trees = trees or [PALM, PALM, KPALM, PALM_S, ACACIA]

    def blocked(side, p):
        return any(s == side and a <= p <= b for s, a, b in gaps)

    def pick():
        return trees[rnd.randrange(len(trees))]

    x = -14
    while x < sc.w:                                  # top
        if not blocked('top', x + 20):
            sc.add(pick(), x, -22 + rnd.randrange(0, 10))
        x += rnd.randrange(26, 36)
    x = -10
    while x < sc.w:                                  # bottom
        if not blocked('bottom', x + 20):
            im = pick()
            sc.add(im, x, sc.h - im.height + rnd.randrange(0, 12))
        x += rnd.randrange(26, 38)
    y = 20
    while y < sc.h - 40:                             # left
        if not blocked('left', y + 20):
            sc.add(pick(), -16 + rnd.randrange(0, 8), y)
        y += rnd.randrange(30, 44)
    y = 26
    while y < sc.h - 40:                             # right
        if not blocked('right', y + 20):
            im = pick()
            sc.add(im, sc.w - im.width + 8 + rnd.randrange(0, 8), y)
        y += rnd.randrange(30, 44)
    if rocks:
        for _ in range(sc.w // 60):
            side = rnd.choice(('top', 'bottom'))
            rx = rnd.randrange(0, sc.w - 16)
            ry = 30 if side == 'top' else sc.h - 26
            if not blocked(side, rx):
                sc.add(SMALL_ROCKS[rnd.randrange(len(SMALL_ROCKS))], rx, ry + rnd.randrange(-6, 6))


def exit_marks(sc, x, y, vertical=True):
    """Two big rocks either side of a road where it leaves the map."""
    if vertical:
        sc.add(BIG_ROCK, x - 30, y); sc.add(BIG_ROCK, x + 34, y)
    else:
        sc.add(BIG_ROCK, x, y - 30); sc.add(BIG_ROCK, x, y + 34)


# ---------------------------------------------------------------- shop dressing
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
    elif kind == 'pots':
        for i, it in enumerate([PSACK[1], PSACK[3], GOLD_POTS[0], PSACK[4]]):
            sc.add(it, x + 3 + i * 11, base, depth=y + 49)
    elif kind == 'rugs':
        sc.ground(RUG_R.crop((0, 0, 40, 12)), x + 4, base + 2)
        sc.ground(RUG_B.crop((0, 0, 40, 10)), x + 4, base + 12)
    elif kind == 'bread':
        for i in range(3):
            sc.add(BREAD, x + 2 + i * 15, base, depth=y + 49)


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


def washing_line(sc, x, y, w):
    """Rugs hung out to air on a line between two posts: the weaver's sign."""
    sc.add(FEND, x, y + 8, depth=y + 30); sc.add(FEND, x + w - 6, y + 8, depth=y + 30)
    sc.rect(x + 2, y + 9, w - 4, 1, INK)
    for i, rug in enumerate((RUG_R, RUG_G, RUG_B)):
        rx = x + 6 + i * 20
        if rx + 16 <= x + w - 6:
            sc.add(rug.crop((8, 0, 24, 16)), rx, y + 10, depth=y + 31)


def anvil():
    im = Image.new('RGBA', (16, 12))
    d = ImageDraw.Draw(im)
    d.rectangle([3, 8, 12, 11], fill=(60, 58, 64, 255), outline=INK)
    d.rectangle([1, 3, 14, 7], fill=(96, 94, 104, 255), outline=INK)
    d.line([(2, 4), (13, 4)], fill=(150, 148, 160, 255))
    return im


def cast_people(sc, people):
    for key, tx, ty, d, *rest in people:
        bubble = rest[0] if rest else None
        put_person(sc, key, tx, ty, d, bubble=bubble)
