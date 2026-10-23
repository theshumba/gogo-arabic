"""Pieces for the Bedouin Camp: a campfire with moving flames, a stone cairn, a herd bay post with a
painted mark, a weaving frame (empty or hung with the finished cloth), a travel bundle, a standing
camel and a night lamp glow. Native 16 px, light from the top left, ink outline, no faces.
"""
from exterior_kit import canvas, meta, hnoise, _dim, _lit, INK, BEAM, BEAM_L, BEAM_D

STONE = (176, 160, 140)
WOOL_RED = (150, 54, 46)
WOOL_CREAM = (230, 214, 186)
WOOL_DARK = (60, 50, 48)
DYE_BLUE = (60, 90, 160)


def campfire(frame=0):
    """A ring of stones round crossed logs and a flame that flickers with frame (0 to 3). 24x24, solid 1x1."""
    im, d = canvas(24, 24)
    for i, (x, y) in enumerate(((2, 16), (6, 19), (12, 20), (18, 19), (21, 16), (19, 13), (4, 13))):
        d.ellipse([x - 2, y - 2, x + 2, y + 2], fill=INK); d.ellipse([x - 1, y - 1, x + 1, y + 1], fill=STONE if i % 2 else _lit(STONE, 20))
    d.line([(6, 18), (17, 13)], fill=INK, width=3); d.line([(6, 13), (17, 18)], fill=INK, width=3)
    d.line([(7, 17), (16, 13)], fill=(130, 90, 60)); d.line([(7, 13), (16, 17)], fill=(130, 90, 60))
    sway = (0, 1, 0, -1)[frame % 4]
    h = (10, 12, 11, 13)[frame % 4]
    d.polygon([(7, 16), (12 + sway, 16 - h), (17, 16)], fill=INK)
    d.polygon([(8, 16), (12 + sway, 17 - h), (16, 16)], fill=(236, 120, 44))
    d.polygon([(10, 16), (12 + sway, 20 - h), (14, 16)], fill=(255, 214, 100))
    return im, meta('campfire', im, solid=[(0, 0)], anchor=22, notes='Campfire.')


def fire_glow(r=40, a=60):
    """A soft warm circle to lay on the ground round a fire."""
    from PIL import Image
    im = Image.new('RGBA', (r * 2, r * 2), (0, 0, 0, 0))
    px = im.load()
    for y in range(r * 2):
        for x in range(r * 2):
            k = ((x - r) ** 2 + (y - r) ** 2) ** 0.5 / r
            if k < 1:
                px[x, y] = (255, 200, 110, int(a * (1 - k) ** 1.5))
    return im


