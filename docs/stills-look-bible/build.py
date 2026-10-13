"""Look Bible stills: scenes rebuilt to the 13 Oct 2026 Look Bible.

Composed at native 16 px (320x192 view), then scaled 4x as a whole. Writes png/ and
things.json for Stillroom. Run: python3 docs/stills-look-bible/build.py
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'stills'))
from PIL import Image, ImageDraw
import scenes as B

HERE = Path(__file__).resolve().parent
PNG = HERE / 'png'
DEC = B.K / 'base/buildings/house-decor'
SQ = 16
THINGS = {}


class Scene(B.Scene):
    def __init__(self, bg):
        super().__init__(bg)
        self.things = []

    def thing(self, name, kind, x, y, w, h, note=''):
        self.things.append({'name': name, 'kind': kind, 'x': round(x / SQ, 2), 'y': round(y / SQ, 2),
                            'w': round(w / SQ, 2), 'h': round(h / SQ, 2), 'note': note})

    def place(self, name, kind, im, x, y, note='', depth=None):
        self.add(im, x, y, depth)
        self.thing(name, kind, x, y, im.width, im.height, note)

    def save(self, file, label):
        out = self.render(file[:-4])
        (HERE / 'png' / file).write_bytes((B.OUT / file).read_bytes())
        (B.OUT / file).unlink()
        THINGS[file] = {'label': label, 'squarePx': SQ, 'zoom': B.SCALE, 'camera': [0, 0], 'things': self.things}
        return out


def piece(sheet, x, y, w, h):
    return B.cut(DEC / sheet, x, y, w, h)


def shadow(sc, cx, by, w, alpha=70):
    """Soft contact shadow under a standing thing, centred on cx, resting on baseline by."""
    lay = Image.new('RGBA', (B.W, B.H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).ellipse([cx - w // 2, by - 2, cx + w // 2, by + 2], fill=(40, 20, 16, alpha))
    sc.img.alpha_composite(lay)


# The bedroom picture: a framed painting of the home oasis, 34x24 px, drawn with big shapes
# and few colours so it reads at 16 px (house, palm, dune, sun). Nothing that carries
# meaning is under 2 px.
def painting():
    im = Image.new('RGBA', (34, 24), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    F, w, wl = (44, 24, 21), (150, 92, 48), (196, 136, 74)
    d.rectangle([0, 0, 33, 23], fill=F)
    d.rectangle([1, 1, 32, 22], fill=w)
    d.line([(1, 1), (32, 1)], fill=wl); d.line([(1, 1), (1, 22)], fill=wl)
    d.rectangle([3, 3, 30, 20], fill=(250, 214, 150))           # evening sky
    d.rectangle([3, 3, 30, 7], fill=(242, 186, 120))
    d.ellipse([22, 5, 27, 10], fill=(253, 236, 140)); d.point([(24, 4)], fill=(253, 236, 140))
    d.polygon([(3, 15), (12, 12), (22, 14), (30, 12), (30, 20), (3, 20)], fill=(228, 160, 102))  # far dune
    d.rectangle([3, 17, 30, 20], fill=(211, 143, 88))             # near sand
    # house: walls, flat roof lip, door, window
    d.rectangle([14, 11, 23, 17], fill=(236, 196, 140)); d.rectangle([13, 10, 24, 11], fill=(150, 92, 48))
    d.rectangle([17, 14, 19, 17], fill=(110, 62, 36)); d.rectangle([21, 13, 22, 14], fill=(60, 120, 150))
    # palm: curved trunk and four fronds
    for i, (x, y) in enumerate([(8, 17), (8, 16), (8, 15), (9, 14), (9, 13), (9, 12), (10, 11), (10, 10)]):
        d.point([(x, y)], fill=(110, 62, 36)); d.point([(x + 1, y)], fill=(140, 84, 48))
    G, g = (36, 96, 52), (62, 137, 72)
    d.polygon([(10, 9), (4, 9), (5, 8), (9, 7)], fill=g)
    d.polygon([(11, 9), (17, 10), (16, 8), (12, 7)], fill=g)
    d.polygon([(10, 9), (6, 12), (5, 11), (8, 8)], fill=G)
    d.polygon([(11, 9), (15, 13), (16, 12), (12, 8)], fill=G)
    d.rectangle([9, 8, 11, 9], fill=(150, 90, 50))
    return im


# ------------------------------------------------------------ furniture drawn to the person
# A person is 16x24 (about 1.7 m, so 1 px is about 7 cm). Furniture is sized against that,
# the way Pokémon sizes a bed about two people wide and longer than a person is tall.
INK, WOOD, WOOD_L, WOOD_D, WOOD_T = (44, 24, 21), (150, 90, 56), (204, 140, 88), (110, 62, 40), (196, 132, 84)


def _canvas(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def bed_big():
    """Single bed 26x40: headboard, pillow, turned-down sheet, teal quilt with a gold border."""
    im, d = _canvas(26, 40)
    d.rectangle([0, 0, 25, 39], fill=INK)
    d.rectangle([1, 1, 24, 7], fill=WOOD); d.line([(1, 1), (24, 1)], fill=WOOD_L)
    for x in (4, 9, 14, 19):
        d.line([(x, 3), (x, 6)], fill=WOOD_D)
    d.rectangle([2, 8, 23, 36], fill=(238, 234, 226))
    d.rectangle([5, 9, 20, 15], fill=(250, 248, 242)); d.line([(5, 15), (20, 15)], fill=(206, 200, 192))
    d.rectangle([4, 9, 4, 14], fill=INK); d.rectangle([21, 9, 21, 14], fill=INK)
    d.line([(5, 8), (20, 8)], fill=INK)
    d.rectangle([2, 17, 23, 19], fill=(244, 240, 232)); d.line([(2, 19), (23, 19)], fill=(206, 200, 192))
    d.rectangle([2, 20, 23, 35], fill=(52, 138, 150))
    d.rectangle([2, 20, 3, 35], fill=(36, 104, 118)); d.rectangle([22, 20, 23, 35], fill=(36, 104, 118))
    d.rectangle([5, 22, 20, 33], outline=(214, 168, 72))
    for x in range(8, 19, 5):
        for y in (25, 30):
            d.point([(x, y), (x - 1, y + 1), (x + 1, y + 1), (x, y + 2)], fill=(214, 168, 72))
    d.rectangle([1, 35, 24, 38], fill=WOOD); d.line([(1, 35), (24, 35)], fill=WOOD_L)
    d.rectangle([0, 0, 2, 39], fill=INK); d.rectangle([23, 0, 25, 39], fill=INK)
    d.line([(1, 0), (1, 38)], fill=WOOD_D); d.line([(24, 0), (24, 38)], fill=WOOD_D)
    return im


def desk_big():
    """Writing desk 38x26: top surface, front with a drawer bank and knee space, legs."""
    im, d = _canvas(38, 26)
    d.rectangle([0, 0, 37, 21], fill=INK)
    d.rectangle([1, 1, 36, 9], fill=WOOD_T); d.line([(1, 1), (36, 1)], fill=(224, 164, 110))
    d.line([(1, 9), (36, 9)], fill=WOOD_D)
    d.rectangle([1, 10, 36, 20], fill=WOOD)
    d.rectangle([4, 11, 23, 20], fill=(70, 40, 30))
    d.rectangle([26, 11, 35, 15], outline=WOOD_D); d.rectangle([26, 16, 35, 20], outline=WOOD_D)
    d.point([(30, 13), (31, 13), (30, 18), (31, 18)], fill=(232, 196, 110))
    d.rectangle([1, 21, 3, 25], fill=INK); d.rectangle([2, 21, 2, 24], fill=WOOD_D)
    d.rectangle([34, 21, 36, 25], fill=INK); d.rectangle([35, 21, 35, 24], fill=WOOD_D)
    return im


def drawers_small():
    """Bedside drawers 16x18."""
    im, d = _canvas(16, 18)
    d.rectangle([0, 0, 15, 16], fill=INK)
    d.rectangle([1, 1, 14, 5], fill=WOOD_T); d.line([(1, 1), (14, 1)], fill=(224, 164, 110))
    d.rectangle([1, 6, 14, 15], fill=WOOD)
    d.line([(2, 10), (13, 10)], fill=WOOD_D)
    d.point([(7, 8), (8, 8), (7, 13), (8, 13)], fill=(232, 196, 110))
    d.rectangle([1, 16, 2, 17], fill=INK); d.rectangle([13, 16, 14, 17], fill=INK)
    return im


def small(kind):
    """Small things at true scale but still readable (outlined, two or three colours)."""
    if kind == 'book':
        im, d = _canvas(9, 6)
        d.rectangle([0, 1, 8, 5], fill=(120, 40, 36)); d.rectangle([1, 0, 3, 4], fill=(246, 240, 224))
        d.rectangle([5, 0, 7, 4], fill=(246, 240, 224)); d.line([(4, 0), (4, 4)], fill=(150, 120, 100))
        d.line([(2, 2), (3, 2)], fill=(150, 140, 130)); d.line([(5, 2), (6, 2)], fill=(150, 140, 130))
    elif kind == 'candle':
        im, d = _canvas(5, 8)
        d.point([(2, 0)], fill=(255, 220, 110)); d.point([(2, 1)], fill=(250, 150, 60))
        d.rectangle([1, 2, 3, 5], fill=(246, 238, 214)); d.line([(3, 2), (3, 5)], fill=(214, 200, 170))
        d.rectangle([0, 6, 4, 7], fill=(200, 150, 60)); d.line([(0, 7), (4, 7)], fill=(140, 96, 40))
    elif kind == 'ink':
        im, d = _canvas(5, 7)
        d.line([(3, 0), (1, 4)], fill=(240, 236, 228)); d.rectangle([2, 4, 4, 6], fill=(40, 40, 60))
    elif kind == 'jug':
        im, d = _canvas(7, 9)
        d.rectangle([1, 0, 3, 1], fill=INK); d.rectangle([1, 2, 4, 8], fill=INK)
        d.rectangle([2, 1, 2, 1], fill=(196, 110, 70)); d.rectangle([2, 3, 3, 7], fill=(196, 110, 70))
        d.line([(2, 3), (2, 7)], fill=(222, 144, 96)); d.line([(5, 3), (6, 4)], fill=INK); d.line([(6, 5), (5, 6)], fill=INK)
    elif kind == 'cup':
        im, d = _canvas(4, 4)
        d.rectangle([0, 0, 3, 3], fill=INK); d.rectangle([1, 1, 2, 2], fill=(196, 110, 70)); d.point([(1, 1)], fill=(120, 60, 40))
    return im


def window_light(sc, x, y, w, h, slant=10, alpha=46):
    lay = Image.new('RGBA', (B.W, B.H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).polygon([(x, y), (x + w, y), (x + w + slant, y + h), (x + slant, y + h)],
                                fill=(255, 236, 184, alpha))
    sc.img.alpha_composite(lay)


def shade(sc, box, rgba):
    lay = Image.new('RGBA', (B.W, B.H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rectangle(box, fill=rgba)
    sc.img.alpha_composite(lay)


# ------------------------------------------------------------ room shell, Pokémon-style
# A tall wall (3 rows) with patterned plaster, a tiled frieze, a wooden rail and skirting;
# a plank floor that darkens towards the walls; furniture sits against the wall line.
WALL_ROWS = 3


def room_shell(sc, ox, oy, tw, th):
    d = ImageDraw.Draw(sc.img)
    w, h = tw * SQ, th * SQ
    wall_h = WALL_ROWS * SQ
    fy = oy + wall_h
    # plaster with soft vertical bands and a small repeating eight-point star
    for x in range(ox, ox + w):
        band = (x - ox) // 4 % 2
        d.line([(x, oy), (x, fy - 1)], fill=(240, 206, 160) if band else (233, 197, 151))
    for x in range(ox + 6, ox + w - 4, 16):
        for y in (oy + 14, oy + 30):
            cx, cy = x + 2, y
            d.point([(cx, cy - 1), (cx - 1, cy), (cx + 1, cy), (cx, cy + 1)], fill=(214, 168, 116))
            d.point([(cx, cy)], fill=(196, 140, 92))
    # ceiling beam and tiled frieze
    d.rectangle([ox, oy, ox + w - 1, oy + 3], fill=(96, 56, 40)); d.line([(ox, oy + 3), (ox + w, oy + 3)], fill=(140, 86, 56))
    for x in range(ox, ox + w, 6):
        d.rectangle([x, oy + 4, x + 5, oy + 7], fill=(44, 120, 128))
        d.rectangle([x + 2, oy + 5, x + 3, oy + 6], fill=(240, 206, 120))
    d.line([(ox, oy + 8), (ox + w, oy + 8)], fill=(200, 150, 100))
    # wooden wainscot: rail, panels, skirting
    wy = fy - 13
    d.rectangle([ox, wy, ox + w - 1, fy - 1], fill=(150, 90, 56))
    d.line([(ox, wy), (ox + w, wy)], fill=(204, 140, 88)); d.line([(ox, wy + 1), (ox + w, wy + 1)], fill=(110, 62, 40))
    for x in range(ox + 3, ox + w - 6, 12):
        d.rectangle([x, wy + 4, x + 8, fy - 5], outline=(124, 72, 44))
    d.rectangle([ox, fy - 3, ox + w - 1, fy - 1], fill=(92, 52, 36))
    # plank floor, staggered, with seams and a few knots
    for row, y in enumerate(range(fy, oy + h, 8)):
        off = (row % 2) * 12
        for x in range(ox - off, ox + w, 24):
            col = (198, 136, 88) if (x // 24 + row) % 3 else (190, 128, 82)
            d.rectangle([max(x, ox), y, min(x + 23, ox + w - 1), min(y + 7, oy + h - 1)], fill=col)
            if x > ox:
                d.line([(x, y), (x, y + 7)], fill=(150, 96, 62))
        d.line([(ox, y + 7), (ox + w - 1, y + 7)], fill=(164, 108, 70))
        if row % 3 == 1:
            d.point([(ox + 37 + row * 11 % 90, y + 3)], fill=(150, 96, 62))
    # ambient shade: floor darkens under the wall and along the side walls
    for i, a in enumerate((90, 60, 36, 18)):
        shade(sc, [ox, fy + i, ox + w - 1, fy + i], (60, 30, 20, a))
        shade(sc, [ox + i, fy, ox + i, oy + h - 1], (60, 30, 20, a))
        shade(sc, [ox + w - 1 - i, fy, ox + w - 1 - i, oy + h - 1], (60, 30, 20, a))
    ink = (14, 10, 18, 255)
    sc.rect(ox - 3, oy - 3, w + 6, 3, ink); sc.rect(ox - 3, oy + h, w + 6, 3, ink)
    sc.rect(ox - 3, oy, 3, h, ink); sc.rect(ox + w, oy, 3, h, ink)
    return fy


def arch_window(sc, x, y):
    """Arched window, 20x28, with wooden frame, shutters' shadow, sky glass and a sill."""
    d = ImageDraw.Draw(sc.img)
    F, Fl, glass, glass2 = (92, 52, 36), (176, 112, 68), (150, 214, 236), (118, 188, 222)
    d.rectangle([x, y + 8, x + 19, y + 25], fill=F)
    d.ellipse([x, y, x + 19, y + 18], fill=F)
    d.rectangle([x + 2, y + 9, x + 17, y + 23], fill=glass)
    d.ellipse([x + 2, y + 2, x + 17, y + 16], fill=glass)
    d.rectangle([x + 2, y + 16, x + 17, y + 23], fill=glass2)
    d.line([(x + 9, y + 3), (x + 9, y + 23)], fill=F); d.line([(x + 10, y + 3), (x + 10, y + 23)], fill=Fl)
    d.line([(x + 2, y + 14), (x + 17, y + 14)], fill=F)
    d.point([(x + 5, y + 6), (x + 6, y + 5), (x + 13, y + 10)], fill=(232, 248, 252))
    d.rectangle([x - 2, y + 24, x + 21, y + 27], fill=Fl); d.line([(x - 2, y + 27), (x + 21, y + 27)], fill=F)


