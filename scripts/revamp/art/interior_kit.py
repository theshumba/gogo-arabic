"""Interior kit for the Oasis homes and shops: every piece drawn by hand at native 16 px.

Each public function returns (image, meta). The image is RGBA at native size with a dark outline
(44, 24, 21), light from the top left and a soft contact shadow falling to the bottom right.
meta = {'name', 'kind', 'size': (w, h), 'solid': [(sx, sy), ...] squares relative to the piece's
top-left, 'anchor': y of the lowest body row (the floor line), 'bbox': (x0, y0, x1, y1) of the
outlined body, 'notes'}. Nothing here is ever resized.
"""
import random
from PIL import Image, ImageDraw

# ------------------------------------------------------------------ palette (warm, Kenmi-like)
def P(r, g, b, a=255):
    return (r, g, b, a)


INK = P(44, 24, 21)
IRON, IRONL = P(92, 84, 90), P(160, 152, 156)
W1, W2, W3, W4 = P(214, 152, 98), P(158, 98, 60), P(112, 64, 42), P(78, 44, 30)       # wood
C1, C2, C3, C4 = P(232, 160, 108), P(198, 112, 72), P(146, 78, 52), P(100, 54, 38)     # clay
A1, A2, A3, A4 = P(252, 236, 200), P(240, 214, 170), P(214, 176, 128), P(176, 132, 94)  # plaster
S1, S2, S3, S4 = P(226, 210, 182), P(190, 172, 146), P(142, 126, 110), P(98, 86, 80)   # stone
T1, T2, T3, T4 = P(112, 188, 184), P(52, 140, 146), P(32, 98, 112), P(22, 66, 82)      # teal
G1, G2, G3, G4 = P(252, 226, 134), P(224, 178, 78), P(166, 120, 50), P(112, 78, 38)    # brass / gold
R1, R2, R3 = P(226, 104, 82), P(180, 64, 54), P(126, 40, 42)                            # red cloth
B1, B2, B3, B4 = P(248, 208, 132), P(224, 164, 88), P(178, 112, 58), P(130, 78, 42)    # bread
F1, F2, F3, F4 = P(236, 212, 158), P(208, 174, 118), P(164, 128, 84), P(122, 92, 58)   # burlap, cane
FI1, FI2, FI3, FI4 = P(255, 240, 168), P(252, 184, 66), P(230, 104, 42), P(160, 52, 34)  # fire
WH, WH2 = P(250, 246, 234), P(212, 204, 188)                                            # linen
OL1, OL2 = P(120, 142, 76), P(80, 104, 56)                                              # olive green
PL1, PL2 = P(150, 92, 142), P(104, 62, 104)                                             # plum
BL1, BL2 = P(132, 204, 224), P(76, 156, 192)                                            # water, sky
CLEAR = (0, 0, 0, 0)
SHADOW = (40, 20, 16)


# ------------------------------------------------------------------ drawing helpers
class Pen:
    """Draws at native size with a 1 px margin so the outline has room."""

    def __init__(self, w, h, off=1):
        self.im = Image.new('RGBA', (w + 2 * off, h + 2 * off), CLEAR)
        self.d = ImageDraw.Draw(self.im)
        self.o = off

    def r(self, x0, y0, x1, y1, c):
        self.d.rectangle([x0 + self.o, y0 + self.o, x1 + self.o, y1 + self.o], fill=c)

    def p(self, x, y, c):
        self.d.point((x + self.o, y + self.o), fill=c)

    def pp(self, pts, c):
        for x, y in pts:
            self.p(x, y, c)

    def l(self, x0, y0, x1, y1, c):
        self.d.line([(x0 + self.o, y0 + self.o), (x1 + self.o, y1 + self.o)], fill=c)

    def poly(self, pts, c):
        self.d.polygon([(x + self.o, y + self.o) for x, y in pts], fill=c)

    def e(self, x0, y0, x1, y1, c):
        self.d.ellipse([x0 + self.o, y0 + self.o, x1 + self.o, y1 + self.o], fill=c)

    def row(self, y, x0, x1, base, light=None, dark=None, mid=None):
        """One shaded row: base fill, lit left edge, shaded right edge."""
        self.r(x0, y, x1, y, base)
        w = x1 - x0 + 1
        if mid is not None and w >= 7:
            self.p(x1 - 1, y, mid)
        if light is not None:
            self.p(x0, y, light)
            if w >= 9:
                self.p(x0 + 1, y, light)
        if dark is not None:
            self.p(x1, y, dark)

    def blob(self, cx, y0, widths, base, light, dark, top=None):
        """A rounded thing from symmetric row widths (jars, pots, loaves seen from the front)."""
        for i, w in enumerate(widths):
            x0 = cx - w // 2
            x1 = x0 + w - 1
            self.row(y0 + i, x0, x1, top if (top is not None and i == 0) else base, light, dark)


def outline(im, col=INK):
    w, h = im.size
    src = im.load()
    out = im.copy()
    o = out.load()
    for y in range(h):
        for x in range(w):
            if src[x, y][3] < 128:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and src[nx, ny][3] >= 128:
                        o[x, y] = col
                        break
    return out


def _grow(im, right, bottom):
    out = Image.new('RGBA', (im.width + right, im.height + bottom), CLEAR)
    out.alpha_composite(im, (0, 0))
    return out


def finish(pen, shadow=True, cast=3, solid=None, name='', kind='', notes='', ink=True):
    """Outline, add the contact and cast shadow, return (image, meta)."""
    im = pen.im if isinstance(pen, Pen) else pen
    im = outline(im) if ink else im
    bb = im.getbbox()
    if shadow:
        im = _grow(im, cast, 3)
        sh = Image.new('RGBA', im.size, CLEAR)
        d = ImageDraw.Draw(sh)
        y1 = bb[3]
        d.rectangle([bb[0] + 1, y1 - 1, bb[2] - 1 + cast, y1], fill=SHADOW + (84,))
        d.rectangle([bb[0] + 3, y1 + 1, bb[2] - 2 + cast, y1 + 1], fill=SHADOW + (48,))
        d.rectangle([bb[0] + 5, y1 + 2, bb[2] - 4 + cast, y1 + 2], fill=SHADOW + (22,))
        d.rectangle([bb[2], y1 - 4, bb[2] - 1 + cast, y1 - 2], fill=SHADOW + (46,))   # cast to the right
        sh.alpha_composite(im)
        im = sh
    meta = {'name': name, 'kind': kind, 'size': im.size, 'solid': solid or [], 'anchor': bb[3] - 1,
            'bbox': (bb[0], bb[1], bb[2] - 1, bb[3] - 1), 'notes': notes}
    return im, meta


def finish_wall(pen, name='', kind='wall', notes='', drop=1, ink=True):
    """Wall-hung things: outline plus a soft shadow thrown down and right onto the wall."""
    im = pen.im if isinstance(pen, Pen) else pen
    im = outline(im) if ink else im
    bb = im.getbbox()
    im = _grow(im, 2, 2)
    sh = Image.new('RGBA', im.size, CLEAR)
    mask = im.split()[3].point(lambda a: 70 if a > 100 else 0)
    sh.paste(Image.new('RGBA', im.size, SHADOW + (255,)), (2, drop + 1), mask)
    sh.alpha_composite(im)
    meta = {'name': name, 'kind': kind, 'size': sh.size, 'solid': [], 'anchor': bb[3] - 1,
            'bbox': (bb[0], bb[1], bb[2] - 1, bb[3] - 1), 'notes': notes}
    return sh, meta


def paste(dst, src, x, y):
    dst.alpha_composite(src, (x, y))


def lighten(c, k=24):
    return (min(255, c[0] + k), min(255, c[1] + k), min(255, c[2] + k), c[3])


# ================================================================== SMALL THINGS (true scale)
def loaf(kind='round'):
    """Bread. round 8x6, flat (khubz) 11x5, long 12x5. Outlined, lit from the top left."""
    if kind == 'flat':
        p = Pen(10, 3)
        p.r(1, 0, 8, 2, B1); p.r(0, 1, 9, 1, B1)
        p.r(1, 2, 8, 2, B2); p.pp([(7, 2), (8, 2), (9, 1)], B3)
        p.pp([(3, 1), (6, 0), (5, 2)], B3)
        p.pp([(2, 0), (3, 0)], P(255, 232, 170))
    elif kind == 'long':
        p = Pen(11, 4)
        p.r(1, 0, 9, 3, B2); p.r(0, 1, 10, 2, B2)
        p.r(1, 0, 9, 0, B1); p.r(2, 3, 9, 3, B3); p.pp([(10, 2), (9, 3)], B4)
        for x in (3, 5, 7):
            p.pp([(x, 1), (x + 1, 2)], B3)
    else:
        p = Pen(7, 4)
        p.r(1, 0, 5, 3, B2); p.r(0, 1, 6, 2, B2)
        p.r(1, 0, 5, 0, B1); p.pp([(0, 1), (1, 1)], B1)
        p.r(1, 3, 5, 3, B3); p.pp([(6, 2), (5, 3)], B4)
        p.pp([(2, 1), (3, 1)], B3); p.pp([(3, 2), (4, 2)], B3)
    return outline(p.im)


def cup_glass():
    """A small tea glass: 3x4 body, amber tea, lit rim."""
    p = Pen(3, 4)
    p.r(0, 0, 2, 3, P(204, 112, 44))
    p.r(0, 0, 2, 0, P(246, 236, 210))
    p.p(0, 1, P(240, 160, 80)); p.p(2, 3, P(150, 74, 34))
    return outline(p.im)


def date_bowl():
    p = Pen(8, 5)
    p.r(1, 0, 6, 2, P(104, 58, 40)); p.r(0, 1, 7, 2, P(104, 58, 40))
    p.pp([(2, 0), (4, 1), (6, 1)], P(150, 90, 56))
    p.pp([(3, 0)], P(190, 126, 80))
    p.r(0, 3, 7, 3, T2); p.r(1, 4, 6, 4, T3); p.p(0, 3, T1); p.p(1, 3, T1)
    return outline(p.im)


