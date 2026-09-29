"""Shared pieces for the Oasis stills, v2 (big districts and screen sizes).

Every scene is composed at the art's native size (16 px squares) and only then scaled up as a
whole, so every piece in a scene shares one pixel size. District maps are 60x40 to 100x60
squares and render whole; screen shots are crops of the same map, centred on one spot, at the
zoom for that screen (phone 2x, laptop 3x, monitor 4x). Nothing here edits files outside this
folder.
"""
import random
from pathlib import Path
from PIL import Image, ImageDraw
import sprites as S

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = HERE / 'out'
K = ROOT / 'public/assets/kenmi'
VR = ROOT / 'public/assets/vectoraith'
MK = ROOT / 'docs/mockups/assets'

SAND = (228, 160, 102, 255)
SAND_DARK = (211, 143, 88, 255)
SAND_LIGHT = (240, 190, 138, 255)
PATH = (236, 180, 127, 255)
PATH_DARK = (224, 162, 108, 255)
SOIL = (196, 128, 80, 255)
SOIL_DARK = (176, 112, 74, 255)
VOID = (22, 18, 28, 255)
INK = (44, 24, 21, 255)
PAPER = (255, 248, 232, 255)
WATER = (0, 209, 224, 255)
WATER_D = (0, 163, 168, 255)
WATER_L = (9, 221, 236, 255)
WATER_HI = (150, 236, 240, 255)
BANK = (183, 123, 98, 255)
BANK_DARK = (135, 89, 69, 255)
CLAY, CLAY_L, CLAY_D = (196, 132, 84, 255), (226, 166, 112, 255), (150, 96, 64, 255)
WOOD, WOOD_L, WOOD_D = (106, 61, 46, 255), (150, 96, 64, 255), (74, 41, 32, 255)


def load(p):
    return Image.open(p).convert('RGBA')


def trim(im):
    bb = im.getbbox()
    return im.crop(bb) if bb else im


def cut(p, x, y, w, h, tight=True):
    im = load(p).crop((x, y, x + w, y + h))
    return trim(im) if tight else im


def flipx(im):
    return im.transpose(Image.FLIP_LEFT_RIGHT)


class Scene:
    def __init__(self, w, h, bg=SAND):
        """w, h in pixels."""
        self.w, self.h = w, h
        self.img = Image.new('RGBA', (w, h), bg)
        self.items = []

    @classmethod
    def tiles(cls, tw, th, bg=SAND):
        return cls(tw * 16, th * 16, bg)

    def rect(self, x, y, w, h, col):
        ImageDraw.Draw(self.img).rectangle([x, y, x + w - 1, y + h - 1], fill=col)

    def tile(self, t, x, y, w, h):
        for yy in range(y, y + h, t.height):
            for xx in range(x, x + w, t.width):
                self.img.alpha_composite(t.crop((0, 0, min(t.width, x + w - xx), min(t.height, y + h - yy))), (xx, yy))

    def ground(self, im, x, y):
        self.img.alpha_composite(im, (x, y))

    def add(self, im, x, y, depth=None):
        """Standing object; x, y is its top-left; drawn in order of its base line."""
        self.items.append((depth if depth is not None else y + im.height, x, y, im))

    def nine(self, piece, x, y, w, h):
        c = piece.width // 3
        parts = {(i, j): piece.crop((i * c, j * c, i * c + c, j * c + c)) for i in range(3) for j in range(3)}
        for yy in range(y, y + h, c):
            for xx in range(x, x + w, c):
                i = 0 if xx == x else 2 if xx + c >= x + w else 1
                j = 0 if yy == y else 2 if yy + c >= y + h else 1
                self.img.alpha_composite(parts[(i, j)], (xx, yy))

    def flush(self):
        for _, x, y, im in sorted(self.items, key=lambda t: t[0]):
            self.img.alpha_composite(im, (x, y))
        self.items = []

    def render(self, name, scale=2):
        self.flush()
        out = self.img.resize((self.w * scale, self.h * scale), Image.NEAREST)
        out.save(OUT / f'{name}.png')
        return out

    def shot(self, name, cx, cy, tw, th, zoom, lines=None):
        """Crop a window tw x th squares centred on square (cx, cy), and scale it by zoom."""
        self.flush()
        x = min(max(cx * 16 + 8 - tw * 8, 0), self.w - tw * 16)
        y = min(max(cy * 16 + 8 - th * 8, 0), self.h - th * 16)
        crop = self.img.crop((x, y, x + tw * 16, y + th * 16))
        if lines:
            textbox(crop, lines)
        crop.resize((tw * 16 * zoom, th * 16 * zoom), Image.NEAREST).save(OUT / f'{name}.png')


