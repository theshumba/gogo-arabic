"""Pieces for the Spring: a rock cliff face, the Kenmi double waterfall recoloured to the Oasis water,
stepping stones, outlet stakes with coloured cloths, fish, lily pads, a line of six dyed cloths, and
the cave mouth behind the falls. Native 16 px, light from the top left, ink outline, no faces.
"""
from pathlib import Path
from PIL import Image
from exterior_kit import (canvas, outline, pad, meta, hnoise, _dim, _lit, _mix, INK, BEAM, BEAM_L, BEAM_D,
                          WATER, WATER_DEEP, WATER_LIGHT, WATER_SHADE)

ROOT = Path(__file__).resolve().parents[3]
KENMI = ROOT / 'public/assets/kenmi'
ROCK = [(196, 132, 96), (176, 114, 82), (214, 152, 112)]
ROCK_D = (132, 84, 62)
ROCK_DD = (98, 60, 46)
ROCK_HI = (232, 182, 138)
CLOTH = {'red': (196, 58, 50), 'blue': (52, 102, 186), 'green': (70, 150, 70), 'yellow': (232, 190, 60),
         'white': (240, 236, 226), 'black': (48, 42, 46)}


def cliff_face(w_sq, h_sq, seed=4):
    """A tall rock cliff, w_sq x h_sq squares, in Kenmi's desert style: a warm rock base covered in
    irregular rounded lumps, each with a lit top left and a dark lower edge, a lit, uneven top lip and a
    darker foot. Opaque; the whole thing is solid."""
    import random
    W, H = w_sq * 16, h_sq * 16
    im, d = canvas(W, H)
    base, lump, lump_hi, edge = (190, 112, 84), (214, 140, 102), (236, 172, 126), (146, 82, 64)
    d.rectangle([0, 0, W - 1, H - 1], fill=base)
    rng = random.Random(seed)
    for gy in range(4, H, 6):
        for gx in range(-4, W, 9):
            x = gx + rng.randint(-2, 3) + (3 if (gy // 6) % 2 else 0)
            y = gy + rng.randint(-1, 2)
            w, h = rng.randint(5, 9), rng.randint(3, 5)
            t = y / H
            c, chi, ced = _mix(lump, base, t * 0.5), _mix(lump_hi, lump, t * 0.6), _mix(edge, ROCK_DD, t * 0.5)
            d.ellipse([x, y, x + w, y + h], fill=ced)
            d.ellipse([x, y - 1, x + w - 1, y + h - 2], fill=c)
            d.line([(x + 2, y), (x + w - 3, y)], fill=chi)
    for x in range(W):                                               # an uneven lit lip along the top
        lip = 3 + int(hnoise(x // 3, 1, seed) * 3)
        d.line([(x, 0), (x, lip)], fill=(226, 160, 118))
        d.point([(x, lip + 1)], fill=edge)
    px = im.load()
    for y in range(H - 6, H):                                        # a darker foot
        k = (y - (H - 6)) * 6
        for x in range(W):
            r, g, b, a = px[x, y]
            px[x, y] = (max(0, r - k), max(0, g - k), max(0, b - k), a)
    return im, meta('cliff', im, solid=[(x, y) for x in range(w_sq) for y in range(h_sq)], anchor=H, notes='Rock cliff. Solid.')


def _recolour_water(im):
    """Kenmi's falls use four cyan tones; give each the matching Oasis water tone (dark to bright),
    so the falls keep their bright streaks but sit in the same world as the ponds and channels."""
    tones = {(0, 163, 168): WATER_DEEP, (0, 209, 224): WATER, (9, 221, 236): WATER_LIGHT, (13, 242, 227): (220, 244, 246)}
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a and (r, g, b) in tones:
                px[x, y] = (*tones[(r, g, b)], a)
    return im


def falls(frame=0):
    """The double waterfall, 96x80 (one frame of Kenmi's desert-cliff-waterfall-2), water recoloured."""
    sheet = Image.open(KENMI / 'desert/tiles/desert-cliff-waterfall-2.png').convert('RGBA')
    im = sheet.crop((frame * 96, 0, frame * 96 + 96, 80))
    return _recolour_water(im), meta('falls', im, anchor=80, notes='Kenmi double waterfall, 3 frames, recoloured.')


def stepping_stone(variant=0):
    """A flat stone standing out of the water, 14x10, wet dark rim at the waterline. Walkable."""
    im, d = canvas(14, 10)
    d.ellipse([0, 2, 13, 9], fill=_dim(WATER_DEEP, 10))
    d.ellipse([1, 0, 12, 7], fill=(150, 140, 132) if variant else (162, 150, 140))
    d.ellipse([2, 1, 9, 4], fill=(196, 186, 174))
    d.arc([1, 0, 12, 7], 20, 160, fill=(108, 98, 92))
    return im, meta('stepping-stone', im, anchor=10, notes='Stepping stone, walkable.')


def outlet_stake(colour, wet=False):
    """A stone outlet in the bank with a stake beside it and a coloured cloth tied to the top, 18x26.
    wet: water trickles out of the outlet."""
    im, d = canvas(18, 26)
    d.rectangle([1, 16, 12, 25], fill=INK)
    d.rectangle([2, 17, 11, 24], fill=(170, 160, 150)); d.line([(2, 17), (11, 17)], fill=(206, 196, 184))
    d.ellipse([4, 19, 9, 23], fill=(40, 30, 32))
    if wet:
        d.line([(6, 23), (6, 25)], fill=WATER_LIGHT); d.point([(7, 24)], fill=WATER)
    d.rectangle([13, 2, 15, 25], fill=INK); d.line([(14, 3), (14, 24)], fill=BEAM_L)
    c = CLOTH[colour]
    d.polygon([(13, 3), (5, 5), (7, 8), (4, 11), (13, 9)], fill=INK)
    d.polygon([(13, 4), (6, 5), (8, 8), (6, 10), (13, 8)], fill=c)
    d.line([(12, 5), (8, 5)], fill=_lit(c, 30))
    return im, meta('outlet-%s' % colour, im, anchor=25, notes='Water outlet marked with a %s cloth.' % colour)


def fish(frame=0):
    """A small fish under the surface, 10x5, seen as a darker shape with a light back; frame flips the tail."""
    im, d = canvas(10, 5)
    d.ellipse([2, 1, 8, 4], fill=_mix(WATER_SHADE, (60, 70, 60), 0.4))
    d.line([(3, 1), (7, 1)], fill=(140, 200, 196))
    tail = [(2, 2), (0, 0 if frame else 1), (0, 4 if frame else 3)]
    d.polygon(tail, fill=_mix(WATER_SHADE, (60, 70, 60), 0.4))
    return im, meta('fish', im, anchor=5, notes='Fish under the water, 2 frames.')


def lily(variant=0):
    """A lily pad, 9x6, with a pink flower on variant 1."""
    im, d = canvas(9, 6)
    d.ellipse([0, 0, 8, 5], fill=(70, 140, 70)); d.ellipse([1, 0, 6, 3], fill=(110, 176, 92))
    d.line([(4, 2), (8, 2)], fill=(44, 96, 52))
    if variant:
        d.point([(3, 1), (4, 0), (5, 1)], fill=(240, 160, 190)); d.point([(4, 1)], fill=(250, 220, 120))
    return im, meta('lily', im, anchor=6, notes='Lily pad.')


def dye_line():
    """Two poles and a rope with six dyed cloths hung to dry: red, blue, green, yellow, white, black.
    3x2 squares (48x30). Poles solid."""
    im, d = canvas(48, 30)
    for x0 in (1, 44):
        d.rectangle([x0, 3, x0 + 2, 29], fill=INK); d.line([(x0 + 1, 4), (x0 + 1, 28)], fill=BEAM_L)
    d.line([(3, 6), (44, 6)], fill=(150, 130, 110))
    for i, name in enumerate(('red', 'blue', 'green', 'yellow', 'white', 'black')):
        x = 4 + i * 7
        c = CLOTH[name]
        d.rectangle([x, 6, x + 5, 15 + (i % 2)], fill=INK)
        d.rectangle([x + 1, 7, x + 4, 14 + (i % 2)], fill=c)
        d.line([(x + 1, 7), (x + 4, 7)], fill=_lit(c, 26))
    return im, meta('dye-line', im, solid=[(0, 1), (2, 1)], anchor=29, notes='Six dyed cloths drying.')


def cave_mouth():
    """The dark opening in the cliff behind the falls, 32x32: a rough arch of lit rock round a black
    hollow, with a damp step. Walk in."""
    im, d = canvas(32, 32)
    d.ellipse([2, 2, 29, 40], fill=ROCK_D)
    d.ellipse([5, 6, 26, 40], fill=(22, 18, 24))
    d.arc([2, 2, 29, 40], 190, 300, fill=ROCK_HI)
    d.rectangle([5, 27, 26, 31], fill=(60, 52, 56))
    d.line([(6, 27), (25, 27)], fill=(96, 88, 92))
    return im, meta('cave-mouth', im, anchor=32, notes='Cave mouth behind the falls.')


def moon_carving():
    """A crescent moon carved into the cave wall long ago, 14x14."""
    im, d = canvas(14, 14)
    d.ellipse([1, 1, 12, 12], fill=(226, 214, 180))
    d.ellipse([4, 0, 14, 10], fill=(0, 0, 0, 0))
    d.arc([1, 1, 12, 12], 100, 300, fill=(150, 130, 100))
    return im, meta('moon', im, anchor=14, notes='Crescent moon carving.')