def small_jar(kind='round', col='clay'):
    pal = {'clay': (C2, C1, C3), 'teal': (T2, T1, T3), 'cream': (A3, A2, A4), 'olive': (OL1, P(160, 180, 100), OL2)}[col]
    base, light, dark = pal
    if kind == 'tall':
        p = Pen(7, 11)
        p.blob(3, 0, [3, 3, 5, 5, 7, 7, 7, 7, 7, 5], base, light, dark)
        p.r(1, 0, 4, 0, light); p.r(1, 1, 5, 1, dark); p.p(2, 4, light)
    elif kind == 'squat':
        p = Pen(9, 6)
        p.blob(4, 1, [7, 9, 9, 9, 7], base, light, dark)
        p.r(2, 0, 6, 0, A2); p.p(3, 0, A1); p.pp([(3, 3), (4, 3)], light)
    elif kind == 'cloth':   # a jar sealed with a cloth tied at the neck
        p = Pen(9, 10)
        p.blob(4, 3, [7, 9, 9, 9, 7, 5], base, light, dark)
        p.r(2, 1, 6, 2, WH); p.r(3, 0, 5, 0, WH); p.r(1, 2, 7, 2, WH2)
        p.l(2, 3, 6, 3, R2)
    else:
        p = Pen(9, 8)
        p.blob(4, 0, [3, 3, 7, 9, 9, 9, 7, 5], base, light, dark)
        p.r(3, 0, 5, 0, light); p.r(3, 1, 5, 1, dark); p.pp([(2, 4), (2, 5)], light)
    return outline(p.im)


def plate_edge(col='cream'):
    """A plate standing on its edge: cream with a teal ring and a gold dot."""
    p = Pen(8, 8)
    rim = T2 if col == 'cream' else R2
    p.e(0, 0, 7, 7, rim)
    p.e(1, 1, 6, 6, A2 if col == 'cream' else WH)
    p.pp([(3, 3), (4, 4)], G2); p.pp([(3, 4), (4, 3)], G3)
    p.pp([(1, 2), (2, 1)], A1)
    return outline(p.im)


def bowl_stack(n=3):
    """Three terracotta bowls stacked, glazed rim."""
    h = 3 + 2 * n
    p = Pen(10, h)
    for i in range(n):
        y = h - 3 - 2 * i
        p.r(0, y, 9, y + 1, C2); p.r(1, y + 2, 8, y + 2, C3)
        p.r(0, y, 9, y, T2); p.p(0, y, T1); p.p(9, y, T3)
        p.p(0, y + 1, C1)
    return outline(p.im)


def tray_cups():
    """Round brass tray (21 wide) with three tea glasses and a bowl of dates."""
    p = Pen(23, 10)
    p.e(0, 1, 22, 9, G4)
    p.e(1, 2, 21, 8, G2)
    p.e(2, 3, 20, 7, G1)
    p.pp([(5, 6), (6, 7), (7, 7)], G3)
    base = outline(p.im)
    for (x, y) in ((3, 2), (7, 4), (11, 1)):
        paste(base, cup_glass(), x, y)
    paste(base, date_bowl(), 14, 3)
    return base


def bread_basket():
    """A cane basket with a checked cloth and three round loaves."""
    p = Pen(14, 12)
    paste_list = []
    # basket body (cane), front view with weave
    p.r(1, 6, 12, 6, F2)
    for y, (x0, x1) in zip(range(7, 12), [(1, 12), (1, 12), (2, 11), (2, 11), (3, 10)]):
        p.r(x0, y, x1, y, F2)
        for x in range(x0, x1 + 1):
            if (x + y) % 2 == 0:
                p.p(x, y, F3)
        p.p(x0, y, F1); p.p(x1, y, F4)
    p.r(0, 5, 13, 5, F1); p.r(0, 6, 13, 6, F3)
    base = outline(p.im)
    # loaves heaped above the rim
    paste(base, loaf('round'), 1, 1)
    paste(base, loaf('round'), 5, 0)
    paste(base, loaf('round'), 8, 2)
    # checked cloth over the front edge, corner hanging at the left
    d = ImageDraw.Draw(base)
    for x in range(1, 12):
        d.point((x + 1, 7), fill=WH if x % 2 else R1)
    for x in range(2, 5):
        d.point((x, 8), fill=R2 if x % 2 else WH)
    d.point((2, 9), fill=R2)
    return base


def flour_bowl():
    """A wide clay bowl of flour with a heap and a hand print."""
    p = Pen(10, 6)
    p.blob(5, 1, [8, 10, 10, 8, 6], C2, C1, C3)
    p.r(2, 0, 7, 0, WH); p.r(1, 1, 8, 1, WH); p.pp([(3, 0), (4, 0)], P(255, 255, 250)); p.pp([(7, 1), (8, 1)], WH2)
    return outline(p.im)


def rolling_pin():
    p = Pen(12, 3)
    p.r(2, 0, 9, 2, W1); p.r(2, 2, 9, 2, W2); p.r(0, 1, 1, 1, W2); p.r(10, 1, 11, 1, W2)
    return outline(p.im)


def dallah():
    """Arabic coffee pot, brass: beak spout, round lid with a finial, a handle on the left."""
    p = Pen(12, 15)
    rows = [(0, 1), (1, 3), (2, 3), (3, 3), (4, 3), (5, 4), (6, 5), (7, 6), (8, 7), (9, 8), (10, 8), (11, 9), (12, 9)]
    # finial and lid
    p.p(5, 0, G1); p.r(4, 1, 6, 1, G2); p.r(3, 2, 7, 2, G1); p.r(4, 3, 6, 3, G3)
    # neck and shoulder
    p.r(4, 4, 6, 4, G2); p.r(4, 5, 7, 5, G2); p.p(4, 5, G1)
    for y, w in ((6, 6), (7, 7), (8, 8), (9, 9), (10, 9), (11, 9), (12, 9)):
        x0 = 5 - w // 2
        p.row(y, x0, x0 + w - 1, G2, G1, G3)
    p.r(1, 13, 9, 13, G3); p.r(0, 12, 9, 12, G3)
    p.l(2, 7, 2, 7, G4)
    # beak spout, curving up on the right
    p.pp([(9, 8), (10, 7), (11, 6), (11, 5)], G2); p.pp([(10, 8), (11, 7)], G3)
    # handle on the left
    p.pp([(2, 6), (1, 7), (1, 8), (1, 9), (2, 10)], G4)
    return outline(p.im)


def pot_lidded():
    """Cooking pot (qidr): copper belly, iron rim, lid with a knob, two ear handles."""
    COP, COP_L, COP_D = P(196, 108, 68), P(240, 156, 100), P(132, 66, 46)
    p = Pen(17, 13)
    p.r(7, 0, 9, 1, COP_L); p.p(9, 1, COP)
    p.r(5, 2, 11, 2, COP_L); p.r(3, 3, 13, 3, COP); p.p(3, 3, COP_L); p.p(4, 3, COP_L); p.p(13, 3, COP_D)
    p.r(2, 4, 14, 4, COP_D); p.r(2, 4, 4, 4, COP)
    p.r(0, 5, 16, 5, P(88, 66, 66)); p.r(0, 5, 3, 5, P(130, 104, 100))
    for y, (x0, x1) in zip(range(6, 12), [(1, 15), (1, 15), (1, 15), (2, 14), (3, 13), (5, 11)]):
        p.row(y, x0, x1, COP, COP_L, COP_D)
        p.p(x0 + 1, y, COP_L)
    p.r(2, 7, 4, 7, COP_L)
    p.pp([(6, 6), (7, 6)], P(250, 190, 130))
    return outline(p.im)


# ================================================================== HEARTH (family room)
def _flame(p, x0, base_y, outer, tip=0):
    """Flame from column heights: orange outer, amber middle, pale core."""
    for i, h in enumerate(outer):
        x = x0 + i
        if h > 0:
            p.r(x, base_y - h + 1, x, base_y, FI3)
        m = h - 2
        if m > 0 and 0 < i < len(outer) - 1:
            p.r(x, base_y - m + 1, x, base_y, FI2)
        c = h - 4
        if c > 0 and 1 < i < len(outer) - 2:
            p.r(x, base_y - c + 1, x, base_y, FI1)
    # tongue tips
    for i, h in enumerate(outer):
        if h >= 6:
            p.p(x0 + i, base_y - h, FI4)


FLAMES = [
    [2, 3, 4, 6, 7, 9, 7, 6, 4, 3, 2],
    [2, 4, 5, 7, 8, 6, 5, 7, 5, 3, 1],
    [3, 4, 6, 5, 7, 6, 8, 7, 5, 3, 2],
]


def hearth(frame=0):
    """Clay hearth with chimney hood, copper pot and dallah on the slab, a firebox with a live
    flame (frame 0..2) and a niche of split logs. 3 squares wide, against the back wall."""
    COP_STEAM = (250, 246, 238)
    p = Pen(45, 42)
    HOOD, HOODL, HOODD = A3, A2, A4
    # chimney breast: a plaster column rising into the beam, then two corbelled steps forming
    # the hood, each with a lit top, a front face and a dark underside
    PL, PLL, PLD, PLS = P(224, 182, 136), P(248, 216, 172), P(176, 126, 92), P(132, 90, 68)
    for y in range(0, 5):
        p.r(14, y, 30, y, PL)
        p.p(14, y, PLL); p.p(15, y, PLL)
        p.r(27, y, 30, y, PLD); p.p(30, y, PLS)
    for y in (1, 3):
        p.r(16, y, 25, y, P(206, 160, 118))
    p.pp([(19, 0), (20, 2), (22, 4), (17, 4)], P(206, 160, 118))
    p.r(10, 5, 34, 5, PLL)                                   # first corbel: lit top
    p.r(10, 6, 34, 6, PL); p.p(10, 6, PLL); p.r(31, 6, 34, 6, PLD)
    p.r(7, 7, 37, 7, PLL)                                    # second corbel: lit top
    p.r(7, 8, 37, 8, PL); p.r(7, 9, 37, 9, PLD); p.r(7, 8, 8, 9, PLL); p.r(35, 8, 37, 9, PLS)
    p.r(8, 10, 36, 10, P(70, 48, 42))                        # dark underside
    p.r(10, 11, 34, 11, P(110, 80, 68))                      # soot shadow below
    # stove body: top slab and front face
    p.r(0, 22, 44, 22, S1); p.r(0, 23, 44, 24, S2); p.r(0, 25, 44, 25, S3)
    p.r(0, 23, 1, 24, S1)
    p.r(0, 26, 44, 41, P(212, 156, 110))
    for y in range(26, 42):
        p.p(0, y, P(238, 186, 138)); p.p(1, y, P(226, 172, 124))
        p.p(43, y, P(168, 108, 76)); p.p(44, y, P(140, 88, 62))
    for y in (29, 33, 37, 41):
        p.r(2, y, 42, y, P(188, 130, 92))
    for y, off in ((27, 8), (31, 15), (35, 4), (39, 20)):
        for x in range(off, 43, 14):
            p.l(x, y, x, y + 3, P(188, 130, 92))
    # firebox arch with lit frame and dark inside
    p.poly([(3, 41), (3, 33), (6, 29), (11, 27), (16, 27), (21, 29), (24, 33), (24, 41)], P(238, 186, 138))
    p.r(3, 33, 4, 41, P(246, 204, 150)); p.r(23, 33, 24, 41, P(150, 92, 66))
    p.poly([(5, 41), (5, 34), (7, 30), (11, 28), (16, 28), (20, 30), (22, 34), (22, 41)], P(34, 18, 18))
    p.r(6, 36, 21, 41, P(48, 24, 22)); p.r(6, 38, 21, 41, P(30, 16, 16))
    # logs and embers under the flame
    p.r(7, 39, 19, 41, P(98, 58, 40)); p.l(7, 39, 19, 39, P(142, 86, 56))
    p.pp([(9, 40), (12, 40), (15, 41), (18, 40)], FI3); p.pp([(10, 40), (16, 40)], FI2)
    _flame(p, 8, 38, FLAMES[frame % 3])
    # warm glow on the lit frame and slab edge
    p.pp([(5, 38), (5, 37), (22, 38), (22, 37)], P(255, 190, 110))
    # wood niche with split logs, ends showing
    p.r(28, 30, 41, 41, P(54, 32, 28)); p.r(28, 30, 41, 30, W3)
    for (lx, ly) in ((30, 38), (35, 38), (32, 34), (37, 34), (30, 32)):
        p.r(lx + 1, ly, lx + 2, ly + 3, W1); p.r(lx, ly + 1, lx + 3, ly + 2, W1); p.r(lx + 1, ly + 1, lx + 2, ly + 2, W2)
        p.p(lx + 1, ly + 1, W3); p.p(lx, ly, P(240, 190, 130))
    p.r(28, 41, 41, 41, P(40, 24, 22))
    base = outline(p.im)
    # open the top of the chimney column so it continues into chimney_column() above
    for x in range(15, 32):
        base.putpixel((x, 0), PLL if x < 17 else (PLD if x >= 28 else PL))
    base.putpixel((32, 0), INK)
    # pot and dallah stand on the slab, each with its own outline
    pot = pot_lidded()
    paste(base, pot, 5, 10)
    dl = dallah()
    paste(base, dl, 28, 8)
    # steam off the pot, drifting differently each frame
    d = ImageDraw.Draw(base)
    steam = [[(13, 8), (14, 6), (13, 4), (14, 2)], [(14, 8), (13, 6), (14, 4), (13, 2)], [(13, 7), (14, 5), (14, 3), (13, 1)]][frame % 3]
    for (sx, sy) in steam:
        d.point((sx, sy), fill=COP_STEAM)
        d.point((sx + 1, sy + 1), fill=P(232, 226, 220))
    return finish(base, name='hearth f%d' % (frame % 3), kind='hearth',
                  solid=[(0, 2), (1, 2), (2, 2)], notes='clay hearth with pot and dallah on the slab, 3 flame frames, wood niche',
                  ink=False)


