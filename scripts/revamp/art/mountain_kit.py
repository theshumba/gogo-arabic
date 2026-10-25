"""Pieces for the Mountain Village. Native 16 px, light from the top left, ink outline, no faces.

Ground: a mountain meadow with soft natural variation and grass blades, snowfields with a soft rim and
drifts, worn trails (earth, or packed snow higher up), footprints in snow, and a stream with stone banks
whose ripples move. Kenmi pieces (bought pack, scripts/asset-library/licences.json 'kenmi'): spruces in
three sizes, with snow on the tiers if asked, and the Kenmi stone cliff cut into a ledge of any size with
stairs, so terraces and cliffs frame the maps. Drawn here: stone cottages (slate or timber roof, lime or
rubble walls, shutters, a hole in the roof for the shelter), drystone walls with a top face, a long
table set for two households, an outdoor hearth with a steaming pot, a herb drying rack, a weather post
with a flapping rag, a blanket line, a chopping block, a log stack, a sawhorse, a sled, cairns, rain
vessels with measuring sticks, and the stone gate of the pass.
"""
import math
import random
from pathlib import Path

import numpy as np
from PIL import Image

from exterior_kit import (canvas, meta, hnoise, value_noise, organic_mask, depth_inside, _dim, _lit, _mix,
                          _shift, _BAYER, INK, BEAM, BEAM_L, BEAM_D, WATER, WATER_DEEP, WATER_LIGHT, WATER_SHADE)

KENMI = Path(__file__).resolve().parents[3] / 'public/assets/kenmi'

PINE = (48, 104, 72)
PINE_L = (80, 140, 92)
PINE_D = (32, 74, 56)
SNOW = (240, 244, 250)
SNOW_HI = (252, 253, 255)
SNOW_M = (226, 233, 244)
SNOW_S = (196, 210, 228)
SNOW_D = (164, 182, 208)
STONE = (150, 146, 140)
STONE_L = (186, 182, 174)
STONE_D = (112, 108, 104)
STONE_DD = (84, 80, 80)
SLATE = (70, 78, 96)
SLATE_L = (100, 110, 130)
SLATE_D = (52, 58, 74)
SHINGLE = (128, 84, 58)
SHINGLE_L = (164, 112, 76)
SHINGLE_D = (96, 60, 44)
LIME = (232, 226, 212)
LIME_L = (246, 242, 230)
LIME_D = (204, 196, 182)
WOOD = (140, 96, 60)
GLASS = (240, 200, 120)
MEADOW = {'base': (110, 154, 82), 'light': (122, 165, 89), 'dark': (100, 144, 77), 'lush': (91, 134, 72),
          'blade': (80, 121, 64), 'tip': (146, 184, 104)}
TRAIL = {'fill': (172, 142, 108), 'alt': (164, 134, 102), 'worn': (186, 158, 122), 'edge': (146, 120, 92),
         'stone': (170, 166, 160), 'stone_l': (204, 200, 192), 'stone_d': (108, 100, 96)}
SLUSH = {'fill': (216, 221, 231), 'alt': (204, 208, 218), 'worn': (202, 204, 212), 'edge': (228, 233, 243),
         'stone': (150, 146, 144), 'stone_l': (190, 188, 186), 'stone_d': (104, 100, 102)}
SHUTTER = [(64, 112, 120), (120, 70, 52), (86, 116, 70), (70, 84, 128)]