def cairn():
    """A stack of flat stones marking a lookout, 16x26, solid 1x1."""
    im, d = canvas(16, 26)
    for i, (w, y) in enumerate(((14, 19), (12, 14), (10, 9), (7, 5), (4, 2))):
        x0 = (16 - w) // 2
        d.ellipse([x0, y, x0 + w - 1, y + 6], fill=INK)
        c = STONE if i % 2 else _dim(STONE, 16)
        d.ellipse([x0 + 1, y + 1, x0 + w - 2, y + 5], fill=c); d.line([(x0 + 2, y + 2), (x0 + w // 2, y + 1)], fill=_lit(c, 30))
    return im, meta('cairn', im, solid=[(0, 0)], anchor=25, notes='Stone cairn.')


def bay_post(mark='triangle'):
    """A short post with a painted board showing a mark (triangle, square or circle), 16x28, solid 1x1."""
    im, d = canvas(16, 28)
    d.rectangle([6, 8, 9, 27], fill=INK); d.rectangle([7, 9, 8, 26], fill=BEAM); d.line([(7, 9), (7, 26)], fill=BEAM_L)
    d.rectangle([1, 1, 14, 12], fill=INK); d.rectangle([2, 2, 13, 11], fill=WOOL_CREAM)
    c = WOOL_RED
    if mark == 'triangle':
        d.polygon([(7, 3), (12, 10), (3, 10)], fill=c)
    elif mark == 'square':
        d.rectangle([4, 4, 11, 9], fill=DYE_BLUE)
    else:
        d.ellipse([4, 3, 11, 10], fill=(80, 130, 70))
    return im, meta('bay-post', im, solid=[(0, 0)], anchor=27, notes='Bay post: ' + mark)


def weaving_frame(cloth=False):
    """A big upright frame, 4x3 squares (64x44). With cloth it holds the new tent wall: wide, red lines,
    blue squares and a narrow dark border. Only the two feet are solid."""
    im, d = canvas(64, 44)
    for x in (2, 58):
        d.rectangle([x, 2, x + 3, 43], fill=INK); d.rectangle([x + 1, 3, x + 2, 42], fill=BEAM); d.line([(x + 1, 3), (x + 1, 42)], fill=BEAM_L)
    for y in (2, 36):
        d.rectangle([2, y, 61, y + 3], fill=INK); d.line([(3, y + 1), (60, y + 1)], fill=BEAM_L)
    if cloth:
        d.rectangle([6, 6, 57, 35], fill=WOOL_DARK)
        d.rectangle([8, 8, 55, 33], fill=WOOL_CREAM)
        for y in (11, 19, 27):
            d.rectangle([8, y, 55, y + 1], fill=WOOL_RED)
        for x in (14, 28, 42):
            d.rectangle([x, 14, x + 5, 17], fill=DYE_BLUE); d.rectangle([x + 4, 22, x + 9, 25], fill=DYE_BLUE)
    else:
        for x in range(8, 56, 4):
            d.line([(x, 6), (x, 35)], fill=(200, 186, 160))
    return im, meta('weaving-frame', im, solid=[(0, 2), (3, 2)], anchor=43, notes='Weaving frame' + (' with cloth' if cloth else ''))


def bundle(seed=1):
    """A travel bundle: a bale of bags wrapped in striped cloth and tied with rope, 22x16, solid 1x1."""
    im, d = canvas(22, 16)
    d.rounded_rectangle([1, 3, 20, 15], 4, fill=INK)
    d.rounded_rectangle([2, 4, 19, 14], 3, fill=WOOL_CREAM if seed % 2 else (196, 160, 110))
    for y in (7, 11):
        d.line([(2, y), (19, y)], fill=WOOL_RED)
    for x in (7, 14):
        d.line([(x, 3), (x, 15)], fill=(150, 120, 80)); d.line([(x + 1, 3), (x + 1, 15)], fill=(190, 160, 110))
    d.line([(3, 5), (10, 4)], fill=(255, 245, 225))
    return im, meta('bundle', im, solid=[(0, 0)], anchor=15, notes='Travel bundle.')


def wool_bale(seed=1):
    """A bale of raw wool, 16x14, solid 1x1."""
    im, d = canvas(16, 14)
    d.ellipse([0, 2, 15, 13], fill=INK)
    for i in range(14):
        x = 2 + int(hnoise(i, 1, seed) * 10); y = 4 + int(hnoise(i, 2, seed) * 6)
        d.ellipse([x, y, x + 3, y + 3], fill=_dim(WOOL_CREAM, int(hnoise(i, 3, seed) * 30)))
    return im, meta('wool', im, solid=[(0, 0)], anchor=13, notes='Wool bale.')


def chart_table():
    """A low table with a road chart spread on it: a line for the road, a wavy valley, a star. 40x20."""
    im, d = canvas(40, 20)
    d.rectangle([1, 8, 38, 13], fill=INK); d.rectangle([2, 9, 37, 12], fill=BEAM_L)
    d.rectangle([3, 13, 5, 19], fill=INK); d.rectangle([34, 13, 36, 19], fill=INK)
    d.polygon([(5, 9), (35, 9), (33, 2), (7, 2)], fill=INK); d.polygon([(6, 8), (34, 8), (32, 3), (8, 3)], fill=(244, 232, 204))
    d.line([(10, 7), (18, 5), (26, 6), (31, 4)], fill=(150, 104, 64))
    d.line([(12, 4), (14, 6), (16, 4)], fill=(90, 130, 170))
    d.point([(28, 4)], fill=(196, 58, 50)); d.point([(20, 3), (19, 4), (21, 4), (20, 5)], fill=(200, 160, 60))
    return im, meta('chart-table', im, solid=[(0, 0), (1, 0)], anchor=19, notes='Chart table.')