def chimney_column(h):
    """The plaster chimney breast above the hearth hood, running up into the beam: 19 wide,
    lit on the left, shaded on the right, outlined at the sides only so it joins the hood."""
    PL, PLL, PLD, PLS = P(224, 182, 136), P(248, 216, 172), P(176, 126, 92), P(132, 90, 68)
    im = Image.new('RGBA', (19, h), CLEAR)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 0, h - 1], fill=INK); d.rectangle([18, 0, 18, h - 1], fill=INK)
    d.rectangle([1, 0, 17, h - 1], fill=PL)
    d.rectangle([1, 0, 2, h - 1], fill=PLL)
    d.rectangle([14, 0, 17, h - 1], fill=PLD); d.rectangle([17, 0, 17, h - 1], fill=PLS)
    for y in range(2, h, 4):
        d.line([(4, y), (13, y)], fill=P(206, 160, 118))
        d.point((4 + (y * 3) % 9, y + 1), fill=P(206, 160, 118))
    return im, {'name': 'chimney breast', 'kind': 'wall', 'size': im.size, 'solid': [], 'anchor': h - 1,
                'bbox': (0, 0, 18, h - 1), 'notes': 'plaster column from the hood into the beam'}


# ================================================================== SHELVES, HANGINGS
def wall_shelf():
    """Two plank shelves on brackets: jars, a bowl stack and standing plates. 32 wide, wall-hung."""
    p = Pen(32, 24)
    for y in (11, 22):
        p.r(0, y, 31, y, W1); p.r(0, y + 1, 31, y + 1, W2); p.r(0, y + 2, 31, y + 2, W3)
    for x in (3, 27):
        for yy in (13, 24):
            p.pp([(x, yy), (x, yy + 1), (x + 1, yy)], W3)
    for y in (13,):
        p.pp([(3, y + 1), (27, y + 1)], W4)
    base = outline(p.im)
    paste(base, small_jar('tall', 'teal'), 2, 0)
    paste(base, small_jar('cloth', 'clay'), 10, 2)
    paste(base, small_jar('round', 'cream'), 20, 3)
    for i, x in enumerate((1, 10)):
        paste(base, plate_edge('cream' if i == 0 else 'red'), x, 14)
    paste(base, bowl_stack(3), 20, 12)
    return finish_wall(base, name='wall shelf', kind='shelf',
                       notes='two planks: jars, plates, bowls; true scale (jar 7x9)')


def wall_picture():
    """A framed picture, 28x20: a camel caravan on a dune under a crescent moon. No faces."""
    F, FL = W3, W1
    p = Pen(28, 20)
    p.r(0, 0, 27, 19, F)
    p.r(1, 1, 26, 18, W2); p.l(1, 1, 26, 1, FL); p.l(1, 1, 1, 18, FL)
    p.r(3, 3, 24, 16, P(30, 44, 86))                      # night sky
    p.r(3, 3, 24, 7, P(26, 38, 76)); p.r(3, 12, 24, 13, P(44, 62, 112)); p.r(3, 14, 24, 16, P(70, 80, 120))
    # crescent moon
    p.e(18, 4, 22, 8, P(250, 232, 160)); p.e(19, 3, 23, 7, P(30, 44, 86))
    for (x, y) in ((6, 5), (9, 8), (13, 4), (15, 9), (21, 11), (5, 10)):
        p.p(x, y, P(250, 236, 190))
    # dunes
    p.poly([(3, 16), (3, 13), (8, 12), (14, 13), (18, 12), (24, 13), (24, 16)], P(196, 134, 86))
    p.poly([(3, 16), (3, 15), (10, 14), (16, 15), (24, 14), (24, 16)], P(150, 96, 66))
    cam = P(64, 36, 34)
    p.r(9, 9, 17, 11, cam); p.pp([(10, 8), (11, 7), (14, 8), (15, 7)], cam)       # body and two humps
    p.pp([(18, 9), (19, 8), (19, 7), (19, 6), (20, 5), (21, 5), (21, 6)], cam)      # neck and head
    p.r(8, 10, 8, 10, cam)
    for x in (9, 11, 15, 17):
        p.pp([(x, 12), (x, 13), (x, 14)], cam)
    p.pp([(8, 9), (7, 10)], cam)
    # a palm to the left
    p.pp([(5, 14), (5, 13), (5, 12), (5, 11), (5, 10)], P(60, 36, 30))
    p.pp([(3, 9), (4, 9), (6, 9), (7, 9), (4, 8), (6, 8), (5, 8), (5, 7)], P(40, 92, 60))
    return finish_wall(p, name='wall picture', kind='wall picture',
                       notes='28x20 camel and crescent moon, one clear image')


def lantern(frame=0):
    """Hanging lantern on an iron bracket: brass frame, glowing panes, a domed cap. 15x28."""
    glow = [P(255, 236, 150), P(255, 224, 120)][frame % 2]
    core = [P(255, 250, 200), P(255, 242, 170)][frame % 2]
    p = Pen(14, 26)
    p.r(0, 0, 2, 9, IRON); p.r(0, 0, 0, 9, IRONL)      # wall plate
    p.r(3, 1, 10, 2, IRON); p.r(3, 1, 10, 1, IRONL)   # arm
    p.pp([(4, 3), (5, 4), (6, 4)], IRON)                          # brace
    p.r(10, 2, 10, 4, IRONL); p.pp([(10, 5), (10, 6)], P(150, 150, 150))   # chain
    # lantern body
    p.r(8, 7, 12, 7, G3); p.r(9, 6, 11, 6, G2)                             # cap
    p.p(10, 5, G1)
    p.r(8, 8, 12, 8, G4)
    p.r(8, 9, 12, 18, G3)
    p.r(9, 9, 11, 18, glow)
    p.r(10, 10, 10, 16, core)
    p.l(8, 9, 8, 18, G2); p.l(12, 9, 12, 18, G4)
    p.r(8, 14, 12, 14, G3)                                                 # waist band
    p.r(8, 19, 12, 19, G4); p.pp([(9, 20), (11, 20)], G4)
    return finish_wall(p, name='lantern f%d' % (frame % 2), kind='lantern',
                       notes='bracket lantern, 2 glow frames; use lantern_glow() under it', drop=2)


def lantern_glow(r=22, a=58):
    """A soft warm pool of light to paint into the ground layer under a lantern or fire."""
    im = Image.new('RGBA', (r * 2, r * 2), CLEAR)
    px = im.load()
    for y in range(r * 2):
        for x in range(r * 2):
            dd = ((x - r + 0.5) ** 2 + (y - r + 0.5) ** 2) ** 0.5 / r
            if dd < 1:
                k = (1 - dd) ** 1.6
                # stepped for a pixel-art look: four bands
                k = int(k * 4) / 4.0
                px[x, y] = (255, 214, 130, int(a * k))
    return im


def window_kitchen():
    """Lattice window in a whitewashed reveal with a sill: 20 wide, 26 tall."""
    p = Pen(20, 26)
    p.r(0, 0, 19, 25, P(244, 226, 190))
    p.r(0, 0, 0, 25, A1); p.r(19, 0, 19, 25, A3)
    p.r(2, 2, 17, 21, W3)
    p.r(3, 3, 16, 20, BL2)
    p.r(3, 3, 16, 10, BL1)
    p.pp([(5, 5), (6, 5), (7, 5), (12, 7), (13, 7)], P(244, 250, 252))
    for y in range(11, 20):
        for x in range(3, 17):
            if (x + y) % 4 == 0 or (x - y) % 4 == 0:
                p.p(x, y, W2)
    p.l(9, 3, 9, 20, W3); p.l(10, 3, 10, 20, W1)
    p.l(3, 11, 16, 11, W3)
    p.r(0, 22, 19, 24, P(220, 180, 128)); p.l(0, 22, 19, 22, A1); p.l(0, 25, 19, 25, W3)
    return finish_wall(p, name='window', kind='window', notes='lattice window with a sill, 20x26')