def _bayer(w, h):
    return np.tile(_BAYER, (h // 4 + 1, w // 4 + 1))[:h, :w]


# ----------------------------------------------------------------------------- ground
def paint_meadow(ground, seed=1):
    """The whole ground as mountain meadow: four close greens in broad soft patches (no square
    blocks, no hard contour: the patch edges break up over a pixel or two), then small grass blades,
    darker where the grass is lush and lit tips where it is sunny."""
    w, h = ground.size
    f = value_noise(w, h, 72, seed) * 0.6 + value_noise(w, h, 26, seed + 1) * 0.3 + value_noise(w, h, 7, seed + 2) * 0.1
    t = f + (_bayer(w, h) - 0.5) * 0.05
    col = np.empty((h, w, 3), np.uint8)
    col[:] = MEADOW['base']
    col[t > 0.60] = MEADOW['light']
    col[t < 0.41] = MEADOW['dark']
    col[t < 0.31] = MEADOW['lush']
    rng = np.random.RandomState(seed + 7)
    n = w * h // 70
    xs, ys = rng.randint(1, w - 4, n), rng.randint(2, h - 1, n)
    kinds = rng.randint(0, 4, n)
    for x, y, k in zip(xs, ys, kinds):
        v = t[y, x]
        if v > 0.62 and k < 2:                       # sunny: a few lit tips
            col[y, x] = MEADOW['tip']
            col[y - 1, x + 1] = MEADOW['tip']
            continue
        c = MEADOW['blade'] if v < 0.5 else _dim(MEADOW['base'], 16)
        if k == 0:                                   # two blades
            col[y, x] = c; col[y - 1, x] = c; col[y, x + 2] = c; col[y - 1, x + 2] = c; col[y, x + 1] = c
        elif k == 1:                                 # a single bent blade
            col[y, x] = c; col[y - 1, x + 1] = c
        elif k == 2:                                 # a tuft of three
            col[y, x] = c; col[y - 1, x] = c; col[y, x + 1] = c; col[y - 2, x + 1] = c; col[y, x + 2] = c; col[y - 1, x + 3] = c
        else:
            col[y, x] = c
    a = np.array(ground)
    a[:, :, :3] = col
    a[:, :, 3] = 255
    ground.paste(Image.fromarray(a, 'RGBA'))


def _edge_paint(mask, depth, seed, w, h, probs=(0.28, 0.55, 0.85)):
    thr = _bayer(w, h) + (value_noise(w, h, 3, seed + 5) - 0.5) * 0.25
    prob = np.where(depth == 0, probs[0], np.where(depth == 1, probs[1], np.where(depth == 2, probs[2], 9.0)))
    return mask & (thr < prob)


def paint_snowfield(ground, squares, seed=1, drifts=6, wobble=4.0, soften=7, origin=(0, 0)):
    """Snow over the squares: a soft wandering edge that thins out over a few pixels with a cool blue rim
    and a few grass blades poking through, a gently shaded body (never blotches), and low drifts, each a
    lit crest with a blue shadow on its lee side."""
    w, h = ground.size
    sq = [(x - origin[0], y - origin[1]) for x, y in squares]
    mask = organic_mask(sq, w, h, seed=seed, wobble=wobble, soften=soften)
    return paint_snow_mask(ground, mask, seed, drifts)


def snow_cover_mask(density, seed=1):
    """A pixel mask of lying snow from a coarse density grid (rows x cols of squares, 0 no snow to 1
    full cover): the grid is smoothed, and snow lies where layered noise rises above 1 - density, so it
    thins out into ragged patches the way a real snowline does instead of ending in a blob."""
    from PIL import ImageFilter
    dens = np.asarray(density, dtype=float)
    hs, ws = dens.shape
    w, h = ws * 16, hs * 16
    pad = 2                                                          # carry the edge on, so snow reaches the border
    dp = np.pad(np.clip(dens, 0, 1), pad, mode='edge')
    d8 = Image.fromarray((dp * 255).astype(np.uint8), 'L').resize((w + pad * 32, h + pad * 32), Image.BILINEAR)
    d8 = d8.filter(ImageFilter.GaussianBlur(10))
    dd = np.array(d8).astype(float)[pad * 16:pad * 16 + h, pad * 16:pad * 16 + w] / 255.0
    n = value_noise(w, h, 72, seed) * 0.6 + value_noise(w, h, 24, seed + 1) * 0.3 + value_noise(w, h, 7, seed + 2) * 0.1
    n = (n - n.min()) / max(1e-6, n.max() - n.min())
    return n > (1.0 - dd)


def paint_snow_mask(ground, mask, seed=1, drifts=6):
    """Paint snow over a pixel mask (see paint_snowfield)."""
    w, h = ground.size
    if not mask.any():
        return mask
    d = depth_inside(np.pad(mask, 6, mode='edge'), 6)[6:-6, 6:-6]   # the map border is not an edge of the snow
    paint = _edge_paint(mask, d, seed, w, h)
    n = value_noise(w, h, 48, seed + 3) * 0.75 + value_noise(w, h, 14, seed + 4) * 0.25
    tt = n + (_bayer(w, h) - 0.5) * 0.05
    col = np.empty((h, w, 3), np.uint8)
    col[:] = SNOW
    col[tt < 0.27] = _mix(SNOW, SNOW_M, 0.4)
    col[tt > 0.74] = SNOW_HI
    col[d <= 1] = SNOW_S
    col[(d == 2) & (tt < 0.5)] = _mix(SNOW_S, SNOW_M, 0.5)
    a = np.array(ground)
    a[paint, :3] = col[paint]
    a[paint, 3] = 255
    rng = random.Random(seed)
    ys, xs = np.nonzero((d >= 1) & (d <= 3))
    for i in rng.sample(range(len(xs)), min(len(xs), int(len(xs) / 60))):
        x, y = xs[i], ys[i]
        if y > 2 and x < w - 2:
            a[y, x, :3] = MEADOW['blade']; a[y - 1, x + 1, :3] = MEADOW['dark']
    deep = np.argwhere(d >= 6)
    for k in range(drifts if len(deep) else 0):
        y, x = deep[rng.randrange(len(deep))]
        _snow_drift(a, mask, int(x), int(y), rng.randint(16, 34), rng)
    ground.paste(Image.fromarray(a, 'RGBA'))
    return mask


def _snow_drift(a, mask, x, y, w, rng):
    h, W = mask.shape
    peak = int(w * rng.uniform(0.3, 0.45))
    hgt = rng.randint(2, 4)
    for i in range(w):
        t = i / max(1, w - 1)
        top = int(round(math.sin(t * math.pi) ** 0.8 * hgt))
        xx = x + i
        if not (0 <= xx < W and 0 < y + 2 < h) or not mask[y, xx]:
            continue
        for k in range(top):
            a[y - k, xx, :3] = SNOW if k < top - 1 else SNOW_HI
        if i > peak:
            a[y + 1, xx, :3] = SNOW_S
            if top >= 2 and y + 2 < h:
                a[y + 2, xx, :3] = SNOW_M
        elif top:
            a[y + 1, xx, :3] = SNOW_M


def snow_prints(ground, points, seed=1, spacing=5):
    """Footprints pressed into snow along a line of pixel points: small blue-grey prints, left and right."""
    a = np.array(ground)
    h, w = a.shape[:2]
    pts = []
    for (x0, y0), (x1, y1) in zip(points, points[1:]):
        L = max(1, int(math.hypot(x1 - x0, y1 - y0)))
        for s in range(0, L, spacing):
            pts.append((x0 + (x1 - x0) * s / L, y0 + (y1 - y0) * s / L, (x1 - x0) / L, (y1 - y0) / L))
    for i, (x, y, dx, dy) in enumerate(pts):
        side = 2 if i % 2 else -2
        px, py = int(x - dy * side), int(y + dx * side)
        for ox, oy, c in ((0, 0, SNOW_D), (1, 0, SNOW_S), (0, 1, SNOW_S)):
            if 0 <= px + ox < w and 0 <= py + oy < h:
                a[py + oy, px + ox, :3] = c
    ground.paste(Image.fromarray(a, 'RGBA'))


def paint_trail(ground, squares, seed=1, snowy=False, wobble=2.6, soften=4, pebbles=1.0):
    """A worn mountain trail over the squares: packed earth (or trodden snow) whose verges are darker and
    break up into the grass, a lighter trodden middle, fine grit, and small grey stones pressed into it.
    The tones are close and change through a dither, so it never reads as patches."""
    pal = SLUSH if snowy else TRAIL
    w, h = ground.size
    mask = organic_mask(squares, w, h, seed=seed, wobble=wobble, soften=soften)
    if not mask.any():
        return mask
    d = depth_inside(mask, 6)
    paint = _edge_paint(mask, d, seed, w, h, probs=(0.35, 0.72, 0.95))
    bay = _bayer(w, h)
    n = value_noise(w, h, 22, seed + 3) * 0.7 + value_noise(w, h, 6, seed + 4) * 0.3
    t = n + (bay - 0.5) * 0.22
    col = np.empty((h, w, 3), np.uint8)
    col[:] = pal['fill']
    col[(d >= 4) & (t < 0.52)] = _mix(pal['fill'], pal['worn'], 0.5)
    col[(d >= 5) & (t < 0.42)] = pal['worn']
    col[(d <= 1)] = pal['edge']
    col[(d == 2) & (bay < 0.5)] = pal['edge']
    grit = np.random.RandomState(seed + 2).rand(h, w)
    col[(grit < (0.012 if snowy else 0.035)) & (d >= 2)] = pal['alt']
    col[(grit > 0.985) & (d >= 3)] = _lit(pal['worn'], 10)
    if snowy:
        col[(d >= 5) & (grit > 0.5) & (grit < 0.506)] = TRAIL['edge']       # earth showing through the slush
    a = np.array(ground)
    a[paint, :3] = col[paint]
    a[paint, 3] = 255
    rng = random.Random(seed + 11)
    ys, xs = np.nonzero(d >= 2)
    for i in rng.sample(range(len(xs)), min(len(xs), int(len(xs) / (420 if snowy else 110) * pebbles))):
        x, y = xs[i], ys[i]
        if 1 <= x < w - 4 and 1 <= y < h - 2:
            ww = rng.choice((2, 2, 3, 4))
            a[y, x:x + ww, :3] = pal['stone']
            a[y, x, :3] = pal['stone_l']
            a[y + 1, x:x + ww, :3] = pal['stone_d']
    ground.paste(Image.fromarray(a, 'RGBA'))
    return mask


def paint_scree(ground, squares, seed=1, density=14):
    """Loose grey stones and gravel at the foot of rocks and cliffs (one stone per `density` pixels)."""
    w, h = ground.size
    mask = organic_mask(squares, w, h, seed=seed, wobble=3.0, soften=4)
    d = depth_inside(mask, 3)
    a = np.array(ground)
    rng = random.Random(seed)
    ys, xs = np.nonzero(mask)
    for i in rng.sample(range(len(xs)), min(len(xs), int(len(xs) / density))):
        x, y = xs[i], ys[i]
        if 1 <= x < w - 3 and 1 <= y < h - 2:
            ww = rng.choice((1, 2, 2, 3)) if d[y, x] >= 2 else 1
            c = rng.choice(((158, 154, 150), (138, 134, 132), (176, 172, 166)))
            a[y, x:x + ww, :3] = c
            a[y + 1, x:x + ww, :3] = (96, 92, 92)
    ground.paste(Image.fromarray(a, 'RGBA'))


def flagstones(ground, squares, seed=1, wobble=2.0, soften=3):
    """Granite flagstones over the squares, laid in a loose running bond (stones 6 to 11 px wide), each
    lit on its top left with dark joints; at the edge the stones give way to the ground one by one."""
    w, h = ground.size
    mask = organic_mask(squares, w, h, seed=seed, wobble=wobble, soften=soften)
    if not mask.any():
        return mask
    d = depth_inside(mask, 3)
    a = np.array(ground)
    pal = [(168, 164, 158), (178, 174, 166), (158, 154, 150), (186, 182, 174)]
    rng = random.Random(seed)
    y = 0
    row = 0
    while y < h:
        rh = rng.choice((6, 7, 7, 8))
        x = -rng.randint(0, 8)
        while x < w:
            sw = rng.randint(6, 11)
            x0, x1, y1 = max(0, x), min(w, x + sw - 1), min(h, y + rh - 1)
            if x1 > x0 and y1 > y:
                cx, cy = min(w - 1, (x0 + x1) // 2), min(h - 1, (y + y1) // 2)
                if mask[cy, cx] and (d[cy, cx] >= 2 or rng.random() < 0.6):
                    c = pal[rng.randrange(4)]
                    a[y:y1, x0:x1, :3] = c
                    a[y, x0:x1, :3] = _lit(c, 16)
                    a[y:y1, x0, :3] = _lit(c, 10)
                    a[y1 - 1, x0:x1, :3] = _dim(c, 22)
                    a[y1, x0:x1 + 1, :3] = (104, 100, 98)
                    a[y:y1 + 1, x1, :3] = (112, 108, 106)
                    a[y:y1 + 1, x0:x1 + 1, 3] = 255
                    if rng.random() < 0.25:
                        a[y + rng.randint(1, rh - 2), x0 + rng.randint(1, max(1, x1 - x0 - 1)), :3] = _dim(c, 14)
            x += sw
        y += rh
        row += 1
    ground.paste(Image.fromarray(a, 'RGBA'))
    return mask


def stream_frames(squares, seed=1, flow=(1, 0), n=4, clip=None):
    """A mountain stream over the squares, cut to their bounding box: banks of grey stones (lit where the
    light reaches, dark on the far side), water shaded under the north and west banks and deeper in the
    middle, and ripples that slide along `flow` from frame to frame, with foam at the stones.
    clip (x0, y0, x1, y1 in squares) cuts the result to the map, so a stream drawn on past the edge runs
    off it with open banks instead of a rounded end.
    Returns (frames, (x0_square, y0_square), water_squares)."""
    xs, ys = zip(*squares)
    x0, y0 = min(xs), min(ys)
    W, H = (max(xs) - x0 + 1) * 16, (max(ys) - y0 + 1) * 16
    local = [(x - x0, y - y0) for x, y in squares]
    outer = organic_mask(local, W, H, seed=seed, wobble=3.4, soften=6)
    water = depth_inside(outer, 4) >= 3
    rim = outer & ~water
    base = np.zeros((H, W, 4), np.uint8)
    lit = rim & ~_shift(outer, 1, 1)
    dark = rim & (~_shift(outer, -1, -1) | ~_shift(water, 0, 0) & _shift(water, -2, -2))
    ry, rx = np.nonzero(rim)
    for y, x in zip(ry, rx):
        k = hnoise(x // 3, y // 3, seed)
        c = (164, 160, 154) if k < 0.4 else (144, 140, 136) if k < 0.8 else (184, 180, 172)
        base[y, x] = (*c, 255)
    base[lit] = (*(206, 202, 194), 255)
    base[dark & ~lit] = (*(96, 92, 92), 255)
    dw = depth_inside(water, 6)
    wy, wx = np.nonzero(water)
    for y, x in zip(wy, wx):
        base[y, x] = (*_mix(WATER, WATER_DEEP, min(1.0, dw[y, x] / 6.0) * 0.8), 255)
    shade = water & (~_shift(water, 0, 3) | ~_shift(water, 3, 0))
    base[shade] = (*WATER_SHADE, 255)
    fx, fy = flow
    frames = []
    for f in range(n):
        a = base.copy()
        rr = random.Random(seed * 13)
        for k in range(W * H // 70):
            gx, gy = rr.randrange(W), rr.randrange(H)
            ln = rr.choice((2, 3, 3, 4))
            px, py = (gx + f * 2 * fx) % W, (gy + f * 2 * fy) % H
            for s_ in range(ln):
                qx, qy = int(px + s_ * fx), int(py + s_ * fy)
                if 0 <= qx < W and 0 <= qy < H and water[qy, qx] and not shade[qy, qx]:
                    a[qy, qx] = (*WATER_LIGHT, 255)
        foam = water & (dw <= 1) & ~shade
        fyx = np.argwhere(foam)
        rng = random.Random(seed * 7 + f)
        for i in rng.sample(range(len(fyx)), min(len(fyx), len(fyx) // 9)):
            y, x = fyx[i]
            a[y, x] = (220, 244, 246, 255)
        frames.append(Image.fromarray(a, 'RGBA'))
    wsq = [(x0 + x, y0 + y) for x, y in local if water[y * 16:(y + 1) * 16, x * 16:(x + 1) * 16].mean() > 0.3]
    if clip:
        cx0, cy0 = max(x0, clip[0]), max(y0, clip[1])
        cx1, cy1 = min(x0 + W // 16 - 1, clip[2]), min(y0 + H // 16 - 1, clip[3])
        box = ((cx0 - x0) * 16, (cy0 - y0) * 16, (cx1 - x0 + 1) * 16, (cy1 - y0 + 1) * 16)
        frames = [f.crop(box) for f in frames]
        wsq = [q for q in wsq if cx0 <= q[0] <= cx1 and cy0 <= q[1] <= cy1]
        x0, y0 = cx0, cy0
    return frames, (x0, y0), wsq


# ----------------------------------------------------------------------------- Kenmi trees and cliffs
_SPRUCE = {'big': ('base/trees/big-spruce-tree.png', (78, 0, 114, 66)),
           'medium': ('base/trees/medium-spruce-tree.png', (38, 0, 59, 34)),
           'small': ('base/trees/small-spruce-tree.png', (41, 30, 55, 49))}
_SPRUCE_LIGHT, _SPRUCE_MID = (63, 136, 108), (55, 98, 91)


def spruce(size='big', snow=False, seed=1):
    """A Kenmi spruce (big 32x61, medium 17x32, small 10x15) without its round shadow (the place casts
    its own). snow=True lays snow on the lit side of every tier. Anchor: the foot of the trunk."""
    path, box = _SPRUCE[size]
    im = Image.open(KENMI / path).convert('RGBA').crop(box)
    a = np.array(im)
    a[a[:, :, 3] < 100] = 0
    if snow:
        light = np.all(a[:, :, :3] == _SPRUCE_LIGHT, axis=2) & (a[:, :, 3] > 0)
        mid = np.all(a[:, :, :3] == _SPRUCE_MID, axis=2) & (a[:, :, 3] > 0)
        a[light, :3] = SNOW
        h, w = mid.shape
        for y, x in zip(*np.nonzero(mid)):
            if y > 0 and light[y - 1, x] and hnoise(x, y, seed) < 0.6:
                a[y, x, :3] = SNOW_S
    im = Image.fromarray(a, 'RGBA')
    im = im.crop(im.getbbox())
    return im, meta('spruce-' + size, im, anchor=im.height, notes='Kenmi spruce' + (' with snow' if snow else ''))


_CLIFF = 'base/tiles/cliff/stone-cliff-1-tile.png'
_KGRASS = (62, 137, 72)
_KFRINGE = {(38, 92, 66): 0, (25, 60, 62): 1, (38, 84, 44): 2}
_KSTONE = {(142, 154, 180): (164, 166, 174), (108, 124, 157): (130, 134, 148), (82, 95, 122): (100, 104, 120),
           (60, 66, 88): (74, 78, 94), (38, 43, 68): (50, 52, 68)}
_FRINGE = {'meadow': [(84, 126, 66), (64, 98, 58), (74, 112, 60)], 'snow': [(196, 210, 228), (160, 176, 202), (180, 194, 216)]}


def _recolour(a, top):
    """Kenmi's grass fringe to the meadow or snow, its blue cobbles to a cooler, quieter granite."""
    masks = [(np.all(a[:, :, :3] == src, axis=2) & (a[:, :, 3] > 0), _FRINGE[top][k]) for src, k in _KFRINGE.items()]
    masks += [(np.all(a[:, :, :3] == src, axis=2) & (a[:, :, 3] > 0), _FRINGE[top][k]) for src, k in ((_KGRASS, 0), ((53, 116, 61), 2))]
    masks += [(np.all(a[:, :, :3] == src, axis=2) & (a[:, :, 3] > 0), dst) for src, dst in _KSTONE.items()]
    for m, c in masks:
        a[m, :3] = c


def ledge(w_sq, top_rows=3, face_rows=2, top='meadow', back=True, left=True, right=True, shadow=True):
    """A raised shelf of ground with a cobbled granite face, cut from the Kenmi stone cliff: w_sq squares
    wide, top_rows of shelf (its rocky rim on the back, sides and front lip) and face_rows of cliff below.
    The grass on the shelf is left clear, so the ground painted under it (meadow, snow, a trail) shows
    through, and the grassy fringe takes the meadow or snow colours. Rows: back rim, shelf..., front lip,
    face..., then a soft shadow row. back/left/right=False drop that rim (the shelf runs on off the map)."""
    sheet = Image.open(KENMI / _CLIFF).convert('RGBA')
    rows = [0 if back else 1] + [1] * max(0, top_rows - 2) + [2] + [3] * (face_rows - 1) + [4] + ([5] if shadow else [])
    W, H = w_sq * 16, len(rows) * 16
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for j, r in enumerate(rows):
        for i in range(w_sq):
            c = 1 if (i == 0 and left) else 3 if (i == w_sq - 1 and right) else 2
            im.alpha_composite(sheet.crop((c * 16, r * 16, c * 16 + 16, r * 16 + 16)), (i * 16, j * 16))
    a = np.array(im)
    g = np.all(a[:, :, :3] == _KGRASS, axis=2)
    a[g] = 0
    _recolour(a, top)
    im = Image.fromarray(a, 'RGBA')
    return im, meta('ledge', im, anchor=(top_rows + face_rows) * 16, rows=rows, notes='Kenmi stone ledge.')


def stairs(wide=True, top='meadow'):
    """Stone stairs cut into a ledge face (Kenmi): 3 squares wide (or 1), four rows tall: the first row
    lines up with the ledge's front lip, the last spills a step onto the ground below."""
    sheet = Image.open(KENMI / _CLIFF).convert('RGBA')
    im = sheet.crop((128, 16, 176, 80) if wide else (192, 16, 208, 80))
    a = np.array(im)
    a[np.all(a[:, :, :3] == _KGRASS, axis=2)] = 0
    _recolour(a, top)
    im = Image.fromarray(a, 'RGBA')
    return im, meta('stairs', im, anchor=64, notes='Kenmi stone stairs.')


def kenmi_piece(path, box, faceless=False):
    """A piece cut from a Kenmi sheet at native size, without its soft round shadow."""
    im = Image.open(KENMI / path).convert('RGBA').crop(box)
    a = np.array(im)
    a[a[:, :, 3] <= 110] = 0
    im = Image.fromarray(a, 'RGBA')
    im = im.crop(im.getbbox())
    return im, meta(Path(path).stem, im, anchor=im.height, notes='Kenmi ' + Path(path).stem)


_DECOR = 'base/outdoor-decoration/outdoor-decor.png'
_DECOR_BOX = {
    'rock_s1': (0, 80, 16, 96), 'rock_s2': (16, 80, 32, 96), 'rock_m1': (48, 96, 64, 112), 'rock_m2': (64, 96, 80, 112),
    'rock_round': (128, 64, 144, 80), 'boulder': (64, 144, 80, 160), 'rock_big': (64, 176, 96, 208),
    'rock_cluster': (96, 176, 128, 208), 'rock_heap': (64, 208, 96, 240), 'rock_slab': (96, 208, 128, 240),
    'stump': (16, 96, 32, 112), 'log': (64, 112, 96, 128), 'log_moss': (0, 112, 32, 128),
    'firewood': (0, 208, 16, 224), 'firewood_tall': (0, 224, 16, 256), 'firewood_wide': (16, 224, 48, 256),
    'bush_round': (80, 80, 96, 96), 'bush_leafy': (80, 144, 96, 160), 'bush_dark': (96, 144, 112, 160),
    'bush_dark2': (112, 144, 128, 160), 'fern': (64, 336, 80, 352), 'tall_grass': (96, 32, 112, 48),
    'lavender': (80, 336, 112, 368), 'lavender_s': (112, 352, 128, 368), 'redflower': (80, 368, 112, 400),
    'redflower_s': (112, 384, 128, 400), 'bunting': (64, 240, 96, 272), 'mushroom': (128, 32, 144, 48),
}
_FLOWERS = [(c * 16, r * 16, c * 16 + 16, r * 16 + 16) for r in (0, 1) for c in range(6)] + [(c * 16, 32, c * 16 + 16, 48) for c in (3, 4, 5)]


def decor(name, snow=False):
    """A Kenmi outdoor piece by name (rocks, logs, firewood, bushes, ferns, flowers, bunting). Rocks take
    the same quieter granite as the ledges, and a snow fringe instead of grass when they lie in snow."""
    im, m = kenmi_piece(_DECOR, _DECOR_BOX[name])
    if name.startswith('rock') or name == 'boulder':
        a = np.array(im)
        _recolour(a, 'snow' if snow else 'meadow')
        im = Image.fromarray(a, 'RGBA')
    return im, m


def wildflowers(i):
    """One of Kenmi's wildflower clusters (white, pink, yellow, blue)."""
    return kenmi_piece(_DECOR, _FLOWERS[i % len(_FLOWERS)])


def oak():
    """A big round Kenmi oak, 2.5 x 3.5 squares, trunk at the bottom centre."""
    return kenmi_piece('base/trees/big-oak-tree.png', (72, 0, 124, 64))


def birch():
    """A Kenmi birch in its autumn gold, 1.5 x 4 squares."""
    return kenmi_piece('base/trees/big-birch-tree.png', (32, 0, 64, 64))


def planter(i=0):
    """A Kenmi barrel planted with flowers (green, purple, red, pink, red, blue), 1 square."""
    return kenmi_piece('base/outdoor-decoration/barrels.png', (16 * (i % 6), 32, 16 * (i % 6) + 16, 64))


def water_barrel(i=0):
    return kenmi_piece('base/outdoor-decoration/barrels.png', (16 * (i % 5), 0, 16 * (i % 5) + 16, 32))


_KWATER = {(0, 149, 233): WATER, (0, 205, 249): WATER_LIGHT, (41, 170, 245): _mix(WATER, WATER_LIGHT, 0.4),
           (0, 109, 168): WATER_DEEP, (0, 84, 140): WATER_SHADE}


def cascade(frame=0, top='meadow'):
    """A small waterfall over a ledge face (Kenmi waterfall, 6 frames): 3 squares wide, five rows: the
    stream on the shelf, the lip, two rows of face, the stream below with rocks. Water in the Oasis water
    colours, grass clear so the ground shows, fringe and stones as on the ledges."""
    sheet = Image.open(KENMI / 'base/tiles/waterfall/waterfall-1.png').convert('RGBA')
    im = sheet.crop((frame * 48, 0, frame * 48 + 48, 80))
    a = np.array(im)
    a[np.all(a[:, :, :3] == _KGRASS, axis=2)] = 0
    a[np.all(a[:, :, :3] == (53, 116, 61), axis=2)] = 0
    for src, dst in _KWATER.items():
        a[np.all(a[:, :, :3] == src, axis=2) & (a[:, :, 3] > 0), :3] = dst
    _recolour(a, top)
    im = Image.fromarray(a, 'RGBA')
    return im, meta('cascade', im, anchor=80, notes='Waterfall over a ledge, 6 frames.')


def fence_v(n=1):
    """A post-and-rail fence running north to south, n squares (16 x 16n + 4). Solid."""
    H = n * 16 + 4
    im, d = canvas(16, H)
    d.rectangle([6, 2, 9, H - 1], fill=INK)
    d.line([(7, 3), (7, H - 2)], fill=BEAM_L); d.line([(8, 3), (8, H - 2)], fill=BEAM)
    for y in range(0, H - 4, 16):
        d.rectangle([5, y, 10, y + 6], fill=INK); d.rectangle([6, y + 1, 9, y + 5], fill=BEAM_L)
        d.point([(9, y + 4), (9, y + 5)], fill=BEAM)
    d.rectangle([5, H - 7, 10, H - 1], fill=INK); d.rectangle([6, H - 6, 9, H - 2], fill=BEAM)
    return im, meta('fence-v', im, solid=[(0, y) for y in range(n)], anchor=H - 1, notes='Fence north to south.')


def bread_oven(frame=0):
    """A domed clay bread oven on a stone base, 2x2 squares (32x30), fire glowing in its mouth (frames 0
    to 2) and a wisp of smoke from the vent. Solid: the bottom row."""
    im, d = canvas(32, 30)
    sm = [(16 + (frame % 2), 4 - frame), (18 - frame, 1)]
    for i, (x, y) in enumerate(sm):
        d.ellipse([x - 2, y, x + 2, y + 3], fill=(232, 228, 224, 200 - i * 60))
    d.rectangle([1, 22, 30, 29], fill=INK)
    _rubble(d, 2, 23, 29, 28, 4)
    d.ellipse([3, 6, 28, 30], fill=INK)
    d.ellipse([4, 7, 27, 29], fill=(186, 128, 92))
    d.ellipse([5, 8, 18, 22], fill=(206, 150, 110))
    d.ellipse([7, 9, 13, 14], fill=(226, 172, 128))
    d.rectangle([15, 4, 18, 8], fill=INK); d.rectangle([16, 5, 17, 8], fill=(150, 100, 74))
    d.ellipse([10, 16, 21, 28], fill=INK)
    glow = [(250, 170, 60), (255, 206, 90), (236, 130, 40)]
    d.ellipse([11, 18, 20, 28], fill=glow[frame % 3])
    d.ellipse([13, 21, 18, 28], fill=glow[(frame + 1) % 3])
    d.rectangle([10, 24, 21, 29], fill=INK); d.rectangle([11, 24, 20, 28], fill=(200, 196, 188))
    d.line([(11, 24), (20, 24)], fill=(228, 224, 216))
    return im, meta('bread-oven', im, solid=[(0, 1), (1, 1)], anchor=29, notes='Bread oven, 3 frames.')


def gallery(n=4, seed=1):
    """A lean-to shelter roof on posts against the cliff, the roof of the covered route: n squares long
    (16n x 40), timber posts at the front, plank roof with snow. Only the posts are solid."""
    W = n * 16
    im, d = canvas(W, 40)
    for x in range(2, W, 32):
        d.rectangle([x, 12, x + 3, 39], fill=INK); d.rectangle([x + 1, 12, x + 2, 38], fill=BEAM); d.line([(x + 1, 12), (x + 1, 38)], fill=BEAM_L)
    d.rectangle([W - 5, 12, W - 2, 39], fill=INK); d.rectangle([W - 4, 12, W - 3, 38], fill=BEAM)
    d.rectangle([0, 0, W - 1, 14], fill=INK)
    for y in range(1, 13):
        for x in range(1, W - 1):
            c = (150, 104, 66) if (x // 5 + (y // 4)) % 2 else (130, 88, 56)
            if y % 4 == 0:
                c = (98, 64, 44)
            d.point([(x, y)], fill=c)
    for x in range(1, W - 1):
        d.point([(x, 1)], fill=SNOW); d.point([(x, 2)], fill=SNOW if hnoise(x // 2, 1, seed) < 0.7 else SNOW_S)
        if hnoise(x // 3, 2, seed) < 0.4:
            d.point([(x, 3)], fill=SNOW_S)
    d.line([(1, 13), (W - 2, 13)], fill=(80, 54, 38))
    return im, meta('gallery', im, solid=[(x // 16, 2) for x in list(range(2, W, 32)) + [W - 4]], anchor=39, notes='Covered route roof.')


# ----------------------------------------------------------------------------- houses
def _rubble(d, x0, y0, x1, y1, seed, pal=(STONE, STONE_L, STONE_D)):
    """Coursed rubble: rows of irregular stones, each lit on its top left, with dark joints."""
    base, light, dark = pal
    d.rectangle([x0, y0, x1, y1], fill=dark)
    rng = random.Random(seed)
    y = y0
    row = 0
    while y <= y1:
        hgt = rng.choice((4, 5, 5, 6))
        x = x0 - rng.randint(0, 4)
        while x <= x1:
            w = rng.randint(4, 9)
            sx0, sx1 = max(x0, x + 1), min(x1, x + w - 1)
            sy1 = min(y1, y + hgt - 2)
            if sx1 >= sx0 and sy1 >= y:
                c = base if rng.random() < 0.7 else _mix(base, light, 0.4) if rng.random() < 0.5 else _mix(base, dark, 0.3)
                d.rectangle([sx0, y, sx1, sy1], fill=c)
                d.line([(sx0, y), (sx1 - 1, y)], fill=_lit(c, 22))
                d.point([(sx0, min(sy1, y + 1))], fill=_lit(c, 14))
            x += w
        y += hgt
        row += 1


def cottage(w_sq=5, door_col=1, h_sq=4, wall='stone', roof='slate', snow=True, chimney=True, seed=1,
            shutters=True, broken_roof=False, books=False, glow=True, window_cols=None):
    """A mountain cottage in three-quarter view, w_sq x h_sq squares: a pitched roof with a visible eave
    (slate or timber shingles, a cap of snow with a soft edge), an eave shadow on the wall, rubble or
    limewashed walls with corner quoins and a plinth, a deep doorway under a stone lintel at door_col on
    the bottom row, shuttered windows with warm light and stone sills, a stone chimney.
    broken_roof shows the rafters through a gap in the roof; books fills the windows with book spines.
    Door (door_col, h_sq - 1). Solid: everything but the door square."""
    W, H = w_sq * 16, h_sq * 16
    im, d = canvas(W, H)
    wy0 = H - 36 - (h_sq - 4) * 12
    wy1 = H - 3
    rng = random.Random(seed)
    # --- walls
    d.rectangle([2, wy0, W - 3, wy1 + 1], fill=INK)
    if wall == 'lime':
        d.rectangle([3, wy0 + 1, W - 4, wy1], fill=LIME)
        for i in range(W * 2):
            x, y = rng.randint(3, W - 4), rng.randint(wy0 + 1, wy1)
            d.point([(x, y)], fill=LIME_D if rng.random() < 0.6 else LIME_L)
        d.rectangle([3, wy0 + 1, 5, wy1], fill=LIME_L)
        d.rectangle([W - 7, wy0 + 1, W - 4, wy1], fill=LIME_D)
    else:
        _rubble(d, 3, wy0 + 1, W - 4, wy1, seed)
        d.rectangle([3, wy0 + 1, 4, wy1], fill=_mix(STONE, STONE_L, 0.5))
    for k, y in enumerate(range(wy0 + 4, wy1 - 2, 6)):              # quoins
        for x0 in (3, W - 9):
            wq = 6 if k % 2 == 0 else 4
            xa = x0 if x0 == 3 else W - 4 - wq
            d.rectangle([xa, y, xa + wq - 1, y + 4], fill=STONE_D); d.rectangle([xa, y, xa + wq - 2, y + 3], fill=STONE_L if x0 == 3 else STONE)
    d.rectangle([3, wy1 - 3, W - 4, wy1], fill=STONE_D)              # plinth
    d.line([(3, wy1 - 3), (W - 4, wy1 - 3)], fill=STONE)
    # --- windows
    dx = door_col * 16
    if window_cols is not None:
        cols = list(window_cols)
    else:
        cand = [c for c in range(1, w_sq - 1) if c != door_col] or [c for c in range(w_sq) if c != door_col]
        cols = cand if len(cand) <= 2 else cand[::2]
    rows_y = [wy0 + 10] if h_sq <= 4 else [wy0 + 8, wy0 + 26]
    for ry_i, wyy in enumerate(rows_y):
        for c in (cols if ry_i == len(rows_y) - 1 else sorted(set(cols + [door_col]))):
            if ry_i == len(rows_y) - 1 and c == door_col:
                continue
            wx = c * 16 + 4
            sc = SHUTTER[(seed + c) % len(SHUTTER)]
            if shutters:
                for sx in (wx - 3, wx + 9):
                    d.rectangle([sx, wyy - 1, sx + 2, wyy + 9], fill=INK)
                    d.rectangle([sx + 1, wyy, sx + 1, wyy + 8], fill=sc)
            d.rectangle([wx - 1, wyy - 1, wx + 9, wyy + 9], fill=INK)
            d.rectangle([wx, wyy, wx + 8, wyy + 8], fill=(46, 30, 34))
            if books:
                for k, bc in enumerate(((150, 60, 50), (60, 96, 140), (196, 160, 80), (80, 120, 70), (120, 70, 110), (170, 120, 70))):
                    d.rectangle([wx + 1 + k, wyy + 3 - (k % 2), wx + 1 + k, wyy + 7], fill=bc)
                d.line([(wx + 1, wyy + 8), (wx + 7, wyy + 8)], fill=BEAM)
            else:
                d.rectangle([wx + 1, wyy + 1, wx + 7, wyy + 7], fill=GLASS if glow else (120, 140, 160))
                d.line([(wx + 4, wyy + 1), (wx + 4, wyy + 7)], fill=BEAM_D); d.line([(wx + 1, wyy + 4), (wx + 7, wyy + 4)], fill=BEAM_D)
                d.point([(wx + 2, wyy + 2)], fill=(252, 236, 180))
            d.rectangle([wx - 2, wyy + 9, wx + 10, wyy + 10], fill=INK); d.line([(wx - 1, wyy + 9), (wx + 9, wyy + 9)], fill=STONE_L)
    # --- door: deep doorway under a lintel
    d.rectangle([dx + 2, wy1 - 23, dx + 13, wy1 + 1], fill=INK)
    d.rectangle([dx + 3, wy1 - 22, dx + 12, wy1], fill=(40, 24, 28))
    d.rectangle([dx + 4, wy1 - 20, dx + 12, wy1], fill=WOOD)
    for x in (dx + 7, dx + 10):
        d.line([(x, wy1 - 20), (x, wy1)], fill=_dim(WOOD, 24))
    d.line([(dx + 4, wy1 - 20), (dx + 4, wy1)], fill=_lit(WOOD, 30))
    d.line([(dx + 5, wy1 - 15), (dx + 9, wy1 - 15)], fill=(60, 52, 52)); d.line([(dx + 5, wy1 - 6), (dx + 9, wy1 - 6)], fill=(60, 52, 52))
    d.point([(dx + 11, wy1 - 10)], fill=(230, 200, 120))
    d.rectangle([dx + 1, wy1 - 26, dx + 14, wy1 - 23], fill=INK); d.rectangle([dx + 2, wy1 - 25, dx + 13, wy1 - 24], fill=STONE_L)
    d.line([(dx + 2, wy1 - 25), (dx + 13, wy1 - 25)], fill=(214, 210, 202))
    # --- roof with eave
    rc, rl, rd = (SLATE, SLATE_L, SLATE_D) if roof == 'slate' else (SHINGLE, SHINGLE_L, SHINGLE_D)
    top = 4
    d.polygon([(0, wy0 + 2), (6, top), (W - 7, top), (W - 1, wy0 + 2)], fill=INK)
    d.polygon([(1, wy0), (7, top + 2), (W - 8, top + 2), (W - 2, wy0)], fill=rc)
    for k, y in enumerate(range(top + 5, wy0 - 2, 4)):               # courses of slates, joints staggered
        inset = (wy0 - y) // 4
        d.line([(2 + inset, y), (W - 3 - inset, y)], fill=rd)
        for x in range(3 + inset + (k % 2) * 3, W - 3 - inset, 6):
            d.point([(x, y + 1), (x, y + 2)], fill=rd)
        d.line([(2 + inset, y + 1), (W - 3 - inset, y + 1)], fill=rl if k % 3 == 0 else rc)
    for y in range(top + 2, wy0):                                    # the right of the roof in shade
        for x in range(W // 2 + 6 + (y - top) // 4, W - 1):
            if im.getpixel((x, y))[3] and im.getpixel((x, y))[:3] != INK:
                r_, g_, b_, a_ = im.getpixel((x, y))
                im.putpixel((x, y), (max(0, r_ - 14), max(0, g_ - 14), max(0, b_ - 10), a_))
    d.rectangle([1, wy0 - 1, W - 2, wy0 + 1], fill=rd)                 # eave board
    d.line([(1, wy0 + 2), (W - 2, wy0 + 2)], fill=INK)
    d.line([(2, wy0 - 1), (W - 3, wy0 - 1)], fill=rl)
    for y in range(wy0 + 3, wy0 + 6):                                # eave shadow on the wall
        for x in range(3, W - 3):
            r_, g_, b_, a_ = im.getpixel((x, y))
            if (r_, g_, b_) != INK:
                im.putpixel((x, y), (int(r_ * 0.72), int(g_ * 0.72), int(b_ * 0.76), a_))
    if broken_roof:
        hx0, hx1 = W // 2 - 8, W // 2 + 10
        for y in range(top + 6, wy0 - 3):
            for x in range(hx0 + (y % 3), hx1 - ((y + 1) % 2)):
                im.putpixel((x, y), (40, 28, 30, 255))
        for x in range(hx0 + 2, hx1, 5):
            d.line([(x, top + 6), (x - 2, wy0 - 3)], fill=BEAM)
            d.line([(x + 1, top + 6), (x - 1, wy0 - 3)], fill=BEAM_D)
        d.line([(hx0, top + 6), (hx1, top + 6)], fill=INK)
    if snow:
        for x in range(6, W - 6):
            depth = 5 + int(hnoise(x // 3, 2, seed) * 4) + (2 if 0.3 < hnoise(x // 7, 5, seed) < 0.5 else 0)
            for y in range(top + 1, top + 1 + depth):
                d.point([(x, y)], fill=SNOW if y < top + depth - 1 else SNOW_S)
            if not broken_roof or not (W // 2 - 8 <= x < W // 2 + 10):
                if hnoise(x, 9, seed) < 0.18:
                    d.line([(x, wy0 + 2), (x, wy0 + 3 + int(hnoise(x, 3, seed) * 3))], fill=(214, 230, 244))   # icicles
        d.line([(6, top + 1), (W - 7, top + 1)], fill=SNOW_HI)
        d.line([(1, wy0 - 1), (W - 2, wy0 - 1)], fill=SNOW)
    if chimney:
        cx = W - 22 if w_sq > 4 else W - 18
        d.rectangle([cx, 0, cx + 8, 12], fill=INK); d.rectangle([cx + 1, 1, cx + 7, 11], fill=STONE)
        d.line([(cx + 1, 1), (cx + 1, 11)], fill=STONE_L); d.line([(cx + 6, 2), (cx + 6, 11)], fill=STONE_D)
        d.line([(cx + 1, 5), (cx + 7, 5)], fill=STONE_D)
        d.rectangle([cx - 1, 0, cx + 9, 2], fill=INK); d.line([(cx, 1), (cx + 8, 1)], fill=SNOW if snow else STONE_L)
    solid = [(x, y) for x in range(w_sq) for y in range(h_sq) if (x, y) != (door_col, h_sq - 1)]
    return im, meta('cottage', im, solid=solid, anchor=H - 2, door=(door_col, h_sq - 1),
                    chimney=(W - 22 if w_sq > 4 else W - 18) if chimney else None,
                    notes=f'Mountain cottage {w_sq}x{h_sq}, door ({door_col}, {h_sq - 1}).')


# kept for older callers
def stone_house(w_sq=5, door_col=1, snow=True, chimney=True, seed=1):
    return cottage(w_sq, door_col, 4, snow=snow, chimney=chimney, seed=seed)


def pass_gate(opening=4, seed=3):
    """The stone gate of the pass: two square towers with snow on their caps and a round arch between
    them over a road `opening` squares wide. (opening + 4) x 5 squares. Towers solid; walk through."""
    tw = 2
    W, H = (opening + 2 * tw) * 16, 80
    im, d = canvas(W, H)
    ax0, ax1 = tw * 16, W - tw * 16 - 1
    # the arch and the wall over it
    d.rectangle([ax0 - 2, 14, ax1 + 2, 40], fill=INK)
    _rubble(d, ax0 - 1, 15, ax1 + 1, 39, seed + 1)
    d.rectangle([ax0, 34, ax1, H - 3], fill=(0, 0, 0, 0))
    cx, r = (ax0 + ax1) / 2, (ax1 - ax0) / 2
    d.ellipse([ax0, 26, ax1, 26 + r * 1.1], fill=(0, 0, 0, 0))
    d.arc([ax0 - 1, 25, ax1 + 1, 27 + r * 1.1], 180, 360, fill=INK)
    for k in range(9):                                               # voussoirs
        ang = math.pi + k * math.pi / 8
        x = cx + math.cos(ang) * (r + 2)
        y = 26 + r * 0.55 + math.sin(ang) * (r * 0.55 + 2)
        d.rectangle([x - 2, y - 2, x + 1, y + 1], fill=STONE_L)
    d.rectangle([ax0 - 2, 12, ax1 + 2, 15], fill=INK); d.line([(ax0 - 1, 13), (ax1 + 1, 13)], fill=STONE_L)
    for x in range(ax0, ax1, 4):
        d.point([(x, 12)], fill=SNOW); d.point([(x + 1, 12), (x + 2, 12)], fill=SNOW_HI)
    # the towers
    for x0 in (0, W - tw * 16):
        d.rectangle([x0 + 1, 6, x0 + tw * 16 - 2, H - 2], fill=INK)
        _rubble(d, x0 + 2, 7, x0 + tw * 16 - 3, H - 3, seed + x0)
        d.rectangle([x0 + 2, 7, x0 + 3, H - 3], fill=STONE_L)
        d.rectangle([x0 + tw * 16 - 6, 7, x0 + tw * 16 - 3, H - 3], fill=STONE_D)
        d.rectangle([x0, 2, x0 + tw * 16 - 1, 8], fill=INK)
        d.rectangle([x0 + 1, 3, x0 + tw * 16 - 2, 7], fill=STONE_L)
        for x in range(x0 + 1, x0 + tw * 16 - 1):
            d.point([(x, 2 + int(hnoise(x, 1, seed) * 2))], fill=SNOW)
            d.point([(x, 3)], fill=SNOW_HI)
        d.rectangle([x0 + 11, 22, x0 + 20, 33], fill=INK); d.rectangle([x0 + 12, 23, x0 + 19, 33], fill=(40, 28, 32))
        d.rectangle([x0 + 4, H - 6, x0 + tw * 16 - 5, H - 3], fill=STONE_D)
    solid = [(x, 4) for x in list(range(tw)) + list(range(opening + tw, opening + 2 * tw))]
    return im, meta('pass-gate', im, solid=solid, anchor=H - 2, notes='Gate of the pass, towers solid.')


# ----------------------------------------------------------------------------- walls and fences
def _stone(d, x0, y0, x1, y1, c, rng):
    """One rounded field stone: ink outline, body, a lit top left and a dark lower right."""
    if x1 - x0 < 3 or y1 - y0 < 3:
        return
    d.rounded_rectangle([x0, y0, x1, y1], 2, fill=INK)
    d.rounded_rectangle([x0 + 1, y0 + 1, x1 - 1, y1 - 1], 1, fill=c)
    d.line([(x0 + 2, y0 + 1), (x1 - 2, y0 + 1)], fill=_lit(c, 24))
    d.point([(x0 + 1, y0 + 2)], fill=_lit(c, 14))
    d.line([(x0 + 2, y1 - 1), (x1 - 1, y1 - 1)], fill=_dim(c, 26))
    if rng.random() < 0.18:
        d.point([(x0 + 2 + rng.randint(0, max(0, x1 - x0 - 4)), y0 + 1)], fill=(110, 140, 80))


_FIELD = [(150, 146, 140), (162, 158, 150), (138, 134, 130), (172, 168, 160), (146, 144, 146)]


def stone_wall(n=1, seed=1, snow=False):
    """A drystone field wall n squares long (16n x 22): a bumpy top of rounded capstones, two courses of
    rough field stones packed with dark gaps, moss here and there, a shadowed foot. Solid."""
    W = n * 16
    im, d = canvas(W, 22)
    rng = random.Random(seed)
    for row, (y0, y1) in enumerate(((13, 20), (8, 15))):
        x = -rng.randint(0, 4)
        while x < W:
            w = rng.randint(5, 9)
            yy0 = y0 + rng.randint(0, 1)
            _stone(d, max(0, x), yy0, min(W - 1, x + w), y1 + rng.randint(-1, 0), rng.choice(_FIELD), rng)
            x += w - 1
    x = -rng.randint(0, 3)
    while x < W:                                                     # capstones, seen from above
        w = rng.randint(6, 10)
        top = 3 + rng.randint(0, 2)
        c = rng.choice(_FIELD[:2] + [_FIELD[3]])
        _stone(d, max(0, x), top, min(W - 1, x + w), top + 6, _lit(c, 8), rng)
        x += w - 1
    for x in range(1, W - 1):
        d.point([(x, 21)], fill=(60, 56, 56))
    if snow:
        for x in range(1, W - 1):
            t = 3 + int(hnoise(x // 4, 2, seed) * 2)
            d.line([(x, t), (x, t + 1 + int(hnoise(x // 2, 3, seed) * 2))], fill=SNOW)
            d.point([(x, t)], fill=SNOW_HI)
    return im, meta('stone-wall', im, solid=[(x, 0) for x in range(n)], anchor=21, notes='Drystone wall.')


def stone_wall_v(n=1, seed=1, snow=False):
    """A drystone wall running north to south, n squares (16 x 16n + 6): rounded capstones of every size
    along its top, the end of the wall showing two courses at the foot. Solid."""
    H = n * 16 + 6
    im, d = canvas(16, H)
    rng = random.Random(seed)
    y = 0
    while y < H - 12:
        h = rng.randint(5, 8)
        x0 = 2 + rng.randint(0, 2)
        x1 = 13 - rng.randint(0, 2)
        _stone(d, x0, y, x1, min(H - 10, y + h), _lit(rng.choice(_FIELD), 6), rng)
        if snow and min(H - 10, y + h) - y > 4:
            d.line([(x0 + 2, y + 1), (x1 - 3, y + 1)], fill=SNOW); d.line([(x0 + 3, y + 2), (x1 - 5, y + 2)], fill=SNOW_S)
        if x1 - x0 > 9 and rng.random() < 0.5:
            d.line([(x0 + (x1 - x0) // 2, y + 1), (x0 + (x1 - x0) // 2, min(H - 11, y + h - 1))], fill=INK)
        y += h - 1
    _stone(d, 2, H - 13, 13, H - 7, rng.choice(_FIELD), rng)
    _stone(d, 1, H - 8, 14, H - 2, rng.choice(_FIELD), rng)
    d.line([(2, H - 1), (13, H - 1)], fill=(60, 56, 56))
    return im, meta('stone-wall-v', im, solid=[(0, y) for y in range(n)], anchor=H - 1, notes='Drystone wall, north to south.')


# ----------------------------------------------------------------------------- work and life
def long_table(n=6, seed=2):
    """A long trestle table set for two households, n squares wide (16n x 24): a cloth down the middle,
    bowls, flat bread in baskets, cups and two jugs at true size, sturdy legs. Solid: the bottom row."""
    W = n * 16
    im, d = canvas(W, 24)
    d.rectangle([0, 4, W - 1, 17], fill=INK)
    d.rectangle([1, 5, W - 2, 13], fill=(206, 152, 98)); d.line([(1, 5), (W - 2, 5)], fill=(236, 186, 128))
    d.rectangle([1, 14, W - 2, 16], fill=(146, 96, 60)); d.line([(1, 14), (W - 2, 14)], fill=(110, 70, 46))
    d.rectangle([6, 6, W - 7, 12], fill=(236, 228, 208)); d.line([(6, 6), (W - 7, 6)], fill=(250, 246, 232))
    for x in range(8, W - 8, 6):
        d.point([(x, 12)], fill=(176, 70, 56)); d.point([(x + 3, 12)], fill=(60, 112, 120))
    for x0 in (3, W // 2 - 2, W - 7):
        d.rectangle([x0, 17, x0 + 3, 23], fill=INK); d.rectangle([x0 + 1, 17, x0 + 2, 22], fill=BEAM); d.point([(x0 + 1, 17)], fill=BEAM_L)
    rng = random.Random(seed)
    x = 5
    k = 0
    while x < W - 10:
        kind = ('bowl', 'bread', 'cup', 'bowl', 'jug', 'bread')[k % 6] if k else 'bowl'
        if kind == 'bowl':
            d.ellipse([x, 7, x + 6, 11], fill=INK); d.ellipse([x + 1, 7, x + 5, 9], fill=(150, 90, 60)); d.line([(x + 2, 8), (x + 4, 8)], fill=(196, 120, 60))
            x += 9
        elif kind == 'bread':
            d.ellipse([x, 6, x + 8, 11], fill=INK); d.ellipse([x + 1, 6, x + 7, 10], fill=(206, 168, 104))
            d.ellipse([x + 2, 6, x + 6, 9], fill=(232, 192, 120)); d.point([(x + 3, 7), (x + 5, 8)], fill=(176, 120, 70))
            x += 11
        elif kind == 'cup':
            d.rectangle([x, 6, x + 2, 10], fill=INK); d.point([(x + 1, 7), (x + 1, 8)], fill=(214, 206, 196))
            x += 5
        else:
            d.rectangle([x, 3, x + 4, 10], fill=INK); d.rectangle([x + 1, 4, x + 3, 9], fill=(190, 110, 70)); d.point([(x + 1, 5)], fill=(226, 150, 100))
            x += 7
        k += 1
    return im, meta('long-table', im, solid=[(x, 0) for x in range(n)], anchor=23, notes='Long table set for two households.')


def hearth_pot(frame=0):
    """An outdoor hearth, 2x2 squares (32x34): a ring of stones, a fire, a big pot on an iron tripod and
    steam rising; frames 0 to 2 move the flames and the steam. Solid: the ring (both bottom squares)."""
    im, d = canvas(32, 34)
    for i in range(3):                                               # steam
        y = 2 + ((frame + i) % 3) * 3
        x = 13 + int(math.sin((frame + i) * 2.1) * 3) + i * 2
        d.ellipse([x - 2, y, x + 3, y + 3], fill=(236, 236, 240, 200 - i * 40))
    d.line([(6, 30), (16, 6)], fill=INK); d.line([(26, 30), (16, 6)], fill=INK); d.line([(16, 6), (16, 30)], fill=(60, 56, 60))
    d.line([(16, 7), (16, 13)], fill=(80, 76, 80))
    d.ellipse([7, 14, 25, 27], fill=INK); d.ellipse([8, 15, 24, 26], fill=(54, 50, 54))
    d.ellipse([9, 15, 23, 19], fill=(90, 84, 88)); d.ellipse([10, 16, 22, 18], fill=(150, 104, 66))
    d.arc([8, 15, 24, 26], 120, 200, fill=(110, 104, 108))
    flame = [(230, 120, 40), (250, 190, 70), (255, 236, 150)]
    for k in range(5):
        fx = 9 + k * 3 + ((frame + k) % 2)
        hgt = 3 + (frame + k * 2) % 3
        d.polygon([(fx - 2, 30), (fx, 30 - hgt - 1), (fx + 2, 30)], fill=flame[(frame + k) % 2])
        d.point([(fx, 29)], fill=flame[2])
    for i, x in enumerate(range(1, 31, 5)):
        c = STONE if i % 2 else STONE_L
        d.ellipse([x, 28, x + 6, 33], fill=INK); d.ellipse([x + 1, 28, x + 5, 32], fill=c); d.point([(x + 2, 29)], fill=_lit(c, 26))
    return im, meta('hearth-pot', im, solid=[(0, 1), (1, 1)], anchor=33, notes='Outdoor hearth with a pot, 3 frames.')


def herb_rack(frame=0):
    """A herb drying rack, 3x2 squares (48x30): two posts and a pole hung with bundles of mint, thyme,
    sage and lavender that sway a little between frames. Posts solid."""
    im, d = canvas(48, 30)
    for x0 in (1, 43):
        d.rectangle([x0, 3, x0 + 3, 29], fill=INK); d.rectangle([x0 + 1, 3, x0 + 2, 28], fill=BEAM); d.line([(x0 + 1, 3), (x0 + 1, 28)], fill=BEAM_L)
    d.rectangle([0, 4, 47, 6], fill=INK); d.line([(1, 5), (46, 5)], fill=BEAM_L)
    herbs = [(86, 150, 80), (120, 160, 90), (140, 110, 170), (100, 140, 96), (196, 176, 90), (76, 132, 74)]
    for i, c in enumerate(herbs):
        x = 7 + i * 6
        sway = (1 if (i + frame) % 2 else 0) if frame else 0
        d.line([(x + 1, 7), (x + 1, 9)], fill=(210, 190, 140))
        d.polygon([(x - 1 + sway, 18), (x + 1, 9), (x + 3 + sway, 18)], fill=INK)
        d.polygon([(x + sway, 17), (x + 1, 10), (x + 2 + sway, 17)], fill=c)
        d.point([(x + sway, 16), (x + 1, 12)], fill=_lit(c, 30))
        d.point([(x + 2 + sway, 15)], fill=_dim(c, 30))
    return im, meta('herb-rack', im, solid=[(0, 1), (2, 1)], anchor=29, foot=(1, 46), notes='Herb drying rack, 2 frames.')


def rag_post(frame=0):
    """The weather post: a pole with a rag that snaps in the wind (frames 0 to 2) and a small board of
    marks with the cold mark painted blue. 1x3 squares (16x44). Solid: the foot."""
    im, d = canvas(20, 44)
    d.rectangle([3, 2, 5, 43], fill=INK); d.line([(4, 3), (4, 42)], fill=BEAM_L)
    shapes = [[(5, 4), (17, 6), (15, 9), (19, 12), (5, 11)], [(5, 4), (18, 4), (16, 7), (19, 9), (5, 10)], [(5, 4), (16, 8), (17, 11), (14, 13), (5, 11)]]
    pts = shapes[frame % 3]
    d.polygon(pts, fill=INK)
    inner = [(x - (1 if x > 6 else -1), y + (1 if y < 8 else -1)) for x, y in pts]
    d.polygon(inner, fill=(206, 80, 60))
    d.line([(6, 6), (12, 7)], fill=(236, 130, 100))
    d.rectangle([6, 22, 13, 36], fill=INK); d.rectangle([7, 23, 12, 35], fill=(222, 206, 170))
    for y in range(24, 35, 2):
        d.line([(7, y), (9 if y % 4 else 10, y)], fill=(80, 60, 50))
    d.line([(7, 31), (12, 31)], fill=(60, 110, 190)); d.point([(12, 30), (12, 32)], fill=(60, 110, 190))
    return im, meta('rag-post', im, solid=[(0, 2)], anchor=43, foot=(2, 7), notes='Weather post with a rag, 3 frames.')


def blanket_line(frame=0):
    """Blankets and a mattress airing on a line between two posts, 3x2 squares (48x32), striped wool that
    stirs between two frames. Posts solid; walk under."""
    im, d = canvas(48, 32)
    for x0 in (2, 43):
        d.rectangle([x0, 3, x0 + 3, 31], fill=INK); d.rectangle([x0 + 1, 3, x0 + 2, 30], fill=BEAM); d.line([(x0 + 1, 3), (x0 + 1, 30)], fill=BEAM_L)
    d.line([(4, 6), (44, 7)], fill=(200, 180, 140))
    cloths = [(6, 13, (176, 60, 52), (230, 200, 150)), (21, 10, (70, 96, 140), (220, 214, 196)), (33, 9, (196, 160, 80), (120, 70, 52))]
    for i, (x0, w, c, s) in enumerate(cloths):
        sh = 1 if (frame + i) % 2 else 0
        top, bot = 7, 20 + (i % 2) * 2
        d.polygon([(x0 - 1, top - 1), (x0 + w, top - 1), (x0 + w + sh, bot + 1), (x0 - 1 + sh, bot + 1)], fill=INK)
        d.polygon([(x0, top), (x0 + w - 1, top), (x0 + w - 1 + sh, bot), (x0 + sh, bot)], fill=c)
        for y in range(top + 3, bot, 4):
            d.line([(x0 + (y - top) * sh // 12, y), (x0 + w - 1 + (y - top) * sh // 12, y)], fill=s)
        d.line([(x0, top), (x0 + w - 1, top)], fill=_lit(c, 26))
        d.line([(x0 + w - 1, top + 1), (x0 + w - 1 + sh, bot)], fill=_dim(c, 30))
    return im, meta('blanket-line', im, solid=[(0, 1), (2, 1)], anchor=31, foot=(2, 46), notes='Blankets airing, 2 frames.')


def chopping_block():
    """A chopping block with a hatchet resting in it and split wood beside it, 16x16."""
    im, d = canvas(16, 16)
    d.ellipse([2, 6, 12, 15], fill=INK); d.rectangle([3, 9, 11, 13], fill=(130, 88, 58))
    d.ellipse([3, 6, 11, 10], fill=(214, 176, 124)); d.ellipse([5, 7, 9, 9], fill=(190, 150, 100))
    d.line([(7, 8), (10, 2)], fill=INK, width=2); d.line([(8, 7), (10, 3)], fill=BEAM_L)
    d.polygon([(9, 1), (13, 2), (12, 5), (10, 4)], fill=INK); d.polygon([(10, 2), (12, 2), (11, 4)], fill=(170, 176, 184))
    d.rectangle([12, 11, 15, 14], fill=INK); d.rectangle([13, 12, 14, 13], fill=(206, 160, 110))
    return im, meta('chopping-block', im, anchor=15, notes='Chopping block.')


def log_stack(n=3):
    """Long logs stacked lengthways, n squares wide (16n x 18): round cut ends on the left, bark along. Solid."""
    W = n * 16
    im, d = canvas(W, 18)
    for r, (y, x0) in enumerate(((11, 1), (6, 4), (1, 7))):
        for k in range(3 - r):
            yy = y + 0
            xx = x0 + k * 0
            d.rectangle([xx + 3, yy + k * 0, W - 3 - r * 2, yy + 5], fill=INK)
        d.rectangle([x0 + 3, y + 1, W - 4 - r * 2, y + 4], fill=(120, 82, 56))
        d.line([(x0 + 4, y + 1), (W - 5 - r * 2, y + 1)], fill=(156, 108, 72))
        for x in range(x0 + 8, W - 6, 7):
            d.point([(x, y + 3)], fill=(92, 62, 44))
        d.ellipse([x0, y, x0 + 6, y + 5], fill=INK); d.ellipse([x0 + 1, y + 1, x0 + 5, y + 4], fill=(214, 176, 124)); d.point([(x0 + 3, y + 2)], fill=(170, 124, 82))
    return im, meta('log-stack', im, solid=[(x, 0) for x in range(n)], anchor=17, notes='Log stack.')


def sawhorse():
    """A sawhorse with a plank across it and a saw leaning on it, 2x1 squares (32x20). Solid."""
    im, d = canvas(32, 20)
    for x in (5, 24):
        d.line([(x - 3, 19), (x, 8)], fill=INK, width=2); d.line([(x + 3, 19), (x, 8)], fill=INK, width=2)
        d.line([(x - 2, 18), (x, 9)], fill=BEAM_L)
    d.rectangle([1, 7, 30, 10], fill=INK); d.line([(2, 8), (29, 8)], fill=BEAM_L); d.line([(2, 9), (29, 9)], fill=BEAM)
    d.rectangle([0, 3, 31, 7], fill=INK); d.rectangle([1, 4, 30, 6], fill=(214, 176, 124)); d.line([(1, 4), (30, 4)], fill=(240, 206, 156))
    d.polygon([(14, 11), (22, 17), (21, 19), (13, 13)], fill=INK); d.polygon([(15, 12), (21, 17), (20, 18), (14, 13)], fill=(180, 186, 194))
    d.rectangle([12, 10, 15, 13], fill=INK); d.point([(13, 11), (14, 12)], fill=BEAM_L)
    return im, meta('sawhorse', im, solid=[(0, 0), (1, 0)], anchor=19, notes='Sawhorse with a plank.')


def sled():
    """A wooden sled leaning on its side against nothing but the snow, 16x14."""
    im, d = canvas(16, 14)
    d.rectangle([1, 3, 14, 8], fill=INK); d.rectangle([2, 4, 13, 7], fill=(184, 128, 80)); d.line([(2, 4), (13, 4)], fill=(220, 168, 112))
    d.line([(1, 11), (14, 11)], fill=INK); d.line([(0, 10), (1, 11)], fill=INK); d.line([(14, 11), (15, 9)], fill=INK)
    for x in (3, 12):
        d.line([(x, 8), (x, 11)], fill=INK)
    d.line([(2, 12), (13, 12)], fill=(150, 154, 160))
    return im, meta('sled', im, anchor=13, notes='Sled.')


def cairn_big(seed=1):
    """A tall cairn of flat granite stones, 16x34, solid 1x1."""
    im, d = canvas(16, 34)
    rng = random.Random(seed)
    y = 27
    w = 14
    i = 0
    while w >= 4:
        x0 = (16 - w) // 2 + rng.randint(-1, 1)
        hgt = 6 if w > 8 else 5
        d.ellipse([x0, y, x0 + w - 1, y + hgt], fill=INK)
        c = STONE if i % 2 else _mix(STONE, STONE_L, 0.4)
        d.ellipse([x0 + 1, y + 1, x0 + w - 2, y + hgt - 1], fill=c)
        d.line([(x0 + 2, y + 2), (x0 + w // 2, y + 1)], fill=_lit(c, 30))
        y -= hgt - 1
        w -= 2 if i % 2 else 1
        i += 1
    return im, meta('cairn', im, solid=[(0, 0)], anchor=33, notes='Tall cairn.')


def rain_vessel(full=False, stick=True):
    """A clay vessel on a stand for catching rain, 12x22, with a measuring stick standing in it. Solid 1x1."""
    im, d = canvas(12, 22)
    oy = 4
    d.rectangle([2, oy + 12, 3, oy + 17], fill=INK); d.rectangle([8, oy + 12, 9, oy + 17], fill=INK)
    d.ellipse([0, oy + 3, 11, oy + 13], fill=INK); d.ellipse([1, oy + 4, 10, oy + 12], fill=(190, 110, 70)); d.ellipse([2, oy + 5, 5, oy + 8], fill=(220, 150, 100))
    d.ellipse([2, oy + 2, 9, oy + 5], fill=INK); d.ellipse([3, oy + 3, 8, oy + 4], fill=(90, 140, 190) if full else (60, 40, 40))
    if stick:
        d.rectangle([6, 0, 7, oy + 4], fill=INK); d.point([(6, 1), (6, 3), (6, 5)], fill=(236, 220, 180))
    return im, meta('rain-vessel', im, solid=[(0, 0)], anchor=21, notes='Rain vessel' + (' full' if full else ''))


def woodpile():
    """Split firewood stacked tight under a little plank roof between two posts, 2x1 squares (32x24):
    rows of pale log ends with bark between them, a dusting of snow on the roof. Solid."""
    im, d = canvas(32, 24)
    for x in (1, 28):
        d.rectangle([x, 4, x + 2, 23], fill=INK); d.line([(x + 1, 5), (x + 1, 22)], fill=BEAM_L)
    d.rectangle([3, 7, 28, 23], fill=(96, 62, 42))
    rng = random.Random(3)
    for r, y in enumerate((18, 13, 8)):
        x = 4 + (2 if r % 2 else 0)
        while x < 26:
            c = rng.choice(((214, 176, 124), (204, 164, 112), (224, 188, 138)))
            d.ellipse([x, y, x + 5, y + 5], fill=(70, 44, 32)); d.ellipse([x, y, x + 4, y + 4], fill=c)
            d.point([(x + 2, y + 2)], fill=(166, 120, 78)); d.point([(x + 1, y + 1)], fill=_lit(c, 16))
            x += 5
    d.polygon([(0, 6), (31, 2), (31, 5), (0, 9)], fill=INK)
    d.polygon([(1, 6), (30, 3), (30, 4), (1, 7)], fill=(150, 104, 66))
    d.line([(1, 6), (30, 2)], fill=SNOW)
    return im, meta('woodpile', im, solid=[(0, 0), (1, 0)], anchor=23, notes='Woodpile under a plank roof.')


def blanket_pile(seed=1):
    """Folded wool blankets stacked on a mat, 16x14, solid 1x1."""
    im, d = canvas(16, 14)
    cols = [(176, 60, 52), (70, 96, 140), (196, 160, 80), (120, 140, 90), (226, 214, 190)]
    rng = random.Random(seed)
    for k, y in enumerate((9, 6, 3)):
        c = cols[(seed + k) % len(cols)]
        x0 = 1 + rng.randint(0, 1)
        d.rectangle([x0, y, x0 + 12, y + 4], fill=INK); d.rectangle([x0 + 1, y + 1, x0 + 11, y + 3], fill=c)
        d.line([(x0 + 1, y + 1), (x0 + 11, y + 1)], fill=_lit(c, 26)); d.line([(x0 + 4, y + 2), (x0 + 4, y + 3)], fill=_dim(c, 30))
    return im, meta('blankets', im, solid=[(0, 0)], anchor=13, notes='Folded blankets.')


def vane():
    """A weather vane on a tall post, 16x40: an iron arrow with a feathered tail over the four arms of the
    compass, each with a small knob. Solid foot."""
    im, d = canvas(16, 40)
    d.rectangle([7, 8, 8, 39], fill=INK); d.point([(7, 10), (7, 20), (7, 30)], fill=(150, 150, 160))
    d.line([(2, 14), (13, 14)], fill=INK); d.line([(7, 11), (7, 17)], fill=INK)
    for x, y in ((2, 14), (13, 14), (7, 11), (7, 17)):
        d.point([(x, y)], fill=(200, 170, 90))
    d.line([(1, 5), (14, 5)], fill=INK); d.line([(1, 6), (14, 6)], fill=(60, 60, 70))
    d.polygon([(14, 2), (15, 5), (14, 9), (11, 5)], fill=INK)
    d.polygon([(0, 2), (4, 3), (4, 8), (0, 9), (2, 5)], fill=INK); d.polygon([(1, 3), (3, 4), (3, 7), (1, 8)], fill=(200, 80, 60))
    d.rectangle([5, 37, 10, 39], fill=INK)
    return im, meta('vane', im, solid=[(0, 2)], anchor=39, foot=(5, 10), notes='Weather vane.')


def pine(snow=False, seed=1):
    """Kept for older callers: now the Kenmi big spruce."""
    return spruce('big', snow, seed)


def stone_steps(w_sq=2, n=3):
    """Flat stone steps laid in the ground, w_sq x n squares, a decal."""
    im, d = canvas(w_sq * 16, n * 16)
    for i in range(n * 2):
        y = i * 8
        d.rectangle([1, y + 1, w_sq * 16 - 2, y + 7], fill=STONE_D)
        d.rectangle([2, y + 1, w_sq * 16 - 3, y + 5], fill=STONE)
        d.line([(2, y + 1), (w_sq * 16 - 3, y + 1)], fill=STONE_L)
    return im, meta('steps', im, anchor=n * 16, notes='Stone steps.')


def flat_stones(n=3, seed=1):
    """Flat stepping slabs set in the grass, n of them in a row going down (16 x 16n), a decal."""
    im, d = canvas(16, n * 16)
    rng = random.Random(seed)
    for i in range(n):
        x, y = 2 + rng.randint(-1, 2), i * 16 + 3 + rng.randint(0, 3)
        d.ellipse([x, y + 1, x + 11, y + 8], fill=STONE_D); d.ellipse([x, y, x + 11, y + 7], fill=STONE)
        d.ellipse([x + 2, y + 1, x + 7, y + 3], fill=STONE_L)
    return im, meta('flat-stones', im, anchor=n * 16, notes='Flat stones.')


def footbridge(n=3):
    """A plank footbridge with a rail on each side, crossing a stream that runs east: n squares wide
    (the road's width) and 2 squares long (16n x 34), flat. Walk across."""
    W = n * 16
    im, d = canvas(W, 34)
    d.rectangle([1, 1, W - 2, 32], fill=INK)
    d.rectangle([2, 2, W - 3, 31], fill=(196, 146, 96))
    for y in range(2, 32, 3):
        d.line([(2, y), (W - 3, y)], fill=(156, 108, 68)); d.line([(2, y + 1), (W - 3, y + 1)], fill=(222, 172, 116))
    for x0 in (0, W - 4):
        d.rectangle([x0, 0, x0 + 3, 33], fill=INK); d.rectangle([x0 + 1, 1, x0 + 2, 32], fill=BEAM); d.line([(x0 + 1, 1), (x0 + 1, 32)], fill=BEAM_L)
        for y in (0, 15, 30):
            d.rectangle([x0, y, x0 + 3, y + 3], fill=INK); d.rectangle([x0 + 1, y + 1, x0 + 2, y + 2], fill=BEAM_D)
    return im, meta('footbridge', im, anchor=34, notes='Footbridge, walkable.')


def signpost(seed=1):
    """A wooden signpost with two arrow boards (blank: the words are spoken), 16x30. Solid foot."""
    im, d = canvas(18, 30)
    d.rectangle([7, 4, 9, 29], fill=INK); d.line([(8, 5), (8, 28)], fill=BEAM_L)
    d.polygon([(1, 6), (14, 6), (17, 9), (14, 12), (1, 12)], fill=INK); d.polygon([(2, 7), (14, 7), (16, 9), (14, 11), (2, 11)], fill=(196, 146, 96))
    d.polygon([(16, 14), (3, 14), (0, 17), (3, 20), (16, 20)], fill=INK); d.polygon([(15, 15), (3, 15), (1, 17), (3, 19), (15, 19)], fill=(176, 126, 80))
    d.line([(4, 9), (12, 9)], fill=(140, 96, 60)); d.line([(5, 17), (13, 17)], fill=(130, 88, 56))
    return im, meta('signpost', im, solid=[(0, 1)], anchor=29, foot=(5, 12), notes='Signpost.')


def skep(seed=0):
    """A straw beehive (skep) on a little wooden stand, 14x18, solid 1x1: coiled straw bands, a dark
    entrance at the foot, two bees about."""
    im, d = canvas(14, 18)
    d.rectangle([1, 14, 12, 17], fill=INK); d.rectangle([2, 14, 11, 16], fill=BEAM_L)
    d.ellipse([1, 1, 12, 16], fill=INK)
    d.ellipse([2, 2, 11, 15], fill=(206, 164, 86))
    for k, y in enumerate(range(4, 14, 3)):
        d.line([(3, y), (10, y)], fill=(170, 128, 62))
    d.ellipse([3, 3, 6, 7], fill=(232, 196, 116))
    d.rectangle([6, 12, 8, 14], fill=(50, 34, 30))
    for bx, by in ((11 + seed % 2, 3), (1, 6 + seed % 3)):
        if 0 <= bx < 14:
            d.point([(bx, by)], fill=(40, 30, 20)); d.point([(bx + 1 if bx < 13 else bx, by)], fill=(236, 200, 60))
    return im, meta('skep', im, solid=[(0, 0)], anchor=17, notes='Straw beehive.')


def slates(n=2):
    """A stack of new roof slates and a bundle of laths for the repair, n squares wide (16n x 14). Solid."""
    W = n * 16
    im, d = canvas(W, 14)
    for k in range(4):
        y = 9 - k * 2
        d.rectangle([2 + k, y, 15 + k, y + 3], fill=INK); d.rectangle([3 + k, y + 1, 14 + k, y + 2], fill=SLATE_L if k % 2 else SLATE)
    d.rectangle([18, 6, W - 2, 12], fill=INK)
    for y in (7, 9, 11):
        d.line([(19, y), (W - 3, y)], fill=(206, 160, 104))
    d.line([(22, 6), (22, 12)], fill=(150, 120, 80)); d.line([(W - 6, 6), (W - 6, 12)], fill=(150, 120, 80))
    return im, meta('slates', im, solid=[(x, 0) for x in range(n)], anchor=13, notes='Roof slates and laths.')