# ---------------------------------------------------------------- text box
_FONTS = {}


def _font(path, size):
    key = (str(path), size)
    if key not in _FONTS:
        from PIL import ImageFont
        _FONTS[key] = ImageFont.truetype(str(path), size)
    return _FONTS[key]


def textbox(im, lines):
    """A Platinum-style dialogue box at the foot of a native-resolution shot.
    lines: [(text, 'en'|'ar')] — Arabic is reshaped and right-aligned, fully vowelled."""
    import arabic_reshaper
    from bidi.algorithm import get_display
    en = _font(HERE / 'assets/PixeloidSans.ttf', 9)
    ar = _font(HERE / 'assets/PixelAE-Regular.ttf', 15)
    w, h = im.size
    lh = [(t, ln) for t, ln in lines]
    bh = 8 + sum(17 if ln == 'ar' else 11 for _, ln in lh)
    x0, y0 = 4, h - bh - 4
    d = ImageDraw.Draw(im)
    d.rectangle([x0, y0, w - 5, h - 5], fill=PAPER, outline=INK)
    d.rectangle([x0 + 2, y0 + 2, w - 7, h - 7], outline=(150, 96, 64, 255))
    ty = y0 + 5
    for text, lang in lh:
        if lang == 'ar':
            shaped = get_display(arabic_reshaper.reshape(text))
            d.text((w - 13, ty), shaped, font=ar, fill=INK, anchor='ra')
            ty += 17
        else:
            d.text((x0 + 7, ty), text, font=en, fill=INK)
            ty += 11


# ---------------------------------------------------------------- ground dressing
def speckle(sc, seed=3, n=46, area=None, dark=0.55):
    """Small sand tufts and darker grains so the ground is not a flat sheet."""
    rnd = random.Random(seed)
    tufts = [load(MK / 'tuft.png'), load(MK / 'tuft2.png')]
    x0, y0, x1, y1 = area or (0, 0, sc.w, sc.h)
    for _ in range(n):
        x, y = rnd.randrange(x0, x1 - 8), rnd.randrange(y0, y1 - 8)
        if rnd.random() < 1 - dark:
            sc.ground(tufts[rnd.randrange(2)], x, y)
        else:
            sc.rect(x, y, 2, 1, SAND_DARK)


def grains(sc, seed, n, area, col):
    rnd = random.Random(seed)
    x0, y0, x1, y1 = area
    for _ in range(n):
        sc.rect(rnd.randrange(x0, x1 - 3), rnd.randrange(y0, y1 - 1), rnd.choice((2, 3)), 1, col)


def ripples(sc, x, y, w, h, n, seed=1):
    """Short light strokes on water (they move in the game)."""
    rnd = random.Random(seed)
    for _ in range(n):
        rx, ry = rnd.randrange(x, x + w - 4), rnd.randrange(y, y + h)
        sc.rect(rx, ry, 4, 1, WATER_HI)
        sc.rect(rx + 1, ry + 1, 2, 1, WATER_HI)


