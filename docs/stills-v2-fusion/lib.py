"""Shared pieces for the Oasis world stills (Sonnet test).

Every scene is composed at the art's native size (16 px squares) and only then scaled up as a
whole, so every piece in a scene shares one pixel size. Nothing here edits files outside this folder.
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
W, H = 320, 192

SAND = (228, 160, 102, 255)
SAND_DARK = (211, 143, 88, 255)
SAND_LIGHT = (240, 190, 138, 255)
PATH = (236, 180, 127, 255)
VOID = (22, 18, 28, 255)
INK = (44, 24, 21, 255)
PAPER = (255, 248, 232, 255)
WATER = (0, 209, 224, 255)
WATER_D = (0, 163, 168, 255)
WATER_L = (9, 221, 236, 255)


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


T = 16


class Scene:
    def __init__(self, bg=SAND, w=W, h=H):
        self.w, self.h = w, h
        self.cols, self.rows = w // T, h // T
        self.img = Image.new('RGBA', (w, h), bg)
        self.items = []
        self._composed = None

    @classmethod
    def grid(cls, cols, rows, bg=SAND):
        sc = cls(bg, cols * T, rows * T)
        sc.cols, sc.rows = cols, rows
        return sc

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

    def fill(self, tx, ty, tw, th, col):
        """rect() in square units."""
        self.rect(tx * T, ty * T, tw * T, th * T, col)

    def tiles(self, t, tx, ty, tw, th):
        """tile() in square units."""
        self.tile(t, tx * T, ty * T, tw * T, th * T)

    def composed(self):
        """Flush once and return the map at native size; cached so renders can all crop it."""
        if self._composed is None:
            self.flush()
            self._composed = self.img
        return self._composed

    def render(self, name, scale=4):
        self.flush()
        out = self.img.resize((self.w * scale, self.h * scale), Image.NEAREST)
        out.save(OUT / f'{name}.png')
        return out


# ---------------------------------------------------------------- renders
SIZES = {'phone': (22, 11, 2), 'laptop': (30, 19, 3), 'monitor': (40, 22, 4)}


def render_full(sc, name, scale=2):
    """The whole composed map scaled up as a whole."""
    img = sc.composed()
    out = img.resize((sc.w * scale, sc.h * scale), Image.NEAREST)
    out.save(OUT / f'{name}.png')
    return out


def render_view(sc, name, cx, cy, cols, rows, scale):
    """cols x rows squares around square (cx, cy), clamped inside the map; VOID pads if the
    map is smaller than the view."""
    img = sc.composed()
    vw, vh = cols * T, rows * T
    px, py = cx * T + T // 2, cy * T + T // 2
    x0 = px - vw // 2
    y0 = py - vh // 2
    if sc.w >= vw:
        x0 = max(0, min(sc.w - vw, x0))
    if sc.h >= vh:
        y0 = max(0, min(sc.h - vh, y0))
    sx0, sy0 = max(0, x0), max(0, y0)
    sx1, sy1 = min(sc.w, x0 + vw), min(sc.h, y0 + vh)
    view = Image.new('RGBA', (vw, vh), VOID)
    if sx1 > sx0 and sy1 > sy0:
        view.alpha_composite(img.crop((sx0, sy0, sx1, sy1)), (sx0 - x0, sy0 - y0))
    out = view.resize((vw * scale, vh * scale), Image.NEAREST)
    out.save(OUT / f'{name}.png')
    return out


def render_sizes(sc, stem, cx, cy):
    """The same spot at phone, laptop and monitor size."""
    return [render_view(sc, f'{stem}-{k}', cx, cy, c, r, s) for k, (c, r, s) in SIZES.items()]


def render_moment(sc, name, cx, cy):
    """A laptop-size moment (30x19 squares at 3x = 1440x912)."""
    c, r, s = SIZES['laptop']
    return render_view(sc, name, cx, cy, c, r, s)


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
FOODS = K / 'base/icons/outline/food-icons-outline.png'
BREAD = cut(FOODS, 48, 0, 16, 16, tight=False)
ROCKS = load(K / 'desert/props/desert-rocks.png')
BIG_ROCK = trim(ROCKS.crop((0, 0, 32, 32)))
GRASS_PROPS = load(K / 'desert/props/desert-grass-props.png')
def _dry(im):
    return not any(a and b > 140 and r < 60 for r, g, b, a in im.getdata())


SMALL_ROCKS = [r for r in (trim(ROCKS.crop((x, y, x + w, y + h))) for x, y, w, h in
               [(3, 3, 11, 10), (19, 4, 10, 9), (68, 5, 9, 10), (82, 3, 13, 10), (98, 4, 12, 9), (147, 5, 11, 10)]) if _dry(r)]


def stall(colour):
    return load(MK / f'stall-{colour}.png')


def vr(name):
    return load(VR / f'{name}.png')


def shadow_of(im, alpha=70):
    """A soft ground shadow for props that ship without one."""
    sil = Image.new('RGBA', im.size, (0, 0, 0, 0))
    sil.paste((0, 0, 0, alpha), mask=im.split()[3])
    return sil