def window_light(w=18, h=34, slant=10, a=60):
    """A slanted shaft of daylight for the floor under a window (ground layer)."""
    im = Image.new('RGBA', (w + slant, h), CLEAR)
    d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (w, 0), (w + slant, h - 1), (slant, h - 1)], fill=(255, 238, 190, a))
    for y in range(h):          # fade towards the far end
        for x in range(im.width):
            r_, g_, b_, a_ = im.getpixel((x, y))
            if a_:
                im.putpixel((x, y), (r_, g_, b_, int(a_ * (1 - 0.55 * y / h))))
    return im


def herb_bunch():
    """A bundle of dried herbs tied with twine and hung from a wooden peg: several thin stems
    fanning out, muted leaf colours, cut stalks at the top. 12x20, drawn without a heavy outline."""
    p = Pen(12, 19)
    PEG, PEGL = W3, W1
    p.r(4, 0, 7, 1, PEG); p.l(4, 0, 7, 0, PEGL); p.p(8, 1, INK); p.p(3, 1, INK); p.l(4, 2, 7, 2, INK)
    p.pp([(5, 2), (6, 2)], F2)
    p.l(5, 2, 5, 4, F3); p.l(6, 2, 6, 4, F2)                     # string down to the tie
    stems = [(5, 1, 'sage'), (5, 3, 'olive'), (6, 5, 'dry'), (6, 8, 'sage'), (5, 10, 'olive'), (5, 11, 'dry')]
    cols = {'sage': (P(142, 164, 112), P(104, 128, 84)), 'olive': (OL1, OL2), 'dry': (P(190, 164, 104), P(150, 120, 72))}
    # stems spread from the tie (y 5) to ragged ends
    fan = [(-4, 14), (-3, 16), (-1, 17), (1, 17), (3, 16), (4, 14), (-2, 12), (2, 12)]
    for i, (dx, end) in enumerate(fan):
        c1, c2 = cols[['sage', 'olive', 'dry'][i % 3]]
        for y in range(6, end + 1):
            x = 5 + round(dx * (y - 5) / 11.0)
            p.p(x, y, F4 if y < 9 else c2)
            if y >= 10 and (y + i) % 3 == 0:
                p.p(x - 1, y, c1); p.p(x + 1, y, c1)
        p.p(5 + round(dx * (end - 4) / 11.0), end + 1, c1)
    p.r(3, 4, 7, 5, F2); p.l(3, 4, 7, 4, F1); p.l(3, 5, 7, 5, F4)   # twine wrap
    p.pp([(4, 6), (6, 6)], F3)
    return finish_wall(p, name='hanging herbs', kind='wall detail', notes='dried herbs tied with twine on a peg', ink=False)


# ================================================================== FLOOR FURNITURE
def water_station():
    """Large water jar on a wooden ring stand with a brass tap, a ladle across the lid and a stone
    basin catching the drip. 30 wide, 1 square deep."""
    p = Pen(29, 29)
    JB, JL, JD = C2, C1, C3
    # jar rows (y: width), centre x = 9
    prof = [5, 11, 11, 9, 11, 15, 17, 19, 19, 19, 19, 19, 19, 19, 17, 17, 15, 13, 11, 9, 9, 7]
    y0 = 0
    for i, w in enumerate(prof):
        x0 = 9 - w // 2
        x1 = x0 + w - 1
        if i == 0:
            p.r(x0, i, x1, i, W1)
        elif i == 1:
            p.r(x0, i, x1, i, W1); p.p(x0, i, A1)
        elif i == 2:
            p.r(x0, i, x1, i, W3)
        else:
            p.row(i, x0, x1, JB, JL, JD)
            if w >= 9:
                p.p(x0 + 1, i, JL)
    # painted band and a highlight down the shoulder
    p.r(1, 9, 17, 9, T2); p.r(1, 10, 17, 10, A2); p.r(1, 11, 17, 11, T2)
    p.pp([(2, 9), (3, 9)], T1)
    for x in range(3, 16, 4):
        p.p(x, 10, G3)
    p.pp([(3, 7), (3, 8), (2, 8)], JL)
    # stand: wooden ring plank and feet
    p.r(2, 22, 16, 23, W2); p.l(2, 22, 16, 22, W1); p.l(2, 23, 16, 23, W3)
    p.r(3, 24, 4, 27, W3); p.r(14, 24, 15, 27, W3); p.p(3, 24, W2); p.l(5, 26, 13, 26, W4)
    # brass tap on the right of the jar and the drip
    p.r(18, 15, 19, 16, G2); p.p(18, 15, G1); p.r(19, 17, 19, 18, G3)
    p.pp([(20, 19), (20, 21)], BL1)
    # ladle laid across the lid
    p.r(6, 0, 9, 0, W1)
    # brass basin on a low wooden stand, with water in it
    p.r(19, 25, 20, 28, W3); p.r(25, 25, 26, 28, W3); p.l(19, 25, 19, 28, W2)
    p.r(19, 25, 26, 25, W2); p.l(19, 25, 26, 25, W1); p.l(21, 28, 24, 28, W4)
    p.e(17, 17, 27, 23, G3)
    p.e(18, 18, 26, 22, G1)
    p.e(19, 19, 25, 22, BL2); p.r(20, 20, 22, 20, BL1); p.p(21, 20, P(240, 252, 255)); p.pp([(23, 21), (24, 21)], P(60, 128, 168))
    p.r(18, 22, 26, 24, G2); p.r(19, 25, 25, 25, G3)
    for x in range(18, 27):
        p.p(x, 23, G3 if x > 21 else G2)
    p.pp([(18, 22), (18, 23), (19, 24)], G1); p.pp([(26, 22), (26, 23), (25, 24)], G4)
    base = outline(p.im)
    # a brass ladle with a visible bowl, hanging over the lid's right side
    d = ImageDraw.Draw(base)
    d.line([(8, 0), (14, -0)], fill=W1)
    paste(base, _ladle(), 11, 0)
    return finish(base, name='water jar and basin', kind='water',
                  solid=[(0, 1), (1, 1)], notes='big jar on a stand with tap, ladle and a stone basin', ink=False)


def _ladle():
    p = Pen(8, 5)
    p.l(0, 1, 4, 1, W1); p.r(4, 1, 6, 3, G2); p.r(4, 1, 5, 1, G1); p.pp([(6, 3), (5, 3)], G3)
    return outline(p.im)


def low_table():
    """Majlis table, 40 wide: carved top with an inlay, short turned legs. Top face is 14 deep."""
    p = Pen(40, 24)
    p.r(0, 0, 39, 13, W1)                                       # top face, lit
    p.r(0, 0, 39, 0, P(238, 180, 126)); p.r(0, 0, 0, 13, P(238, 180, 126))
    p.r(39, 1, 39, 13, W2)
    p.r(2, 2, 37, 11, P(196, 134, 84))                          # inlaid field
    p.r(2, 2, 37, 2, P(176, 114, 70)); p.r(2, 2, 2, 11, P(176, 114, 70))
    # inlay: row of diamonds in teal and gold
    for x in range(6, 36, 6):
        p.pp([(x, 6), (x - 1, 7), (x + 1, 7), (x, 8)], T2); p.p(x, 7, G2)
    p.r(0, 14, 39, 14, W2); p.r(0, 15, 39, 17, W3)              # front edge and apron
    p.r(0, 14, 39, 14, W1)
    p.r(0, 15, 39, 15, W2); p.r(0, 17, 39, 17, W4)
    p.pp([(10, 16), (20, 16), (30, 16)], W4)
    for x in (2, 33):                                           # legs
        p.r(x, 18, x + 3, 22, W3); p.l(x, 18, x, 22, W2); p.r(x, 23, x + 3, 23, W4)
    return finish(p, name='low table', kind='table', solid=[(0, 1), (1, 1), (2, 1)],
                  notes='majlis table 40x24, top 14 deep')


CUSHION_PALETTES = {
    'teal': (T2, T1, T3, G2),
    'rust': (R2, R1, R3, A2),
    'plum': (PL1, P(190, 130, 180), PL2, G2),
    'olive': (OL1, P(172, 190, 110), OL2, A2),
}


def floor_cushion(col='teal'):
    """A square floor cushion seen from the front-top: 16x11 with a button and corner tassels."""
    base, light, dark, trim = CUSHION_PALETTES[col]
    p = Pen(16, 10)
    p.r(1, 0, 14, 6, base)
    p.r(0, 1, 15, 5, base)
    p.r(1, 0, 14, 0, light); p.r(0, 1, 0, 5, light); p.p(1, 1, light)
    p.r(1, 6, 14, 6, dark); p.r(15, 2, 15, 5, dark)
    p.r(1, 7, 14, 8, dark); p.r(0, 6, 15, 6, dark)           # front face of the pad
    p.r(2, 7, 13, 7, base)
    p.l(2, 8, 13, 8, dark)
    p.pp([(7, 3), (8, 3)], dark); p.p(7, 2, light)           # centre button
    for x in (2, 13):
        p.pp([(x, 2), (x, 4)], trim)
    p.pp([(1, 9), (14, 9), (0, 8), (15, 8)], trim)           # tassels
    p.pp([(4, 5), (11, 5)], trim)
    return finish(p, shadow=True, cast=3, name='floor cushion (%s)' % col, kind='cushion',
                  notes='walk-on cushion 16x11', solid=[])


def majlis_seat(length=4, vertical=False):
    """Long low seat against a wall: wooden base, a bolster along the wall, seat pads with seams.
    Drawn for the top wall, then transposed (no resampling) for a side wall."""
    L = length * 16
    p = Pen(L, 16)
    # bolster along the wall (top)
    p.r(0, 0, L - 1, 4, T2)
    p.r(0, 0, L - 1, 1, T1); p.r(0, 4, L - 1, 4, T3)
    for x in range(3, L - 2, 8):
        p.pp([(x, 2), (x + 1, 2)], G2); p.p(x, 1, G1)
    for x in range(0, L, 16):
        p.l(x, 0, x, 4, T3)
    # seat pads with seams, a striped runner and a button each
    p.r(0, 5, L - 1, 10, P(238, 214, 164))
    p.r(0, 5, L - 1, 5, A1); p.r(0, 5, 0, 10, A1); p.r(L - 1, 6, L - 1, 10, A3)
    for x in range(0, L, 16):
        p.l(x + 15, 6, x + 15, 10, A4)
        p.p(x + 7, 8, A4); p.p(x + 8, 8, A4); p.p(x + 7, 7, A1)
        p.r(x + 2, 6, x + 5, 6, R2); p.r(x + 10, 6, x + 13, 6, R2)
    p.r(0, 10, L - 1, 10, A3)
    # wooden base front
    p.r(0, 11, L - 1, 15, W2); p.r(0, 11, L - 1, 11, W1)
    p.r(0, 15, L - 1, 15, W4)
    for x in range(3, L - 3, 10):
        p.r(x, 13, x + 6, 14, W3); p.l(x, 13, x + 6, 13, W4)
    img = outline(p.im)
    if vertical:
        img = img.transpose(Image.TRANSPOSE)
        bb = img.getbbox()
        # shadow now falls to the right and a little down
        img = _grow(img, 4, 3)
        sh = Image.new('RGBA', img.size, CLEAR)
        d = ImageDraw.Draw(sh)
        d.rectangle([bb[2], bb[1] + 2, bb[2] + 2, bb[3] + 1], fill=SHADOW + (80,))
        d.rectangle([bb[2] + 3, bb[1] + 4, bb[2] + 3, bb[3]], fill=SHADOW + (34,))
        d.rectangle([bb[0] + 2, bb[3], bb[2] + 2, bb[3] + 1], fill=SHADOW + (60,))
        sh.alpha_composite(img)
        img = sh
        meta = {'name': 'majlis seat (side wall)', 'kind': 'seat', 'size': img.size,
                'solid': [(0, i) for i in range(length)], 'anchor': bb[3] - 1,
                'bbox': (bb[0], bb[1], bb[2] - 1, bb[3] - 1), 'notes': 'long seat for a side wall, %d squares' % length}
        return img, meta
    return finish(img, ink=False, name='majlis seat', kind='seat',
                  solid=[(i, 1) for i in range(length)], notes='long seat for the back wall, %d squares' % length)


