"""Pieces for the Caravan Road: a Bedouin goat-hair tent, a horse, a compass rose set in the ground,
Rashid's route board, rope coils, the ruined fort's arch and broken walls, and dune ridges painted on
the ground. Native 16 px, light from the top left, ink outline, no faces.
"""
import math
from exterior_kit import canvas, outline, pad, meta, hnoise, _dim, _lit, _mix, INK, BEAM, BEAM_L, BEAM_D

TENT = (58, 46, 44)
TENT_L = (92, 76, 70)
TENT_S = (40, 32, 32)
FORT = (204, 164, 120)
FORT_L = (228, 192, 148)
FORT_D = (160, 120, 86)


def tent(w_sq=5, open_col=2):
    """A Bedouin tent of black goat hair, w_sq x 3 squares: a long sagging roof on poles with ropes
    pegged out at the sides, a striped woven wall at the back, and an open front at open_col."""
    W, H = w_sq * 16, 48
    im, d = canvas(W, H)
    # ropes and pegs
    for x0, x1 in ((0, 8), (W - 1, W - 9)):
        d.line([(x1, 10), (x0, 40)], fill=(170, 150, 120)); d.rectangle([x0 - 1 if x0 else 0, 39, (x0 + 1) if x0 else 2, 42], fill=BEAM)
    # back wall (striped weave) visible under the roof
    d.rectangle([5, 18, W - 6, 44], fill=INK)
    for y in range(19, 44):
        c = (150, 54, 46) if (y // 3) % 3 == 0 else (230, 214, 186) if (y // 3) % 3 == 1 else (60, 50, 48)
        d.line([(6, y), (W - 7, y)], fill=c)
    # roof with sags between poles
    poles = [8, W // 2, W - 9]
    for x in range(3, W - 3):
        sag = min(abs(x - p) for p in poles)
        top = 6 + int(sag * 0.18)
        bot = 22 + int(sag * 0.12)
        for y in range(top, bot):
            c = TENT if y > top + 2 else TENT_L
            if hnoise(x, y, 5) < 0.06:
                c = TENT_S
            d.point([(x, y)], fill=c)
        d.point([(x, top - 1)], fill=INK); d.point([(x, bot)], fill=INK)
    for p_ in poles:
        d.rectangle([p_ - 1, 4, p_ + 1, 8], fill=BEAM_L)
    # the open front
    ox = open_col * 16
    d.rectangle([ox + 1, 24, ox + 15, 44], fill=(28, 22, 24))
    d.rectangle([ox + 2, 38, ox + 14, 44], fill=(150, 54, 46))                  # a rug inside
    for x in (ox + 1, ox + 15):
        d.line([(x, 22), (x, 44)], fill=BEAM)
    solid = [(x, y) for x in range(w_sq) for y in (1, 2) if (x, y) != (open_col, 2)]
    return im, meta('tent', im, solid=solid, anchor=46, door=(open_col, 2), notes='Goat-hair tent, open at (%d, 2).' % open_col)


def horse(frame=0):
    """A horse standing, 28x26, facing left, chestnut with a dark mane and tail. No face."""
    im, d = canvas(28, 26)
    body, light, dark, mane = (150, 86, 50), (182, 116, 72), (110, 60, 36), (52, 36, 30)
    d.ellipse([8, 8, 25, 18], fill=INK); d.ellipse([9, 9, 24, 17], fill=body); d.line([(11, 9), (21, 9)], fill=light)
    for x in (10, 13, 20, 23):
        yy = 25 - (1 if frame and x in (13, 23) else 0)
        d.line([(x, 16), (x, yy)], fill=INK); d.line([(x + 1, 16), (x + 1, yy - 1)], fill=dark)
    d.polygon([(10, 11), (6, 3), (3, 3), (2, 7), (5, 9), (7, 14)], fill=INK)
    d.polygon([(10, 11), (6, 4), (4, 4), (3, 7), (6, 9), (8, 13)], fill=body)
    d.line([(7, 4), (10, 10)], fill=mane); d.line([(8, 4), (11, 9)], fill=mane)
    d.point([(5, 2)], fill=INK)
    d.line([(25, 11), (27, 18)], fill=mane); d.line([(26, 11), (27, 16)], fill=mane)
    return im, meta('horse', im, solid=[(0, 0), (1, 0)], anchor=26, notes='Horse, 2 frames, no face.')


def compass_rose(size=48):
    """A compass rose laid in coloured stone in the ground, size x size: a ring, four long points for
    north, south, east and west (north in red), four short points between. Flat, walk on it."""
    im, d = canvas(size, size)
    c = size // 2
    d.ellipse([1, 1, size - 2, size - 2], fill=(150, 120, 96)); d.ellipse([4, 4, size - 5, size - 5], fill=(214, 190, 150))
    for a, ln, col in ((0, c - 3, (196, 58, 50)), (90, c - 3, (60, 54, 60)), (180, c - 3, (60, 54, 60)), (270, c - 3, (60, 54, 60)),
                       (45, c // 2, (120, 100, 84)), (135, c // 2, (120, 100, 84)), (225, c // 2, (120, 100, 84)), (315, c // 2, (120, 100, 84))):
        r = math.radians(a - 90)
        tip = (c + math.cos(r) * ln, c + math.sin(r) * ln)
        side = math.radians(a)
        w = 4 if ln > c // 2 else 3
        d.polygon([tip, (c + math.cos(side) * w, c + math.sin(side) * w), (c - math.cos(side) * w, c - math.sin(side) * w)], fill=col)
    d.ellipse([c - 3, c - 3, c + 3, c + 3], fill=(214, 170, 60))
    return im, meta('compass', im, anchor=size, notes='Compass rose in the ground.')


def route_board():
    """Rashid's route board on two legs, 28x26: a plank board with a pinned map of four arrows."""
    im, d = canvas(28, 26)
    for x in (4, 22):
        d.rectangle([x, 12, x + 2, 25], fill=INK); d.line([(x + 1, 13), (x + 1, 24)], fill=BEAM_L)
    d.rectangle([1, 1, 26, 15], fill=INK); d.rectangle([2, 2, 25, 14], fill=BEAM); d.line([(2, 2), (25, 2)], fill=BEAM_L)
    d.rectangle([5, 4, 22, 13], fill=(232, 216, 180))
    d.line([(13, 5), (13, 12)], fill=(150, 104, 64)); d.line([(7, 8), (20, 8)], fill=(150, 104, 64))
    d.polygon([(13, 4), (11, 6), (15, 6)], fill=(196, 58, 50))
    return im, meta('route-board', im, solid=[(0, 0), (1, 0)], anchor=25, notes='Route board.')


def rope_coil():
    """A coil of rope, 12x8."""
    im, d = canvas(12, 8)
    for k, r in enumerate((5, 3)):
        d.ellipse([6 - r - 1, 4 - r // 1.6, 6 + r, 4 + r // 1.6], outline=(196, 160, 104) if k == 0 else (170, 136, 86))
    d.line([(10, 5), (12, 7)], fill=(196, 160, 104))
    return im, meta('rope', im, anchor=8, notes='Coil of rope.')


def fort_wall(w_sq=4, h_px=34, broken=True, seed=1):
    """A ruined stretch of the old fort's mud-brick wall, w_sq squares wide: a thick wall with a lit
    top, brick courses, and a broken, uneven top edge."""
    W = w_sq * 16
    im, d = canvas(W, h_px)
    for x in range(W):
        top = 3 + (int(hnoise(x // 4, 1, seed) * 10) if broken else 0)
        for y in range(top, h_px - 1):
            c = FORT if y > top + 3 else FORT_L
            if ((y + (x // 8) * 3) % 6 == 0) and y > top + 3:
                c = FORT_D
            if hnoise(x, y, seed) < 0.05:
                c = _dim(c, 20)
            d.point([(x, y)], fill=c)
        d.point([(x, top - 1)], fill=INK); d.point([(x, h_px - 1)], fill=INK)
    d.line([(0, 0), (0, h_px - 1)], fill=INK); d.line([(W - 1, 0), (W - 1, h_px - 1)], fill=INK)
    return im, meta('fort-wall', im, solid=[(x, (h_px - 1) // 16) for x in range(w_sq)], anchor=h_px - 1, notes='Ruined fort wall.')


def fort_arch():
    """The fort's surviving gate arch, 3x4 squares (48x64): two thick piers and a round arch over a
    dark way down to the cellar. Walk in through the middle."""
    W, H = 48, 64
    im, d = canvas(W, H)
    d.rectangle([0, 6, W - 1, H - 1], fill=INK)
    d.rectangle([1, 7, W - 2, H - 2], fill=FORT)
    d.rectangle([1, 7, W - 2, 10], fill=FORT_L)
    for y in range(14, H - 2, 6):
        d.line([(1, y), (W - 2, y)], fill=FORT_D)
    d.rectangle([14, 30, 33, H - 2], fill=(26, 20, 22)); d.ellipse([14, 20, 33, 40], fill=(26, 20, 22))
    d.arc([12, 18, 35, 42], 180, 360, fill=FORT_L)
    for x in range(1, W - 1, 6):
        d.rectangle([x, 2, x + 3, 7], fill=INK); d.rectangle([x + 1, 3, x + 2, 6], fill=FORT_L)
    solid = [(0, 2), (0, 3), (2, 2), (2, 3)]
    return im, meta('fort-arch', im, solid=solid, anchor=H - 2, door=(1, 3), notes='Fort arch, way down at (1, 3).')


def paint_dune(ground, x0, y0, w_px, h_px, seed=1):
    """A dune ridge painted on the ground: a lit windward slope rising to a crest, a shaded lee slope."""
    px = ground.load()
    for x in range(w_px):
        crest = int(h_px * (0.35 + 0.15 * math.sin(x / (w_px / 3.1) + seed)))
        for y in range(h_px):
            gx, gy = x0 + x, y0 + y
            if not (0 <= gx < ground.width and 0 <= gy < ground.height):
                continue
            edge = abs(x - w_px / 2) / (w_px / 2)
            if y < crest * (0.4 + 0.6 * edge):
                continue
            r, g, b, a = px[gx, gy]
            k = 18 if y < crest + 2 else -14
            if abs(y - crest) < 1:
                k = 30
            px[gx, gy] = (max(0, min(255, r + k)), max(0, min(255, g + k)), max(0, min(255, b + k)), a)
