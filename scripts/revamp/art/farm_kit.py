"""Pieces for the Farmland: fruit trees, a vine trellis, a post-and-rail fence and gate, a wheat field
painted on the ground, a barn, a mill, and Kenmi farm animals (cow, sheep, horse, chicken).
Native 16 px, light from the top left, ink outline, no faces on people.
"""
from pathlib import Path
from PIL import Image
from exterior_kit import canvas, outline, pad, meta, hnoise, _dim, _lit, _mix, _rect, _wall_face, _parapet_roof, _footing, _door, _window, INK, BEAM, BEAM_L, BEAM_D

KENMI = Path(__file__).resolve().parents[3] / 'public/assets/kenmi/base/animals'
FRUIT = {'apple': (206, 52, 40), 'green': (120, 180, 70), 'pomegranate': (176, 40, 60), 'orange': (236, 140, 40)}


def fruit_tree(kind='apple', seed=1):
    """A small round fruit tree, 2x3 squares (32x44): a short trunk, a round leafy crown with fruit."""
    im, d = canvas(32, 44)
    d.rectangle([13, 26, 18, 43], fill=INK); d.rectangle([14, 27, 17, 42], fill=(130, 90, 60)); d.line([(14, 27), (14, 42)], fill=(170, 120, 80))
    for (x, y, r, c) in ((16, 15, 14, (58, 116, 60)), (12, 12, 10, (78, 140, 70)), (20, 10, 9, (70, 132, 66)), (11, 8, 6, (110, 170, 90))):
        d.ellipse([x - r, y - r, x + r, y + r], fill=c)
    d.arc([2, 1, 30, 29], 0, 360, fill=INK)
    fc = FRUIT[kind]
    for i in range(7):
        x = 6 + int(hnoise(i, 1, seed) * 20); y = 6 + int(hnoise(i, 2, seed) * 18)
        d.ellipse([x, y, x + 3, y + 3], fill=INK); d.ellipse([x, y, x + 2, y + 2], fill=fc); d.point([(x, y)], fill=_lit(fc, 50))
    return im, meta('tree-' + kind, im, solid=[(0, 2), (1, 2)], anchor=43, notes=kind + ' tree')


def vine_trellis(w_sq=3):
    """Grape vines trained on a wooden trellis, w_sq x 2 squares, with purple bunches."""
    W = w_sq * 16
    im, d = canvas(W, 30)
    for x in range(2, W, 14):
        d.rectangle([x, 4, x + 2, 29], fill=INK); d.line([(x + 1, 5), (x + 1, 28)], fill=BEAM_L)
    d.rectangle([0, 4, W - 1, 6], fill=INK); d.line([(1, 5), (W - 2, 5)], fill=BEAM_L)
    for x in range(0, W, 3):
        y = 7 + int(hnoise(x, 1, 3) * 8)
        d.ellipse([x - 2, y - 2, x + 3, y + 3], fill=(70, 132, 66))
    for x in range(5, W - 3, 9):
        for k in range(4):
            d.point([(x + k % 2, 14 + k), (x + 1 - k % 2, 14 + k)], fill=(110, 50, 120))
    return im, meta('vines', im, solid=[(x, 1) for x in range(w_sq)], anchor=29, notes='Grape vines.')


def rail_fence(n=1, gate=False, broken=False):
    """A post-and-rail fence segment, n squares wide (16n x 18); gate draws a swinging gate, broken a gate off its hinge."""
    W = n * 16
    im, d = canvas(W, 18)
    for x in range(0, W, 16):
        d.rectangle([x + 1, 2, x + 3, 17], fill=INK); d.line([(x + 2, 3), (x + 2, 16)], fill=BEAM_L)
    if W > 4:
        d.rectangle([W - 4, 2, W - 2, 17], fill=INK); d.line([(W - 3, 3), (W - 3, 16)], fill=BEAM_L)
    if gate:
        if broken:
            d.polygon([(4, 7), (W - 5, 10), (W - 5, 14), (4, 12)], fill=INK); d.line([(5, 9), (W - 6, 12)], fill=BEAM_L)
        else:
            for y in (6, 11):
                d.rectangle([4, y, W - 5, y + 2], fill=INK); d.line([(5, y + 1), (W - 6, y + 1)], fill=BEAM_L)
            d.line([(4, 6), (W - 5, 13)], fill=BEAM)
    else:
        for y in (6, 11):
            d.rectangle([0, y, W - 1, y + 2], fill=INK); d.line([(1, y + 1), (W - 2, y + 1)], fill=BEAM_L)
    return im, meta('fence', im, solid=[(x, 0) for x in range(n)], anchor=17, notes='Fence.')