def flour_sack(kind='stand'):
    """Burlap flour sack. stand: tied neck, 14x16. lean: two stacked, 20x18. open: rolled top with flour."""
    if kind == 'open':
        p = Pen(14, 13)
        p.blob(7, 2, [10, 12, 12, 12, 12, 12, 10], F2, F1, F3)
        p.r(2, 0, 11, 1, WH); p.r(1, 1, 12, 2, WH); p.pp([(3, 0), (4, 0), (4, 1)], P(255, 255, 250)); p.pp([(10, 1), (11, 2)], WH2)
        p.r(1, 3, 12, 3, F3); p.l(2, 4, 11, 4, F2)
        p.pp([(4, 6), (5, 6), (6, 7)], F3)
        return finish(p, name='flour sack, open', kind='sack', solid=[(0, 0)], notes='open sack with a heap of flour')
    p = Pen(14, 16)
    # neck tie
    p.r(5, 0, 8, 2, F3); p.r(5, 0, 6, 0, F2)
    p.r(4, 3, 9, 3, R2); p.p(4, 3, R1)
    # belly
    rows = [(2, 11), (1, 12), (0, 12), (0, 13), (0, 13), (0, 13), (0, 13), (0, 13), (1, 13), (1, 12), (2, 12), (3, 11)]
    for i, (x0, x1) in enumerate(rows):
        y = 4 + i
        p.row(y, x0, x1, F2, F1, F4)
        if i % 3 == 1:
            p.p(x0 + 2, y, F3)
    p.r(4, 5, 5, 6, F1)
    # a small wheat-ear stamp
    p.l(7, 8, 7, 12, F4)
    for dy in (9, 11):
        p.pp([(6, dy), (8, dy)], F4)
    return finish(p, name='flour sack', kind='sack', solid=[(0, 0)], notes='burlap sack 14x16, wheat stamp')


def sacks_pile():
    """Two flour sacks side by side with a third stacked on top: 26x28."""
    base = Image.new('RGBA', (34, 36), CLEAR)
    a, _ = flour_sack('stand')
    for im_, (x, y) in ((a, (0, 17)), (a, (12, 18)), (a, (6, 3))):
        paste(base, im_, x, y)
    return finish(base, shadow=False, ink=False, name='sacks pile', kind='sack', solid=[(0, 1), (1, 1)],
                  notes='three sacks, 26x28')


def broom():
    """Straw broom leaning on the wall: slanted handle, tied bristles at the bottom. 12x34."""
    p = Pen(10, 32)
    for i in range(24):
        x = 7 - (i * 5) // 24
        p.p(x, i, W2); p.p(x - 1 if i % 4 == 0 else x, i, W2)
    for i in range(24):
        x = 7 - (i * 5) // 24
        p.p(x + 1, i, W1)
    # head: bound straw bundle splaying out
    p.r(1, 24, 5, 25, R2); p.p(1, 24, R1)
    for y, (x0, x1) in zip(range(26, 32), [(0, 5), (0, 6), (0, 6), (-0, 7), (0, 7), (0, 7)]):
        p.row(y, max(0, x0), x1, F2, F1, F4)
        if y % 2 == 0:
            p.p(x0 + 2, y, F3)
    return finish(p, name='broom', kind='tool', solid=[(0, 1)], notes='straw broom leaning against the wall')


def kitchen_counter():
    """Prep counter, 32 wide: scrubbed top, plank doors with brass knobs, dark plinth."""
    p = Pen(32, 24)
    p.r(0, 0, 31, 7, P(236, 192, 138))
    p.r(0, 0, 31, 0, P(252, 224, 176)); p.r(0, 0, 0, 7, P(252, 224, 176))
    p.r(31, 1, 31, 7, W1)
    for x in (9, 20):
        p.l(x, 1, x, 6, P(214, 164, 112))
    p.r(0, 7, 31, 8, P(188, 130, 88))
    p.r(0, 9, 31, 21, W2)
    p.r(0, 9, 0, 21, W1); p.r(31, 9, 31, 21, W3)
    p.r(0, 9, 31, 9, W1)
    for x0 in (2, 17):
        p.r(x0, 11, x0 + 12, 19, W3); p.r(x0 + 1, 12, x0 + 11, 18, W2)
        p.l(x0 + 1, 12, x0 + 11, 12, W1); p.l(x0 + 1, 12, x0 + 1, 18, W1)
        p.pp([(x0 + 10, 15), (x0 + 10, 16)], G2)
    p.r(14, 11, 14, 19, W4)
    p.r(0, 22, 31, 23, W4); p.r(0, 22, 31, 22, W3)
    return finish(p, name='kitchen counter', kind='counter', solid=[(0, 1), (1, 1)],
                  notes='prep counter 32x24, items stand on its top face')


def door_south():
    """The way out, seen from inside: two wooden jambs, a worn stone threshold and bright daylight
    beyond that spills onto the mat. No door leaf. 28x18, drawn over the wall gap."""
    p = Pen(28, 16)
    # jambs standing on each side of the 16 px opening (x 6..21)
    p.r(4, 0, 5, 15, W2); p.l(4, 0, 4, 15, W1); p.l(5, 0, 5, 15, W3)
    p.r(22, 0, 23, 15, W3); p.l(22, 0, 22, 15, W2); p.l(23, 0, 23, 15, W4)
    # daylight in the gap: warm white falling to sand, with a faint dark lintel shadow at the top
    for y in range(0, 12):
        t = y / 11.0
        col = (255, int(246 - 40 * t), int(206 - 70 * t), 255)
        p.r(6, y, 21, y, col)
    p.r(6, 0, 21, 0, P(206, 156, 110)); p.r(6, 1, 21, 1, P(236, 200, 150))
    p.r(6, 12, 21, 13, S1); p.r(6, 14, 21, 15, S2); p.r(6, 15, 21, 15, S3)
    p.pp([(9, 13), (15, 14), (19, 13)], S3)
    return finish(p, shadow=False, name='door', kind='door', solid=[],
                  notes='open south doorway: jambs, worn threshold, daylight; lay the mat on the threshold')


def door_mat():
    """Woven reed door mat with a red stripe and fringe: 16x11, flat in the ground layer."""
    p = Pen(16, 11, off=0)
    p.r(0, 0, 15, 10, F2)
    for y in range(0, 11):
        for x in range(0, 16):
            if (x + y) % 2 == 0:
                p.p(x, y, F3)
    p.r(0, 3, 15, 3, R2); p.r(0, 7, 15, 7, R2); p.r(0, 4, 15, 6, F1)
    for x in range(1, 15, 2):
        p.p(x, 5, F2)
    p.l(0, 0, 15, 0, F4); p.l(0, 10, 15, 10, F4)
    p.l(0, 0, 0, 10, F4); p.l(15, 0, 15, 10, F4)
    return p.im, {'name': 'door mat', 'kind': 'mat', 'size': p.im.size, 'solid': [], 'anchor': 10,
                  'bbox': (0, 0, 15, 10), 'notes': 'flat; sits on the doorway threshold'}


def sandals():
    """A pair of leather sandals left by the door: 12x5."""
    p = Pen(11, 4)
    for x0 in (0, 6):
        p.r(x0, 0, x0 + 3, 2, P(176, 116, 70)); p.r(x0, 0, x0 + 3, 0, P(214, 156, 100)); p.p(x0 + 2, 1, P(110, 62, 42))
        p.p(x0 + 1, 3, P(120, 72, 46))
    return finish(p, shadow=True, cast=2, name='sandals', kind='detail', notes='pair left by the door')


