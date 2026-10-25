"""Pieces for the Coastal Port: the sea painted as a moving object with a foam line where it meets the
sand, a wooden quay deck, a small boat and a ship with a sail (both rock gently), a lighthouse with a
turning light, an anchor, a cargo crane, a hull on stocks for the boatyard, and fishing nets.
The second half (from SEA PAINTER on) is the redesigned port: a sea painted into the ground with depth
bands from the shore, wet sand and a tide line, plus a moving layer of lapping foam, incoming wave lines
and twinkling crests; stone quays and plank piers built from any set of squares; dhows and a big ship;
Kenmi's rowing boat, barrels and water rocks with their water recoloured to this sea; and the small
work of a harbour (fish baskets, drying racks, nets, buoys, a sail drying, a tar pot, boat ribs, a
treadwheel crane, cargo stacks, a hand cart, a gangway, cats and gulls in flight).
Native 16 px, light from the top left, ink outline, no faces.
"""
import math
from pathlib import Path
import numpy as np
from PIL import Image
from exterior_kit import canvas, meta, hnoise, _dim, _lit, _mix, INK, BEAM, BEAM_L, BEAM_D, outline, pad, value_noise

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


# ================================================================== SEA PAINTER (the redesigned port)
ROOT = Path(__file__).resolve().parents[3]
KENMI = ROOT / 'public/assets/kenmi'
WATER_DEEP2 = (40, 120, 174)
WATER_SEA = (44, 128, 180)
WATER_MID = (62, 154, 198)
WATER_SH = (100, 192, 208)
WATER_CREST = (156, 218, 230)
WET_SAND = (182, 140, 104)
WET_SAND_D = (166, 124, 92)
_BAYER4 = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16.0