def stair_well(open_side='left'):
    """Stairs down, redrawn after Pokémon HeartGold's: a C-shaped mint frame (light top
    faces, dark inner faces), a grey lip, a dark well with tan steps rising towards the open
    side, and a red striped mat at the opening. Our own pixels, 30x26 plus a 14x22 mat."""
    K, ML, MD, GR, VOID, ST, SR, SD = (31, 31, 31), (119, 199, 159), (71, 119, 95), (127, 127, 127), \
        (71, 71, 87), (183, 160, 120), (150, 122, 84), (96, 70, 40)
    im, d = _canvas(30, 26)
    d.rectangle([0, 0, 29, 25], fill=K)
    d.rectangle([1, 1, 28, 24], fill=ML)                          # frame top faces
    d.rectangle([5, 4, 28, 6], fill=MD); d.rectangle([5, 19, 28, 21], fill=MD)  # inner faces
    d.rectangle([4, 4, 5, 21], fill=MD)
    d.rectangle([6, 7, 28, 8], fill=GR)                           # grey lip
    d.rectangle([6, 9, 28, 18], fill=VOID)                        # the well
    for i in range(6):                                            # steps rising to the right
        x0 = 8 + i * 3
        top = 17 - i * 2
        d.rectangle([x0, top, 28, 18], fill=ST)
        d.line([(x0, top), (x0, 18)], fill=SR)
        d.line([(x0 + 1, top), (x0 + 1, 18)], fill=SD if i % 2 else SR)
    d.rectangle([27, 9, 28, 18], fill=SR)
    d.rectangle([1, 22, 28, 23], fill=GR); d.line([(1, 24), (28, 24)], fill=K)
    d.rectangle([29, 7, 29, 18], fill=(0, 0, 0, 0)); d.rectangle([28, 7, 28, 18], fill=K)   # open side
    d.rectangle([28, 9, 29, 18], fill=(0, 0, 0, 0))
    mat, m = _canvas(14, 22)
    m.rectangle([0, 0, 13, 21], fill=K)
    for y in range(1, 21):
        m.line([(1, y), (12, y)], fill=(223, 87, 63) if (y // 3) % 2 else (199, 63, 55))
    for x in (2, 6, 10):
        m.rectangle([x, 1, x + 1, 2], fill=K); m.rectangle([x, 19, x + 1, 20], fill=K)
    if open_side == 'left':
        im = im.transpose(Image.FLIP_LEFT_RIGHT)
    return im, mat


def on_top(sc, name, kind, item, under, ux, uy, dx, surface=6):
    """Put item on furniture `under` placed at (ux, uy): item base rests `surface` px below its top."""
    x = ux + dx
    y = uy + surface - item.height
    sc.place(name, kind, item, x, y, depth=uy + under.height + 1)


def bedroom():
    sc = Scene(B.VOID)
    ox, oy = 80, 32
    fy = room_shell(sc, ox, oy, 10, 8)

    win = (ox + 98, oy + 10)
    arch_window(sc, *win)
    sc.thing('window', 'window', win[0], win[1], 20, 28)
    window_light(sc, win[0] + 2, fy, 16, 34)

    pic = painting()
    sc.ground(pic, ox + 48, oy + 11)
    sc.thing('painting of the oasis at home', 'wall picture', ox + 48, oy + 11, pic.width, pic.height,
             'readable: palm, house, dune, sun; word shown in the text box when looked at')

    shelf = piece('bookshelves.png', 16, 0, 32, 32)
    sc.place('bookshelf', 'shelf', shelf, ox + 6, fy + 6 - shelf.height)
    desk = desk_big()
    dx, dy = ox + 46, fy + 10 - desk.height
    sc.place('writing desk', 'table', desk, dx, dy)
    on_top(sc, 'open book', 'item on desk', small('book'), desk, dx, dy, 8, 8)
    on_top(sc, 'ink and pen', 'item on desk', small('ink'), desk, dx, dy, 21, 7)
    on_top(sc, 'candle', 'item on desk', small('candle'), desk, dx, dy, 29, 7)
    sc.place('stool', 'chair', piece('chairs.png', 160, 48, 16, 16), dx + 9, dy + desk.height - 4)
    well, mat = stair_well('left')
    sx, sy = ox + 128, fy - 6
    sc.ground(well, sx, sy)
    sc.thing('stairs down', 'exit', sx, sy, well.width, well.height)
    sc.ground(mat, sx - mat.width - 1, sy + 3)
    sc.thing('stair mat', 'mat', sx - mat.width - 1, sy + 3, mat.width, mat.height)

    bed = bed_big()
    bx, by = ox + 5, oy + 120 - bed.height
    sc.place('bed', 'bed', bed, bx, by)
    shade(sc, [bx + 2, by + bed.height, bx + bed.width + 1, by + bed.height + 1], (40, 20, 16, 70))
    drw = drawers_small()
    rx, ry = bx + bed.width + 2, by
    sc.place('bedside drawers', 'drawers', drw, rx, ry)
    on_top(sc, 'water jug', 'item on drawers', small('jug'), drw, rx, ry, 3, 4)
    on_top(sc, 'cup', 'item on drawers', small('cup'), drw, rx, ry, 10, 4)
    chest = piece('indoor-decor.png', 80, 16, 16, 16)
    sc.place('chest', 'chest', chest, ox + 160 - 4 - chest.width, sy + well.height + 10)

    B.rug(sc, 'green', ox + 56, oy + 80)
    sc.thing('rug', 'rug', ox + 56, oy + 80, 48, 32)
    tree = B.cut(B.DECOR, 32, 96, 16, 32)
    sc.place('potted tree', 'plant', tree, ox + 142, oy + 126 - tree.height)

    shadow(sc, 9 * 16 + 8, 7 * 16 + 15, 12)
    B.put_person(sc, 'amal', 9, 7, 'up', 'g')
    sc.thing('Amal', 'person', 9 * 16, 6 * 16 + 8, 16, 24)
    return sc.save('01-bedroom.png', 'Bedroom, Look Bible version')


def side_by_side(new, old_path, file):
    old = Image.open(old_path).convert('RGBA').crop((0, 16, 1280, 784))
    gap = 24
    out = Image.new('RGBA', (1280 * 2 + gap, 768 + 56), (22, 18, 28, 255))
    out.alpha_composite(old, (0, 56)); out.alpha_composite(new.convert('RGBA'), (1280 + gap, 56))
    d = ImageDraw.Draw(out)
    d.text((16, 18), 'THE OLD LOOK: the game now (3250)', fill=(251, 238, 210, 255))
    d.text((1280 + gap + 16, 18), 'THE NEW LOOK: Look Bible still', fill=(240, 206, 120, 255))
    out.save(PNG / file)


if __name__ == '__main__':
    B.OUT.mkdir(exist_ok=True)
    new = bedroom()
    if len(sys.argv) > 1:
        side_by_side(new, sys.argv[1], '00-bedroom-old-vs-new.png')
    (HERE / 'things.json').write_text(json.dumps({'screens': THINGS}, indent=1))
    print('ok')
