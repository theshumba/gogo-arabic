"""Build the world stills at one pixel size.

Every scene is composed at the art's native size (16 px squares, 320x192 view, like a
DS screen widened) and only then scaled up 4x as a whole, so every piece shares one pixel
size. Run: python3 docs/stills/scenes.py  (writes docs/stills/out/*.png)
"""
from pathlib import Path
from PIL import Image, ImageDraw
import sprites as S

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent / 'out'
K = ROOT / 'public/assets/kenmi'
VR = ROOT / 'public/assets/vectoraith'
MK = ROOT / 'docs/mockups/assets'
W, H, SCALE = 320, 192, 4

SAND = (228, 160, 102, 255)
SAND_DARK = (211, 143, 88, 255)
PATH = (236, 180, 127, 255)
VOID = (22, 18, 28, 255)


def load(p):
    return Image.open(p).convert('RGBA')


def trim(im):
    bb = im.getbbox()
    return im.crop(bb) if bb else im


def cut(p, x, y, w, h, tight=True):
    im = load(p).crop((x, y, x + w, y + h))
    return trim(im) if tight else im


class Scene:
    def __init__(self, bg=SAND):
        self.img = Image.new('RGBA', (W, H), bg)
        self.items = []

    def rect(self, x, y, w, h, col):
        ImageDraw.Draw(self.img).rectangle([x, y, x + w - 1, y + h - 1], fill=col)

    def tile(self, t, x, y, w, h):
        for yy in range(y, y + h, t.height):
            for xx in range(x, x + w, t.width):
                self.img.alpha_composite(t.crop((0, 0, min(t.width, x + w - xx), min(t.height, y + h - yy))), (xx, yy))

    def ground(self, im, x, y):
        self.img.alpha_composite(im, (x, y))

    def add(self, im, x, y, depth=None):
        """Place a standing object; x, y is its top-left; it is drawn in order of its base."""
        self.items.append((depth if depth is not None else y + im.height, x, y, im))

    def nine(self, piece, x, y, w, h):
        c = piece.width // 3
        parts = {(i, j): piece.crop((i * c, j * c, i * c + c, j * c + c)) for i in range(3) for j in range(3)}
        for yy in range(y, y + h, c):
            for xx in range(x, x + w, c):
                i = 0 if xx == x else 2 if xx + c >= x + w else 1
                j = 0 if yy == y else 2 if yy + c >= y + h else 1
                self.img.alpha_composite(parts[(i, j)], (xx, yy))

    def render(self, name):
        for _, x, y, im in sorted(self.items, key=lambda t: t[0]):
            self.img.alpha_composite(im, (x, y))
        out = self.img.resize((W * SCALE, H * SCALE), Image.NEAREST)
        out.save(OUT / f'{name}.png')
        return out


# ---------------------------------------------------------------- shared pieces
def speckle(sc, seed=3, n=46, area=(0, 0, W, H)):
    """Small sand tufts and darker grains so the ground is not a flat sheet."""
    import random
    rnd = random.Random(seed)
    tufts = [load(MK / 'tuft.png'), load(MK / 'tuft2.png')]
    x0, y0, x1, y1 = area
    for _ in range(n):
        x, y = rnd.randrange(x0, x1 - 8), rnd.randrange(y0, y1 - 8)
        if rnd.random() < 0.45:
            sc.ground(tufts[rnd.randrange(2)], x, y)
        else:
            sc.rect(x, y, 2, 1, SAND_DARK)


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
    d.rectangle([1, 0, 9, 8], fill=(255, 248, 232, 255))
    d.rectangle([0, 1, 10, 7], fill=(255, 248, 232, 255))
    for p in [(1, 0), (9, 0), (0, 1), (10, 1), (0, 7), (10, 7), (1, 8), (9, 8)]:
        pass
    ink = (44, 24, 21, 255)
    d.line([(2, 0), (8, 0)], fill=ink); d.line([(2, 8), (8, 8)], fill=ink)
    d.line([(0, 2), (0, 6)], fill=ink); d.line([(10, 2), (10, 6)], fill=ink)
    for p in [(1, 1), (9, 1), (1, 7), (9, 7)]:
        im.putpixel(p, ink)
    for p in [(4, 9), (5, 9), (4, 10)]:
        im.putpixel(p, ink)
    im.putpixel((5, 8), (255, 248, 232, 255))
    im.putpixel((4, 8), (255, 248, 232, 255))
    for y, row in enumerate(g):
        for x, ch in enumerate(row):
            if ch != '.':
                im.putpixel((1 + x, 1 + y), cols[ch])
    return im


