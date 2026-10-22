"""Pieces for the road out of the village: a resting camel, the standing stones of the gateway,
a milestone and cart tracks. Same rules as exterior_kit: native 16 px, light from the top left,
one pixel ink outline, no faces.
"""
import math
from exterior_kit import canvas, outline, pad, meta, hnoise, _dim, _lit, INK, SHADOW

CAMEL = (198, 150, 98)
CAMEL_L = (226, 184, 128)
CAMEL_D = (160, 112, 72)
CAMEL_DD = (128, 86, 56)
STONE = (196, 168, 140)
STONE_L = (226, 204, 176)
STONE_HI = (244, 228, 204)
STONE_D = (150, 122, 100)
STONE_DD = (116, 92, 76)


def camel_lying(frame=0):
    """Camel resting on the sand, legs folded under, 36x28, facing left. No face: the head is a
    plain shape. frame 1 lifts the head a pixel (slow chewing). Solid 2x1 (body)."""
    im, d = canvas(36, 28)
    lift = 1 if frame else 0
    ox, oy = 3, 4                                                 # body offset inside the canvas
    # body: a long low mound with one hump, resting on folded legs
    d.ellipse([ox + 8, oy + 9, ox + 31, oy + 21], fill=CAMEL)
    d.ellipse([ox + 14, oy + 3, ox + 26, oy + 15], fill=CAMEL)                 # hump
    d.ellipse([ox + 15, oy + 4, ox + 22, oy + 9], fill=CAMEL_L)                # lit top of the hump
    d.ellipse([ox + 9, oy + 11, ox + 16, oy + 16], fill=CAMEL_L)               # lit shoulder
    d.chord([ox + 8, oy + 13, ox + 31, oy + 23], 0, 180, fill=CAMEL_D)         # shaded belly
    d.ellipse([ox + 26, oy + 11, ox + 31, oy + 19], fill=CAMEL_D)              # shaded rump
    for x in (ox + 10, ox + 23):                                               # folded knees
        d.rectangle([x, oy + 19, x + 5, oy + 21], fill=CAMEL_DD)
        d.point([(x + 1, oy + 19)], fill=CAMEL_D)
    d.line([(ox + 31, oy + 12), (ox + 32, oy + 16)], fill=CAMEL_DD)            # tail
    # neck: leaves the chest low, sweeps forward, then rises to the head (a long S), tapering
    path = [(ox + 10, oy + 14), (ox + 5, oy + 14), (ox + 2, oy + 11), (ox + 1, oy + 7 - lift), (ox + 1, oy + 3 - lift)]
    widths = [2.6, 2.2, 1.8, 1.6, 1.5]
    for i in range(len(path) - 1):
        (x0, y0), (x1, y1) = path[i], path[i + 1]
        for t in range(8):
            k = t / 7
            x, y = x0 + (x1 - x0) * k, y0 + (y1 - y0) * k
            r = widths[i] + (widths[i + 1] - widths[i]) * k
            d.ellipse([x - r, y - r, x + r, y + r], fill=CAMEL)
    d.line([(ox + 9, oy + 13), (ox + 4, oy + 13), (ox + 1, oy + 10)], fill=CAMEL_D)  # underside of the neck
    d.line([(ox, oy + 9 - lift), (ox, oy + 4 - lift)], fill=CAMEL_L)           # lit front of the neck
    # head held level, long muzzle to the left; a small ear behind; no eyes or mouth
    hy = oy - 1 - lift
    d.ellipse([ox - 1, hy, ox + 5, hy + 4], fill=CAMEL)
    d.rectangle([ox - 3, hy + 1, ox + 1, hy + 4], fill=CAMEL)
    d.line([(ox - 3, hy + 1), (ox + 3, hy)], fill=CAMEL_L)
    d.line([(ox - 3, hy + 4), (ox + 1, hy + 4)], fill=CAMEL_D)
    d.point([(ox + 4, hy - 1)], fill=CAMEL_D)                                  # ear
    # a saddle blanket in Omar's colours
    d.polygon([(ox + 17, oy + 8), (ox + 24, oy + 8), (ox + 25, oy + 13), (ox + 16, oy + 13)], fill=(170, 58, 52))
    d.line([(ox + 17, oy + 8), (ox + 24, oy + 8)], fill=(214, 96, 78))
    d.line([(ox + 16, oy + 12), (ox + 25, oy + 12)], fill=(236, 196, 96))
    im = outline(pad(im, 1, 1, 1, 1), INK)
    return im, meta('camel-lying', im, solid=[(1, 1), (2, 1)], anchor=im.height - 2,
                    notes='Camel lying down with folded legs, saddle blanket; 2 frames, head lifts. No face.')


