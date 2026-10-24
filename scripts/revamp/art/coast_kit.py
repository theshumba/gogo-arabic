"""Pieces for the Coastal Port: the sea painted as a moving object with a foam line where it meets the
sand, a wooden quay deck, a small boat and a ship with a sail (both rock gently), a lighthouse with a
turning light, an anchor, a cargo crane, a hull on stocks for the boatyard, and fishing nets.
Native 16 px, light from the top left, ink outline, no faces.
"""
import math
from exterior_kit import canvas, meta, hnoise, _dim, _lit, _mix, INK, BEAM, BEAM_L, BEAM_D

SEA = (46, 128, 170)
SEA_L = (84, 168, 200)
SEA_D = (32, 96, 140)
FOAM = (236, 246, 250)
HULL = (150, 96, 58)
HULL_L = (190, 132, 82)
HULL_D = (104, 64, 40)
SAIL = (240, 232, 210)
SAIL_S = (206, 194, 168)
WHITE = (244, 240, 232)
RED = (190, 60, 50)


def sea(w_sq, h_sq, frame=0, shore='top', seed=3):
    """A stretch of sea w_sq x h_sq squares. Wave glints drift with frame (0 to 3); foam laps along the
    shore side ('top' means the beach is above the water, 'left' that it is to the west)."""
    W, H = w_sq * 16, h_sq * 16
    im, d = canvas(W, H)
    px = im.load()
    for y in range(H):
        for x in range(W):
            n = hnoise((x + frame * 2) // 5, y // 3, seed)
            c = SEA if n < 0.7 else SEA_D
            depth = y if shore == 'top' else (H - y if shore == 'bottom' else (x if shore == 'left' else 99))
            if depth < 10:
                c = _mix(SEA_L, c, depth / 10)
            px[x, y] = (*c, 255)
    for i in range(W * H // 180):
        x = int(hnoise(i, 1, seed) * W); y = int(hnoise(i, 2, seed) * H)
        x = (x + frame * 3) % W
        if (y + frame) % 4 == 0 or hnoise(i, 3, seed) < 0.5:
            d.line([(x, y), (min(W - 1, x + 3), y)], fill=SEA_L)
            d.point([(min(W - 1, x + 1), y)], fill=FOAM)
    if shore == 'left':
        for y in range(H):
            k = 2 + int(1.5 + 1.5 * math.sin((y + frame * 4) / 6.0))
            for j in range(k):
                px[j, y] = (*FOAM, 255) if j < k - 1 else (*SEA_L, 255)
    if shore in ('top', 'bottom'):
        for x in range(W):
            k = 2 + int(1.5 + 1.5 * math.sin((x + frame * 4) / 6.0))
            for j in range(k):
                y = j if shore == 'top' else H - 1 - j
                px[x, y] = (*FOAM, 255) if j < k - 1 else (*SEA_L, 255)
    return im, meta('sea', im, notes='Sea, frame %d' % frame)


def quay(w_sq, h_sq, seed=2):
    """A plank quay deck w_sq x h_sq squares, planks running across, with posts at its sea edge. Decal."""
    W, H = w_sq * 16, h_sq * 16
    im, d = canvas(W, H)
    d.rectangle([0, 0, W - 1, H - 1], fill=HULL_D)
    for y in range(0, H, 5):
        d.rectangle([0, y, W - 1, y + 3], fill=HULL if (y // 5) % 2 else _lit(HULL, 10))
        d.line([(0, y), (W - 1, y)], fill=HULL_L)
        for x in range(int(hnoise(y, 1, seed) * 20), W, 23):
            d.line([(x, y), (x, y + 3)], fill=HULL_D)
    for x in range(2, W, 16):
        d.rectangle([x, H - 5, x + 3, H - 1], fill=INK); d.rectangle([x + 1, H - 4, x + 2, H - 2], fill=BEAM_D)
    return im, meta('quay', im, notes='Quay deck.')


def small_boat(frame=0, colour=(60, 120, 160)):
    """A small rowing boat seen from above at a slant, 3x2 squares (48x26); it bobs a pixel with frame."""
    im, d = canvas(48, 26)
    oy = 1 if frame % 2 else 0
    d.polygon([(2, 10 + oy), (10, 4 + oy), (40, 4 + oy), (46, 10 + oy), (40, 20 + oy), (10, 20 + oy)], fill=INK)
    d.polygon([(4, 10 + oy), (11, 5 + oy), (39, 5 + oy), (44, 10 + oy), (39, 19 + oy), (11, 19 + oy)], fill=colour)
    d.polygon([(8, 10 + oy), (13, 7 + oy), (37, 7 + oy), (41, 10 + oy), (37, 16 + oy), (13, 16 + oy)], fill=HULL_L)
    for x in (18, 30):
        d.rectangle([x, 7 + oy, x + 2, 16 + oy], fill=HULL_D)
    d.line([(11, 5 + oy), (39, 5 + oy)], fill=_lit(colour, 50))
    d.line([(20, 12 + oy), (30, 22 + oy)], fill=BEAM)                      # an oar trailing
    return im, meta('boat', im, notes='Small boat.')


def ship(frame=0):
    """A trading ship moored side-on, 7x5 squares (112x80): a long hull, one mast with a lateen sail,
    rigging lines. It rocks a pixel with frame."""
    W, H = 112, 80
    im, d = canvas(W, H)
    oy = 1 if frame % 2 else 0
    # hull
    d.polygon([(2, 54 + oy), (12, 72 + oy), (98, 72 + oy), (110, 50 + oy), (96, 54 + oy)], fill=INK)
    d.polygon([(5, 55 + oy), (13, 70 + oy), (97, 70 + oy), (106, 52 + oy), (95, 56 + oy)], fill=HULL)
    d.line([(6, 56 + oy), (95, 57 + oy)], fill=HULL_L); d.line([(8, 61 + oy), (100, 61 + oy)], fill=HULL_D)
    d.line([(12, 66 + oy), (97, 66 + oy)], fill=HULL_D)
    for x in range(20, 92, 14):
        d.ellipse([x, 58 + oy, x + 3, 61 + oy], fill=INK)
    # mast and sail
    d.rectangle([54, 6 + oy, 56, 56 + oy], fill=INK); d.line([(55, 7 + oy), (55, 55 + oy)], fill=BEAM_L)
    d.line([(20, 46 + oy), (92, 6 + oy)], fill=INK, width=2)
    d.polygon([(22, 45 + oy), (90, 8 + oy), (88, 50 + oy)], fill=INK)
    d.polygon([(25, 44 + oy), (88, 10 + oy), (86, 48 + oy)], fill=SAIL)
    d.polygon([(56, 28 + oy), (88, 10 + oy), (86, 48 + oy), (56, 48 + oy)], fill=SAIL_S)
    for k in range(3):
        d.line([(30 + k * 18, 41 - k * 10 + oy), (56 + k * 10, 48 + oy)], fill=SAIL_S)
    d.line([(55, 6 + oy), (8, 54 + oy)], fill=(120, 110, 100)); d.line([(55, 6 + oy), (104, 52 + oy)], fill=(120, 110, 100))
    d.polygon([(55, 2 + oy), (63, 4 + oy), (55, 6 + oy)], fill=RED)
    return im, meta('ship', im, notes='Trading ship.')


def lighthouse(frame=0):
    """A white and red striped lighthouse, 2x5 squares (32x80), its lamp lit brighter on alternate
    frames. Door at (0, 4) is decorative; solid on its base."""
    W, H = 32, 80
    im, d = canvas(W, H)
    d.polygon([(6, 78), (10, 18), (22, 18), (26, 78)], fill=INK)
    for y in range(19, 78):
        t = (y - 18) / 60
        x0, x1 = int(10 - 4 * t) + 1, int(22 + 4 * t) - 1
        c = WHITE if ((y - 18) // 12) % 2 == 0 else RED
        d.line([(x0, y), (x1, y)], fill=c)
        d.point([(x0, y)], fill=_lit(c, 20)); d.point([(x1, y)], fill=_dim(c, 30))
    d.rectangle([7, 12, 25, 18], fill=INK); d.rectangle([9, 13, 23, 17], fill=(255, 230, 140) if frame % 2 else (230, 190, 90))
    d.polygon([(6, 12), (16, 3), (26, 12)], fill=INK); d.polygon([(8, 11), (16, 5), (24, 11)], fill=RED)
    d.rectangle([13, 66, 18, 77], fill=INK); d.rectangle([14, 67, 17, 77], fill=HULL_D)
    if frame % 2:
        d.polygon([(25, 14), (31, 10), (31, 20)], fill=(255, 240, 170))
        d.polygon([(7, 14), (1, 10), (1, 20)], fill=(255, 240, 170))
    return im, meta('lighthouse', im, solid=[(0, 4), (1, 4)], anchor=79, notes='Lighthouse.')


def anchor():
    """A big iron anchor leaning on a post, 16x22, solid 1x1."""
    im, d = canvas(16, 22)
    d.rectangle([7, 2, 9, 18], fill=INK); d.line([(8, 3), (8, 17)], fill=(130, 130, 140))
    d.ellipse([5, 0, 11, 5], fill=INK); d.ellipse([7, 1, 9, 3], fill=(0, 0, 0, 0))
    d.rectangle([3, 6, 13, 7], fill=INK)
    d.arc([1, 10, 15, 22], 20, 160, fill=INK, width=3)
    d.polygon([(0, 15), (3, 13), (3, 18)], fill=INK); d.polygon([(16, 15), (13, 13), (13, 18)], fill=INK)
    return im, meta('anchor', im, solid=[(0, 0)], anchor=21, notes='Anchor.')


def crane(frame=0):
    """A wooden cargo crane with a pulley and a hanging net of goods, 3x5 squares (48x80). Its load
    rises a little on frame 1. Solid at its foot (column 0)."""
    im, d = canvas(48, 80)
    d.rectangle([4, 10, 9, 79], fill=INK); d.rectangle([5, 11, 8, 78], fill=BEAM); d.line([(5, 11), (5, 78)], fill=BEAM_L)
    d.polygon([(6, 12), (44, 6), (44, 10), (8, 18)], fill=INK); d.line([(8, 13), (43, 8)], fill=BEAM_L)
    d.line([(8, 40), (30, 9)], fill=INK, width=2)
    d.ellipse([39, 7, 46, 14], fill=INK); d.ellipse([41, 9, 44, 12], fill=(150, 150, 160))
    lift = 4 if frame % 2 else 0
    d.line([(42, 13), (42, 42 - lift)], fill=(120, 110, 100))
    d.polygon([(34, 42 - lift), (50 - 2, 42 - lift), (46, 56 - lift), (36, 56 - lift)], fill=INK)
    d.polygon([(36, 43 - lift), (46, 43 - lift), (45, 55 - lift), (37, 55 - lift)], fill=(196, 160, 110))
    for x in range(37, 46, 3):
        d.line([(x, 43 - lift), (x, 55 - lift)], fill=(150, 120, 80))
    d.rectangle([0, 74, 14, 79], fill=INK); d.rectangle([1, 75, 13, 78], fill=BEAM_D)
    return im, meta('crane', im, solid=[(0, 4)], anchor=79, notes='Cargo crane.')


def hull_on_stocks(repaired=False):
    """A boat hull propped on wooden stocks for repair, 5x3 squares (80x44). Before repair, a pale new
    plank gap shows on the side; after, the side is whole and freshly tarred."""
    im, d = canvas(80, 44)
    for x in (12, 38, 64):
        d.rectangle([x, 30, x + 4, 43], fill=INK); d.rectangle([x + 1, 31, x + 3, 42], fill=BEAM)
    d.polygon([(2, 10), (12, 32), (68, 32), (78, 8), (66, 14), (14, 14)], fill=INK)
    d.polygon([(5, 11), (13, 30), (67, 30), (75, 10), (65, 15), (15, 15)], fill=HULL_D if repaired else HULL)
    for y in (18, 22, 26):
        d.line([(10, y), (70, y)], fill=_dim(HULL, 30) if not repaired else (60, 44, 34))
    if not repaired:
        d.rectangle([30, 19, 48, 23], fill=(226, 200, 150))
        d.line([(30, 19), (48, 19)], fill=INK); d.line([(30, 23), (48, 23)], fill=INK)
    else:
        d.line([(10, 16), (70, 16)], fill=(120, 90, 60))
    d.line([(15, 15), (65, 15)], fill=HULL_L)
    return im, meta('hull', im, solid=[(0, 2), (1, 2), (2, 2), (3, 2), (4, 2)], anchor=43, notes='Hull on stocks' + (' repaired' if repaired else ''))


def nets():
    """Fishing nets hung to dry on a frame, 3x2 squares (48x30). Poles solid."""
    im, d = canvas(48, 30)
    for x in (2, 44):
        d.rectangle([x, 2, x + 2, 29], fill=INK); d.line([(x + 1, 3), (x + 1, 28)], fill=BEAM_L)
    d.line([(3, 4), (45, 4)], fill=INK)
    for x in range(6, 43, 3):
        d.line([(x, 5), (x + 2, 22 + int(3 * math.sin(x / 5)))], fill=(120, 150, 150))
    for y in range(8, 22, 3):
        d.line([(6, y), (42, y + 1)], fill=(100, 130, 130))
    for x in (12, 24, 36):
        d.ellipse([x, 20, x + 3, 23], fill=(230, 160, 60))
    return im, meta('nets', im, solid=[(0, 1), (2, 1)], anchor=29, notes='Nets drying.')


def arch_rock():
    """A tall sea rock with a hole worn right through it and a ledge sticking out, 2x3 squares (32x48).
    Solid on its two base squares; the hole shows the sea behind it."""
    im, d = canvas(32, 48)
    ROCK, ROCK_L, ROCK_D = (150, 140, 128), (184, 176, 162), (104, 96, 90)
    d.polygon([(4, 47), (2, 30), (6, 12), (12, 2), (22, 3), (28, 14), (30, 32), (28, 47)], fill=INK)
    d.polygon([(5, 46), (4, 30), (8, 13), (13, 4), (21, 5), (26, 15), (28, 32), (27, 46)], fill=ROCK)
    d.polygon([(8, 13), (13, 4), (17, 4), (12, 16), (7, 30)], fill=ROCK_L)
    d.polygon([(24, 16), (27, 32), (26, 46), (21, 46), (24, 30)], fill=ROCK_D)
    d.ellipse([11, 18, 22, 34], fill=INK); d.ellipse([12, 19, 21, 33], fill=SEA_L)
    d.line([(13, 27), (20, 27)], fill=FOAM)
    d.polygon([(26, 20), (31, 22), (31, 24), (26, 25)], fill=INK); d.polygon([(26, 21), (30, 23), (26, 24)], fill=ROCK_L)
    for x, y in ((6, 44), (10, 46), (22, 45)):
        d.point([(x, y)], fill=ROCK_L)
    return im, meta('arch rock', im, solid=[(0, 2), (1, 2)], anchor=47, notes='Rock with a hole through it.')


def marker_pole():
    """A tall wooden sighting pole with a red rag at the top, 16x40, solid 1x1."""
    im, d = canvas(16, 40)
    d.rectangle([6, 3, 9, 39], fill=INK); d.rectangle([7, 4, 8, 38], fill=BEAM); d.line([(7, 4), (7, 38)], fill=BEAM_L)
    d.polygon([(9, 3), (15, 5), (9, 8)], fill=INK); d.polygon([(9, 4), (14, 5), (9, 7)], fill=RED)
    d.rectangle([4, 36, 11, 39], fill=INK)
    return im, meta('pole', im, solid=[(0, 0)], anchor=39, notes='Sighting pole.')


def mooring_post():
    """A short mooring bollard with a rope wound round it, 12x14."""
    im, d = canvas(12, 14)
    d.rectangle([2, 2, 9, 13], fill=INK); d.rectangle([3, 3, 8, 12], fill=(96, 92, 90)); d.line([(3, 3), (8, 3)], fill=(150, 146, 140))
    for y in (6, 8):
        d.line([(2, y), (9, y + 1)], fill=(206, 176, 120))
    return im, meta('mooring post', im, solid=[(0, 0)], anchor=13, notes='Mooring post.')


def gull(frame=0):
    """A gull standing on the sand, 12x10: white body, grey back, yellow beak; it dips its head on frame 1."""
    im, d = canvas(12, 10)
    GREY, WH = (150, 158, 170), (244, 246, 248)
    d.ellipse([2, 3, 10, 8], fill=INK); d.ellipse([3, 4, 9, 7], fill=WH)
    d.polygon([(4, 4), (10, 4), (11, 6), (6, 6)], fill=GREY)
    hy = 2 if frame % 2 == 0 else 4
    d.rectangle([1, hy, 4, hy + 2], fill=INK); d.rectangle([2, hy + 1, 3, hy + 1], fill=WH)
    d.point([(0, hy + 1)], fill=(236, 186, 60))
    d.line([(5, 8), (5, 9)], fill=(220, 150, 60)); d.line([(8, 8), (8, 9)], fill=(220, 150, 60))
    return im, meta('gull', im, solid=[(0, 0)], anchor=9, notes='Gull.')