def _bayer(h, w):
    return np.tile(_BAYER4, (h // 4 + 1, w // 4 + 1))[:h, :w]


def paint_sea(ground, sea, walls, seed=1):
    """Paint the still body of the sea into the ground image. sea: bool mask (h, w) of sea pixels; walls:
    bool mask of quay walls the sea laps against (painted over later). Depth bands run out from the
    shore (turquoise shallows, a middle blue, deep blue patches), a one pixel foam edge, then on the
    land side a band of wet sand with a dithered edge and a tide line of weed and shells."""
    from scipy import ndimage
    h, w = sea.shape
    land = ~sea | walls
    dist = ndimage.distance_transform_edt(~land)
    n1, n2 = value_noise(w, h, 11, seed), value_noise(w, h, 4, seed + 3)
    big = value_noise(w, h, 40, seed + 7)
    dd = dist + (n1 - 0.5) * 7
    thr = _bayer(h, w)
    col = np.zeros((h, w, 3), dtype=np.uint8)
    col[:] = WATER_SEA
    mid = dd < 24 + (thr - 0.5) * 6
    col[mid] = WATER_MID
    sh = dd < 10 + (thr - 0.5) * 5
    col[sh] = WATER_SH
    deep = (dd > 48) & (big > 0.7 + (thr - 0.5) * 0.04)
    col[deep] = WATER_DEEP2
    speck = (n2 > 0.86) & ~sh
    col[speck] = _lit(WATER_SEA, 10)
    col[(dist <= 1.0)] = FOAM
    col[(dist > 1.0) & (dist <= 2.2) & (thr < 0.5)] = WATER_CREST
    arr = np.array(ground)
    m = sea & ~walls
    arr[m, :3] = col[m]
    arr[m, 3] = 255
    # the land side: wet sand and the tide line
    dl = ndimage.distance_transform_edt(~sea)
    landpx = ~sea & ~walls
    nl = value_noise(w, h, 6, seed + 11)
    edge = 6 + nl * 4
    wet = landpx & (dl < edge + (thr - 0.5) * 2.5)
    base = arr[..., :3].astype(int)
    tint = np.array(WET_SAND)
    arr[wet, :3] = (base[wet] * 0.35 + tint * 0.65).astype(np.uint8)
    darker = landpx & (dl < 2.5)
    arr[darker, :3] = (base[darker] * 0.25 + np.array(WET_SAND_D) * 0.75).astype(np.uint8)
    rng = np.random.RandomState(seed + 21)
    tide = landpx & (dl > edge + 1.5) & (dl < edge + 3.5)
    ys, xs = np.nonzero(tide)
    for i in rng.choice(len(ys), size=min(len(ys), len(ys) // 26), replace=False) if len(ys) else []:
        y, x = ys[i], xs[i]
        c = [(98, 108, 62), (120, 128, 70), (244, 236, 220), (232, 186, 172)][rng.randint(4)]
        arr[y, x, :3] = c
        if c[0] < 130 and x + 1 < w and landpx[y, x + 1]:
            arr[y, x + 1, :3] = _dim(c, 14)
    ground.paste(Image.fromarray(arr, 'RGBA'))
    return dist


def sea_motion(sea, walls, frame, seed=1, dist=None):
    """One frame (0 to 3) of the moving layer drawn over the painted sea: foam that laps in and out along
    the shore, a wave line rolling in to meet it, and crests that twinkle in turn out on open water.
    Everything else is transparent. Returns an RGBA image the size of the mask."""
    from scipy import ndimage
    h, w = sea.shape
    if dist is None:
        dist = ndimage.distance_transform_edt(~(~sea | walls))
    m = sea & ~walls
    ys, xs = np.mgrid[0:h, 0:w]
    out = np.zeros((h, w, 4), dtype=np.uint8)
    phase = (xs * 0.8 + ys * 1.25) / 7.0 + frame * math.pi / 2
    fw = 1.4 + 1.2 * (1 + np.sin(phase))
    soft = m & (dist > fw) & (dist <= fw + 1.3)
    out[soft] = (*WATER_CREST, 255)
    foam = m & (dist <= fw)
    out[foam] = (*FOAM, 255)
    nline = value_noise(w, h, 5, seed + 4)
    wd = 10.5 - frame * 2.7
    line = m & (np.abs(dist - wd) < 0.55) & (nline > 0.3)
    out[line] = (*WATER_CREST, 255)
    rng = np.random.RandomState(seed + 9)
    lens = (0, 2, 4, 2)
    for gy in range(3, h, 13):
        for gx in range(rng.randint(0, 16), w, 23):
            x, y = gx + rng.randint(-3, 4), gy + rng.randint(-2, 3)
            p = rng.randint(0, 4)
            L = lens[(frame + p) % 4]
            if not L or y < 0 or y >= h or x < 0 or x + L >= w or dist[y, x] < 16 or not m[y, x:x + L + 1].all():
                continue
            out[y, x:x + L] = (*WATER_CREST, 255)
            if L >= 4:
                out[y, x + 1:x + 3] = (*FOAM, 255)
                if y + 1 < h:
                    out[y + 1, x + 1:x + 3] = (*_dim(WATER_SEA, 10), 255)
    out[~m] = 0
    return Image.fromarray(out, 'RGBA')


def recolour_water(im):
    """Kenmi's bright water (around its boat, rocks and logs) in this sea's blues."""
    im = im.convert('RGBA')
    a = np.array(im)
    table = {(0, 109, 168): (32, 100, 152), (0, 149, 233): WATER_SEA, (0, 165, 215): WATER_MID, (0, 164, 237): WATER_MID,
             (0, 178, 241): WATER_MID, (0, 205, 249): WATER_CREST, (45, 171, 211): WATER_CREST, (25, 147, 182): WATER_MID,
             (12, 241, 255): FOAM, (0, 163, 168): WATER_SH}
    for src, dst in table.items():
        hit = (a[..., 0] == src[0]) & (a[..., 1] == src[1]) & (a[..., 2] == src[2])
        a[hit, :3] = dst
    return Image.fromarray(a, 'RGBA')


def kenmi_frames(path, fw, fh, n=None, row=0):
    sheet = Image.open(KENMI / path).convert('RGBA')
    n = n or sheet.width // fw
    return [sheet.crop((i * fw, row * fh, (i + 1) * fw, (row + 1) * fh)) for i in range(n)]


# ------------------------------------------------------------------ quays and piers from squares
STONE_Q = [(216, 200, 172), (210, 194, 166), (222, 206, 178), (206, 190, 162)]
STONE_Q_JOINT = (182, 164, 138)
STONE_Q_LIT = (240, 228, 204)
STONE_FACE = [(166, 148, 124), (152, 134, 112)]
PLANK = [(168, 104, 70), (156, 94, 62), (178, 114, 78)]
PLANK_GAP = (96, 56, 44)
PLANK_LIT = (204, 142, 96)
POST = (122, 74, 52)
POST_L = (176, 116, 78)


def surface(squares, kind='stone', seed=1, face=8, across='h', wet=None):
    """A quay (kind 'stone': sun-bleached limestone blocks with a kerb) or a pier ('planks': timber
    planks, `across` 'h' for planks lying across a north-south pier, 'v' for an east-west one) over any
    set of squares. Edges that face something else get a kerb or a beam; south edges get a face
    `face` px tall hanging into the square below (stone courses with a wet weedy foot, or a beam on
    posts). Returns (image, (x0, y0)): paint it at square (x0, y0)."""
    sqs = set(squares)
    xs, ys = [x for x, _ in sqs], [y for _, y in sqs]
    x0, y0, x1, y1 = min(xs), min(ys), max(xs), max(ys)
    W, H = (x1 - x0 + 1) * 16, (y1 - y0 + 1) * 16 + face
    im, d = canvas(W, H)
    px = im.load()
    for sx, sy in sqs:
        ox, oy = (sx - x0) * 16, (sy - y0) * 16
        for y in range(16):
            for x in range(16):
                gx, gy = sx * 16 + x, sy * 16 + y
                if kind == 'stone':
                    course = gy // 8
                    jx = (gx + (8 if course % 2 else 0)) % 16
                    blk = (gx + (8 if course % 2 else 0)) // 16
                    c = STONE_Q[int(hnoise(blk, course, seed) * 4) % 4]
                    if gy % 8 == 0 or jx == 0:
                        c = STONE_Q_JOINT
                    elif gy % 8 == 1 or jx == 1:
                        c = _lit(c, 10)
                    elif gy % 8 == 7:
                        c = _dim(c, 10)
                    if hnoise(gx, gy, seed + 3) < 0.05:
                        c = _dim(c, 12)
                else:
                    if across == 'h':
                        k, along, j = gy // 5, gx, gy % 5
                    else:
                        k, along, j = gx // 5, gy, gx % 5
                    c = PLANK[int(hnoise(k, 1, seed) * 3) % 3]
                    if j == 4:
                        c = PLANK_GAP
                    elif j == 0:
                        c = PLANK_LIT
                    if (along + k * 7) % 29 == 0 and j != 4:
                        c = PLANK_GAP
                    if (along + k * 7) % 29 in (3, 25) and j == 2:
                        c = (70, 50, 44)
                    if hnoise(gx, gy, seed + 5) < 0.04 and j != 4:
                        c = _dim(c, 14)
                px[ox + x, oy + y] = (*c, 255)
        open_ = {k: (sx + dx, sy + dy) not in sqs for k, (dx, dy) in {'n': (0, -1), 's': (0, 1), 'w': (-1, 0), 'e': (1, 0)}.items()}
        if kind == 'stone':
            kerb = (232, 216, 188)
            if open_['n']:
                d.rectangle([ox, oy, ox + 15, oy + 3], fill=kerb); d.line([(ox, oy), (ox + 15, oy)], fill=INK)
                d.line([(ox, oy + 1), (ox + 15, oy + 1)], fill=STONE_Q_LIT); d.line([(ox, oy + 4), (ox + 15, oy + 4)], fill=STONE_Q_JOINT)
            if open_['s']:
                d.rectangle([ox, oy + 12, ox + 15, oy + 15], fill=kerb); d.line([(ox, oy + 12), (ox + 15, oy + 12)], fill=STONE_Q_LIT)
                d.line([(ox, oy + 11), (ox + 15, oy + 11)], fill=STONE_Q_JOINT)
            if open_['w']:
                d.rectangle([ox, oy, ox + 3, oy + 15], fill=kerb); d.line([(ox, oy), (ox, oy + 15)], fill=INK)
                d.line([(ox + 1, oy), (ox + 1, oy + 15)], fill=STONE_Q_LIT); d.line([(ox + 4, oy), (ox + 4, oy + 15)], fill=STONE_Q_JOINT)
            if open_['e']:
                d.rectangle([ox + 12, oy, ox + 15, oy + 15], fill=_dim(kerb, 14)); d.line([(ox + 15, oy), (ox + 15, oy + 15)], fill=INK)
                d.line([(ox + 11, oy), (ox + 11, oy + 15)], fill=STONE_Q_JOINT)
            for k in range(4, 16, 8):
                if open_['n']:
                    d.point([(ox + k, oy + 2)], fill=STONE_Q_JOINT)
                if open_['s']:
                    d.point([(ox + k, oy + 13)], fill=STONE_Q_JOINT)
        else:
            if open_['w']:
                d.rectangle([ox, oy, ox + 1, oy + 15], fill=POST); d.line([(ox, oy), (ox, oy + 15)], fill=INK)
            if open_['e']:
                d.rectangle([ox + 14, oy, ox + 15, oy + 15], fill=_dim(POST, 16)); d.line([(ox + 15, oy), (ox + 15, oy + 15)], fill=INK)
            if open_['n']:
                d.line([(ox, oy), (ox + 15, oy)], fill=INK); d.line([(ox, oy + 1), (ox + 15, oy + 1)], fill=PLANK_LIT)
        if open_['s']:
            fy = oy + 16
            if kind == 'stone':
                for y in range(face):
                    for x in range(16):
                        gx = sx * 16 + x
                        course = y // 4
                        c = STONE_FACE[course % 2]
                        if (gx + course * 8) % 16 == 0 or y % 4 == 0:
                            c = _dim(c, 22)
                        over_sea = wet is None or (sx, sy + 1) in wet
                        if over_sea and y >= face - 3:
                            c = (98, 104, 96) if y < face - 1 else (70, 82, 78)
                        if over_sea and y == face - 3 and hnoise(gx, 7, seed) < 0.6:
                            c = (92, 124, 82)
                        if not over_sea and y == face - 1:
                            c = (120, 100, 80)
                        px[ox + x, fy + y] = (*c, 255)
                d.line([(ox, fy), (ox + 15, fy)], fill=INK)
            else:
                d.rectangle([ox, fy, ox + 15, fy + 3], fill=POST); d.line([(ox, fy), (ox + 15, fy)], fill=INK)
                d.line([(ox, fy + 1), (ox + 15, fy + 1)], fill=POST_L); d.line([(ox, fy + 3), (ox + 15, fy + 3)], fill=(80, 48, 36))
                for k in (2, 10):
                    if (sx * 16 + k) % 16 in (2, 10):
                        d.rectangle([ox + k, fy + 4, ox + k + 3, fy + face - 1], fill=INK)
                        d.rectangle([ox + k + 1, fy + 4, ox + k + 2, fy + face - 2], fill=(70, 46, 38))
    # corner posts on piers, Kenmi style: round caps where two open edges meet and every third square
    if kind == 'planks':
        for sx, sy in sqs:
            ox, oy = (sx - x0) * 16, (sy - y0) * 16
            ow, oe = (sx - 1, sy) not in sqs, (sx + 1, sy) not in sqs
            for side, isopen in (('w', ow), ('e', oe)):
                if isopen and (sy % 3 == 0 or (sx, sy + 1) not in sqs or (sx, sy - 1) not in sqs):
                    cx = ox + (2 if side == 'w' else 13)
                    cy = oy + (11 if (sx, sy + 1) not in sqs else 7)
                    d.ellipse([cx - 2, cy - 2, cx + 2, cy + 3], fill=INK)
                    d.ellipse([cx - 1, cy - 1, cx + 1, cy + 2], fill=POST)
                    d.point([(cx - 1, cy - 1)], fill=POST_L)
    return im, (x0, y0)


# ------------------------------------------------------------------ boats
def rowboat(frame=0):
    """Kenmi's rowing boat with its mooring hook, rocking on the water (4 frames, 48x48), water recoloured.
    Its hull sits over squares (0..2, 1); nothing solid of its own (it floats on solid sea)."""
    fr = kenmi_frames('base/outdoor-decoration/outdoor-decor-animations/other-animations/boat-anim.png', 48, 48)
    im = recolour_water(fr[frame % len(fr)])
    return im, meta('rowboat', im, anchor=40, notes='Kenmi rowing boat, 4 frames.')


def dhow(frame=0, hull=(150, 96, 58), band=(60, 120, 160), sail='furled'):
    """A dhow moored side-on, 6x4 squares (96x64): a long hull with a raked prow on the left and a
    raised stern with a little cabin on the right, a coloured band, one mast with the lateen yard
    lowered and its sail furled along it (or set), rigging and a pennant. It rocks a pixel with frame
    and a ripple runs along its waterline."""
    W, H = 96, 64
    im, d = canvas(W, H)
    oy = 1 if frame % 2 else 0
    hl, hd = _lit(hull, 36), _dim(hull, 44)
    top, wl = 40 + oy, 56 + oy
    # hull: prow sweeps up on the left, square stern on the right
    d.polygon([(2, top - 6), (10, top), (84, top), (92, top - 8), (93, top + 2), (86, wl), (16, wl)], fill=INK)
    d.polygon([(4, top - 5), (11, top + 1), (84, top + 1), (91, top - 6), (91, top + 2), (85, wl - 1), (17, wl - 1)], fill=hull)
    d.line([(5, top - 4), (11, top + 2)], fill=hl); d.line([(11, top + 1), (84, top + 1)], fill=hl)
    d.line([(10, top + 5), (88, top + 5)], fill=band); d.line([(11, top + 6), (88, top + 6)], fill=_dim(band, 30))
    for y in (top + 9, top + 12):
        d.line([(14 + (y - top) // 2, y), (87 - (y - top) // 3, y)], fill=hd)
    d.line([(17, wl - 1), (85, wl - 1)], fill=hd)
    # stern cabin
    d.rectangle([70, top - 12, 88, top], fill=INK); d.rectangle([71, top - 11, 87, top], fill=(196, 150, 100))
    d.rectangle([71, top - 11, 87, top - 9], fill=(226, 186, 130)); d.rectangle([75, top - 7, 79, top - 2], fill=(60, 40, 36))
    d.rectangle([82, top - 7, 85, top - 3], fill=(60, 40, 36))
    # mast, yard and sail
    mx = 44
    sway = 1 if frame % 2 else 0
    d.line([(mx, top), (mx + sway, 6 + oy)], fill=INK, width=3); d.line([(mx, top - 1), (mx + sway, 7 + oy)], fill=BEAM_L)
    if sail == 'furled':
        d.line([(12, top - 10), (78 + sway, 4 + oy)], fill=INK, width=4)
        d.line([(13, top - 11), (77 + sway, 4 + oy)], fill=SAIL, width=2)
        for k in range(16, 76, 9):
            t = (k - 12) / 66
            yy = int(top - 10 + (4 + oy - (top - 10)) * t)
            d.line([(k, yy - 1), (k + 1, yy + 2)], fill=SAIL_S)
    else:
        d.line([(12, top - 10), (78 + sway, 4 + oy)], fill=INK, width=2)
        d.polygon([(15, top - 11), (76 + sway, 6 + oy), (70 + sway, top - 4)], fill=INK)
        d.polygon([(18, top - 11), (74 + sway, 8 + oy), (68 + sway, top - 5)], fill=SAIL)
        d.polygon([(mx + 2, 22 + oy), (74 + sway, 8 + oy), (68 + sway, top - 5), (mx + 2, top - 6)], fill=SAIL_S)
    rig = (120, 104, 92)
    d.line([(mx + sway, 7 + oy), (6, top - 5)], fill=rig); d.line([(mx + sway, 7 + oy), (88, top - 9)], fill=rig)
    d.polygon([(mx + sway, 3 + oy), (mx + 9 + sway, 5 + oy + (frame % 2)), (mx + sway, 7 + oy)], fill=RED)
    # waterline ripple
    for x in range(14, 90, 6):
        xx = x + (frame % 2) * 3
        d.line([(xx, wl + 2), (xx + 3, wl + 2)], fill=FOAM if (x // 6) % 2 else WATER_CREST)
    d.line([(16, wl + 1), (86, wl + 1)], fill=(32, 100, 152))
    return im, meta('dhow', im, anchor=wl + 2, notes='Dhow, 2 frames, moored side-on.')


def big_ship(frame=0):
    """Captain Safiya's ship, 10x7 squares (160x112): a deep hull with a high stern castle and its
    windows, two masts with furled yards, shrouds, a long pennant that flies with frame, and a ripple
    along the waterline. It rocks a pixel."""
    W, H = 160, 112
    im, d = canvas(W, H)
    oy = 1 if frame % 2 else 0
    hull, hl, hd = (128, 80, 50), (170, 114, 72), (86, 52, 36)
    top, wl = 70 + oy, 98 + oy
    d.polygon([(2, top - 8), (14, top), (126, top), (126, top - 16), (156, top - 18), (154, top + 6), (142, wl), (22, wl)], fill=INK)
    d.polygon([(4, top - 7), (15, top + 1), (127, top + 1), (127, top - 15), (154, top - 17), (152, top + 6), (141, wl - 1), (23, wl - 1)], fill=hull)
    d.line([(15, top + 1), (127, top + 1)], fill=hl); d.line([(127, top - 15), (154, top - 17)], fill=hl)
    d.line([(6, top - 6), (15, top + 2)], fill=hl)
    for y, c in ((top + 6, (220, 196, 140)), (top + 7, (190, 160, 110))):
        d.line([(14, y), (151, y - 2)], fill=c)
    for y in (top + 12, top + 17, top + 22):
        d.line([(18 + (y - top) // 3, y), (148 - (y - top) // 2, y - 1)], fill=hd)
    for x in range(30, 120, 14):
        d.rectangle([x, top + 9, x + 4, top + 12], fill=INK); d.point([(x + 1, top + 10)], fill=(232, 196, 120))
    # stern castle
    d.rectangle([128, top - 30, 152, top - 16], fill=INK); d.rectangle([129, top - 29, 151, top - 16], fill=(204, 160, 108))
    d.rectangle([129, top - 29, 151, top - 27], fill=(232, 196, 140))
    for x in (132, 139, 146):
        d.rectangle([x, top - 24, x + 3, top - 19], fill=(60, 40, 36)); d.point([(x, top - 24)], fill=(232, 196, 120))
    d.line([(128, top - 31), (152, top - 31)], fill=INK)
    for x in range(129, 152, 3):
        d.line([(x, top - 33), (x, top - 31)], fill=INK)
    d.line([(128, top - 33), (152, top - 33)], fill=BEAM_L)
    # masts and furled yards
    for mx, mtop, ylen in ((52, 8, 34), (98, 16, 30)):
        sway = 1 if frame % 2 else 0
        d.line([(mx, top), (mx + sway, mtop + oy)], fill=INK, width=4); d.line([(mx - 1, top - 1), (mx - 1 + sway, mtop + 1 + oy)], fill=BEAM_L)
        for k, yy in enumerate((mtop + 12, mtop + 30)):
            ln = ylen - k * 6
            d.line([(mx - ln + sway, yy + oy), (mx + ln + sway, yy + oy)], fill=INK, width=5)
            d.line([(mx - ln + 1 + sway, yy - 1 + oy), (mx + ln - 1 + sway, yy - 1 + oy)], fill=SAIL, width=2)
            for x in range(mx - ln + 4, mx + ln - 2, 7):
                d.point([(x + sway, yy + oy)], fill=SAIL_S)
        rig = (110, 96, 86)
        for dx in (-26, -14, 14, 26):
            d.line([(mx + sway, mtop + 4 + oy), (mx + dx, top + 1)], fill=rig)
        d.rectangle([mx - 3 + sway, mtop - 2 + oy, mx + 3 + sway, mtop + 1 + oy], fill=INK)
    # pennant from the main mast
    f = frame % 2
    d.polygon([(53, 4 + oy), (78, 6 + oy + f * 2), (66, 8 + oy + f), (53, 9 + oy)], fill=INK)
    d.polygon([(54, 5 + oy), (74, 6 + oy + f * 2), (54, 8 + oy)], fill=(60, 130, 90))
    d.line([(54, 5 + oy), (70, 6 + oy + f * 2)], fill=(110, 180, 120))
    d.line([(2, top - 8), (52, 8 + oy)], fill=(110, 96, 86))
    for x in range(22, 144, 6):
        xx = x + f * 3
        d.line([(xx, wl + 2), (xx + 3, wl + 2)], fill=FOAM if (x // 6) % 2 else WATER_CREST)
    d.line([(22, wl + 1), (142, wl + 1)], fill=(32, 100, 152))
    return im, meta('big ship', im, anchor=wl + 2, notes="Captain Safiya's ship, 2 frames.")


# ------------------------------------------------------------------ harbour props
def barrel(variant=0):
    """One of Kenmi's barrels, 16x24 with its own small shadow (0 lidded, 1 water, 2 open, 3 greens,
    4 red fruit). Solid 1x1."""
    col = {0: 4, 1: 1, 2: 3, 3: 2, 4: 0}[variant % 5]
    im = Image.open(KENMI / 'base/outdoor-decoration/barrels.png').convert('RGBA').crop((col * 16, 8, col * 16 + 16, 32))
    im = recolour_water(im) if variant == 1 else im
    return im, meta('barrel', im, solid=[(0, 0)], anchor=22, notes='Kenmi barrel.')


def flower_pot(variant=0):
    """One of Kenmi's barrel planters with flowers, 16x30 with its own shadow. Solid 1x1."""
    im = Image.open(KENMI / 'base/outdoor-decoration/barrels.png').convert('RGBA').crop((variant % 6 * 16, 34, variant % 6 * 16 + 16, 64))
    return im, meta('flower pot', im, solid=[(0, 0)], anchor=28, notes='Kenmi planter.')


def camel(frame=0, pose='sleep'):
    """Kenmi's camel, 48x32 with its own shadow: 'sleep' (8 frames, a z rising), 'sit' (6 frames)."""
    row = {'sleep': 7, 'sit': 5, 'lie': 6}[pose]
    n = {'sleep': 8, 'sit': 6, 'lie': 5}[pose]
    from farm_kit import faceless
    im = faceless(kenmi_frames('desert/animals/camel/camel-1.png', 48, 32, n=n, row=row)[frame % n])
    return im, meta('camel', im, anchor=30, notes='Kenmi camel.')


def water_rock(kind='round', frame=0):
    """Kenmi's grey rocks standing in water with a ripple ring (8 frames, 16x16), water recoloured.
    kinds: 'round' (flat stepping stone), 'flat', 'tall', 'pair', 'big'."""
    files = {'round': 'rock-7-water-anim.png', 'flat': 'rock-8-water-anim.png', 'tall': 'rock-4-water-anim.png',
             'pair': 'rock-15-water-anim.png', 'big': 'rock-3-water-anim.png', 'low': 'rock-9-water-anim.png'}
    fr = kenmi_frames('base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-rocks/' + files[kind], 16, 16)
    im = recolour_water(fr[frame % len(fr)])
    return im, meta('water rock', im, anchor=16, notes='Kenmi rock in water, 8 frames.')


def bunting(frame=0):
    """Kenmi's two poles with a line of coloured flags that flutter (8 frames, 32x32)."""
    fr = kenmi_frames('base/outdoor-decoration/outdoor-decor-animations/other-animations/pole-and-bunting-1-anim.png', 32, 32)
    im = fr[frame % len(fr)]
    return im, meta('bunting', im, solid=[(0, 1), (1, 1)], anchor=31, notes='Kenmi bunting, 8 frames.')


def fish_basket(variant=0):
    """A round woven basket heaped with silver fish (0), or with fish and a red mullet on top (1), 14x12."""
    im, d = canvas(14, 12)
    d.ellipse([0, 4, 13, 11], fill=INK); d.rectangle([1, 6, 12, 10], fill=INK)
    d.rectangle([1, 6, 12, 10], fill=(186, 140, 78)); d.line([(1, 6), (12, 6)], fill=(222, 182, 112))
    for y in (8, 10):
        d.line([(1, y), (12, y)], fill=(146, 104, 58))
    for x in range(2, 12, 3):
        d.point([(x, 7), (x + 1, 9)], fill=(214, 172, 104))
    fish = [(2, 3, 0), (5, 2, 1), (8, 3, 0), (4, 5, 1), (8, 5, 0)]
    for i, (x, y, f) in enumerate(fish):
        body = (196, 210, 220) if (variant == 0 or i != 1) else (210, 96, 76)
        d.line([(x, y), (x + 3, y)], fill=INK); d.line([(x, y + 1), (x + 3, y + 1)], fill=body)
        d.point([(x + (4 if f else -1), y)], fill=INK); d.point([(x + 1, y + 1)], fill=_lit(body, 24))
    return im, meta('fish basket', im, solid=[(0, 0)], anchor=11, notes='Basket of fish.')


def fish_rack(frame=0):
    """Fish drying on a line between two posts, 3x2 (48x30): six split silver fish hung by the tail that
    sway on alternate frames."""
    im, d = canvas(48, 30)
    for x in (2, 43):
        d.rectangle([x, 3, x + 3, 29], fill=INK); d.rectangle([x + 1, 3, x + 2, 28], fill=BEAM); d.line([(x + 1, 3), (x + 1, 28)], fill=BEAM_L)
    sag = lambda x: 6 + int(round(2 * math.sin(math.pi * (x - 4) / 40)))
    for x in range(4, 44):
        d.point([(x, sag(x))], fill=(226, 206, 160)); d.point([(x, sag(x) + 1)], fill=(150, 120, 84))
    body, lit, dark = (190, 204, 214), (236, 242, 246), (130, 146, 160)
    for k in range(6):
        x = 8 + k * 6
        y = sag(x) + 1
        sw = (k + frame) % 2
        d.polygon([(x - 2, y), (x + 2, y), (x, y + 2)], fill=INK)
        d.point([(x - 1, y), (x + 1, y)], fill=dark)
        d.polygon([(x - 1 + sw, y + 2), (x + 1 + sw, y + 2), (x + 2 + sw, y + 7), (x + sw, y + 10), (x - 2 + sw, y + 7)], fill=INK)
        d.line([(x - 1 + sw, y + 4), (x - 1 + sw, y + 7)], fill=lit); d.line([(x + sw, y + 3), (x + sw, y + 9)], fill=body)
        d.line([(x + 1 + sw, y + 4), (x + 1 + sw, y + 7)], fill=dark)
    return im, meta('fish rack', im, solid=[(0, 1), (2, 1)], anchor=29, notes='Fish drying, 2 frames.')


def net_spread(seed=1):
    """A fishing net spread flat on the sand to mend, with orange floats along one edge: a flat decal 44x26."""
    im, d = canvas(44, 26)
    netc, netd = (118, 150, 146), (92, 120, 118)
    pts = [(3, 4), (40, 2), (42, 22), (5, 24)]
    for k in range(0, 41, 4):
        t = k / 40
        a = (int(3 + 37 * t), int(4 - 2 * t)); b = (int(5 + 37 * t), int(24 - 2 * t))
        d.line([a, b], fill=netc if k % 8 else netd)
    for k in range(0, 21, 3):
        t = k / 20
        d.line([(int(3 + 2 * t), int(4 + 20 * t)), (int(40 + 2 * t), int(2 + 20 * t))], fill=netc)
    for k in range(5, 40, 6):
        d.ellipse([k, 0 + (k % 4 == 1), k + 3, 3 + (k % 4 == 1)], fill=INK); d.ellipse([k + 1, 1, k + 2, 2], fill=(236, 140, 50))
    return im, meta('net spread', im, anchor=26, notes='Net spread flat, decal.')


def oars():
    """Two oars leaning crossed against each other, 16x26. Solid 1x1."""
    im, d = canvas(16, 26)
    for (x0, y0, x1, y1) in ((3, 2, 11, 25), (12, 3, 4, 25)):
        d.line([(x0, y0), (x1, y1)], fill=INK, width=3); d.line([(x0, y0), (x1, y1)], fill=BEAM_L)
    for (x, y) in ((2, 1), (12, 2)):
        d.ellipse([x - 2, y - 1, x + 2, y + 6], fill=INK); d.ellipse([x - 1, y, x + 1, y + 5], fill=(196, 140, 90))
    return im, meta('oars', im, solid=[(0, 0)], anchor=25, notes='Oars.')


def buoy(frame=0):
    """A red and white float bobbing on the water, 10x12, 2 frames."""
    im, d = canvas(10, 12)
    oy = frame % 2
    d.ellipse([1, 3 + oy, 8, 10 + oy], fill=INK); d.ellipse([2, 4 + oy, 7, 9 + oy], fill=WHITE)
    d.rectangle([2, 6 + oy, 7, 7 + oy], fill=RED); d.point([(3, 5 + oy)], fill=(255, 255, 255))
    d.line([(4, 0 + oy), (4, 3 + oy)], fill=INK)
    d.line([(0, 11), (9, 11)], fill=WATER_CREST if oy else FOAM)
    return im, meta('buoy', im, anchor=11, notes='Buoy, 2 frames.')


def fish_trap():
    """A wicker fish trap, 15x12. Solid."""
    im, d = canvas(15, 12)
    d.ellipse([0, 1, 14, 11], fill=INK); d.ellipse([1, 2, 13, 10], fill=(176, 132, 74))
    for x in range(3, 13, 3):
        d.line([(x, 2), (x - 1, 10)], fill=(130, 92, 50))
    d.ellipse([9, 4, 13, 8], fill=INK); d.ellipse([10, 5, 12, 7], fill=(60, 40, 32))
    d.arc([1, 2, 13, 10], 200, 300, fill=(214, 172, 104))
    return im, meta('fish trap', im, solid=[(0, 0)], anchor=11, notes='Fish trap.')


def sail_rack(frame=0):
    """A sail hung on a timber frame to dry, 4x3 (64x48): two posts and a beam, a big cream lateen sail
    with a patch, billowing out on alternate frames. Posts solid."""
    im, d = canvas(64, 48)
    for x in (2, 58):
        d.rectangle([x, 4, x + 3, 47], fill=INK); d.rectangle([x + 1, 4, x + 2, 46], fill=BEAM); d.line([(x + 1, 4), (x + 1, 46)], fill=BEAM_L)
    d.rectangle([1, 3, 62, 6], fill=INK); d.line([(2, 4), (61, 4)], fill=BEAM_L); d.line([(2, 5), (61, 5)], fill=BEAM)
    b = 3 if frame % 2 else 0
    pts = [(7, 7), (57, 7), (52 + b, 30), (34 + b, 40 + b // 2), (12, 33)]
    d.polygon(pts, fill=INK)
    d.polygon([(8, 7), (56, 7), (51 + b, 29), (34 + b, 38 + b // 2), (13, 32)], fill=SAIL)
    d.polygon([(30, 7), (56, 7), (51 + b, 29), (34 + b, 38 + b // 2)], fill=SAIL_S)
    for k in range(3):
        x = 16 + k * 12
        d.line([(x, 8), (x + 4 + b, 32)], fill=SAIL_S if k else (226, 216, 190))
    d.rectangle([20, 14, 29, 21], fill=(214, 196, 150)); d.line([(20, 14), (29, 14)], fill=(184, 166, 124))
    for x in range(21, 29, 2):
        d.point([(x, 21)], fill=(150, 120, 90))
    return im, meta('sail rack', im, solid=[(0, 2), (3, 2)], anchor=47, notes='Sail drying, 2 frames.')


def sawhorse():
    """A sawhorse with a plank across it and a saw resting on it, 2x1 (32x20). Solid."""
    im, d = canvas(32, 20)
    for x in (4, 24):
        d.line([(x, 8), (x - 3, 19)], fill=INK, width=2); d.line([(x + 2, 8), (x + 5, 19)], fill=INK, width=2)
        d.line([(x, 9), (x - 2, 18)], fill=BEAM_L); d.line([(x + 2, 9), (x + 4, 18)], fill=BEAM)
    d.rectangle([0, 5, 31, 10], fill=INK); d.rectangle([1, 6, 30, 9], fill=(214, 168, 112)); d.line([(1, 6), (30, 6)], fill=(240, 200, 140))
    d.polygon([(10, 4), (22, 2), (22, 5), (10, 6)], fill=INK); d.polygon([(11, 4), (21, 3), (21, 4), (11, 5)], fill=(190, 196, 206))
    d.rectangle([22, 1, 26, 5], fill=INK); d.rectangle([23, 2, 25, 4], fill=BEAM)
    return im, meta('sawhorse', im, solid=[(0, 0), (1, 0)], anchor=19, notes='Sawhorse with a plank.')


def tar_cauldron(frame=0):
    """An iron pot of black tar on three stones over a small fire, smoke curling up (3 frames), 20x34.
    Solid 1x1."""
    im, d = canvas(20, 34)
    f = frame % 3
    for i, (cx, cy, r) in enumerate(((10 + (f - 1), 12 - f, 3), (8 + f, 6 - f, 3), (11 - f, 1, 2))):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(206, 200, 196, 210))
        d.ellipse([cx - r, cy - r, cx + r - 1, cy + r - 2], fill=(236, 232, 228, 220))
    for x, y in ((2, 30), (15, 30), (8, 31)):
        d.ellipse([x, y, x + 4, y + 3], fill=INK); d.ellipse([x + 1, y, x + 3, y + 2], fill=(150, 140, 130))
    fl = [(255, 196, 80), (255, 150, 60), (255, 220, 120)][f]
    d.polygon([(6, 31), (8, 26 + f % 2), (10, 29), (12, 25 + (f + 1) % 2), (14, 31)], fill=fl)
    d.ellipse([3, 18, 17, 29], fill=INK); d.ellipse([4, 19, 16, 28], fill=(64, 62, 66))
    d.ellipse([4, 19, 9, 23], fill=(100, 98, 104))
    d.ellipse([4, 16, 16, 21], fill=INK); d.ellipse([5, 17, 15, 20], fill=(30, 24, 22)); d.point([(8, 18)], fill=(90, 80, 70))
    return im, meta('tar pot', im, solid=[(0, 1)], anchor=33, notes='Tar pot on a fire, 3 frames.')


def boat_ribs():
    """A new boat being built, seen side-on: a keel on three blocks, a stem post curving up at each end,
    a row of ribs standing up from the keel to a sheer rail that sweeps up at bow and stern, 5x2 (80x34)."""
    im, d = canvas(80, 34)
    WOOD, WOOD_L, WOOD_D = (204, 156, 100), (236, 194, 136), (150, 104, 64)
    for x in (12, 37, 62):
        d.rectangle([x, 27, x + 6, 33], fill=INK); d.rectangle([x + 1, 28, x + 5, 32], fill=BEAM); d.line([(x + 1, 28), (x + 5, 28)], fill=BEAM_L)
    sheer = lambda x: int(9 + 7 * (1 - ((x - 40) / 36.0) ** 2))
    for x in range(10, 72, 6):
        top = sheer(x)
        d.rectangle([x - 1, top, x + 1, 26], fill=INK); d.line([(x, top + 1), (x, 25)], fill=WOOD)
    for x in range(4, 77):
        y = sheer(x)
        d.point([(x, y - 1)], fill=INK); d.point([(x, y)], fill=WOOD_L); d.point([(x, y + 1)], fill=INK)
    d.line([(4, sheer(4)), (2, 4), (4, 2)], fill=INK, width=3); d.line([(4, sheer(4) - 1), (3, 4)], fill=WOOD_L)
    d.line([(76, sheer(76)), (78, 4), (76, 2)], fill=INK, width=3); d.line([(76, sheer(76) - 1), (77, 4)], fill=WOOD)
    d.rectangle([3, 24, 77, 28], fill=INK); d.line([(4, 25), (76, 25)], fill=WOOD_L); d.line([(4, 26), (76, 26)], fill=WOOD)
    d.line([(4, 27), (76, 27)], fill=WOOD_D)
    for x in (22, 46):
        d.rectangle([x, sheer(x) + 4, x + 9, sheer(x) + 6], fill=INK); d.line([(x + 1, sheer(x) + 5), (x + 8, sheer(x) + 5)], fill=WOOD_L)
    return im, meta('boat ribs', im, solid=[(x, 1) for x in range(5)], anchor=33, notes='Boat frame being built.')


def big_hull(repaired=False):
    """The boat up on its stocks, 9x5 squares (144x80): a deep hull side-on with a raked stem, a
    square stern and a rail along its sheer, sitting on three keel blocks in a timber cradle, two
    shores propping it, a ladder against its side and a scaffold plank on trestles. Before the repair
    one pale new plank shows a gap in its side; after, the side is whole and freshly tarred."""
    W, H = 144, 80
    im, d = canvas(W, H)
    base = (70, 54, 46) if repaired else HULL
    lit = (104, 84, 70) if repaired else HULL_L
    dark = _dim(base, 30)
    # cradle and keel blocks
    d.rectangle([10, 70, 134, 75], fill=INK); d.rectangle([11, 71, 133, 74], fill=BEAM); d.line([(11, 71), (133, 71)], fill=BEAM_L)
    for x in (20, 66, 112):
        d.rectangle([x, 60, x + 10, 72], fill=INK); d.rectangle([x + 1, 61, x + 9, 71], fill=BEAM_D); d.line([(x + 1, 61), (x + 9, 61)], fill=BEAM)
    # hull: a keel line that sweeps up to the stem and the stern, a sheer that rises at both ends
    def keel(x):
        if x < 34:
            return 58 - 50 * ((34 - x) / 32.0) ** 1.7
        if x > 112:
            return 58 - 26 * ((x - 112) / 26.0) ** 1.5
        return 58
    def top(x):
        return 14 - 9 * ((x - 72) / 68.0) ** 2
    xs = list(range(3, 139))
    outer = [(x, int(top(x)) - 1) for x in xs] + [(x, int(keel(x)) + 1) for x in reversed(xs)]
    d.polygon(outer, fill=INK)
    inner = [(x, int(top(x)) + 1) for x in xs[2:-2]] + [(x, int(keel(x)) - 1) for x in reversed(xs[2:-2])]
    d.polygon(inner, fill=base)
    for k, off in enumerate((9, 16, 23, 30, 37)):
        pts = [(x, int(top(x) + off)) for x in xs if top(x) + off < keel(x) - 1]
        if len(pts) > 1:
            d.line(pts, fill=dark)
            if k % 2 == 0:
                d.line([(x, y + 1) for x, y in pts], fill=_lit(base, 10))
    d.line([(x, int(keel(x)) - 1) for x in xs if 30 < x < 116], fill=_dim(base, 50))
    d.line([(x, int(top(x)) + 1) for x in xs[2:-2]], fill=lit)
    d.line([(x, int(top(x)) - 2) for x in xs[1:-1]], fill=INK)
    d.line([(x, int(top(x)) - 1) for x in xs[1:-1]], fill=BEAM_L)
    d.line([(x, int(top(x))) for x in xs[1:-1]], fill=BEAM)
    d.line([(x, int(top(x)) + 2) for x in xs[4:-4]], fill=lit)
    if not repaired:
        d.rectangle([54, 33, 88, 38], fill=(232, 208, 156)); d.line([(54, 33), (88, 33)], fill=INK); d.line([(54, 39), (88, 39)], fill=INK)
        d.line([(55, 34), (87, 34)], fill=(250, 232, 190))
        d.rectangle([88, 33, 93, 39], fill=(30, 22, 24)); d.line([(88, 33), (88, 39)], fill=INK)
    else:
        d.line([(10, 20), (134, 19)], fill=(150, 120, 80)); d.line([(10, 21), (134, 20)], fill=(110, 90, 60))
        for x in (58, 66, 74, 82):
            d.point([(x, 35)], fill=(140, 120, 100))
    # shores, ladder, scaffold
    for (x0, y0, x1, y1) in ((28, 40, 8, 74), (116, 42, 138, 74)):
        d.line([(x0, y0), (x1, y1)], fill=INK, width=4); d.line([(x0, y0), (x1, y1)], fill=BEAM_L)
    d.line([(96, 10), (93, 74)], fill=INK, width=2); d.line([(106, 10), (103, 74)], fill=INK, width=2)
    d.line([(96, 11), (93, 73)], fill=BEAM_L)
    for y in range(16, 72, 6):
        dx = (y - 10) * 3 // 64
        d.line([(96 - dx, y), (105 - dx, y)], fill=BEAM)
    d.rectangle([34, 52, 62, 55], fill=INK); d.rectangle([35, 53, 61, 54], fill=(214, 168, 112))
    for x in (36, 58):
        d.line([(x, 55), (x - 2, 72)], fill=INK, width=2); d.line([(x + 1, 55), (x + 3, 72)], fill=INK, width=2)
    return im, meta('hull', im, solid=[(x, 4) for x in range(9)], anchor=75, notes='Hull on its stocks' + (' repaired' if repaired else ''))


def slip_rails(length_sq, rows=(1, 3)):
    """The launching ways down a slipway: two greased timber rails with cross ties, length_sq squares
    long, lying flat on the planks (a decal 16*length_sq x 64)."""
    W, H = length_sq * 16, 64
    im, d = canvas(W, H)
    for x in range(2, W, 12):
        d.rectangle([x, 12, x + 4, 52], fill=(86, 54, 40)); d.line([(x, 12), (x, 52)], fill=(120, 80, 56))
    for r in rows:
        y = r * 16 - 2
        d.rectangle([0, y, W - 1, y + 4], fill=INK); d.line([(0, y + 1), (W - 1, y + 1)], fill=(150, 112, 80))
        d.line([(0, y + 2), (W - 1, y + 2)], fill=(104, 72, 52)); d.line([(0, y + 3), (W - 1, y + 3)], fill=(72, 50, 40))
    return im, meta('slip rails', im, anchor=H, notes='Launching ways.')


def cat(frame=0, coat='ginger'):
    """A cat sitting with its tail curled, 13x12, no face; the tail flicks on frame 1."""
    c = {'ginger': (218, 140, 66), 'grey': (150, 150, 158), 'cream': (232, 214, 180), 'black': (58, 52, 58)}[coat]
    cl, cd = _lit(c, 30), _dim(c, 40)
    im, d = canvas(13, 12)
    d.ellipse([2, 4, 9, 11], fill=INK); d.ellipse([3, 5, 8, 10], fill=c); d.line([(4, 5), (4, 9)], fill=cl)
    d.ellipse([3, 0, 9, 6], fill=INK); d.ellipse([4, 1, 8, 5], fill=c); d.point([(5, 2)], fill=cl)
    d.polygon([(3, 2), (4, -1), (6, 1)], fill=INK); d.polygon([(7, 1), (9, -1), (9, 2)], fill=INK)
    d.point([(4, 1)], fill=c); d.point([(8, 1)], fill=c)
    if coat == 'ginger':
        d.line([(5, 7), (8, 7)], fill=cd); d.line([(5, 9), (8, 9)], fill=cd)
    if frame % 2:
        d.line([(8, 10), (11, 8)], fill=INK, width=2); d.point([(12, 7)], fill=INK)
    else:
        d.line([(8, 10), (12, 10)], fill=INK, width=2); d.point([(12, 9)], fill=INK)
    d.line([(4, 11), (8, 11)], fill=INK)
    return im, meta('cat', im, solid=[(0, 0)], anchor=11, notes='Cat, 2 frames, no face.')


def gull_flying(frame=0):
    """A gull gliding with its wings up, level or down (3 frames), 15x9."""
    im, d = canvas(15, 9)
    GREY, WH = (150, 158, 170), (244, 246, 248)
    wing = [(-3, -1), (0, 0), (2, 1)][frame % 3]
    d.ellipse([5, 3, 10, 6], fill=INK); d.ellipse([6, 4, 9, 5], fill=WH)
    for side in (-1, 1):
        x0 = 7 + side * 2
        x1 = 7 + side * 7
        y1 = 4 + wing[0]
        d.line([(x0, 4), (7 + side * 4, 4 + wing[1]), (x1, y1 + 1)], fill=INK, width=2)
        d.line([(x0, 4), (7 + side * 4, 3 + wing[1])], fill=GREY)
    d.point([(11, 4)], fill=(236, 186, 60))
    return im, meta('gull flying', im, anchor=9, notes='Gull in flight, 3 frames.')


def treadwheel_crane(frame=0):
    """The great treadwheel crane, 4x6 squares (64x96): a timber tower on a stone base with a big
    treadwheel at its foot, a long jib leaning out over the water, a rope down to a cargo net of crates
    that sways and rises on alternate frames. Solid on its base (columns 0 to 2 of the bottom row)."""
    im, d = canvas(64, 96)
    d.rectangle([0, 84, 46, 95], fill=INK); d.rectangle([1, 85, 45, 94], fill=(196, 176, 146))
    d.line([(1, 85), (45, 85)], fill=(230, 214, 184))
    for x in range(1, 46, 8):
        d.line([(x, 86), (x, 94)], fill=(160, 140, 116))
    # tower legs
    for x0, x1 in ((6, 16), (36, 26)):
        d.line([(x0, 85), (x1, 14)], fill=INK, width=4); d.line([(x0, 84), (x1, 15)], fill=BEAM_L)
    for y in (36, 58):
        d.line([(10, y), (32, y)], fill=INK, width=3); d.line([(10, y - 1), (32, y - 1)], fill=BEAM_L)
    # treadwheel
    cx, cy, r = 22, 66, 17
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=INK)
    d.ellipse([cx - r + 2, cy - r + 2, cx + r - 2, cy + r - 2], fill=(150, 98, 62))
    d.ellipse([cx - r + 5, cy - r + 5, cx + r - 5, cy + r - 5], fill=(64, 44, 40))
    rot = (frame % 2) * 15
    for a in range(0, 180, 30):
        ang = math.radians(a + rot)
        dx, dy = math.cos(ang) * (r - 3), math.sin(ang) * (r - 3)
        d.line([(cx - dx, cy - dy), (cx + dx, cy + dy)], fill=(176, 122, 80))
    d.arc([cx - r + 2, cy - r + 2, cx + r - 2, cy + r - 2], 190, 280, fill=(196, 142, 96))
    d.ellipse([cx - 3, cy - 3, cx + 3, cy + 3], fill=INK); d.point([(cx, cy)], fill=BEAM_L)
    # jib
    d.line([(21, 16), (60, 4)], fill=INK, width=5); d.line([(21, 15), (59, 3)], fill=BEAM_L, width=1)
    d.line([(22, 30), (52, 7)], fill=INK, width=2)
    d.ellipse([56, 2, 63, 9], fill=INK); d.ellipse([58, 4, 61, 7], fill=(160, 160, 170))
    d.rectangle([18, 12, 26, 18], fill=INK); d.rectangle([19, 13, 25, 17], fill=BEAM)
    # load
    lift = 5 if frame % 2 else 0
    sw = 1 if frame % 2 else 0
    d.line([(59, 8), (58 + sw, 44 - lift)], fill=(130, 118, 104))
    d.line([(cx, cy - r), (58, 8)], fill=(130, 118, 104))
    lx, ly = 50 + sw, 44 - lift
    d.polygon([(lx - 2, ly), (lx + 16, ly), (lx + 14, ly + 15), (lx, ly + 15)], fill=INK)
    for i, (bx, by) in enumerate(((lx + 1, ly + 7), (lx + 7, ly + 7), (lx + 4, ly + 1))):
        d.rectangle([bx, by, bx + 6, by + 6], fill=(208, 154, 96)); d.line([(bx, by), (bx + 6, by)], fill=(236, 186, 126))
        d.line([(bx, by + 6), (bx + 6, by + 6)], fill=(150, 100, 62))
    for x in range(lx, lx + 15, 3):
        d.line([(x, ly + 1), (x + 1, ly + 14)], fill=(150, 140, 120))
    return im, meta('treadwheel crane', im, solid=[(0, 5), (1, 5), (2, 5)], anchor=95, notes='Treadwheel crane, 2 frames.')


def cargo_stack(seed=1):
    """Crates stacked two high on a pallet with a rope over them, 2x2 (32x32). Solid on its bottom row."""
    im, d = canvas(32, 32)
    from exterior_kit import crate
    d.rectangle([0, 28, 31, 31], fill=INK); d.rectangle([1, 28, 30, 30], fill=BEAM); d.line([(1, 28), (30, 28)], fill=BEAM_L)
    for i, (x, y) in enumerate(((1, 14), (16, 14), (8, 0) if seed % 2 else (1, 0))):
        c, _ = crate((i + seed) % 2)
        im.alpha_composite(c, (x, y))
    d.line([(3, 14 if seed % 2 == 0 else 1), (28, 27)], fill=(206, 176, 120))
    d.line([(4, 15 if seed % 2 == 0 else 2), (29, 27)], fill=(150, 120, 80))
    return im, meta('cargo', im, solid=[(0, 1), (1, 1)], anchor=31, notes='Crates stacked on a pallet.')


def hand_cart():
    """A two-wheeled hand cart stacked with crates, its handles down on the boards, 3x2 (44x30). Solid."""
    from exterior_kit import crate
    im, d = canvas(44, 30)
    d.line([(30, 18), (43, 27)], fill=INK, width=3); d.line([(30, 18), (43, 27)], fill=BEAM_L)
    d.rectangle([2, 14, 32, 21], fill=INK); d.rectangle([3, 15, 31, 20], fill=(176, 118, 72)); d.line([(3, 15), (31, 15)], fill=(214, 160, 104))
    for i, (x, y) in enumerate(((3, 1), (17, 1), (10, -11 + 12))):
        c, _ = crate(i % 2)
        im.alpha_composite(c, (x, y))
    wx, wy, r = 14, 22, 7
    d.ellipse([wx - r, wy - r, wx + r, wy + r], fill=INK); d.ellipse([wx - r + 1, wy - r + 1, wx + r - 1, wy + r - 1], fill=BEAM)
    d.ellipse([wx - r + 3, wy - r + 3, wx + r - 3, wy + r - 3], fill=(70, 46, 36))
    for a in (0, 60, 120):
        ang = math.radians(a)
        d.line([(wx - math.cos(ang) * 5, wy - math.sin(ang) * 5), (wx + math.cos(ang) * 5, wy + math.sin(ang) * 5)], fill=(150, 100, 64))
    return im, meta('hand cart', im, solid=[(0, 1), (1, 1)], anchor=29, notes='Hand cart with crates.')


def gangway():
    """The gangway pulled up onto the quay: a long plank ramp with cleats and rope rails, lying flat, 40x14."""
    im, d = canvas(40, 14)
    d.rectangle([0, 2, 39, 12], fill=INK); d.rectangle([1, 3, 38, 11], fill=(186, 128, 80))
    for x in range(4, 38, 5):
        d.line([(x, 3), (x, 11)], fill=(140, 90, 56))
    d.line([(1, 3), (38, 3)], fill=(222, 166, 110))
    for y in (1, 13):
        d.line([(0, y), (39, y)], fill=(214, 186, 132))
    for x in (0, 13, 26, 39):
        d.rectangle([x, 0, x, 13], fill=INK)
    return im, meta('gangway', im, anchor=14, notes='Gangway lying on the quay, decal.')


def sea_tower():
    """A round stone harbour tower where the wall meets the sea, 3x4 squares (48x64): a drum of pale
    stone courses, lit on the left, crenellations, an arrow slit and a lamp in a niche. Solid on its
    two bottom rows."""
    im, d = canvas(48, 64)
    S0, S1, S2 = (214, 194, 162), (188, 166, 134), (150, 128, 102)
    d.rectangle([4, 14, 43, 61], fill=INK)
    d.ellipse([4, 52, 43, 63], fill=INK)
    for y in range(15, 60):
        for x in range(5, 43):
            t = (x - 5) / 37
            c = S0 if t < 0.3 else S1 if t < 0.72 else S2
            if (y - 15) % 6 == 0 or ((x + ((y - 15) // 6) * 5) % 11 == 0):
                c = _dim(c, 20)
            d.point([(x, y)], fill=c)
    d.ellipse([5, 53, 42, 62], fill=S2)
    d.ellipse([2, 8, 45, 20], fill=INK); d.ellipse([3, 9, 44, 19], fill=(228, 212, 182))
    d.ellipse([8, 11, 39, 17], fill=(176, 156, 126))
    for x in range(3, 44, 7):
        d.rectangle([x, 4, x + 4, 12], fill=INK); d.rectangle([x + 1, 5, x + 3, 11], fill=S0 if x < 20 else S1)
    d.rectangle([22, 28, 25, 38], fill=INK)
    d.rectangle([12, 40, 19, 48], fill=INK); d.rectangle([13, 41, 18, 47], fill=(255, 214, 120)); d.point([(15, 43)], fill=(255, 244, 190))
    return im, meta('sea tower', im, solid=[(0, 2), (1, 2), (2, 2), (0, 3), (1, 3), (2, 3)], anchor=62, notes='Harbour tower.')


# ------------------------------------------------------------------ whitewash
_WALLISH = [(236, 188, 134), (216, 164, 110), (188, 134, 90), (150, 100, 68), (246, 216, 164), (232, 190, 136),
            (200, 148, 100), (222, 178, 126), (176, 134, 102), (206, 168, 130), (196, 164, 130), (232, 204, 168),
            (140, 106, 86), (226, 210, 180), (214, 196, 160)]
_BEAMISH = [(116, 72, 46), (180, 120, 76), (78, 46, 32), (150, 96, 60), (110, 70, 46), (196, 140, 90)]


def whitewash(piece, door=(52, 104, 168)):
    """The same building with limewashed walls (cool whites by brightness) and blue doors and shutters,
    for the port's houses. Ink, dark openings, cloth and roof pots keep their colours."""
    img, m = piece
    a = np.array(img.convert('RGBA')).astype(int)
    rgb = a[..., :3]
    wall = np.array(_WALLISH); beam = np.array(_BEAMISH)
    dw = np.min(((rgb[..., None, :] - wall[None, None]) ** 2).sum(-1), axis=-1)
    db = np.min(((rgb[..., None, :] - beam[None, None]) ** 2).sum(-1), axis=-1)
    op = a[..., 3] > 0
    lum = rgb @ np.array([0.30, 0.55, 0.15])
    is_wall = op & (dw < 20 ** 2) & (dw <= db)
    is_beam = op & (db < 16 ** 2) & (db < dw)
    nl = np.clip(116 + lum * 0.62, 0, 255)
    out = a.copy()
    out[is_wall, 0] = np.clip(nl[is_wall] - 3, 0, 255)
    out[is_wall, 1] = np.clip(nl[is_wall] - 1, 0, 255)
    out[is_wall, 2] = np.clip(nl[is_wall] + 5, 0, 255)
    k = (lum[is_beam] - 40) / 120.0
    dc = np.array(door)
    out[is_beam, 0] = np.clip(dc[0] * (0.55 + k), 0, 255)
    out[is_beam, 1] = np.clip(dc[1] * (0.55 + k), 0, 255)
    out[is_beam, 2] = np.clip(dc[2] * (0.55 + k), 0, 255)
    im = Image.fromarray(out.astype(np.uint8), 'RGBA')
    return im, dict(m, notes=m.get('notes', '') + ' Whitewashed.')


# ------------------------------------------------------------------ the harbour wall and its gate
WALL_S = [(222, 204, 172), (206, 186, 154), (186, 164, 132)]


def _stone_courses(d, x0, y0, x1, y1, seed=1, lit_left=True):
    for y in range(y0, y1 + 1):
        course = (y - y0) // 6
        for x in range(x0, x1 + 1):
            c = WALL_S[int(hnoise((x + course * 7) // 11, course, seed) * 3) % 3]
            if (y - y0) % 6 == 0 or (x + course * 5) % 11 == 0:
                c = _dim(c, 24)
            elif (y - y0) % 6 == 1:
                c = _lit(c, 8)
            d.point([(x, y)], fill=c)
    if lit_left:
        d.line([(x0, y0), (x0, y1)], fill=_lit(WALL_S[0], 14))


def harbour_wall(n=4, seed=1):
    """A stretch of the pale limestone harbour wall, n squares wide and 36 px tall: a walk along the top
    behind square crenellations, stone courses, a darker weathered foot. Solid on its bottom row."""
    W, H = n * 16, 36
    im, d = canvas(W, H)
    d.rectangle([0, 6, W - 1, H - 1], fill=INK)
    d.rectangle([1, 10, W - 2, 13], fill=(236, 222, 194))
    d.line([(1, 13), (W - 2, 13)], fill=(176, 156, 126))
    _stone_courses(d, 1, 14, W - 2, H - 3, seed)
    d.line([(1, H - 3), (W - 2, H - 3)], fill=(150, 132, 106)); d.line([(1, H - 2), (W - 2, H - 2)], fill=(122, 108, 88))
    for x in range(0, W, 8):
        d.rectangle([x, 2, x + 4, 10], fill=INK); d.rectangle([x + 1, 3, x + 3, 9], fill=(232, 216, 186))
        d.line([(x + 1, 9), (x + 3, 9)], fill=(190, 170, 140))
    return im, meta('harbour wall', im, solid=[(i, (H - 1) // 16) for i in range(n)], anchor=H - 1, notes='Harbour wall.')


def harbour_gate():
    """The old harbour gate, 6x5 squares (96x80): two square stone piers with a round arch between them
    spanning four squares, a crenellated walk over the arch and a lamp in each pier. The road passes
    under the arch (columns 1 to 4 are open); the piers are solid on the bottom row."""
    W, H = 96, 80
    im, d = canvas(W, H)
    for x0 in (0, 80):
        d.rectangle([x0, 10, x0 + 15, H - 1], fill=INK)
        _stone_courses(d, x0 + 1, 11, x0 + 14, H - 3, seed=x0 + 3)
        d.rectangle([x0 + 1, H - 3, x0 + 14, H - 2], fill=(122, 108, 88))
        d.rectangle([x0 + 5, 40, x0 + 10, 47], fill=INK); d.rectangle([x0 + 6, 41, x0 + 9, 46], fill=(255, 214, 120))
        d.point([(x0 + 7, 42)], fill=(255, 246, 200))
    # the span over the road: a band of stone with an arched underside
    d.rectangle([14, 10, 81, 34], fill=INK)
    _stone_courses(d, 15, 11, 80, 33, seed=7, lit_left=False)
    for x in range(15, 81):
        t = (x - 48) / 33.0
        under = int(34 - 14 * (1 - t * t) ** 0.5) if abs(t) < 1 else 34
        for y in range(under, 35):
            d.point([(x, y)], fill=(0, 0, 0, 0))
        d.point([(x, under - 1)], fill=INK)
        d.point([(x, under - 2)], fill=(236, 222, 194))
    # voussoirs: the arch stones
    for k in range(-30, 31, 6):
        t = k / 33.0
        y = int(34 - 14 * (1 - t * t) ** 0.5)
        d.line([(48 + k, y - 2), (48 + int(k * 1.12), y - 7)], fill=(176, 156, 126))
    d.rectangle([44, 14, 52, 20], fill=INK); d.rectangle([45, 15, 51, 19], fill=(232, 216, 186))
    # walk and crenellations along the top
    d.rectangle([0, 6, W - 1, 11], fill=INK); d.rectangle([1, 7, W - 2, 10], fill=(236, 222, 194))
    for x in range(0, W, 8):
        d.rectangle([x, 0, x + 4, 7], fill=INK); d.rectangle([x + 1, 1, x + 3, 6], fill=(232, 216, 186))
    return im, meta('harbour gate', im, solid=[(0, 4), (5, 4)], anchor=H - 1, notes='Harbour gate, road under columns 1 to 4.')


def fish_table(seed=1):
    """A fishmonger's trestle table under a small striped shade, the day's catch laid out on it in rows
    with a basket of ice, 3x2 squares (48x34). Solid on its bottom row."""
    im, d = canvas(48, 34)
    for x in (4, 41):
        d.rectangle([x, 4, x + 2, 33], fill=INK); d.line([(x + 1, 5), (x + 1, 32)], fill=BEAM_L)
    for x in range(1, 47):
        c = (58, 142, 150) if (x // 6) % 2 == 0 else (246, 232, 204)
        for y in range(2, 9):
            d.point([(x, y)], fill=_dim(c, (y - 2) * 3))
        d.point([(x, 9 + (1 if x % 6 in (0, 5) else 0))], fill=INK)
    d.line([(1, 1), (46, 1)], fill=INK)
    d.rectangle([2, 20, 45, 30], fill=INK); d.rectangle([3, 21, 44, 24], fill=(214, 164, 104)); d.line([(3, 21), (44, 21)], fill=(240, 196, 136))
    d.rectangle([3, 25, 44, 29], fill=(150, 100, 62)); d.line([(3, 25), (44, 25)], fill=(110, 72, 46))
    rng = __import__('random').Random(seed)
    body = [(190, 204, 214), (206, 120, 96), (176, 190, 200)]
    for row, y in enumerate((14, 18)):
        for k in range(5):
            x = 5 + k * 8 + (row * 3)
            c = body[(k + row + seed) % 3]
            d.polygon([(x, y), (x + 6, y - 1), (x + 7, y + 1), (x + 6, y + 3), (x, y + 2)], fill=INK)
            d.line([(x + 1, y + 1), (x + 5, y)], fill=_lit(c, 24)); d.line([(x + 1, y + 2), (x + 5, y + 2)], fill=c)
            d.polygon([(x + 7, y + 1), (x + 9, y - 1), (x + 9, y + 3)], fill=INK)
    d.rectangle([33, 13, 43, 20], fill=INK); d.rectangle([34, 14, 42, 19], fill=(190, 150, 90))
    d.rectangle([35, 13, 41, 15], fill=(226, 244, 248)); d.point([(36, 13), (39, 14)], fill=(255, 255, 255))
    return im, meta('fish table', im, solid=[(0, 1), (1, 1), (2, 1)], anchor=33, notes='Fish table under a shade.')



def warehouse(w_sq=6, door_col=2, seed=3, white=False):
    """A long harbour warehouse, w_sq x 5 squares: a flat roof with a thick parapet and a hoist beam
    over a wide double door (one leaf open, sacks stacked in the other half), small high windows and
    tie-ring posts at the foot. The door square is (door_col, 4); (door_col + 1, 4) is solid."""
    from exterior_kit import _parapet_roof, _rect, _wall_face, _beam_ends, _footing, _window, WALL, DOOR_IN, sack
    W, H = w_sq * 16, 80
    im, d = canvas(W, H)
    wx0, wx1, wy0, wy1 = 2, W - 3, 34, 76
    _parapet_roof(im, d, 0, 14, W - 1, 33, seed + 50)
    _rect(d, wx0 - 1, wy0, wx0 - 1, wy1 + 1, fill=INK); _rect(d, wx1 + 1, wy0, wx1 + 1, wy1 + 1, fill=INK)
    _wall_face(im, d, wx0, wy0, wx1, wy1, seed + 60, base=WALL)
    _rect(d, wx0, wy0, wx1, wy0 + 2, fill=(150, 100, 68))
    dx = door_col * 16
    _beam_ends(d, wx0 + 3, wx1 - 4, wy0 + 5, skip=[(dx - 2, dx + 34)], step=9)
    for x in range(8, W - 10, 18):
        if not (dx - 10 < x < dx + 34):
            _window(d, x, 44, 7, 6, shutter=False)
    d.rectangle([dx - 2, 46, dx + 33, 76], fill=INK)
    d.rectangle([dx, 48, dx + 31, 76], fill=DOOR_IN)
    d.rectangle([dx, 48, dx + 1, 76], fill=(86, 54, 42))
    d.rectangle([dx - 6, 48, dx - 3, 76], fill=INK); d.rectangle([dx - 5, 49, dx - 4, 75], fill=BEAM)
    d.line([(dx - 5, 49), (dx - 5, 75)], fill=BEAM_L)
    d.rectangle([dx - 4, 42, dx + 35, 46], fill=INK); d.rectangle([dx - 3, 43, dx + 34, 45], fill=BEAM); d.line([(dx - 3, 43), (dx + 34, 43)], fill=BEAM_L)
    d.rectangle([dx + 14, 24, dx + 17, 42], fill=INK); d.line([(dx + 15, 25), (dx + 15, 41)], fill=BEAM_L)
    d.rectangle([dx + 10, 22, dx + 30, 26], fill=INK); d.line([(dx + 11, 23), (dx + 29, 23)], fill=BEAM_L)
    d.ellipse([dx + 25, 25, dx + 30, 30], fill=INK); d.point([(dx + 27, 27)], fill=(160, 160, 170))
    d.line([(dx + 28, 30), (dx + 28, 40)], fill=(150, 130, 100))
    _footing(d, wx0, wx1, wy1 + 1)
    out = (im, meta('warehouse', im, solid=[(x, y) for x in range(w_sq) for y in range(5) if (x, y) != (door_col, 4)],
                    anchor=H - 2, door=(door_col, 4), notes='Warehouse, door (%d, 4).' % door_col))
    if white:
        out = whitewash(out)
    for i, (x, y) in enumerate(((dx + 17, 63), (dx + 23, 62), (dx + 19, 55), (dx + 26, 56))):
        sk, _ = sack(i % 2)
        out[0].alpha_composite(sk, (x, y))
    return out


def work_shed():
    """An open boatwright's shed, 5x4 squares (80x64): a plank roof on four posts sloping down to the
    front, a workbench under it with a vice, planks leaning at the back and tools hung on a beam.
    Solid on the bench and the two front posts."""
    W, H = 80, 64
    im, d = canvas(W, H)
    # back wall of planks
    d.rectangle([4, 14, 75, 44], fill=INK)
    for x in range(5, 75, 5):
        c = (150, 96, 62) if (x // 5) % 2 else (164, 108, 70)
        d.rectangle([x, 15, x + 4, 43], fill=c); d.line([(x, 15), (x, 43)], fill=_lit(c, 14))
    for x, c in ((12, (204, 156, 100)), (16, (190, 140, 90)), (60, (204, 156, 100))):
        d.line([(x, 16), (x + 4, 44)], fill=INK, width=3); d.line([(x, 16), (x + 4, 44)], fill=c)
    d.line([(26, 22), (52, 22)], fill=BEAM_D)
    for x, (tw, th) in ((30, (3, 8)), (38, (6, 3)), (46, (2, 9))):
        d.rectangle([x, 22, x + tw, 22 + th], fill=INK); d.point([(x + 1, 23)], fill=(170, 170, 180))
    # posts
    for x in (2, 74):
        d.rectangle([x, 8, x + 4, 63], fill=INK); d.rectangle([x + 1, 8, x + 3, 62], fill=BEAM); d.line([(x + 1, 8), (x + 1, 62)], fill=BEAM_L)
    # the roof, seen from above at a slope
    d.polygon([(0, 2), (79, 2), (79, 14), (0, 14)], fill=INK)
    for y in range(3, 14):
        for x in range(1, 79):
            c = (176, 118, 76) if ((x + (y // 3) * 4) // 9) % 2 else (160, 104, 66)
            if y % 3 == 0:
                c = (120, 78, 52)
            d.point([(x, y)], fill=_lit(c, 10) if y < 6 else c)
    d.line([(0, 14), (79, 14)], fill=INK); d.line([(1, 15), (78, 15)], fill=(96, 62, 44))
    # bench with a plank in the vice and shavings
    d.rectangle([16, 40, 64, 58], fill=INK); d.rectangle([17, 41, 63, 45], fill=(214, 168, 112)); d.line([(17, 41), (63, 41)], fill=(240, 200, 140))
    d.rectangle([17, 46, 63, 57], fill=(150, 100, 62))
    for x in (18, 60):
        d.rectangle([x, 57, x + 3, 63], fill=INK); d.rectangle([x + 1, 57, x + 2, 62], fill=BEAM)
    d.rectangle([26, 37, 50, 40], fill=INK); d.rectangle([27, 38, 49, 39], fill=(232, 196, 140))
    d.rectangle([52, 36, 57, 41], fill=INK); d.rectangle([53, 37, 56, 40], fill=(120, 120, 130))
    for x, y in ((30, 44), (36, 43), (44, 44), (22, 61), (40, 62), (55, 61)):
        d.point([(x, y), (x + 1, y)], fill=(240, 214, 160))
    return im, meta('work shed', im, solid=[(0, 3), (4, 3), (1, 3), (2, 3), (3, 3)], anchor=63, notes='Open work shed with a bench.')


def domed_hall(seed=19):
    """The scholar's room: Ibrahim's limestone library front (7x7) under a white dome with a little
    lantern on top, 112x136 (the dome rises above the roof line). Door (3, 6)."""
    from scholars_kit import library
    lib, m = library(7, 3, seed=seed)
    im = Image.new('RGBA', (112, 136), (0, 0, 0, 0))
    from PIL import ImageDraw
    d = ImageDraw.Draw(im)
    cx, top, r = 56, 4, 30
    d.rectangle([cx - 26, 30, cx + 26, 46], fill=INK)
    d.rectangle([cx - 25, 31, cx + 25, 45], fill=(226, 214, 192)); d.rectangle([cx - 25, 31, cx - 20, 45], fill=(244, 236, 220))
    for x in range(cx - 20, cx + 22, 8):
        d.rectangle([x, 35, x + 3, 42], fill=(60, 50, 56))
    d.pieslice([cx - r, top, cx + r, top + 2 * r], 180, 360, fill=INK)
    d.pieslice([cx - r + 1, top + 1, cx + r - 1, top + 2 * r - 1], 180, 360, fill=(236, 232, 222))
    d.pieslice([cx - r + 1, top + 1, cx + 4, top + 2 * r - 1], 180, 270, fill=(250, 248, 242))
    d.pieslice([cx + 6, top + 6, cx + r - 1, top + 2 * r - 1], 270, 360, fill=(204, 200, 192))
    for k in range(-20, 21, 10):
        d.arc([cx - abs(k) - 6, top + 2, cx + abs(k) + 6, top + 2 * r], 200, 340, fill=(214, 208, 198))
    d.line([(cx - r, top + r), (cx + r, top + r)], fill=INK)
    d.rectangle([cx - 2, top - 4, cx + 2, top + 2], fill=INK); d.point([(cx, top - 2)], fill=(226, 190, 90))
    im.alpha_composite(lib, (0, 24))
    return im, dict(m, solid=[(x, y) for x in range(7) for y in range(7) if (x, y) != (3, 6)], anchor=134,
                    notes="Scholar's room with a dome, door (3, 6); draw 24 px above the 7x7 footprint.")


def long_lintel(w_px=100):
    """A long rough stone laid across two gateway stones, w_px wide and 14 tall, in the road stones'
    colours: lit top, shaded front, a few cracks. It is drawn in front of anyone walking under it."""
    from road_kit import STONE, STONE_HI, STONE_L, STONE_D, STONE_DD
    W, H = w_px, 14
    im, d = canvas(W, H)
    d.polygon([(2, 3), (W - 3, 2), (W - 1, 10), (1, 11)], fill=INK)
    d.polygon([(3, 4), (W - 4, 3), (W - 2, 9), (2, 10)], fill=STONE)
    d.polygon([(3, 4), (W - 4, 3), (W - 5, 6), (4, 7)], fill=STONE_HI)
    d.line([(4, 7), (W - 5, 6)], fill=STONE_L)
    d.polygon([(2, 10), (W - 2, 9), (W - 2, 10), (2, 11)], fill=STONE_DD)
    for x in range(14, W - 8, 19):
        d.line([(x, 7), (x + 1, 10)], fill=STONE_D)
    return im, meta('lintel', im, anchor=H, notes='Long lintel stone.')


def low_hill(seed=3):
    """A low hill of sand and rock, 5x3 squares (80x48): a rounded mound with a lit crest, a shaded
    south-east flank, rock outcrops breaking through and tufts of grass. Solid over its whole base."""
    from exterior_kit import _put
    W, H = 80, 48
    im, d = canvas(W, H)
    lit, mid, shade, deep = (248, 224, 176), (232, 198, 144), (204, 162, 112), (176, 132, 90)
    cx, base, rx, hgt = 40, 45, 38, 30
    for x in range(1, W - 1):
        t = (x - cx) / rx
        if abs(t) >= 1:
            continue
        top = int(base - hgt * (1 - t * t) ** 0.6)
        for y in range(top, base + 1):
            v = (y - top) / max(1, base - top)
            k = t * 0.9 + v * 0.45 - 0.25
            c = lit if k < -0.3 else mid if k < 0.15 else shade if k < 0.5 else deep
            if hnoise(x // 2, y // 2, seed) < 0.08:
                c = _dim(c, 10)
            if y == top:
                c = _lit(c, 12)
            d.point([(x, y)], fill=c)
    a = np.array(im)
    op = a[..., 3] > 0
    ring = np.zeros_like(op)
    ring[1:, :] |= op[:-1, :]; ring[:-1, :] |= op[1:, :]; ring[:, 1:] |= op[:, :-1]; ring[:, :-1] |= op[:, 1:]
    ring &= ~op
    a[ring] = (*INK, 255)
    im = Image.fromarray(a, 'RGBA')
    from PIL import ImageDraw
    d = ImageDraw.Draw(im)
    for (x, y, w, h) in ((22, 26, 9, 6), (48, 30, 11, 7), (34, 36, 7, 5)):
        d.polygon([(x, y + h), (x + 2, y), (x + w - 2, y + 1), (x + w, y + h)], fill=INK)
        d.polygon([(x + 1, y + h - 1), (x + 2, y + 1), (x + w - 2, y + 2), (x + w - 1, y + h - 1)], fill=(176, 160, 140))
        d.line([(x + 2, y + 1), (x + w // 2, y + 1)], fill=(214, 202, 184))
        d.line([(x + w // 2, y + h - 1), (x + w - 1, y + h - 1)], fill=(130, 116, 100))
    for (x, y) in ((14, 36), (30, 22), (58, 26), (66, 38), (44, 20)):
        for k, (dx, dy) in enumerate(((0, 0), (-2, -3), (2, -3), (0, -4))):
            _put(im, x + dx, y + dy, (92, 126, 60) if k < 3 else (150, 176, 84))
    return im, meta('low hill', im, solid=[(x, y) for x in range(5) for y in (1, 2)], anchor=46, notes='Low hill.')


def stepping_stone(frame=0, variant=0):
    """A flat stepping stone in the sea, 16x16: a pale worn top, a dark wet foot and a ring of ripples
    that spreads and fades over 4 frames. Walk on it."""
    im, d = canvas(16, 16)
    r = frame % 4
    ring = [(2, 12, 13, 15), (1, 11, 14, 16), (0, 10, 15, 16), (1, 11, 14, 15)][r]
    d.ellipse(list(ring), outline=FOAM if r < 2 else WATER_CREST)
    shapes = [[(2, 9), (4, 5), (11, 4), (14, 7), (13, 11), (4, 12)], [(1, 8), (5, 4), (12, 5), (14, 9), (10, 12), (3, 11)]]
    pts = shapes[variant % 2]
    d.polygon([(x, y + 1) for x, y in pts], fill=INK)
    d.polygon(pts, fill=INK)
    inner = [(x + (1 if x < 8 else -1), y + (1 if y < 8 else -1)) for x, y in pts]
    d.polygon(inner, fill=(196, 188, 172))
    d.polygon([(x, y) for x, y in inner[:3]] + [(8, 8)], fill=(222, 216, 202))
    d.line([inner[-1], inner[-2]], fill=(120, 112, 104))
    d.point([(6, 7), (10, 6)], fill=(236, 232, 222))
    return im, meta('stepping stone', im, anchor=16, notes='Stepping stone, 4 frames.')