# ---------------------------------------------------------------- balloons
def emote(kind):
    """An 11x12 speech balloon: the faceless cast's face."""
    g = {
        '!': ["....k....", "....k....", "....k....", "....k....", ".........", "....k...."],
        '?': ["...kkk...", "..k...k..", ".....k...", "....k....", ".........", "....k...."],
        '...': [".........", ".........", ".........", ".k..k..k.", ".........", "........."],
        'heart': [".........", "..rr.rr..", ".rrrrrrr.", "..rrrrr..", "...rrr...", "....r...."],
        'talk': [".........", "..kkkkk..", "..k...k..", "..kkkkk..", ".........", "........."],
    }[kind]
    cols = {'k': (44, 24, 21, 255), 'r': (166, 66, 50, 255)}
    im = Image.new('RGBA', (11, 12))
    d = ImageDraw.Draw(im)
    d.rectangle([1, 0, 9, 8], fill=PAPER)
    d.rectangle([0, 1, 10, 7], fill=PAPER)
    d.line([(2, 0), (8, 0)], fill=INK); d.line([(2, 8), (8, 8)], fill=INK)
    d.line([(0, 2), (0, 6)], fill=INK); d.line([(10, 2), (10, 6)], fill=INK)
    for p in [(1, 1), (9, 1), (1, 7), (9, 7)]:
        im.putpixel(p, INK)
    for p in [(4, 9), (5, 9), (4, 10)]:
        im.putpixel(p, INK)
    im.putpixel((5, 8), PAPER); im.putpixel((4, 8), PAPER)
    for y, row in enumerate(g):
        for x, ch in enumerate(row):
            if ch != '.':
                im.putpixel((1 + x, 1 + y), cols[ch])
    return im


def item_bubble(item):
    """A balloon holding an object: the character shows the thing before naming it."""
    im = Image.new('RGBA', (22, 24))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, 21, 19], radius=3, fill=PAPER, outline=INK)
    d.polygon([(9, 19), (13, 19), (10, 23)], fill=PAPER, outline=INK)
    d.line([(10, 19), (12, 19)], fill=PAPER)
    im.alpha_composite(item, (3, 2))
    return im


# ---------------------------------------------------------------- people
def person(key, direction='down'):
    im = S.cast_sprite(key, 'side' if direction in ('left', 'right') else direction)
    return S.flip(im) if direction == 'left' else im