def stairs_down():
    """Wooden stairs rising into the back wall: a dark opening above, steps coming down toward
    you, a stringer on the left and a banister with a newel on the right. The 16 px lane starts
    3 px in from the left outline (so lane x = left + 3). 23x52."""
    p = Pen(22, 49)
    p.r(0, 0, 21, 30, A3)
    p.r(0, 0, 0, 30, A2)
    p.r(2, 1, 17, 9, P(34, 22, 26))
    p.r(2, 1, 17, 3, P(20, 12, 16))
    p.r(3, 4, 16, 8, P(56, 38, 40))
    steps = [(10, 5), (15, 5), (20, 5), (25, 6), (31, 6), (37, 6), (43, 6)]
    for i, (y, h) in enumerate(steps):
        k = i * 14
        tread = P(176 + k // 2, 120 + k // 2, 80 + k // 3)
        riser = P(96 + k // 2, 62 + k // 3, 46 + k // 4)
        p.r(2, y, 17, y + 2, tread)
        p.r(2, y + 3, 17, y + h - 1, riser)
        p.l(2, y, 17, y, lighten(tread, 26))
        p.l(2, y + 3, 17, y + 3, W4)
    p.r(0, 10, 1, 48, W2); p.l(0, 10, 0, 48, W1); p.l(1, 10, 1, 48, W3)
    p.r(18, 10, 21, 48, W3); p.l(18, 10, 18, 48, W2)
    for x in (19, 20):
        p.l(x, 12, x, 47, W3)
    p.r(18, 24, 21, 29, W2); p.l(18, 24, 21, 24, W1)
    p.r(18, 11, 21, 12, W2); p.l(18, 11, 21, 11, W1)
    for y in range(13, 30, 4):
        p.pp([(19, y), (19, y + 1), (20, y)], W4)
    p.r(18, 46, 21, 48, W2); p.l(18, 46, 21, 46, W1)
    return finish(p, name='stairs down', kind='stairs', solid=[],
                  notes='stairs to the bedroom; lane is 16 wide at piece x 3; arrival square is the floor in front')


# ================================================================== BIG FLAT RUG
def rug_big(w=88, h=58, field=R3, border=T3):
    """A wide majlis carpet with a gold-and-cream border, a medallion, and fringe."""
    im = Image.new('RGBA', (w, h), CLEAR)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w - 1, h - 1], fill=INK)
    d.rectangle([1, 1, w - 2, h - 2], fill=border)
    d.rectangle([3, 3, w - 4, h - 4], fill=A2)
    d.rectangle([4, 4, w - 5, h - 5], fill=border)
    d.rectangle([7, 7, w - 8, h - 8], fill=field)
    d.rectangle([8, 8, w - 9, h - 9], fill=P(150, 50, 52))
    # border pattern: alternating gold and cream squares
    for x in range(6, w - 6, 4):
        d.point((x, 2), fill=G2); d.point((x, h - 3), fill=G2)
        d.point((x + 1, 2), fill=A1); d.point((x + 1, h - 3), fill=A1)
    for y in range(6, h - 6, 4):
        d.point((2, y), fill=G2); d.point((w - 3, y), fill=G2)
    # field lozenges
    cx, cy = w // 2, h // 2
    for r_, col in ((13, A2), (11, T3), (8, G2), (5, R2), (2, A1)):
        d.polygon([(cx, cy - r_), (cx + r_ + 8, cy), (cx, cy + r_), (cx - r_ - 8, cy)], fill=col)
    # corner quarter-medallions
    for (qx, qy) in ((14, 14), (w - 15, 14), (14, h - 15), (w - 15, h - 15)):
        d.polygon([(qx, qy - 4), (qx + 4, qy), (qx, qy + 4), (qx - 4, qy)], fill=G2)
        d.polygon([(qx, qy - 2), (qx + 2, qy), (qx, qy + 2), (qx - 2, qy)], fill=R3)
    for (x, y) in ((cx - 24, cy), (cx + 24, cy)):
        d.point((x, y), fill=G1)
    # fringe left and right
    for y in range(5, h - 5, 3):
        d.point((0, y), fill=A2); d.point((w - 1, y), fill=A2)
    # worn light at the left edge
    for y in range(8, h - 8, 5):
        d.point((9, y), fill=P(176, 70, 66))
    return im, {'name': 'majlis carpet', 'kind': 'rug', 'size': im.size, 'solid': [], 'anchor': h - 1,
                'bbox': (0, 0, w - 1, h - 1), 'notes': 'flat, walk-on'}