def paint_wheat(ground, x0, y0, w_sq, h_sq, ripe=True, seed=1):
    """A field of wheat painted on the ground: rows of golden (or green) stalks with lit heads."""
    px = ground.load()
    base = (214, 178, 90) if ripe else (120, 160, 80)
    hi = (246, 214, 120) if ripe else (160, 200, 110)
    for y in range(y0 * 16, (y0 + h_sq) * 16):
        for x in range(x0 * 16, (x0 + w_sq) * 16):
            if not (0 <= x < ground.width and 0 <= y < ground.height):
                continue
            row = (y // 4) % 2
            c = base if (x + row * 2) % 4 else _dim(base, 20)
            if (y % 4 == 0) and hnoise(x, y, seed) < 0.6:
                c = hi
            px[x, y] = (*c, 255)


def barn(seed=3):
    """A red-brown barn, 6x5 squares (96x80): a pitched roof, big double doors, a hay loft opening.
    Door (2, 4)."""
    W, H = 96, 80
    im, d = canvas(W, H)
    d.polygon([(0, 30), (48, 4), (95, 30)], fill=INK); d.polygon([(3, 29), (48, 7), (92, 29)], fill=(150, 70, 52))
    d.polygon([(48, 7), (92, 29), (60, 29)], fill=(120, 54, 40))
    for k in range(1, 6):
        d.line([(48 - k * 8, 7 + k * 4), (48 + k * 8, 7 + k * 4)], fill=(170, 86, 64))
    d.rectangle([4, 29, 91, 77], fill=INK); d.rectangle([5, 30, 90, 76], fill=(176, 92, 66))
    for x in range(8, 90, 6):
        d.line([(x, 30), (x, 76)], fill=(150, 74, 52))
    d.rectangle([5, 30, 8, 76], fill=(200, 116, 86))
    d.rectangle([40, 32, 55, 44], fill=INK); d.rectangle([41, 33, 54, 43], fill=(226, 190, 110))
    d.rectangle([30, 48, 65, 77], fill=INK); d.rectangle([31, 49, 47, 76], fill=(120, 60, 44)); d.rectangle([48, 49, 64, 76], fill=(120, 60, 44))
    d.line([(31, 49), (47, 76)], fill=(176, 92, 66)); d.line([(48, 49), (64, 76)], fill=(176, 92, 66))
    solid = [(x, y) for x in range(6) for y in range(2, 5) if (x, y) != (2, 4)]
    return im, meta('barn', im, solid=solid, anchor=78, door=(2, 4), notes='Barn, door (2, 4).')


def mill(frame=0):
    """A stone mill with a turning sail, 4x5 squares (64x80). Door (1, 4)."""
    import math
    W, H = 64, 80
    im, d = canvas(W, H)
    d.rectangle([10, 24, 53, 77], fill=INK); d.rectangle([11, 25, 52, 76], fill=(214, 196, 166))
    d.rectangle([11, 25, 18, 76], fill=(236, 220, 192)); d.rectangle([45, 25, 52, 76], fill=(186, 168, 140))
    for y in range(32, 76, 8):
        d.line([(11, y), (52, y)], fill=(196, 178, 150))
    d.polygon([(6, 26), (32, 8), (58, 26)], fill=INK); d.polygon([(9, 25), (32, 11), (55, 25)], fill=(150, 104, 64))
    d.rectangle([18, 56, 29, 76], fill=INK); d.rectangle([19, 57, 28, 76], fill=(60, 40, 40))
    cx, cy = 40, 34
    for k in range(4):
        a = math.radians(k * 90 + frame * 22)
        x1, y1 = cx + math.cos(a) * 22, cy + math.sin(a) * 22
        d.line([(cx, cy), (x1, y1)], fill=INK, width=3); d.line([(cx, cy), (x1, y1)], fill=(236, 226, 200), width=1)
    d.ellipse([cx - 3, cy - 3, cx + 3, cy + 3], fill=INK)
    solid = [(x, y) for x in range(1, 4) for y in range(2, 5) if (x, y) != (1, 4)]
    return im, meta('mill', im, solid=solid, anchor=78, door=(1, 4), notes='Mill, door (1, 4).')


def faceless(im):
    """Remove eyes and nostrils: small dark marks inside the body (every neighbour opaque and lighter)
    take the colour of their surroundings. The outline, which touches transparency, stays."""
    im = im.copy()
    px = im.load()
    w, h = im.size
    lum = lambda c: (c[0] + c[1] + c[2]) / 3
    for _ in range(2):
        for y in range(1, h - 1):
            for x in range(1, w - 1):
                c = px[x, y]
                if c[3] < 200 or lum(c) > 90:
                    continue
                ns = [px[x + dx, y + dy] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1))]
                if all(n[3] > 200 for n in ns):
                    light = [n for n in ns if lum(n) > lum(c) + 30]
                    if len(light) >= 4:
                        px[x, y] = tuple(sum(n[i] for n in light) // len(light) for i in range(3)) + (255,)
    return im


def animal(kind, frame=0):
    """A Kenmi farm animal, one 32x32 frame (cow, sheep, horse, chicken)."""
    sheet = Image.open(KENMI / kind / f'{kind}-01.png').convert('RGBA')
    im = sheet.crop((frame * 32, 0, frame * 32 + 32, 32))
    bbox = im.getbbox() or (0, 0, 32, 32)
    im = faceless(im.crop((bbox[0], bbox[1], bbox[2], bbox[3])))
    return im, meta(kind, im, solid=[(0, 0)], anchor=im.height, notes='Kenmi ' + kind)
