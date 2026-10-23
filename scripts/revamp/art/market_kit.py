"""Pieces for the Desert Marketplace: produce for the stalls, a great beam scale, a hitching rail,
a tool rack, timber, and a bill. Native 16 px, light from the top left, ink outline, no faces.
"""
from exterior_kit import canvas, outline, pad, meta, hnoise, _dim, _lit, INK, BEAM, BEAM_L, BEAM_D

PRODUCE = {
    'onions': ((214, 160, 90), (236, 196, 130)), 'carrots': ((226, 120, 40), (246, 160, 70)), 'tomatoes': ((206, 52, 40), (236, 100, 80)),
    'potatoes': ((176, 140, 96), (200, 168, 120)), 'rice': ((244, 240, 230), (255, 255, 250)), 'lentils': ((196, 110, 60), (220, 140, 80)),
    'beans': ((140, 130, 70), (170, 160, 90)), 'salt': ((240, 242, 246), (255, 255, 255)), 'sugar': ((250, 248, 240), (255, 255, 255)),
}


def produce(kind):
    """A heap or bowl of produce, 12x9 (oil is a jar)."""
    im, d = canvas(12, 9)
    if kind == 'oil':
        d.rectangle([3, 1, 8, 8], fill=INK); d.rectangle([4, 3, 7, 7], fill=(200, 170, 60)); d.rectangle([4, 0, 7, 2], fill=(150, 110, 60))
        return im, meta('oil', im, anchor=9, notes='Oil jar.')
    base, hi = PRODUCE[kind]
    if kind in ('rice', 'lentils', 'beans', 'salt', 'sugar'):
        d.ellipse([0, 4, 11, 8], fill=INK); d.ellipse([1, 4, 10, 7], fill=(150, 104, 64))
        d.ellipse([2, 1, 9, 6], fill=base); d.point([(4, 2), (6, 3)], fill=hi)
    else:
        for i, (x, y) in enumerate(((1, 4), (5, 4), (8, 4), (3, 1), (6, 1))):
            d.ellipse([x, y, x + 3, y + 3], fill=INK); d.ellipse([x + 1, y + 1, x + 2, y + 2], fill=base)
            d.point([(x + 1, y + 1)], fill=hi)
            if kind == 'carrots':
                d.point([(x + 2, y - 1)], fill=(80, 150, 60))
            if kind == 'tomatoes':
                d.point([(x + 1, y)], fill=(70, 130, 60))
    return im, meta(kind, im, anchor=9, notes=kind)


def big_scale():
    """The yard's great beam scale, 3x3 squares (48x44): a post, a beam with two pans on chains, a weight
    in one pan. Solid at its foot."""
    im, d = canvas(48, 44)
    d.rectangle([22, 6, 25, 43], fill=INK); d.rectangle([23, 7, 24, 42], fill=BEAM); d.line([(23, 7), (23, 42)], fill=BEAM_L)
    d.rectangle([16, 40, 31, 43], fill=INK); d.rectangle([17, 41, 30, 42], fill=BEAM_L)
    d.rectangle([3, 6, 44, 9], fill=INK); d.rectangle([4, 7, 43, 8], fill=(190, 150, 60))
    d.ellipse([20, 3, 27, 10], fill=(190, 150, 60)); d.ellipse([22, 5, 25, 8], fill=INK)
    for x in (6, 41):
        d.line([(x, 9), (x - 4, 22)], fill=(120, 110, 100)); d.line([(x, 9), (x + 4, 22)], fill=(120, 110, 100))
        d.ellipse([x - 7, 21, x + 7, 26], fill=INK); d.ellipse([x - 6, 21, x + 6, 24], fill=(190, 150, 60))
    d.rectangle([3, 16, 9, 21], fill=INK); d.rectangle([4, 17, 8, 20], fill=(90, 90, 100))
    d.rectangle([36, 15, 46, 21], fill=INK); d.rectangle([37, 16, 45, 20], fill=(214, 184, 140))
    return im, meta('scale', im, solid=[(1, 2)], anchor=43, notes='Beam scale.')


def hitching_rail(w_sq=4):
    """A rail where camels are tied, w_sq squares long (w_sq*16 x 18)."""
    W = w_sq * 16
    im, d = canvas(W, 18)
    for x in (2, W - 5):
        d.rectangle([x, 4, x + 3, 17], fill=INK); d.rectangle([x + 1, 5, x + 2, 16], fill=BEAM)
    d.rectangle([0, 4, W - 1, 7], fill=INK); d.rectangle([1, 5, W - 2, 6], fill=BEAM_L)
    for x in range(10, W - 8, 12):
        d.line([(x, 7), (x + 2, 14)], fill=(170, 150, 120))
    return im, meta('rail', im, solid=[(0, 0), (w_sq - 1, 0)], anchor=17, notes='Hitching rail.')


def tool_rack():
    """A wall-standing rack of tools, 2x2 squares (32x30): hammer, saw, chisels, tongs."""
    im, d = canvas(32, 30)
    d.rectangle([1, 2, 30, 29], fill=INK); d.rectangle([2, 3, 29, 28], fill=BEAM)
    for y in (10, 20):
        d.line([(2, y), (29, y)], fill=BEAM_D)
    d.rectangle([5, 4, 7, 15], fill=(150, 104, 64)); d.rectangle([3, 4, 9, 7], fill=(90, 90, 100))
    d.polygon([(13, 5), (20, 5), (20, 15), (13, 12)], fill=(170, 170, 180)); d.line([(13, 5), (20, 5)], fill=INK)
    for x in (23, 26):
        d.rectangle([x, 4, x + 1, 16], fill=(90, 90, 100)); d.rectangle([x, 12, x + 1, 16], fill=(150, 104, 64))
    d.line([(6, 22), (12, 27)], fill=(90, 90, 100)); d.line([(12, 22), (6, 27)], fill=(90, 90, 100))
    return im, meta('tool-rack', im, solid=[(0, 1), (1, 1)], anchor=29, notes='Tool rack.')


def timber():
    """A stack of planks and logs, 2x1 squares (32x18)."""
    im, d = canvas(32, 18)
    for i, y in enumerate((12, 8, 4)):
        d.rectangle([1 + i * 2, y, 30 - i * 2, y + 4], fill=INK); d.rectangle([2 + i * 2, y + 1, 29 - i * 2, y + 3], fill=(196, 140, 90))
        d.line([(2 + i * 2, y + 1), (29 - i * 2, y + 1)], fill=(226, 176, 120))
    for x in (4, 26):
        d.ellipse([x - 2, 11, x + 2, 15], fill=(226, 176, 120))
    return im, meta('timber', im, solid=[(0, 0), (1, 0)], anchor=18, notes='Timber.')


def bill():
    """A bill with a column of prices and a total, 10x12."""
    im, d = canvas(10, 12)
    d.rectangle([0, 0, 9, 11], fill=INK); d.rectangle([1, 1, 8, 10], fill=(248, 244, 232))
    for y in (3, 5, 7):
        d.line([(2, y), (7, y)], fill=(150, 130, 110))
    d.line([(2, 9), (7, 9)], fill=(196, 58, 50))
    return im, meta('bill', im, anchor=12, notes='Bill.')