def put_person(sc, key, tx, ty, direction='down', bubble=None, item=None, dx=0, dy=0):
    """Stand a character on square (tx, ty); feet sit near the bottom of that square."""
    im = person(key, direction)
    x = tx * 16 + (16 - im.width) // 2 + dx
    y = ty * 16 + 16 - im.height + 1 + dy
    sc.add(im, x, y)
    if bubble:
        sc.add(emote(bubble), x + im.width // 2 - 5, y - 13, depth=999)
    if item is not None:
        sc.add(item_bubble(item), x + im.width // 2 - 11, y - 26, depth=998)
    return x, y


# ---------------------------------------------------------------- shared art
PALM = load(MK / 'palm.png')
PALM_S = load(MK / 'palm-small.png')
ACACIA = load(MK / 'acacia.png')
ROCK = load(MK / 'rock.png')
POT, JAR, SACK = load(MK / 'pot.png'), load(MK / 'jar.png'), load(MK / 'sack.png')
POND = load(MK / 'pond9.png')
WELL = load(MK / 'well.png')
FLOWER, FLOWER2 = load(MK / 'flower.png'), load(MK / 'flower2.png')
SHEEP = load(MK / 'sheep.png')
CAMEL_REST = load(MK / 'camel-rest.png')
CAMEL = load(MK / 'camel.png')
TENT = load(MK / 'tent.png')
CHEST = load(MK / 'chest.png')
SCARECROW = load(MK / 'scarecrow.png')
PAVE = load(MK / 'tile-pave.png')
DECK = load(MK / 'tile-deck.png')
GRASS_T = load(MK / 'tile-grass.png')
OBELISK = load(MK / 'obelisk.png')
FOODS = K / 'base/icons/outline/food-icons-outline.png'
BREAD = cut(FOODS, 48, 0, 16, 16, tight=False)
CARROT = load(MK / 'carrot.png')
WHEAT = load(MK / 'wheat.png')
CORN = load(MK / 'corn.png')
FOUNTAIN_MK = load(MK / 'fountain.png')
ROCKS = load(K / 'desert/props/desert-rocks.png')
BIG_ROCK = trim(ROCKS.crop((0, 0, 32, 32)))
DROCK_S = trim(ROCKS.crop((32, 0, 64, 32)))
GRASS_PROPS = load(K / 'desert/props/desert-grass-props.png')
DGRASS = GRASS_PROPS.crop((0, 0, 16, 16))


def _dry(im):
    return not any(a and b > 140 and r < 60 for r, g, b, a in im.getdata())


SMALL_ROCKS = [r for r in (trim(ROCKS.crop((x, y, x + w, y + h))) for x, y, w, h in
               [(3, 3, 11, 10), (19, 4, 10, 9), (68, 5, 9, 10), (82, 3, 13, 10), (98, 4, 12, 9), (147, 5, 11, 10)]) if _dry(r)]

# desert props and animals
DEAD_TREE = load(K / 'desert/props/dead-tree.png')
HALF_DEAD = load(K / 'desert/props/halfdead-tree.png')
DEAD_BUSH = load(K / 'desert/props/dead-bush.png')
CACTUS = cut(K / 'desert/props/cactus.png', 41, 4, 13, 26)
CACTUS_BIG = trim(load(K / 'desert/props/cactus.png').crop((0, 0, 32, 32)))
CAMPFIRE = cut(K / 'desert/props/desert-campfire.png', 50, 2, 12, 13)
MAT = load(K / 'desert/props/sleeping-mat.png')
BONES = cut(K / 'desert/props/desert-bones.png', 125, 17, 25, 31)
BONES_BIG = trim(load(K / 'desert/props/desert-bones.png').crop((0, 96, 64, 128)))
FALLEN = load(K / 'desert/props/fallen-palm-leaves.png')
LADDER = load(K / 'desert/props/desert-ladder.png')
WATER_SACK = load(K / 'desert/props/water-sack-on-stick.png')
FERN = load(K / 'desert/props/desert-fern.png')
FENCEWALL = load(K / 'desert/props/desert-fencewall.png')
DRUG = [trim(load(K / 'desert/props/desert-rugs.png').crop((x, y, x + 48, y + 32))) for y in (0, 32, 64) for x in (0, 48)]
TEMPLE_PARTS = K / 'desert/temple/temple-house-interior.png'
KCAMEL = trim(load(K / 'desert/animals/camel/camel-1.png').crop((0, 0, 48, 32)))
KCAMEL_WALK = trim(load(K / 'desert/animals/camel/camel-1.png').crop((96, 32, 144, 64)))
KCAMEL_EAT = trim(load(K / 'desert/animals/camel/camel-1.png').crop((96, 64, 144, 96)))
DUCK = trim(load(K / 'base/animals/duck/duck-01.png').crop((0, 0, 32, 32)))
FROG = trim(load(K / 'base/animals/frog/frog-01.png').crop((0, 0, 32, 32)))
CHICKEN = trim(load(K / 'base/animals/chicken/chicken-01.png').crop((0, 0, 32, 32)))
CHICKEN2 = trim(load(K / 'base/animals/chicken/chicken-03.png').crop((0, 0, 32, 32)))
SCARAB = trim(load(K / 'desert/animals/scarab/scarab-black.png').crop((0, 0, 16, 16)))
TROUGH = cut(K / 'base/outdoor-decoration/water-troughs.png', 16, 0, 32, 16, tight=False)
BARREL = cut(K / 'base/outdoor-decoration/barrels.png', 0, 0, 16, 32)
FENCE_SHEET = K / 'base/outdoor-decoration/fences.png'

# water plants and the waterfall
def wframe(path, i=0, size=16):
    return load(path).crop((i * size, 0, i * size + size, size))


WPLANTS = K / 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants'
CATTAIL = [wframe(WPLANTS / f'cattail-{i}-anim.png', 0) for i in (1, 2, 3)]
LILY = wframe(WPLANTS / 'lillypad-green-1-anim.png', 0)
WGRASS = wframe(WPLANTS / 'water-grass-1-anim.png', 0)
WFALL = load(K / 'desert/tiles/desert-cliff-waterfall-2.png')
WFALL1 = load(K / 'desert/tiles/desert-cliff-waterfall-1.png')
PILLAR_ROCK = WFALL.crop((37, 0, 59, 80)).copy()
_px = PILLAR_ROCK.load()
for _y in range(PILLAR_ROCK.height):
    for _x in range(PILLAR_ROCK.width):
        _r, _g, _b, _a = _px[_x, _y]
        if _a and _b > _r:
            _px[_x, _y] = (0, 0, 0, 0)
CLIFF_TILES = K / 'desert/tiles/desert-cliff-tiles-1.png'
BRIDGE_TILES = K / 'desert/tiles/desert-bridge.png'

DHOUSE = {n: load(K / f'desert/houses/desert-house-{n}.png') for n in ('1.1', '1.3', '1.4', '2.1', '2.3', '3.1', '4.2')}

V = {n: load(VR / f'{n}.png') for n in (
    'mosque', 'minaret', 'fountain', 'fruit-shop', 'shop-2story', 'tavern', 'house-b', 'house-small', 'big-house',
    'house-2story-a', 'house-2story-b', 'stall-blue', 'fruit-stall', 'cart', 'cart-covered', 'bunting-1', 'bunting-2',
    'banner', 'jars', 'crate-fruit-1', 'crate-fruit-2', 'crate-fruit-3', 'crate-fruit-4', 'crate-fruit-5', 'lamp-post',
    'pillar', 'potted-palm', 'hedge', 'bench', 'signpost', 'signboard', 'bucket', 'water-tub', 'arch-big', 'jetty',
    'boat')}
STALL = {c: load(MK / f'stall-{c}.png') for c in ('red', 'green', 'orange', 'blue')}

DECO = K / 'base/buildings/house-decor/placeable-decoration.png'
OPEN_BOOK = cut(DECO, 83, 54, 9, 8)
BOOKSHELF = cut(K / 'base/buildings/house-decor/bookshelves.png', 16, 0, 32, 32)


def vr(name):
    return load(VR / f'{name}.png')


def stall(colour):
    return load(MK / f'stall-{colour}.png')


def shadow_of(im, alpha=70):
    sil = Image.new('RGBA', im.size, (0, 0, 0, 0))
    sil.paste((0, 0, 0, alpha), mask=im.split()[3])
    return sil


# ---------------------------------------------------------------- water pieces
def channel_h(sc, x, y, w, h=12):
    """A stone-lipped irrigation channel running left to right."""
    sc.rect(x, y - 2, w, h + 4, CLAY)
    sc.rect(x, y - 1, w, 1, SAND_LIGHT)
    sc.rect(x, y, w, h, WATER_D)
    sc.rect(x, y + 1, w, h - 2, WATER)
    for i in range(x + 4, x + w - 6, 22):
        sc.rect(i, y + 3, 6, 1, WATER_L)
        sc.rect(i + 9, y + 7, 5, 1, WATER_L)
    sc.rect(x, y + h, w, 1, BANK_DARK)


def channel_v(sc, x, y, h, w=10):
    sc.rect(x - 2, y, w + 4, h, CLAY)
    sc.rect(x - 1, y, 1, h, SAND_LIGHT)
    sc.rect(x, y, w, h, WATER_D)
    sc.rect(x + 1, y, w - 2, h, WATER)
    for j in range(y + 4, y + h - 4, 18):
        sc.rect(x + 3, j, 1, 5, WATER_L)
        sc.rect(x + 6, j + 8, 1, 4, WATER_L)
    sc.rect(x + w, y, 1, h, BANK_DARK)


def plank_bridge(sc, x, y, w=32, h=20):
    """A plank crossing: planks lie across the way you walk, with a dark rail either side."""
    sc.rect(x, y, w, h, WOOD_L)
    for j in range(2, h, 4):
        sc.rect(x, y + j, w, 1, WOOD)
    sc.rect(x, y, 3, h, WOOD_D); sc.rect(x + w - 3, y, 3, h, WOOD_D)
    sc.rect(x, y, w, 1, INK); sc.rect(x, y + h - 1, w, 1, INK)


def stepping_stone():
    im = Image.new('RGBA', (14, 9))
    d = ImageDraw.Draw(im)
    d.ellipse([0, 1, 13, 8], fill=(150, 98, 72, 255))
    d.ellipse([0, 0, 13, 6], fill=(228, 166, 114, 255), outline=BANK_DARK)
    d.line([(3, 2), (7, 2)], fill=(245, 200, 150, 255))
    return im


def waterfall_block(cave=True):
    """96x96 of Kenmi's desert waterfall: two falls between three rock pillars, with a cave mouth in the middle pillar."""
    blk = load(K / 'desert/tiles/desert-cliff-waterfall-1.png').crop((0, 0, 96, 96)).copy()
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


# ---------------------------------------------------------------- fences, dunes, stalls
FH = cut(FENCE_SHEET, 21, 3, 38, 11)
FV = cut(FENCE_SHEET, 5, 3, 6, 43)
FEND = cut(FENCE_SHEET, 5, 51, 6, 11)


def fence_h(sc, x, y, sections):
    for i in range(sections):
        sc.add(FH, x + i * 32, y, depth=y + 11)


def fence_v(sc, x, y, runs):
    for i in range(runs):
        sc.add(FV, x, y + i * 32, depth=y + i * 32 + 43)
    sc.add(FEND, x, y + runs * 32, depth=y + runs * 32 + 12)


def dune(sc, x, y, w, h):
    """A low dune: a lit crest and a shaded lee side, no outline."""
    d = ImageDraw.Draw(sc.img)
    d.ellipse([x, y, x + w, y + h], fill=SAND_LIGHT)
    d.ellipse([x + w // 5, y + h // 3, x + w + 1, y + h + 2], fill=SAND)
    d.arc([x, y, x + w, y + h], 200, 340, fill=(246, 204, 156, 255))
    d.line([(x + w // 3, y + h), (x + w - w // 6, y + h)], fill=SAND_DARK)


def hanging_sign(icon):
    """A bracket sign: a small dark bar and a board with the thing that is sold."""
    im = Image.new('RGBA', (20, 24))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1, 23], fill=WOOD_D)
    d.rectangle([0, 0, 19, 1], fill=WOOD_D)
    d.rectangle([3, 3, 19, 21], fill=WOOD_L, outline=INK)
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
            sc.add(V[f'crate-fruit-{i + 1}'], x + 2 + i * 15, base - 1, depth=y + 49)
    elif kind == 'sacks':
        for i, it in enumerate([SACK, SACK, JAR]):
            sc.add(it, x + 3 + i * 15, base, depth=y + 49)


def tannur(x, y):
    """A clay bread oven. Returns an image; place with sc.add."""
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
    return im


def table_of_bread(sc, x, y, n=3, gap=()):
    top = Image.new('RGBA', (16 * n + 4, 12))
    d = ImageDraw.Draw(top)
    d.rectangle([0, 0, top.width - 1, 9], fill=WOOD_L, outline=INK)
    d.rectangle([2, 10, 3, 11], fill=INK); d.rectangle([top.width - 4, 10, top.width - 3, 11], fill=INK)
    sc.add(top, x, y + 8)
    for i in range(n):
        if i not in gap:
            sc.add(BREAD, x + 2 + i * 16, y - 2, depth=y + 21)


def hedge_run(sc, x, y, n, vertical=False):
    h = V['hedge']
    for i in range(n):
        if vertical:
            sc.add(h, x, y + i * 13)
        else:
            sc.add(h, x + i * 29, y)


def palms_row(sc, xs, y, small=False):
    for x in xs:
        sc.add(PALM_S if small else PALM, x, y)