# ================================================================== BAKERY
def bakery_counter(length=5):
    """Shop counter, 1 deep: scrubbed top, wood apron, one band of teal and cream tiles, plinth."""
    L = length * 16
    p = Pen(L, 22)
    p.r(0, 0, L - 1, 7, P(240, 200, 146))
    p.r(0, 0, L - 1, 0, P(255, 232, 184)); p.r(0, 0, 0, 7, P(255, 232, 184))
    p.r(L - 1, 1, L - 1, 7, W1)
    for x in range(14, L - 4, 17):
        p.l(x, 1, x, 6, P(216, 168, 116))
    p.r(0, 8, L - 1, 9, P(184, 128, 88)); p.r(0, 9, L - 1, 9, W3)
    p.r(0, 10, L - 1, 12, W2); p.r(0, 10, L - 1, 10, W1); p.r(0, 12, L - 1, 12, W3)
    for x in range(0, L, 8):
        alt = (x // 8) % 2
        col = T2 if alt else A2
        x1 = min(x + 7, L - 1)
        p.r(x, 13, x1, 18, col)
        p.l(x, 13, x1, 13, T1 if alt else A1)
        p.l(x, 13, x, 18, T1 if alt else A1)
        p.l(x, 18, x1, 18, T3 if alt else A3)
        p.p(x + 3, 15, G2); p.p(x + 4, 16, G2)
    p.r(0, 19, L - 1, 20, W4); p.r(0, 19, L - 1, 19, W3)
    p.r(0, 13, 0, 18, T1); p.r(L - 1, 13, L - 1, 18, T3)
    for (x, y) in ((6, 3), (7, 3), (33, 5), (52, 2), (53, 2), (70, 4)):
        if x < L - 2:
            p.p(x, y, WH)
    return finish(p, name='bakery counter', kind='counter', solid=[(i, 1) for i in range(length)],
                  notes='counter, 1 deep, %d long' % length)


def bread_tray(kind='mixed'):
    """A wooden bread tray, 26 wide, loaded with loaves seen in two rows."""
    p = Pen(26, 5)
    p.r(0, 2, 25, 4, W2); p.r(0, 2, 25, 2, W1); p.r(0, 4, 25, 4, W3)
    p.pp([(1, 3), (24, 3)], W3)
    base = outline(p.im)
    if kind == 'flat':
        for i in range(4):
            paste(base, loaf('flat'), 2 + i * 5 % 12 + i * 2, 0 + (i % 2))
        return base
    row1 = [('round', 1, 0), ('round', 8, 0), ('long', 14, 0)]
    for k, x, y in row1:
        paste(base, loaf(k), x, y - 1 if k != 'long' else y)
    return base


def bread_tray_full(kind='mixed'):
    """Tray with two rows: back row and front row, 26x12."""
    tray = bread_tray(kind)
    im = Image.new('RGBA', (28, 14), CLEAR)
    paste(im, tray, 1, 8)
    # extra back row of loaves peeking over
    for x in (2, 9, 16):
        paste(im, loaf('round'), x, 4)
    paste(im, tray, 1, 8)
    return finish(im, shadow=False, ink=False, name='bread tray', kind='food',
                  notes='tray with two rows of loaves, stands on the counter')


def bread_oven(frame=0):
    """Domed clay oven (tannour): mudbrick dome, an arched mouth with a live fire, a soot arc,
    a chimney vent, a stone sill. 3 squares wide, 3 frames."""
    p = Pen(44, 44)
    # plinth
    p.r(0, 30, 43, 43, P(198, 142, 98))
    for y in (33, 37, 41):
        p.r(0, y, 43, y, P(172, 116, 80))
    for y, off in ((30, 6), (34, 14), (38, 3)):
        for x in range(off, 44, 14):
            p.l(x, y, x, y + 3, P(172, 116, 80))
    p.r(0, 30, 0, 43, P(228, 172, 124)); p.r(43, 30, 43, 43, P(150, 96, 68))
    p.r(0, 43, 43, 43, P(110, 70, 52))
    # dome: stacked rows of widening width, shaded left to right
    prof = [(18, 25), (14, 29), (11, 32), (9, 34), (7, 36), (5, 38), (4, 39), (3, 40), (2, 41), (1, 42), (1, 42), (0, 43), (0, 43), (0, 43), (0, 43), (0, 43), (0, 43)]
    for i, (x0, x1) in enumerate(prof):
        y = 4 + i
        if y > 30:
            break
        p.row(y, x0, x1, P(206, 150, 104), P(244, 196, 144), P(150, 96, 68), mid=P(178, 122, 88))
        if x1 - x0 > 10:
            p.p(x0 + 2, y, P(240, 188, 136))
    for y in range(21, 30):
        p.r(0, y, 43, y, P(206, 150, 104))
        p.row(y, 0, 43, P(206, 150, 104), P(244, 196, 144), P(150, 96, 68), mid=P(178, 122, 88))
    # chimney vent at the crown
    p.r(20, 0, 23, 3, P(170, 116, 84)); p.r(20, 0, 23, 0, P(236, 184, 132)); p.r(21, 1, 22, 2, P(40, 26, 26))
    # mortar courses over the dome
    for y, xs in ((12, (9, 21, 33)), (17, (4, 15, 27, 38)), (22, (9, 21, 33)), (27, (3, 14, 26, 38))):
        for x in xs:
            p.l(x, y, x, y + 3, P(176, 120, 84))
    for y in (10, 15, 20, 25):
        p.r(8 if y < 18 else 1, y, 35 if y < 18 else 42, y, P(182, 126, 90))
    # soot arc above the mouth and the arched mouth itself
    p.poly([(11, 28), (13, 21), (18, 17), (26, 17), (31, 21), (33, 28)], P(86, 58, 50))
    p.poly([(12, 30), (13, 23), (18, 19), (26, 19), (31, 23), (32, 30)], P(222, 160, 110))
    p.poly([(14, 30), (14, 24), (18, 20), (26, 20), (30, 24), (30, 30)], P(30, 16, 16))
    p.r(14, 25, 30, 30, P(30, 16, 16))
    # fire inside, brighter than the hearth: glow wall and flames
    glow = [P(110, 40, 28), P(126, 46, 30), P(100, 36, 26)][frame % 3]
    p.r(16, 27, 28, 30, glow)
    p.r(18, 28, 26, 30, P(190, 74, 36))
    fl = [[3, 4, 6, 7, 8, 7, 5, 4, 2], [2, 4, 5, 8, 7, 7, 6, 3, 3], [3, 3, 6, 5, 8, 8, 5, 4, 2]][frame % 3]
    _flame(p, 17, 30, fl)
    # stone sill and ash
    p.r(11, 31, 33, 33, S2); p.r(11, 31, 33, 31, S1); p.r(11, 33, 33, 33, S3)
    p.pp([(15, 32), (24, 32), (28, 32)], S4)
    # warm light on the dome and sill beside the mouth
    p.pp([(13, 28), (13, 27), (31, 28), (31, 27)], P(255, 190, 110))
    return finish(p, name='bread oven f%d' % (frame % 3), kind='oven',
                  solid=[(0, 2), (1, 2), (2, 2)], notes='tannour-style domed oven, 3 fire frames')


def peel():
    """A baker's wooden peel leaning against the wall: broad paddle on top, long handle. 10x36."""
    p = Pen(8, 35)
    for i in range(24):
        x = 5 - (i * 2) // 23
        p.p(x + 0, 10 + i, W2)
        p.p(x + 1, 10 + i, W1)
        p.p(x + 2, 10 + i, W3)
    p.r(0, 0, 6, 9, W1); p.r(0, 0, 6, 0, P(244, 196, 140)); p.r(0, 0, 0, 9, P(244, 196, 140)); p.r(6, 1, 6, 9, W2)
    p.r(1, 1, 5, 8, P(226, 172, 118)); p.pp([(3, 3), (4, 5)], W2)
    p.r(1, 9, 5, 9, W3)
    return finish(p, name='baker\'s peel', kind='tool', solid=[], notes='wooden peel leaning beside the oven')


def crate(contents='dates'):
    """Open wooden crate, 18x14, with its goods heaped over the top."""
    p = Pen(18, 14)
    p.r(0, 4, 17, 13, W2); p.r(0, 4, 17, 5, W1)
    for x in (0, 17):
        p.r(x, 4, x, 13, W3 if x else W1)
    p.r(0, 8, 17, 8, W3); p.r(0, 12, 17, 12, W3)
    p.r(0, 13, 17, 13, W4)
    p.pp([(3, 6), (14, 10), (8, 10)], W3)
    base = outline(p.im)
    d = ImageDraw.Draw(base)
    if contents == 'dates':
        for (x, y, c) in ((2, 3, P(104, 58, 40)), (5, 2, P(120, 68, 44)), (8, 3, P(104, 58, 40)), (11, 2, P(130, 74, 48)), (14, 3, P(104, 58, 40)),
                          (4, 4, P(120, 68, 44)), (7, 4, P(94, 52, 38)), (10, 4, P(120, 68, 44)), (13, 4, P(94, 52, 38))):
            d.rectangle([x, y, x + 1, y + 1], fill=c)
            d.point((x, y), fill=P(176, 108, 68))
    elif contents == 'onions':
        for x in (2, 6, 10, 14):
            d.ellipse([x, 1, x + 3, 5], fill=P(212, 154, 90)); d.point((x + 1, 2), fill=P(246, 204, 150))
            d.point((x + 2, 0), fill=OL1)
    else:
        for x in (3, 8, 13):
            d.rectangle([x, 3, x + 2, 5], fill=F2)
    return finish(base, ink=False, name='crate (%s)' % contents, kind='crate', solid=[(0, 0)], notes='open crate with goods')


def bakery_sign():
    """Hanging board, 30x20, showing one big loaf with scoring and two ears of wheat. No writing."""
    p = Pen(30, 20)
    p.r(0, 0, 29, 19, W3)
    p.r(1, 1, 28, 18, T3); p.l(1, 1, 28, 1, T2); p.l(1, 1, 1, 18, T2)
    p.r(2, 2, 27, 17, T2)
    # loaf
    p.e(7, 5, 22, 15, B3)
    p.e(8, 5, 21, 14, B2)
    p.e(9, 6, 19, 11, B1)
    for x in (10, 13, 16):
        p.l(x, 7, x + 2, 11, B3)
    p.pp([(10, 7), (11, 6)], P(255, 236, 180))
    p.l(8, 14, 21, 14, B4)
    # wheat ears either side
    for (x0, x1) in ((3, 4), (25, 26)):
        p.l(x0 + (0 if x0 < 10 else 1), 5, x0 + (0 if x0 < 10 else 1), 16, G3)
        for y in (6, 8, 10):
            p.pp([(x0 - 1 if x0 < 10 else x0, y), (x0 + 1 if x0 < 10 else x0 + 2, y)], G1)
    # chains and hooks
    return finish_wall(p, name='bakery sign', kind='sign', notes='30x20: one big loaf and wheat, no text')


def bread_shelf():
    """Wall shelf for the shop, 48 wide: two planks with loaves in rows and baskets of rolls."""
    p = Pen(48, 32)
    for y in (13, 29):
        p.r(0, y, 47, y, W1); p.r(0, y + 1, 47, y + 1, W2); p.r(0, y + 2, 47, y + 2, W3)
    for x in (3, 22, 43):
        p.pp([(x, 15), (x, 16), (x + 1, 15)], W3)
    base = outline(p.im)
    # upper plank: round loaves in a long row, flat bread leaning in a stack
    for i, x in enumerate((2, 10, 18)):
        paste(base, loaf('round'), x, 6)
        paste(base, loaf('round'), x + 3, 3) if i != 1 else None
    paste(base, loaf('long'), 28, 9)
    paste(base, loaf('long'), 30, 6)
    paste(base, loaf('long'), 28, 3)
    paste(base, small_jar('tall', 'cream'), 41, 2)
    # lower plank: flat bread stacks, a basket of rolls, a jar of oil
    for x, n in ((2, 4), (16, 3)):
        for k in range(n):
            paste(base, loaf('flat'), x, 24 - k * 3)
    paste(base, bread_basket(), 29, 19)
    paste(base, small_jar('squat', 'clay'), 43, 24)
    return finish_wall(base, name='bread shelf', kind='shelf', notes='wall shelf, 48 wide, loaves and baskets')


def goods_shelf():
    """Shop goods shelf, 28 wide: sacks of grain, jars of oil, a stack of cloth."""
    p = Pen(28, 24)
    for y in (11, 22):
        p.r(0, y, 27, y, W1); p.r(0, y + 1, 27, y + 1, W2); p.r(0, y + 2, 27, y + 2, W3)
    for x in (3, 23):
        p.pp([(x, 13), (x, 14)], W3)
    base = outline(p.im)
    paste(base, small_jar('cloth', 'olive'), 1, 1)
    paste(base, small_jar('tall', 'clay'), 11, 0)
    paste(base, small_jar('round', 'teal'), 17, 2)
    # grain bags lying on the lower plank
    paste(base, small_jar('squat', 'clay'), 1, 17)
    paste(base, small_jar('cloth', 'teal'), 11, 14)
    paste(base, small_jar('tall', 'olive'), 21, 12)
    return finish_wall(base, name='goods shelf', kind='shelf', notes='jars of oil and grain')


def baker_table():
    """Floury work table, 32 wide: dough balls under a cloth, a rolling pin, a flour bowl."""
    p = Pen(32, 22)
    p.r(0, 0, 31, 8, P(244, 214, 168)); p.r(0, 0, 31, 0, P(255, 240, 200)); p.r(0, 0, 0, 8, P(255, 240, 200))
    p.r(31, 1, 31, 8, W1)
    p.r(0, 9, 31, 11, W2); p.r(0, 9, 31, 9, W1); p.r(0, 11, 31, 11, W3)
    for x in (2, 27):
        p.r(x, 12, x + 2, 20, W3); p.l(x, 12, x, 20, W2); p.r(x, 21, x + 2, 21, W4)
    p.l(5, 17, 26, 17, W3)
    base = outline(p.im)
    d = ImageDraw.Draw(base)
    for (x, y) in ((5, 3), (6, 3), (14, 6), (20, 2), (28, 5), (10, 7)):
        d.point((x + 1, y + 1), fill=WH)
    # dough balls under a linen cloth, a rolling pin and a bowl of flour
    for x in (3, 9, 15):
        d.ellipse([x, 0, x + 5, 4], fill=P(246, 232, 200)); d.point((x + 1, 1), fill=WH)
        d.line([(x, 4), (x + 5, 4)], fill=P(206, 186, 150))
    paste(base, rolling_pin(), 17, 6)
    paste(base, flour_bowl(), 22, 0)
    return finish(base, ink=False, name='baker\'s table', kind='table', solid=[(0, 1), (1, 1)],
                  notes='dough, rolling pin and flour on a floury table')


def herb_pot():
    """A potted mint in a clay pot: 14x18."""
    p = Pen(13, 18)
    p.blob(6, 9, [11, 11, 9, 9, 7, 7, 5], C2, C1, C3)
    p.r(1, 9, 11, 9, C1); p.r(1, 10, 11, 10, C3); p.p(1, 9, A2)
    for (x, y, c) in ((2, 5, OL2), (3, 3, OL1), (5, 1, OL1), (7, 2, OL2), (9, 4, OL1), (6, 5, OL2), (4, 6, OL1), (8, 6, OL2), (1, 7, OL1)):
        p.r(x, y, x + 2, y + 1, c); p.p(x, y, P(172, 204, 112))
    p.r(4, 8, 8, 8, OL2)
    return finish(p, name='herb pot', kind='plant', solid=[(0, 0)], notes='a pot of mint by the door or window')


def storage_jars():
    """Two tall clay storage jars, one with a lid, one with a cloth: 30x26."""
    base = Image.new('RGBA', (32, 28), CLEAR)
    for k, (x, kind, col) in enumerate(((0, 'a', C2), (14, 'b', C2))):
        p = Pen(14, 24)
        prof = [5, 7, 7, 9, 13, 15, 15, 15, 15, 15, 15, 13, 13, 11, 9]
        pr = [5, 9, 9, 13, 15, 15, 15, 15, 15, 13, 11, 9]
        y = 0
        for i, w in enumerate(prof):
            x0 = 7 - w // 2
            if i == 0:
                p.r(x0, 0, x0 + w - 1, 0, W1)
            else:
                p.row(i, x0, x0 + w - 1, col, C1, C3)
                if w >= 9:
                    p.p(x0 + 1, i, C1)
        if k == 1:
            p.r(3, 1, 11, 2, WH); p.r(2, 2, 12, 3, WH); p.l(2, 3, 12, 3, WH2); p.l(3, 4, 11, 4, R2)
        else:
            p.r(5, 1, 9, 1, W2); p.l(5, 1, 9, 1, W1)
        p.r(2, 7, 12, 7, T2); p.r(2, 8, 12, 8, A2); p.pp([(3, 7), (4, 7)], T1)
        im, _ = finish(p, shadow=False)
        paste(base, im, x, 0 if k == 0 else 2)
    return finish(base, shadow=True, ink=False, name='storage jars', kind='jars', solid=[(0, 1), (1, 1)],
                  notes='two big storage jars for flour and grain')


# ================================================================== ROOM SHELLS (flat layers)
def _noise(rnd, n, w, h):
    return [(rnd.randrange(w), rnd.randrange(h)) for _ in range(n)]


def _shade_edges(im, fy, w, h, rgb=(60, 30, 20), vals=(90, 60, 36, 18), south=False):
    sh = Image.new('RGBA', im.size, CLEAR)
    d = ImageDraw.Draw(sh)
    for i, a in enumerate(vals):
        d.line([(0, fy + i), (w - 1, fy + i)], fill=rgb + (a,))
        d.line([(i, fy), (i, h - 1)], fill=rgb + (a,))
        d.line([(w - 1 - i, fy), (w - 1 - i, h - 1)], fill=rgb + (a,))
        if south:
            d.line([(0, h - 1 - i), (w - 1, h - 1 - i)], fill=rgb + (a,))
    im.alpha_composite(sh)


def south_wall(im, y0, door_x0, door_x1, w):
    """A thick whitewashed south wall seen from above at the bottom of the room, with a gap."""
    d = ImageDraw.Draw(im)
    h = im.height
    d.rectangle([0, y0, w - 1, h - 1], fill=A3)
    d.rectangle([0, y0, w - 1, y0 + 1], fill=A1)
    d.line([(0, y0 + 2), (w - 1, y0 + 2)], fill=A2)
    for x in range(0, w, 14):
        d.line([(x, y0 + 4), (x, y0 + 8)], fill=A4)
        d.line([(x + 7, y0 + 9), (x + 7, y0 + 13)], fill=A4)
    d.line([(0, y0 + 8), (w - 1, y0 + 8)], fill=A2)
    d.rectangle([0, h - 3, w - 1, h - 1], fill=A4)
    d.line([(0, h - 1), (w - 1, h - 1)], fill=INK)
    d.rectangle([door_x0, y0, door_x1, h - 1], fill=P(248, 214, 150))
    # shadow the wall throws on the floor just north of it
    sh = Image.new('RGBA', im.size, CLEAR)
    sd = ImageDraw.Draw(sh)
    for i, a in enumerate((70, 44, 22)):
        sd.line([(0, y0 - 1 - i), (door_x0 - 1, y0 - 1 - i)], fill=SHADOW + (a,))
        sd.line([(door_x1 + 1, y0 - 1 - i), (w - 1, y0 - 1 - i)], fill=SHADOW + (a,))
    im.alpha_composite(sh)


def kitchen_shell(tw=11, th=9, door_col=5, soot=(16, 62)):
    """Family room: whitewashed plaster with beam ends, a teal tile splashback, sooted chimney
    wall, terracotta floor tiles (one per square), south wall with a doorway. Flat ground layer."""
    rnd = random.Random(11)
    w, h = tw * 16, th * 16
    im = Image.new('RGBA', (w, h), CLEAR)
    d = ImageDraw.Draw(im)
    wh = 48
    # plaster wall with soft vertical bands and chipped patches
    for x in range(w):
        d.line([(x, 0), (x, wh - 1)], fill=P(240, 226, 198) if (x // 5) % 2 else P(236, 220, 190))
    for _ in range(46):
        x, y = rnd.randrange(w), rnd.randrange(8, 32)
        d.point((x, y), fill=P(222, 202, 168))
    for (x, y) in ((22, 26), (88, 20), (130, 28), (160, 12)):
        d.rectangle([x, y, x + 3, y + 1], fill=P(214, 164, 120)); d.point((x + 1, y), fill=P(232, 190, 148))
    # beam with beam ends showing
    d.rectangle([0, 0, w - 1, 3], fill=W3); d.line([(0, 3), (w, 3)], fill=W2); d.line([(0, 0), (w, 0)], fill=W4)
    for x in range(8, w, 24):
        d.rectangle([x, 4, x + 5, 8], fill=W3); d.rectangle([x, 4, x + 5, 4], fill=W2)
        d.point((x + 2, 6), fill=W1); d.rectangle([x + 1, 8, x + 4, 9], fill=P(150, 100, 78, 120))
    # tile splashback, then a dark skirting
    ty0 = 34
    for x in range(0, w, 8):
        for yy in range(ty0, 46, 6):
            alt = ((x // 8) + (yy // 6)) % 2
            c = T2 if alt else A2
            d.rectangle([x, yy, x + 7, yy + 5], fill=c)
            d.line([(x, yy), (x + 7, yy)], fill=T1 if alt else A1)
            d.line([(x, yy), (x, yy + 5)], fill=T1 if alt else A1)
            d.line([(x, yy + 5), (x + 7, yy + 5)], fill=T3 if alt else A3)
            if alt:
                d.point((x + 3, yy + 2), fill=G2)
    d.line([(0, ty0 - 1), (w, ty0 - 1)], fill=G3)
    d.rectangle([0, 46, w - 1, 47], fill=W3); d.line([(0, 46), (w, 46)], fill=W2)
    # soot behind the hearth, fading upward
    sx0, sx1 = soot
    for y in range(0, 46):
        for x in range(sx0, sx1):
            fall = max(0, 1 - y / 46.0)
            edge = min(x - sx0, sx1 - x) / 8.0
            a = int(120 * fall * min(1, edge))
            if a > 6:
                im.alpha_composite(Image.new('RGBA', (1, 1), (50, 36, 34, a)), (x, y))
    # terracotta tile floor, one tile per square
    fy = wh
    for ty in range(fy, h, 16):
        for tx in range(0, w, 16):
            k = rnd.randrange(3)
            base = [P(204, 134, 92), P(196, 126, 86), P(210, 142, 98)][k]
            d.rectangle([tx, ty, tx + 15, ty + 15], fill=base)
            d.line([(tx, ty), (tx + 15, ty)], fill=P(226, 160, 114))
            d.line([(tx, ty), (tx, ty + 15)], fill=P(220, 152, 106))
            d.line([(tx + 15, ty), (tx + 15, ty + 15)], fill=P(152, 94, 66))
            d.line([(tx, ty + 15), (tx + 15, ty + 15)], fill=P(150, 92, 64))
            for (x, y) in _noise(rnd, 4, 12, 12):
                d.point((tx + 2 + x, ty + 2 + y), fill=P(188, 118, 82))
            if rnd.random() < 0.18:
                d.line([(tx + 4, ty + 3), (tx + 8, ty + 6)], fill=P(158, 98, 68)); d.point((tx + 9, ty + 6), fill=P(158, 98, 68))
    # a worn, paler path from the door up the middle
    wear = Image.new('RGBA', im.size, CLEAR)
    wd = ImageDraw.Draw(wear)
    cx0 = door_col * 16
    wd.rectangle([cx0 + 2, fy + 8, cx0 + 13, h - 18], fill=(250, 226, 180, 26))
    wd.rectangle([cx0 + 5, fy + 14, cx0 + 11, h - 22], fill=(250, 226, 180, 22))
    im.alpha_composite(wear)
    _shade_edges(im, fy, w, h)
    south_wall(im, h - 16, door_col * 16, door_col * 16 + 15, w)
    return im, {'name': 'kitchen shell', 'kind': 'shell', 'size': im.size, 'solid': [], 'anchor': h - 1,
                'bbox': (0, 0, w - 1, h - 1), 'notes': 'whitewash, beam ends, teal tiles, terracotta floor, south wall with a gap'}


def bakery_shell(tw=11, th=8, door_col=5):
    """Shop: sun-baked mudbrick courses, a stone plinth, a packed-earth floor trodden pale to the
    counter, scattered flour and straw. Flat ground layer."""
    rnd = random.Random(23)
    w, h = tw * 16, th * 16
    im = Image.new('RGBA', (w, h), CLEAR)
    d = ImageDraw.Draw(im)
    wh = 48
    # mudbrick courses, 6 px tall, staggered 12 px bricks
    for row, y in enumerate(range(0, 40, 6)):
        off = (row % 2) * 6
        for x in range(-off, w, 12):
            k = rnd.randrange(4)
            c = [P(206, 148, 100), P(198, 138, 92), P(214, 158, 108), P(202, 144, 98)][k]
            d.rectangle([max(x, 0), y, min(x + 11, w - 1), y + 5], fill=c)
            d.line([(max(x, 0), y), (min(x + 11, w - 1), y)], fill=P(232, 180, 132))
            d.line([(max(x, 0), y + 5), (min(x + 11, w - 1), y + 5)], fill=P(150, 96, 68))
            if x >= 0:
                d.line([(x, y), (x, y + 5)], fill=P(150, 96, 68))
            for (px_, py_) in _noise(rnd, 2, 10, 4):
                d.point((max(x, 0) + px_, y + 1 + py_), fill=P(180, 120, 82))
    # a timber beam and lime wash drips along the top
    d.rectangle([0, 0, w - 1, 4], fill=W3); d.line([(0, 4), (w, 4)], fill=W2); d.line([(0, 0), (w, 0)], fill=W4)
    for x in range(4, w, 24):
        d.rectangle([x, 5, x + 4, 7], fill=W2); d.line([(x, 5), (x + 4, 5)], fill=W1)
    # stone plinth
    d.rectangle([0, 38, w - 1, 47], fill=S2)
    d.line([(0, 38), (w, 38)], fill=S1)
    for x in range(0, w, 16):
        d.line([(x, 39), (x, 46)], fill=S3)
        d.line([(x + 8, 43), (x + 8, 47)], fill=S3)
    d.line([(0, 42), (w, 42)], fill=S3)
    d.rectangle([0, 46, w - 1, 47], fill=S4)
    # packed earth: three tones in blotches, pebbles, straw
    fy = wh
    d.rectangle([0, fy, w - 1, h - 1], fill=P(190, 134, 88))
    for _ in range(70):
        x, y = rnd.randrange(w), rnd.randrange(fy, h)
        r_ = rnd.randrange(3, 9)
        c = rnd.choice([P(182, 126, 82), P(198, 142, 94), P(176, 120, 78)])
        d.ellipse([x - r_, y - r_ // 2, x + r_, y + r_ // 2], fill=c)
    for _ in range(60):
        x, y = rnd.randrange(w - 3), rnd.randrange(fy, h - 1)
        c = rnd.choice([P(150, 108, 80), P(214, 168, 118), P(160, 116, 84)])
        d.rectangle([x, y, x + 1, y], fill=c)
    for _ in range(12):
        x, y = rnd.randrange(w - 6), rnd.randrange(fy + 4, h - 20)
        d.line([(x, y), (x + rnd.randrange(3, 6), y + rnd.randrange(-1, 2))], fill=P(228, 190, 116))
    # the path the customers wear in: a paler trodden strip from the door to the counter
    wear = Image.new('RGBA', im.size, CLEAR)
    wd = ImageDraw.Draw(wear)
    wd.ellipse([door_col * 16 - 22, fy + 28, door_col * 16 + 38, h - 18], fill=(232, 190, 138, 54))
    wd.ellipse([door_col * 16 - 8, fy + 34, door_col * 16 + 24, h - 24], fill=(240, 206, 156, 40))
    im.alpha_composite(wear)
    # flour footprints and dusting near the oven and the counter
    for _ in range(90):
        x, y = rnd.randrange(24, w - 8), rnd.randrange(fy + 6, h - 20)
        d.point((x, y), fill=P(246, 236, 214, 255))
    _shade_edges(im, fy, w, h)
    south_wall(im, h - 16, door_col * 16, door_col * 16 + 15, w)
    return im, {'name': 'bakery shell', 'kind': 'shell', 'size': im.size, 'solid': [], 'anchor': h - 1,
                'bbox': (0, 0, w - 1, h - 1), 'notes': 'mudbrick wall, stone plinth, packed earth floor, south wall with a gap'}


# ================================================================== REGISTRY for the sheet
def _item(fn, name, kind, *a, **kw):
    r = fn(*a, **kw)
    if isinstance(r, tuple):
        img, meta = r
    else:
        img = r
        bb = img.getbbox()
        meta = {'name': name, 'kind': kind, 'size': img.size, 'solid': [], 'anchor': bb[3] - 1,
                'bbox': (bb[0], bb[1], bb[2] - 1, bb[3] - 1), 'notes': ''}
    meta = dict(meta)
    meta['name'] = name
    meta['kind'] = kind
    return img, meta