def item_bubble(item):
    """A balloon holding an object: the character shows the thing before naming it."""
    im = Image.new('RGBA', (22, 24))
    d = ImageDraw.Draw(im)
    ink, paper = (44, 24, 21, 255), (255, 248, 232, 255)
    d.rounded_rectangle([0, 0, 21, 19], radius=3, fill=paper, outline=ink)
    d.polygon([(9, 19), (13, 19), (10, 23)], fill=paper, outline=ink)
    d.line([(10, 19), (12, 19)], fill=paper)
    im.alpha_composite(item, (3, 2))
    return im


def person(key, direction='down', style='k'):
    im = S.kenmi_sprite(key, 'side' if direction in ('left', 'right') else direction) if style == 'k' \
        else S.cast_sprite(key, 'side' if direction in ('left', 'right') else direction)
    return S.flip(im) if direction == 'left' else im


def put_person(sc, key, tx, ty, direction='down', style='k', bubble=None):
    """Stand a character on square (tx, ty); feet sit near the bottom of that square."""
    im = person(key, direction, style)
    x = tx * 16 + (16 - im.width) // 2
    y = ty * 16 + 16 - im.height + 1
    sc.add(im, x, y)
    if bubble:
        sc.add(emote(bubble), x + im.width // 2 - 5, y - 13, depth=999)


PALM = load(MK / 'palm.png')
PALM_S = load(MK / 'palm-small.png')
ACACIA = load(MK / 'acacia.png')
ROCK = load(MK / 'rock.png')
ROCK_BIG = load(MK / 'rock-big.png')
POT, JAR, SACK = load(MK / 'pot.png'), load(MK / 'jar.png'), load(MK / 'sack.png')
POND = load(MK / 'pond9.png')
WELL = load(MK / 'well.png')
FLOWER, FLOWER2 = load(MK / 'flower.png'), load(MK / 'flower2.png')
BREAD = cut(K / 'base/icons/outline/food-icons-outline.png', 48, 0, 16, 16, tight=False)


# ---------------------------------------------------------------- interiors
DECOR = K / 'base/buildings/house-decor/indoor-decor.png'
BEDS = K / 'base/buildings/house-decor/beds.png'
WALLS = K / 'base/buildings/houses-interiors/interior-walls.png'
FLOORS = K / 'base/buildings/houses-interiors/wood-floor-tiles.png'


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
    sc.ground(cut(K / 'base/buildings/house-decor/windows-single.png', 0, 0, 32, 32), x, y)


def stairs(sc, x, y, down=True):
    d = ImageDraw.Draw(sc.img)
    for i in range(4):
        shade = (60 + i * 18, 38 + i * 10, 30 + i * 8, 255) if down else (150 - i * 20, 96 - i * 12, 64 - i * 8, 255)
        d.rectangle([x, y + i * 6, x + 19, y + i * 6 + 5], fill=shade)
        d.line([(x, y + i * 6), (x + 19, y + i * 6)], fill=(200, 140, 96, 255))
    d.rectangle([x - 1, y - 1, x + 20, y + 24], outline=(44, 24, 21, 255))


def doormat(sc, x, y):
    sc.rect(x, y, 32, 6, (166, 66, 50, 255))
    sc.rect(x + 2, y + 2, 28, 2, (212, 168, 67, 255))


def rug(sc, name, x, y):
    sc.ground(load(MK / f'rug-{name}.png'), x, y)


def bedroom(style='k'):
    sc = Scene(VOID)
    room(sc, 5, 2, 10, 8)
    ox, oy = 80, 32
    window(sc, ox + 56, oy + 2)
    window(sc, ox + 104, oy + 2)
    sc.add(cut(DECOR, 32, 64, 16, 32), ox + 8, oy + 4)             # bookshelf
    sc.add(cut(DECOR, 0, 64, 16, 32), ox + 24, oy + 4)             # wardrobe
    sc.add(cut(BEDS, 32, 32, 16, 32), ox + 136, oy + 30)           # bed
    sc.add(cut(DECOR, 32, 96, 16, 32), ox + 8, oy + 96)            # potted tree
    sc.add(cut(DECOR, 64, 112, 16, 16), ox + 120, oy + 34)         # small plant
    sc.add(cut(DECOR, 48, 48, 16, 32), ox + 88, oy + 28)           # side table
    rug(sc, 'green', ox + 56, oy + 64)
    stairs(sc, ox + 136, oy + 100)
    put_person(sc, 'amal', 6, 4, 'up', style)
    speckle_room(sc)
    return sc.render(f'01-bedroom-{style}')


def speckle_room(sc):
    pass


def downstairs(style='k'):
    sc = Scene(VOID)
    room(sc, 4, 2, 12, 8)
    ox, oy = 64, 32
    window(sc, ox + 24, oy + 2)
    window(sc, ox + 136, oy + 2)
    sc.add(cut(DECOR, 48, 80, 32, 16), ox + 80, oy + 16)           # counter / cupboard
    sc.add(cut(DECOR, 0, 0, 32, 16), ox + 80, oy + 60)             # table
    for dx in (4, 30):
        sc.add(JAR if dx == 4 else POT, ox + 150 + dx // 3, oy + 34)
    sc.add(SACK, ox + 168, oy + 34)
    sc.add(cut(DECOR, 96 - 64, 96, 16, 32), ox + 172, oy + 88)     # potted tree
    rug(sc, 'red', ox + 72, oy + 84)
    stairs(sc, ox + 8, oy + 34, down=False)
    doormat(sc, ox + 80, oy + 122)
    put_person(sc, 'umm', 8, 5, 'down', style)
    put_person(sc, 'amal', 8, 7, 'up', style)
    return sc.render(f'02-downstairs-{style}')


# ---------------------------------------------------------------- outdoors
def palms_row(sc, xs, y, small=False):
    for x in xs:
        sc.add(PALM_S if small else PALM, x, y)


def village(style='k', bubbles=True, amal=(4, 7, 'right'), name=None):
    sc = Scene(SAND)
    # the path: from the gap in the palms at the top, down past the well, out to each door
    sc.rect(144, 0, 32, 140, PATH)
    sc.rect(40, 124, 216, 20, PATH)
    sc.rect(52, 108, 16, 18, PATH)
    sc.rect(236, 116, 16, 10, PATH)
    speckle(sc, seed=7, n=60)
    # the fence: palms and acacias along the top and sides, rocks and water at the bottom
    palms_row(sc, [-14, 16, 46, 80, 108], -22)
    palms_row(sc, [184, 212, 244, 276, 300], -22)
    palms_row(sc, [-20, -20], 40)
    sc.add(PALM, -18, 70); sc.add(PALM_S, -8, 140)
    sc.add(PALM, 292, 44); sc.add(ACACIA, 262, 150)
    sc.nine(POND, 176, 152, 96, 48)
    sc.add(PALM_S, 140, 146); sc.add(PALM_S, 272, 130)
    desert_rock = trim(load(K / 'desert/props/desert-rocks.png').crop((0, 0, 32, 32)))
    for x, y in [(10, 170), (112, 172)]:
        sc.add(desert_rock, x, y)
    # houses: home on the left, the neighbour on the right, a stall between
    home = load(MK / 'house-blue.png')
    sc.add(home, 24, 30)
    tall = load(MK / 'house-tall.png')
    sc.add(tall, 206, -8)
    sc.add(load(MK / 'stall-orange.png'), 88, 70)
    sc.add(WELL, 152 + 20, 76)
    sc.add(load(VR / 'signpost.png'), 180, 26)
    for i, (x, y) in enumerate([(106, 112), (112, 112), (122, 114)]):
        sc.add([POT, JAR, SACK][i], x, y)
    for x, y in [(78, 152), (86, 156), (232, 108)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)
    # people
    put_person(sc, 'tariq', 9, 2, 'down', style, bubble='...' if bubbles else None)   # stands in the way out
    put_person(sc, 'fatima', 8, 7, 'down', style)
    put_person(sc, 'hassan', 13, 8, 'left', style, bubble='!' if bubbles else None)
    put_person(sc, 'amal', amal[0], amal[1], amal[2], style)
    return sc.render(name or f'03-village-{style}')


def route(style='k'):
    sc = Scene(SAND)
    # a narrow winding path north, fenced by rock and trees
    for x, y, w, h in [(136, 150, 40, 42), (120, 104, 40, 52), (136, 58, 40, 50), (152, 0, 40, 62)]:
        sc.rect(x, y, w, h, PATH)
    speckle(sc, seed=11, n=50)
    rocks = load(K / 'desert/props/desert-rocks.png')
    big_rock = trim(rocks.crop((0, 0, 32, 32)))
    for x, y in [(60, 150), (80, 120), (60, 90), (84, 60), (70, 24), (232, 96), (224, 60), (236, 20)]:
        sc.add(big_rock, x, y)
    for x in range(0, 60, 22):
        for y in (-10, 40, 90, 140):
            sc.add(ACACIA if (x + y) % 3 == 0 else PALM, x - 20, y)
    for x in range(250, 330, 26):
        for y in (-16, 34, 84, 134):
            sc.add(PALM if (x + y) % 2 else ACACIA, x, y)
    # a low ledge you can hop down but not climb: a line of rock with one drop point
    ledge = Image.new('RGBA', (64, 6))
    d = ImageDraw.Draw(ledge)
    d.rectangle([0, 0, 63, 3], fill=(176, 112, 74, 255)); d.rectangle([0, 4, 63, 5], fill=(120, 72, 48, 255))
    sc.ground(ledge, 176, 116)
    # dry grass: the rustling patches
    grass = load(K / 'desert/props/desert-grass-props.png')
    for gx in range(184, 232, 12):
        for gy in range(128, 150, 10):
            sc.ground(grass.crop((0, 0, 16, 16)), gx, gy)
    # something glinting on the ground
    sc.add(POT, 196, 72)
    sc.add(emote('!'), 199, 58, depth=999)
    put_person(sc, 'yusuf', 9, 3, 'down', style)
    camel = load(MK / 'camel-rest.png')
    sc.add(camel, 112, 34)
    put_person(sc, 'hassan', 7, 2, 'right', style)
    put_person(sc, 'amal', 8, 10, 'up', style)
    return sc.render(f'04-route-{style}')


def shop(style='k'):
    sc = Scene(VOID)
    room(sc, 4, 2, 12, 8, floor=(0, 0))
    ox, oy = 64, 32
    window(sc, ox + 16, oy + 2)
    window(sc, ox + 152, oy + 2)
    for i, x in enumerate(range(ox + 48, ox + 144, 16)):
        sc.add([JAR, POT, SACK][i % 3], x, oy + 18)
    counter = Image.new('RGBA', (96, 14))
    d = ImageDraw.Draw(counter)
    d.rectangle([0, 0, 95, 13], fill=(106, 61, 46, 255)); d.rectangle([0, 0, 95, 3], fill=(150, 96, 64, 255))
    d.rectangle([0, 0, 95, 13], outline=(44, 24, 21, 255))
    sc.add(counter, ox + 48, oy + 52)
    sc.add(load(MK / 'rug-blue.png'), ox + 72, oy + 84, depth=0)
    put_person(sc, 'fatima', 8, 4, 'down', style)
    sc.add(Image.new('RGBA', (1, 1)), 0, 0)
    bub = emote('!')
    put_person(sc, 'amal', 8, 7, 'up', style)
    doormat(sc, ox + 80, oy + 122)
    # Fatima holds up the bread before she names it
    sc.add(item_bubble(BREAD), 8 * 16 - 3, 4 * 16 - 44, depth=998)
    return sc.render(f'05-shop-{style}')


def lineup():
    """Both character styles at the world's pixel size, on sand, front, side and back."""
    keys = list(S.CAST)
    w = 16 + len(keys) * 56
    img = Image.new('RGBA', (w, 110), SAND)
    d = ImageDraw.Draw(img)
    for i, k in enumerate(keys):
        x = 16 + i * 56
        for j, dirn in enumerate(('down', 'side', 'up')):
            img.alpha_composite(S.kenmi_sprite(k, dirn), (x + j * 16, 18))
            img.alpha_composite(S.cast_sprite(k, dirn), (x + j * 16 - 1, 66))
    img = img.resize((img.width * 5, img.height * 5), Image.NEAREST)
    img.save(OUT / '09-lineup.png')


def cast_lineup():
    """Our full cast at the world's pixel size, front, side and back, two rows."""
    keys = list(S.G_CAST)
    per = 9
    img = Image.new('RGBA', (8 + per * 54, 2 * 40 + 8), SAND)
    for i, k in enumerate(keys):
        x, y = 8 + (i % per) * 54, 8 + (i // per) * 40
        for j, dirn in enumerate(('down', 'side', 'up')):
            img.alpha_composite(S.cast_sprite(k, dirn), (x + j * 16, y))
    img.resize((img.width * 5, img.height * 5), Image.NEAREST).save(OUT / '10-cast.png')


ICONS = {
    'nakhla': (MK / 'palm-small.png'), 'bir': (MK / 'well.png'), 'jarra': (MK / 'jar.png'),
    'wardah': (MK / 'flower.png'), 'sajjada': (MK / 'rug-red.png'), 'jamal': (MK / 'camel-rest.png'),
    'sakhra': (MK / 'rock.png'), 'bayt': (MK / 'house-blue.png'), 'luffita': (VR / 'signpost.png'),
}


def icons():
    (OUT / 'icons').mkdir(exist_ok=True)
    for name, path in ICONS.items():
        im = trim(load(path))
        im.resize((im.width * 4, im.height * 4), Image.NEAREST).save(OUT / 'icons' / f'{name}.png')
    BREAD.resize((64, 64), Image.NEAREST).save(OUT / 'icons' / 'khubz.png')
    water = Image.new('RGBA', (16, 16))
    d = ImageDraw.Draw(water)
    d.rectangle([4, 3, 11, 14], fill=(26, 166, 181, 255), outline=(44, 24, 21, 255))
    d.rectangle([5, 4, 7, 8], fill=(150, 220, 230, 255))
    water.resize((64, 64), Image.NEAREST).save(OUT / 'icons' / 'maa.png')
    sil = trim(load(MK / 'pot.png'))
    shadow = Image.new('RGBA', sil.size, (0, 0, 0, 0))
    shadow.paste((60, 48, 64, 255), mask=sil.split()[3])
    shadow.resize((sil.width * 4, sil.height * 4), Image.NEAREST).save(OUT / 'icons' / 'unknown.png')


def emotes_sheet():
    kinds = ['!', '?', '...', 'heart', 'talk']
    img = Image.new('RGBA', (16 + len(kinds) * 24, 44), SAND)
    for i, k in enumerate(kinds):
        x = 12 + i * 24
        img.alpha_composite(emote(k), (x, 4))
        img.alpha_composite(S.cast_sprite(['hassan', 'fatima', 'tariq', 'umm', 'yusuf'][i], 'down'), (x - 2, 16))
    img.resize((img.width * 6, img.height * 6), Image.NEAREST).save(OUT / '07-emotes.png')


if __name__ == '__main__':
    import sys
    if '--opening' in sys.argv:
        from opening import render
        render()
        raise SystemExit(0)
    OUT.mkdir(exist_ok=True)
    for style in ('g',):
        bedroom(style); downstairs(style); village(style); route(style); shop(style)
        village(style, amal=(2, 7, 'left'), name=f'06-village-palm-{style}')
        village(style, amal=(9, 4, 'up'), name=f'07-village-trial-{style}')
    cast_lineup()
    icons()
    emotes_sheet()
    print(sorted(p.name for p in OUT.iterdir()))