def standing_stone(height=44, lean=0, seed=1):
    """One tall rough stone of the gateway, 18 px wide and `height` tall: lit left face, shaded right
    face, a lit top, cracks, lichen and a dark foot. lean shifts the top by up to 2 px. Solid 1x1."""
    W = 18
    im, d = canvas(W + 2, height)
    top = 3
    for y in range(top, height - 2):
        t = (y - top) / max(1, height - top - 2)
        shift = int(round(lean * (1 - t)))
        x0 = 2 + shift + (1 if y < top + 3 else 0) + (1 if hnoise(1, y // 3, seed) < 0.3 else 0)
        x1 = W - 1 + shift - (1 if y < top + 4 else 0) - (1 if hnoise(2, y // 3, seed) < 0.3 else 0)
        mid = x0 + (x1 - x0) * 0.42
        for x in range(x0, x1 + 1):
            if x < x0 + 2:
                c = STONE_HI if y < top + 6 else STONE_L
            elif x < mid:
                c = STONE_L if hnoise(x, y, seed) < 0.55 else STONE
            elif x < x1 - 1:
                c = STONE_D
            else:
                c = STONE_DD
            if hnoise(x * 5, y * 3, seed + 9) < 0.05:
                c = _dim(c, 22)
            if y >= height - 6:
                c = _dim(c, 18)
            d.point([(x, y)], fill=c)
    # lit cap
    shift = lean
    d.polygon([(4 + shift, top), (W - 3 + shift, top), (W - 2 + shift, top + 3), (3 + shift, top + 3)], fill=STONE_HI)
    # cracks and a band of lichen
    cx = 7 + (seed % 4)
    d.line([(cx + lean // 2, top + 8), (cx + 1, top + 14), (cx, top + 19)], fill=STONE_DD)
    d.line([(12, height - 16), (13, height - 11)], fill=STONE_DD)
    for i in range(6):
        x = 4 + (i * 3 + seed) % 10
        y = height - 12 - (i * 5 + seed) % 7
        d.point([(x, y)], fill=(150, 164, 104))
    d.line([(2, height - 2), (W - 1, height - 2)], fill=STONE_DD)
    im = outline(pad(im, 0, 0, 0, 1), INK, diagonal=True)
    return im, meta('standing-stone', im, solid=[(0, 0)], anchor=height - 1, notes='Tall gateway stone, solid 1x1.')


def lintel_stone():
    """A long stone laid across the top of the two gateway stones, 72x12, lit top, shaded front.
    It stands in front of the player when they walk under it (a front-layer piece)."""
    W, H = 72, 12
    im, d = canvas(W, H)
    d.polygon([(2, 3), (W - 3, 2), (W - 1, 9), (1, 10)], fill=STONE)
    d.polygon([(2, 3), (W - 3, 2), (W - 4, 5), (3, 6)], fill=STONE_HI)
    d.line([(3, 6), (W - 4, 5)], fill=STONE_L)
    d.polygon([(1, 10), (W - 1, 9), (W - 1, 10), (1, 11)], fill=STONE_DD)
    for x in (16, 33, 51):
        d.line([(x, 6), (x + 1, 9)], fill=STONE_D)
    for i in range(10):
        x = 4 + (i * 7) % (W - 8)
        d.point([(x, 7 + i % 2)], fill=STONE_D)
    im = outline(pad(im, 1, 1, 1, 1), INK)
    return im, meta('lintel', im, anchor=H, notes='Stone laid across the gateway; walk under it.')


def milestone(seed=2):
    """A short rounded marker stone, 14x18, with a carved arrow groove pointing up the road."""
    im, d = canvas(14, 18)
    d.rounded_rectangle([1, 2, 12, 16], radius=4, fill=STONE)
    d.rounded_rectangle([1, 2, 6, 16], radius=4, fill=STONE_L)
    d.rectangle([9, 5, 12, 15], fill=STONE_D)
    d.point([(3, 3), (4, 3), (5, 3)], fill=STONE_HI)
    # carved arrow (a groove, darker with a lit lower lip)
    d.line([(6, 6), (6, 12)], fill=STONE_DD); d.line([(4, 8), (6, 6), (8, 8)], fill=STONE_DD)
    d.line([(7, 7), (7, 12)], fill=STONE_HI)
    d.line([(1, 15), (12, 15)], fill=STONE_DD)
    im = outline(pad(im, 1, 1, 1, 1), INK)
    return im, meta('milestone', im, solid=[(0, 0)], anchor=im.height - 2, notes='Milestone with a carved arrow. Solid.')


def cart_tracks(ground, x, y, length, seed=3, vertical=True):
    """Two faint wheel ruts pressed into a path, painted onto the ground layer."""
    px = ground.load()
    for i in range(length):
        for off in (0, 9):
            gx, gy = (x + off, y + i) if vertical else (x + i, y + off)
            if 0 <= gx < ground.width and 0 <= gy < ground.height and hnoise(gx, gy, seed) < 0.8:
                r, g, b, a = px[gx, gy]
                px[gx, gy] = (max(0, r - 14), max(0, g - 14), max(0, b - 12), a)
                if 0 <= gx + 1 < ground.width:
                    r, g, b, a = px[gx + 1, gy]
                    px[gx + 1, gy] = (min(255, r + 6), min(255, g + 6), min(255, b + 4), a)


def wall_door_open():
    """The village's timber gate standing open, 2x1 squares (32x20): the same pilasters and lintel as
    exterior_kit.wall_door, the two gate leaves swung back against the pilasters and the road beyond
    showing bright through the opening. Walk through it."""
    from exterior_kit import WALL, WALL_LIT, WALL_SH, ROOF_LIP, BEAM, BEAM_L, BEAM_D, PLINTH
    im, d = canvas(32, 20)
    d.rectangle([0, 2, 31, 18], fill=INK)
    d.rectangle([1, 3, 6, 17], fill=WALL); d.rectangle([1, 3, 2, 17], fill=WALL_LIT); d.rectangle([5, 3, 6, 17], fill=WALL_SH)
    d.rectangle([25, 3, 30, 17], fill=WALL); d.rectangle([25, 3, 26, 17], fill=WALL_LIT); d.rectangle([29, 3, 30, 17], fill=WALL_SH)
    for x0 in (0, 24):
        d.rectangle([x0, 0, x0 + 7, 3], fill=INK); d.rectangle([x0 + 1, 1, x0 + 6, 2], fill=ROOF_LIP)
        d.line([(x0 + 1, 1), (x0 + 6, 1)], fill=_lit(ROOF_LIP, 6))
    # the opening: the road beyond, bright sand fading to a shaded strip under the lintel
    for y in range(4, 18):
        for x in range(7, 25):
            c = (238, 206, 150) if y > 8 else (222, 186, 132)
            if y in (4, 5):
                c = (176, 134, 96)
            if hnoise(x, y, 4) < 0.08:
                c = _dim(c, 10)
            d.point([(x, y)], fill=c)
    # the two leaves, swung open and seen edge-on against the pilasters
    for x0 in (7, 22):
        d.rectangle([x0, 4, x0 + 2, 17], fill=BEAM)
        d.line([(x0, 4), (x0, 17)], fill=BEAM_L if x0 == 7 else BEAM_D)
        d.rectangle([x0, 7, x0 + 2, 8], fill=(60, 56, 62)); d.rectangle([x0, 13, x0 + 2, 14], fill=(60, 56, 62))
    d.rectangle([5, 1, 26, 3], fill=INK); d.rectangle([6, 2, 25, 3], fill=BEAM); d.line([(6, 2), (25, 2)], fill=BEAM_L)
    d.rectangle([6, 17, 25, 17], fill=PLINTH)
    return im, meta('wall-door-open', im, solid=[], anchor=18, notes='The timber gate standing open; walk through.')


def balloon(kind='!'):
    """An 11x12 speech balloon, the same drawing as the approved stills (docs/stills/scenes.py emote)."""
    from PIL import Image, ImageDraw
    g = {'!': ["....k....", "....k....", "....k....", "....k....", ".........", "....k...."],
         '?': ["...kkk...", "..k...k..", ".....k...", "....k....", ".........", "....k...."]}[kind]
    paper, ink = (255, 248, 232, 255), (44, 24, 21, 255)
    im = Image.new('RGBA', (11, 12))
    d = ImageDraw.Draw(im)
    d.rectangle([1, 0, 9, 8], fill=paper); d.rectangle([0, 1, 10, 7], fill=paper)
    d.line([(2, 0), (8, 0)], fill=ink); d.line([(2, 8), (8, 8)], fill=ink)
    d.line([(0, 2), (0, 6)], fill=ink); d.line([(10, 2), (10, 6)], fill=ink)
    for p in [(1, 1), (9, 1), (1, 7), (9, 7), (4, 9), (5, 9), (4, 10)]:
        im.putpixel(p, ink)
    im.putpixel((5, 8), paper); im.putpixel((4, 8), paper)
    for y, row in enumerate(g):
        for x, ch in enumerate(row):
            if ch != '.':
                im.putpixel((1 + x, 1 + y), ink)
    return im, meta('balloon', im, anchor=12, notes='Speech balloon over something worth looking at.')


def travel_bag():
    """A traveller's cloth bag dropped on the road, 14x13: dark wool, a tied neck, a strap. Not solid."""
    im, d = canvas(14, 13)
    d.polygon([(2, 12), (1, 7), (3, 3), (6, 2), (9, 2), (12, 5), (13, 9), (12, 12)], fill=(96, 72, 64))
    d.polygon([(2, 11), (2, 7), (4, 4), (6, 4), (5, 11)], fill=(124, 96, 84))
    d.polygon([(10, 4), (12, 8), (11, 11), (9, 11)], fill=(74, 54, 50))
    d.rectangle([5, 1, 9, 2], fill=(150, 112, 80)); d.point([(7, 0)], fill=(150, 112, 80))
    d.line([(3, 7), (11, 9)], fill=(176, 58, 52))
    im = outline(pad(im, 1, 1, 1, 1), INK)
    return im, meta('travel-bag', im, anchor=im.height - 1, notes="Hassan's dropped bag.")
