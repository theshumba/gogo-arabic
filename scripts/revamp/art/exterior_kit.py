"""Exterior kit for the Oasis village: buildings, nature, ground and props.

Every piece is drawn at native 16 px with PIL and returned as an RGBA image plus a metadata
dict {'name', 'size', 'solid', 'anchor', 'notes'}. Nothing is ever resized.
Light comes from the top left everywhere: lit tops and left edges, shaded fronts and right
edges, cast shadows fall to the bottom right (see cast_shadow()).

Run python3 scripts/revamp/art/exterior_sheet.py to see every piece on a sheet.
"""
import math
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SQ = 16
INK = (44, 24, 21)
SHADOW = (40, 20, 16)

# ----------------------------------------------------------------------------- palettes
# Sand: four tones used as ground patches; each patch gets a lit rim (top left) and a
# shaded rim (bottom right).
GROUND = {
    'sand_light': dict(fill=(234, 198, 144), alt=(230, 192, 138), spk=(240, 206, 152), rip=(226, 188, 134)),
    'sand_mid':   dict(fill=(226, 186, 130), alt=(220, 180, 124), spk=(232, 194, 138), rip=(214, 174, 118)),
    'sand_dark':  dict(fill=(216, 176, 122), alt=(210, 170, 116), spk=(222, 182, 128), rip=(206, 166, 112)),
    'sand_deep':  dict(fill=(206, 164, 112), alt=(200, 158, 106), spk=(212, 170, 118), rip=(196, 154, 102)),
    'path':       dict(fill=(194, 146, 100), alt=(188, 140, 94),  spk=(204, 158, 112), rip=(182, 134, 90)),
    'earth':      dict(fill=(184, 138, 98),  alt=(176, 130, 90),  spk=(192, 146, 106), rip=(168, 122, 84)),
    'wet':        dict(fill=(176, 134, 100), alt=(168, 126, 92),  spk=(184, 142, 108), rip=(160, 118, 84)),
    'grass':      dict(fill=(122, 156, 78),  alt=(112, 148, 72),  spk=(140, 172, 88),  rip=(100, 136, 64)),
    'straw':      dict(fill=(222, 184, 100), alt=(212, 172, 90),  spk=(236, 204, 120), rip=(198, 156, 80)),
    'shade':      dict(fill=(208, 166, 116), alt=(202, 160, 110), spk=(212, 172, 122), rip=(198, 156, 106)),
}


def _lit(c, k=16):
    return tuple(min(255, v + k) for v in c)


def _dim(c, k=16):
    return tuple(max(0, v - k) for v in c)


def _mix(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def canvas(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def hnoise(x, y, seed=0):
    """Cheap repeatable noise in 0..1."""
    n = (x * 374761393 + y * 668265263 + seed * 2147483647) & 0xFFFFFFFF
    n = (n ^ (n >> 13)) * 1274126177 & 0xFFFFFFFF
    return ((n ^ (n >> 16)) & 0xFFFF) / 65535.0


def value_noise(w, h, cell, seed):
    """Smooth 2D noise array (h, w) in 0..1 with lattice spacing `cell` px."""
    gw, gh = w // cell + 3, h // cell + 3
    rng = np.random.RandomState(seed)
    g = rng.rand(gh, gw)
    ys, xs = np.mgrid[0:h, 0:w]
    fx, fy = xs / cell, ys / cell
    x0, y0 = fx.astype(int), fy.astype(int)
    tx, ty = fx - x0, fy - y0
    tx, ty = tx * tx * (3 - 2 * tx), ty * ty * (3 - 2 * ty)
    a = g[y0, x0] * (1 - tx) + g[y0, x0 + 1] * tx
    b = g[y0 + 1, x0] * (1 - tx) + g[y0 + 1, x0 + 1] * tx
    return a * (1 - ty) + b * ty


def outline(im, color=INK, diagonal=False):
    """Add a one pixel outline around everything opaque (image must have a 1 px empty margin)."""
    a = np.array(im)
    op = a[:, :, 3] > 0
    ring = np.zeros_like(op)
    ring[1:, :] |= op[:-1, :]
    ring[:-1, :] |= op[1:, :]
    ring[:, 1:] |= op[:, :-1]
    ring[:, :-1] |= op[:, 1:]
    if diagonal:
        ring[1:, 1:] |= op[:-1, :-1]
        ring[:-1, :-1] |= op[1:, 1:]
        ring[1:, :-1] |= op[:-1, 1:]
        ring[:-1, 1:] |= op[1:, :-1]
    ring &= ~op
    a[ring] = (*color, 255)
    return Image.fromarray(a, 'RGBA')


def pad(im, l=1, t=1, r=1, b=1):
    out = Image.new('RGBA', (im.width + l + r, im.height + t + b), (0, 0, 0, 0))
    out.alpha_composite(im, (l, t))
    return out


def meta(name, img, solid=(), anchor=None, notes='', **extra):
    d = {'name': name, 'size': img.size, 'solid': list(solid),
         'anchor': img.height if anchor is None else anchor, 'notes': notes}
    d.update(extra)
    return d


def cast_shadow(img, anchor=None, reach=0.40, drop=0.16, alpha=80, foot=None, contact=70):
    """Shadow of a standing piece for the ground layer, light from the top left.

    Returns (shadow_image, (dx, dy)): paste it onto the ground at the piece's top left plus
    (dx, dy), before the piece itself. Every pixel above the base line is projected to the
    right and a little down, so tall things throw long shadows and a roof edge throws one
    that follows its outline. A darker contact band sits right under the base.
    foot = (x0, x1) the footprint width for the contact band (default: whole width)."""
    a = np.array(img)
    op = a[:, :, 3] > 40
    h, w = op.shape
    anchor = h if anchor is None else anchor
    pad_x, pad_y = int(anchor * reach) + 4, int(anchor * drop) + 5
    mask = np.zeros((h + pad_y, w + pad_x), dtype=bool)
    ys, xs = np.nonzero(op[:anchor])
    for y, x in zip(ys, xs):
        hh = anchor - y
        sx, sy = x + int(round(hh * reach)), anchor + int(round(hh * drop))
        mask[sy:sy + 2, sx:sx + 2] = True
        # fill the run between neighbouring heights so the shadow has no holes
        mask[anchor + int(round((hh - 1) * drop)):sy + 1, sx - 1:sx + 1] = True
    out = np.zeros(mask.shape + (4,), dtype=np.uint8)
    out[mask] = (*SHADOW, alpha)
    fx0, fx1 = foot if foot else (0, w)
    cx, cw = (fx0 + fx1) / 2.0, (fx1 - fx0) / 2.0
    for y in range(-1, 3):
        half = cw + 1 - abs(y) * 1.2
        for x in range(int(cx - half), int(cx + half) + 1):
            yy = anchor + y
            if 0 <= yy < out.shape[0] and 0 <= x < out.shape[1]:
                out[yy, x] = (*SHADOW, max(int(out[yy, x, 3]), contact))
    return Image.fromarray(out, 'RGBA'), (0, 0)


def with_shadow(img, anchor=None, **kw):
    """The piece drawn over its own cast shadow (for the kit sheet and quick looks).
    Returns (image, (ox, oy)) where (ox, oy) is where the piece sits inside the image."""
    sh, _ = cast_shadow(img, anchor, **kw)
    w, h = max(sh.width, img.width), max(sh.height, img.height)
    out = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    out.alpha_composite(sh)
    out.alpha_composite(img)
    return out


# ----------------------------------------------------------------------------- ground
def squares_mask(squares, w_px, h_px):
    m = np.zeros((h_px, w_px), dtype=bool)
    for sx, sy in squares:
        m[sy * SQ:(sy + 1) * SQ, sx * SQ:(sx + 1) * SQ] = True
    return m


def organic_mask(squares, w_px, h_px, seed=1, wobble=3.2, soften=5):
    """Turn a list of squares into a soft organic blob: blur the squares, push the edge about
    with noise, threshold. Corners round off and the edge wanders by a few pixels."""
    m = Image.fromarray((squares_mask(squares, w_px, h_px) * 255).astype(np.uint8), 'L')
    # grow the mask by half a blur radius so blobs reach the edge of their squares
    blur = np.array(m.filter(ImageFilter.GaussianBlur(soften))).astype(float) / 255.0
    n1 = value_noise(w_px, h_px, 7, seed) - 0.5
    n2 = value_noise(w_px, h_px, 3, seed + 17) - 0.5
    field = blur + (n1 * 0.6 + n2 * 0.10) * (wobble / 3.2)
    return field > 0.5


def _shift(m, dx, dy):
    out = np.zeros_like(m)
    h, w = m.shape
    ys, ye = max(0, dy), min(h, h + dy)
    xs, xe = max(0, dx), min(w, w + dx)
    out[ys:ye, xs:xe] = m[ys - dy:ye - dy, xs - dx:xe - dx]
    return out


_BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16.0


def depth_inside(mask, maxd=5):
    """For each masked pixel, how many one pixel erosions it survives (0 = on the edge)."""
    d = np.zeros(mask.shape, dtype=int)
    cur = mask.copy()
    for k in range(1, maxd + 1):
        er = cur & _shift(cur, 1, 0) & _shift(cur, -1, 0) & _shift(cur, 0, 1) & _shift(cur, 0, -1)
        d[er] = k
        cur = er
    return d


def paint_patch(ground, squares, kind='sand_light', seed=1, rim=True, wobble=2.2, soften=5,
                origin=(0, 0), ripples=True, rim_width=2):
    """Paint a natural patch of ground onto `ground` (a PIL image) over the given (sx, sy)
    squares. The edge is soft and organic and breaks up into an ordered dither over the last two
    pixels, so there are no stair steps and no hard outline: the patch fades into what is under it.
    Sand gets soft ripples and speckle; a path gets slightly darker edges and a lighter worn centre.
    `origin` is the top left square of `ground` in the same square coordinates (usually (0, 0))."""
    ox, oy = origin
    sq = [(sx - ox, sy - oy) for sx, sy in squares]
    w, h = ground.size
    pal = GROUND[kind]
    mask = organic_mask(sq, w, h, seed, wobble, soften)
    if not mask.any():
        return mask
    d = depth_inside(mask, 4)
    thr = np.tile(_BAYER, (h // 4 + 1, w // 4 + 1))[:h, :w] + (value_noise(w, h, 3, seed + 5) - 0.5) * 0.25
    prob = np.where(d == 0, 0.30, np.where(d == 1, 0.62, np.where(d == 2, 0.88, 1.0)))
    paint = mask & (thr < prob)
    n = value_noise(w, h, 9, seed + 3)
    n2 = value_noise(w, h, 2, seed + 9)
    col = np.zeros((h, w, 3), dtype=np.uint8)
    col[:] = pal['fill']
    col[(n > 0.66) | ((n2 > 0.88) & (n > 0.45))] = pal['alt']
    col[n2 < 0.10] = pal['spk']
    if ripples and kind.startswith('sand'):
        rp = np.zeros((h, w), dtype=bool)
        rng = np.random.RandomState(seed + 31)
        for _ in range(max(2, int(mask.sum() / 190))):
            x0, y0 = rng.randint(0, w), rng.randint(0, h)
            for i in range(rng.randint(4, 9)):
                x = x0 + i
                y = y0 + int(round(math.sin(i / 2.2 + rng.rand()) * 0.7))
                if 0 <= x < w and 0 <= y < h:
                    rp[y, x] = True
        col[rp] = pal['rip']
    if kind == 'path':
        worn = (d >= 3) & (n > 0.38)
        col[worn] = _lit(pal['fill'], 16)
        col[(d <= 1) & paint] = _dim(pal['fill'], 16)
        stones = (hnoise_grid(w, h, seed + 2) < 0.006) & mask
        col[stones] = _dim(pal['fill'], 30)
    elif kind in ('grass', 'straw'):
        col[(d <= 1) & paint] = _dim(pal['fill'], 14)
    arr = np.array(ground)
    arr[paint, :3] = col[paint]
    arr[paint, 3] = 255
    ground.paste(Image.fromarray(arr, 'RGBA'))
    return mask


def hnoise_grid(w, h, seed):
    ys, xs = np.mgrid[0:h, 0:w]
    n = (xs * 374761393 + ys * 668265263 + seed * 2147483647) & 0xFFFFFFFF
    n = (n ^ (n >> 13)) * 1274126177 & 0xFFFFFFFF
    return ((n ^ (n >> 16)) & 0xFFFF) / 65535.0


def base_sand(w_sq, h_sq, seed=3):
    """Mid sand with ripples, the sheet everything else is laid over."""
    w, h = w_sq * SQ, h_sq * SQ
    g = Image.new('RGBA', (w, h), (*GROUND['sand_mid']['fill'], 255))
    paint_patch(g, [(x, y) for x in range(w_sq) for y in range(h_sq)], 'sand_mid', seed, rim=False,
                wobble=0, soften=1)
    return g


def scatter_dots(ground, squares, color, n, seed, size=(1, 1), origin=(0, 0)):
    """Pebbles and specks: n small dots on random pixels inside the squares."""
    rng = random.Random(seed)
    d = ImageDraw.Draw(ground)
    sq = [(sx - origin[0], sy - origin[1]) for sx, sy in squares]
    for _ in range(n):
        sx, sy = rng.choice(sq)
        x, y = sx * SQ + rng.randint(1, SQ - 3), sy * SQ + rng.randint(1, SQ - 3)
        d.rectangle([x, y, x + size[0] - 1, y + size[1] - 1], fill=color)


def pebbles(ground, squares, seed=5, n=6, origin=(0, 0)):
    """Small stones: a 2 or 3 px lit pebble with a dark pixel underneath."""
    rng = random.Random(seed)
    d = ImageDraw.Draw(ground)
    sq = [(sx - origin[0], sy - origin[1]) for sx, sy in squares]
    for _ in range(n):
        sx, sy = rng.choice(sq)
        x, y = sx * SQ + rng.randint(1, SQ - 5), sy * SQ + rng.randint(1, SQ - 4)
        w = rng.choice((2, 3, 3))
        d.rectangle([x, y + 1, x + w - 1, y + 1], fill=(150, 112, 86))
        d.rectangle([x, y, x + w - 2, y], fill=(208, 178, 146))
        d.point([(x + w - 1, y)], fill=(176, 140, 108))
        d.line([(x + 1, y + 2), (x + w, y + 2)], fill=(172, 128, 92))


def footprints(ground, x, y, steps=6, direction='up', seed=2):
    """Pairs of small prints leading to a door. (x, y) is the pixel where the last print sits;
    the trail runs away from it, down the picture when direction is 'up'."""
    rng = random.Random(seed)
    d = ImageDraw.Draw(ground)
    dark = (176, 132, 90)
    dy = 1 if direction == 'up' else -1
    for i in range(steps):
        px = x + (3 if i % 2 else -2) + rng.randint(-1, 1)
        py = y + dy * (i * 4)
        d.rectangle([px, py, px + 1, py + 2], fill=dark)
        d.point([(px, py - 1)], fill=dark)


def sand_drift(ground, x, y, w, seed=4):
    """A low dune w px wide with its base on row y: a lit crest on the left, a shaded lee on the
    right, and a soft shadow line where it meets the flat sand."""
    d = ImageDraw.Draw(ground)
    rng = random.Random(seed)
    lit, mid, shade, deep = (255, 238, 192), (238, 202, 148), (200, 152, 102), (176, 130, 88)
    peak = int(w * 0.38)
    top = []
    for i in range(w):
        t = i / max(1, w - 1)
        hgt = int(round(math.sin(min(1.0, t * 1.02) * math.pi) ** 0.8 * 5))
        top.append(hgt)
    for i, hgt in enumerate(top):
        x0 = x + i
        for k in range(hgt):
            yy = y - k
            if i > peak:
                c = shade if k < hgt - 1 else mid
                if k < 1:
                    c = deep
            else:
                c = lit if k >= hgt - 2 else mid
            d.point([(x0, yy)], fill=c)
        d.point([(x0, y + 1)], fill=deep if hgt else shade)
    for i in range(0, w - 3, 5):
        d.point([(x + i + 1, y - 1 - rng.randint(0, 1))], fill=lit)


# ----------------------------------------------------------------------------- buildings
WALL_LIT = (236, 188, 134)
WALL = (216, 164, 110)
WALL_SH = (188, 134, 90)
WALL_DK = (150, 100, 68)
ROOF_LIP = (246, 216, 164)      # lit top of a parapet or roof edge
ROOF_TOP = (232, 190, 136)      # flat roof floor
ROOF_SH = (200, 148, 100)       # parapet inner face / lip front
ROOF_CAST = (222, 178, 126)     # shadow thrown on the roof by a parapet
BEAM = (116, 72, 46)
BEAM_L = (180, 120, 76)
BEAM_D = (78, 46, 32)
DOOR_IN = (40, 24, 28)
PLINTH = (176, 134, 102)
PLINTH_L = (206, 168, 130)


def _rect(d, x0, y0, x1, y1, fill=None, outline=None):
    if y1 < y0 or x1 < x0:
        return
    d.rectangle([x0, y0, x1, y1], fill=fill, outline=outline)


def _speckle(im, box, colors, density, seed):
    """Sprinkle 1 px dabs of the given colours over a box (only on opaque pixels)."""
    x0, y0, x1, y1 = box
    px = im.load()
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if px[x, y][3] == 0:
                continue
            r = hnoise(x, y, seed)
            if r < density:
                px[x, y] = (*colors[int(hnoise(y, x, seed + 5) * len(colors)) % len(colors)], 255)


def _wall_face(im, d, x0, y0, x1, y1, seed, base=WALL):
    """A mud-brick front wall: plaster with dabs, faint courses, bare brick where plaster fell, damp
    streaks under the roof lip, a lit left edge, a shaded right edge and a dirt splash at the foot."""
    _rect(d, x0, y0, x1, y1, fill=base)
    _speckle(im, (x0, y0, x1, y1), [_lit(base, 8), _dim(base, 9), _dim(base, 16)], 0.11, seed)
    rng = random.Random(seed)
    for _ in range((x1 - x0) // 9 + 1):                          # faint plaster seams
        sx, sy = rng.randint(x0 + 2, x1 - 8), rng.randint(y0 + 6, y1 - 8)
        d.line([(sx, sy), (sx + rng.randint(3, 6), sy)], fill=_dim(base, 14))
        d.line([(sx + 1, sy + 1), (sx + 3, sy + 1)], fill=_lit(base, 10))
    for _ in range(max(1, (x1 - x0) // 28)):                      # a patch where the plaster has fallen: bare brick
        bx, by = rng.randint(x0 + 4, max(x0 + 5, x1 - 16)), rng.randint(y0 + 8, max(y0 + 9, y1 - 18))
        for r in range(4):
            for c in range(6):
                if (c + r * 2) % 4 == 0 and r:
                    continue
                if hnoise(bx + c, by + r, seed) < 0.78:
                    d.point([(bx + c + (r % 2) * 2, by + r * 2)], fill=_dim(base, 30))
                    d.point([(bx + c + (r % 2) * 2, by + r * 2 + 1)], fill=_dim(base, 12))
    for _ in range((x1 - x0) // 14):                              # damp streaks under the roof lip
        sx = rng.randint(x0 + 3, x1 - 5)
        for k in range(rng.randint(3, 8)):
            d.point([(sx, y0 + 5 + k)], fill=_dim(base, 14 if k < 3 else 8))
    _rect(d, x0, y0, x0 + 1, y1, fill=WALL_LIT)                  # lit left edge
    _rect(d, x1 - 2, y0, x1, y1, fill=WALL_SH)                   # shaded right edge
    d.line([(x1 - 3, y0), (x1 - 3, y1)], fill=_mix(base, WALL_SH, 0.5))
    for i in range(5):                                           # dirt splash at the foot
        c = _mix(base, WALL_DK, 0.25 + i * 0.07)
        yy = y1 - 4 + i
        for x in range(x0 + 2, x1 - 2):
            if hnoise(x, yy, seed + 40) < 0.55 + i * 0.09:
                d.point([(x, yy)], fill=c)


def _parapet_roof(im, d, x0, y0, x1, y1, seed):
    """Flat roof seen from above at an angle: far parapet shows its inner face, the side parapets
    show a top and one inner face, the near parapet is a raised lip with real thickness whose
    front face runs on into the wall. Box is outline-inclusive."""
    _rect(d, x0, y0, x1, y1, fill=INK)
    fx0, fy0, fx1, fy1 = x0 + 5, y0 + 7, x1 - 5, y1 - 6
    _rect(d, fx0, fy0, fx1, fy1, fill=ROOF_TOP)
    _speckle(im, (fx0, fy0, fx1, fy1), [_lit(ROOF_TOP, 6), _dim(ROOF_TOP, 8)], 0.12, seed + 2)
    # parapet shadows thrown onto the floor (light from top left: under the far one, right of the left one)
    _rect(d, fx0, fy0, fx1, fy0 + 1, fill=ROOF_CAST)
    _rect(d, fx0, fy0, fx0 + 1, fy1, fill=ROOF_CAST)
    # far parapet: top face then inner face
    _rect(d, x0 + 1, y0 + 1, x1 - 1, y0 + 3, fill=ROOF_LIP)
    _rect(d, x0 + 1, y0 + 4, x1 - 1, y0 + 6, fill=ROOF_SH)
    d.line([(x0 + 1, y0 + 4), (x1 - 1, y0 + 4)], fill=_dim(ROOF_SH, 10))
    # left parapet: top lit, inner face shaded; right parapet: top, inner face lit
    _rect(d, x0 + 1, y0 + 4, x0 + 3, y1 - 6, fill=ROOF_LIP)
    _rect(d, x0 + 4, y0 + 7, x0 + 4, y1 - 6, fill=ROOF_SH)
    _rect(d, x1 - 3, y0 + 4, x1 - 1, y1 - 6, fill=_dim(ROOF_LIP, 10))
    _rect(d, x1 - 4, y0 + 7, x1 - 4, y1 - 6, fill=_lit(ROOF_TOP, 6))
    # near parapet lip: top face and a 2 px front face (the thick edge of the roof)
    _rect(d, x0 + 1, y1 - 5, x1 - 1, y1 - 3, fill=ROOF_LIP)
    _rect(d, x0 + 1, y1 - 2, x1 - 1, y1 - 1, fill=ROOF_SH)
    d.line([(x0 + 1, y1 - 1), (x1 - 1, y1 - 1)], fill=_dim(ROOF_SH, 26))
    d.line([(x0 + 1, y1 - 5), (x1 - 1, y1 - 5)], fill=_lit(ROOF_LIP, 6))
    d.line([(x0 + 1, y1 - 5), (x0 + 1, y1 - 2)], fill=_lit(ROOF_LIP, 6))
    _speckle(im, (x0 + 1, y0 + 1, x1 - 1, y0 + 3), [_dim(ROOF_LIP, 12)], 0.12, seed + 7)
    _speckle(im, (x0 + 1, y1 - 5, x1 - 1, y1 - 3), [_dim(ROOF_LIP, 12)], 0.12, seed + 8)


def _beam_ends(d, x0, x1, y, skip=(), step=9):
    """Round beam ends poking out of the wall just under the roof lip: lit top left, dark under."""
    x = x0
    while x + 3 <= x1:
        if not any(a - 4 <= x <= b for a, b in skip):
            d.rectangle([x, y, x + 3, y + 2], fill=BEAM)
            d.line([(x, y), (x + 2, y)], fill=BEAM_L)
            d.point([(x, y + 1)], fill=BEAM_L)
            d.rectangle([x + 1, y + 1, x + 2, y + 1], fill=_dim(BEAM, 14))
            d.line([(x + 1, y + 3), (x + 4, y + 3)], fill=WALL_DK)       # shadow under it
            d.point([(x + 4, y + 2)], fill=WALL_DK)
        x += step


def _door(d, x, base_y, w=16, h=24, leaf=True, glow=False):
    """Deep doorway: dark recess, shaded left reveal, wood lintel, a stone step. (x, base_y) is
    the left edge and the lowest wall row of the opening."""
    top = base_y - h + 1
    _rect(d, x - 1, top - 1, x + w, base_y + 1, fill=INK)                 # outline
    _rect(d, x, top, x + w - 1, base_y, fill=DOOR_IN)
    _rect(d, x, top, x + 1, base_y, fill=(86, 54, 42))
    _rect(d, x + w - 1, top + 2, x + w - 1, base_y, fill=(150, 104, 76))
    _rect(d, x, top, x + w - 1, top + 1, fill=(70, 44, 36))
    fl = (118, 76, 52) if glow else (62, 40, 36)
    _rect(d, x + 2, base_y - 2, x + w - 2, base_y, fill=fl)
    if glow:
        _rect(d, x + 4, base_y - 1, x + w - 4, base_y, fill=(214, 126, 62))
    if leaf:                                                        # door leaf folded back on the right
        _rect(d, x + w - 4, top + 3, x + w - 2, base_y, fill=BEAM)
        d.line([(x + w - 4, top + 3), (x + w - 4, base_y)], fill=BEAM_L)
        for yy in range(top + 6, base_y, 5):
            d.line([(x + w - 4, yy), (x + w - 2, yy)], fill=BEAM_D)
    _rect(d, x - 3, top - 5, x + w + 2, top - 2, fill=BEAM)                # lintel beam, proud of the wall
    d.line([(x - 3, top - 5), (x + w + 2, top - 5)], fill=BEAM_L)
    d.line([(x - 3, top - 2), (x + w + 2, top - 2)], fill=BEAM_D)
    d.line([(x - 2, top - 1), (x + w + 3, top - 1)], fill=WALL_DK)
    _rect(d, x - 2, base_y + 1, x + w + 1, base_y + 2, fill=PLINTH)       # step
    d.line([(x - 2, base_y + 1), (x + w + 1, base_y + 1)], fill=PLINTH_L)
    d.line([(x - 2, base_y + 3), (x + w + 1, base_y + 3)], fill=INK)
    d.line([(x - 3, base_y + 1), (x - 3, base_y + 2)], fill=INK)
    d.line([(x + w + 2, base_y + 1), (x + w + 2, base_y + 2)], fill=INK)


def _window(d, x, y, w=9, h=11, shutter=True):
    """Window recess with a lit sill, a shaded left reveal and a half-open slatted shutter."""
    _rect(d, x - 1, y - 1, x + w, y + h, fill=INK)
    _rect(d, x, y, x + w - 1, y + h - 1, fill=(44, 30, 36))
    _rect(d, x, y, x + 1, y + h - 1, fill=(84, 52, 42))
    _rect(d, x, y, x + w - 1, y + 1, fill=(70, 44, 36))
    d.point([(x + 3, y + h - 3), (x + 4, y + h - 3)], fill=(64, 44, 48))   # a hint of the room
    if shutter:
        sx = x + w - 4
        _rect(d, sx, y + 1, x + w - 1, y + h - 1, fill=BEAM)
        d.line([(sx, y + 1), (sx, y + h - 1)], fill=BEAM_L)
        for yy in range(y + 3, y + h - 1, 2):
            d.line([(sx + 1, yy), (x + w - 1, yy)], fill=BEAM_D)
    _rect(d, x - 2, y + h, x + w + 1, y + h + 1, fill=PLINTH_L)             # sill
    d.line([(x - 2, y + h + 2), (x + w + 1, y + h + 2)], fill=WALL_DK)
    d.line([(x - 2, y - 2), (x + w + 1, y - 2)], fill=BEAM)                 # little lintel


def _footing(d, x0, x1, y):
    """Stone plinth along the foot of a wall and the bottom outline."""
    _rect(d, x0, y - 2, x1, y, fill=PLINTH)
    d.line([(x0, y - 2), (x1, y - 2)], fill=PLINTH_L)
    d.line([(x0, y + 1), (x1, y + 1)], fill=INK)
    for x in range(x0 + 5, x1 - 2, 7):
        d.point([(x, y - 1)], fill=_dim(PLINTH, 22))


def _roof_pot(d, x, y):
    """Small clay pot on a roof: 5x6."""
    d.rectangle([x, y + 1, x + 4, y + 5], fill=INK)
    d.rectangle([x + 1, y + 1, x + 3, y + 4], fill=(198, 112, 70))
    d.line([(x + 1, y + 1), (x + 1, y + 4)], fill=(228, 146, 96))
    d.line([(x + 1, y), (x + 3, y)], fill=INK)
    d.line([(x + 3, y + 2), (x + 3, y + 4)], fill=(150, 80, 52))


def _roof_vent(d, x, y):
    """Little mud vent box on a roof, 8x7, lit top and dark front."""
    d.rectangle([x, y, x + 7, y + 6], fill=INK)
    d.rectangle([x + 1, y + 1, x + 6, y + 2], fill=ROOF_LIP)
    d.rectangle([x + 1, y + 3, x + 6, y + 5], fill=WALL)
    d.rectangle([x + 2, y + 4, x + 4, y + 5], fill=DOOR_IN)
    d.line([(x + 5, y + 3), (x + 6, y + 5)], fill=WALL_SH)


def home_small():
    """Small home, 4x4 squares: terrace roof with a thick parapet lip, shaded front wall with beam
    ends, deep doorway at column 1 (walkable) and a shuttered window. Door square is (1, 3)."""
    W, H = 64, 64
    im, d = canvas(W, H)
    wx0, wx1, wy0, wy1 = 2, W - 3, 23, 60
    _parapet_roof(im, d, 0, 2, W - 1, 22, 11)
    _rect(d, wx0 - 1, wy0, wx0 - 1, wy1 + 1, fill=INK)
    _rect(d, wx1 + 1, wy0, wx1 + 1, wy1 + 1, fill=INK)
    _wall_face(im, d, wx0, wy0, wx1, wy1, 21)
    _rect(d, wx0, wy0, wx1, wy0 + 2, fill=WALL_DK)
    _rect(d, wx0, wy0 + 3, wx1, wy0 + 3, fill=_mix(WALL_DK, WALL_SH, 0.5))
    _beam_ends(d, wx0 + 3, wx1 - 4, wy0 + 5, skip=[(16, 31)], step=9)
    _door(d, 16, 59, 16, 24)
    _window(d, 42, 40, 9, 10)
    _footing(d, wx0, wx1, wy1 + 1)
    _roof_pot(d, 9, 12)
    _roof_vent(d, 44, 11)
    return im, meta('home-small', im, solid=[(x, y) for x in range(4) for y in range(4) if (x, y) != (1, 3)],
                    anchor=62, door=(1, 3), notes='4x4 mud-brick home. Whole footprint solid except the door square (1, 3); '
                                                  'the roof row is solid too so nobody is hidden behind the roof.')


def _ladder(d, x, y0, y1):
    """Wooden ladder leaning on a wall, rails lit on the left, rungs every 5 px."""
    for yy in range(y0 + 3, y1, 5):
        d.line([(x, yy), (x + 6, yy)], fill=BEAM)
        d.line([(x + 1, yy + 1), (x + 6, yy + 1)], fill=BEAM_D)
    d.line([(x, y0), (x, y1)], fill=BEAM_L)
    d.line([(x + 1, y0), (x + 1, y1)], fill=BEAM)
    d.line([(x + 6, y0), (x + 6, y1)], fill=BEAM_D)
    d.line([(x - 1, y0), (x - 1, y1)], fill=INK)
    d.line([(x + 7, y0), (x + 7, y1)], fill=INK)
    d.point([(x - 1, y1 + 1), (x + 7, y1 + 1)], fill=INK)


def home_big():
    """Home 5x5 with an upstairs room on a roof terrace. Door square is (1, 4); the ladder at the
    right front climbs to the terrace (decorative)."""
    W, H = 80, 80
    im, d = canvas(W, H)
    wx0, wx1, wy0, wy1 = 2, W - 3, 43, 76
    _parapet_roof(im, d, 0, 20, W - 1, 42, 31)
    _rect(d, wx0 - 1, wy0, wx0 - 1, wy1 + 1, fill=INK)
    _rect(d, wx1 + 1, wy0, wx1 + 1, wy1 + 1, fill=INK)
    _wall_face(im, d, wx0, wy0, wx1, wy1, 41)
    _rect(d, wx0, wy0, wx1, wy0 + 2, fill=WALL_DK)
    _rect(d, wx0, wy0 + 3, wx1, wy0 + 3, fill=_mix(WALL_DK, WALL_SH, 0.5))
    _beam_ends(d, wx0 + 3, wx1 - 4, wy0 + 5, skip=[(16, 31)], step=9)
    _door(d, 16, 75, 16, 24)
    _window(d, 42, 58, 9, 10)
    _ladder(d, 62, 44, 74)
    _footing(d, wx0, wx1, wy1 + 1)
    _roof_pot(d, 63, 32)
    _roof_vent(d, 68, 28)
    d.rectangle([60, 33, 61, 37], fill=(196, 150, 96)); d.point([(60, 33)], fill=(226, 190, 128))
    # upstairs room standing on the terrace floor: small roof, wall, door onto the terrace, window
    ux0, ux1 = 9, 54
    _parapet_roof(im, d, ux0, 2, ux1, 16, 51)
    uw0, uw1, uy0, uy1 = ux0 + 2, ux1 - 2, 17, 34
    _rect(d, uw0 - 1, uy0, uw0 - 1, uy1 + 1, fill=INK)
    _rect(d, uw1 + 1, uy0, uw1 + 1, uy1 + 1, fill=INK)
    _wall_face(im, d, uw0, uy0, uw1, uy1, 61)
    _rect(d, uw0, uy0, uw1, uy0 + 1, fill=WALL_DK)
    d.line([(uw0, uy0 + 2), (uw1, uy0 + 2)], fill=_mix(WALL_DK, WALL_SH, 0.5))
    d.line([(uw0 - 1, uy1 + 1), (uw1 + 1, uy1 + 1)], fill=INK)             # where it meets the terrace floor
    d.line([(uw0, uy1 + 2), (uw1 + 2, uy1 + 2)], fill=ROOF_CAST)
    d.line([(uw0 + 1, uy1 + 3), (uw1 + 3, uy1 + 3)], fill=ROOF_CAST)
    _door(d, uw0 + 7, uy1 - 1, 10, 15, leaf=False)
    _window(d, uw0 + 26, uy0 + 7, 7, 7)
    _beam_ends(d, uw0 + 3, uw1 - 4, uy0 + 4, skip=[(uw0 + 6, uw0 + 18)], step=10)
    return im, meta('home-big', im, solid=[(x, y) for x in range(5) for y in range(5) if (x, y) != (1, 4)],
                    anchor=78, door=(1, 4), notes='5x5 mud-brick home with an upstairs room on the roof terrace. '
                                                  'Door square (1, 4). Whole footprint solid except the door square.')


def _awning(d, x0, y0, x1, y1, c1, c2, stripe=5):
    """Striped cloth awning from the wall out over a counter: lit top surface, scalloped front edge
    with a dark underside, cast shadow below it on the wall."""
    ty1 = int(y0 + (y1 - y0) * 0.55)
    for x in range(x0, x1 + 1):
        c = c1 if ((x - x0) // stripe) % 2 == 0 else c2
        d.line([(x, y0), (x, ty1)], fill=_lit(c, 10))
        d.point([(x, ty1)], fill=_dim(c, 10))
    d.line([(x0, y0), (x1, y0)], fill=INK)
    d.line([(x0, y0), (x0, y1)], fill=INK)
    d.line([(x1, y0), (x1, y1)], fill=INK)
    for x in range(x0 + 1, x1):                                  # hanging valance, scalloped
        c = c1 if ((x - x0) // stripe) % 2 == 0 else c2
        sc = 1 if (x - x0) % stripe in (0, stripe - 1) else 0
        for y in range(ty1 + 1, y1 - sc + 1):
            d.point([(x, y)], fill=_dim(c, 14 + (y - ty1) * 2))
        d.point([(x, y1 - sc + 1)], fill=INK)
    d.line([(x0, ty1), (x1, ty1)], fill=INK)
    for x in range(x0 + 2, x1 + 2):                              # shadow it throws on the wall
        d.point([(x, y1 + 2)], fill=WALL_DK)
        if x % 2 == 0:
            d.point([(x, y1 + 3)], fill=WALL_SH)


def _loaf(d, x, y, kind=0):
    """A round loaf, 6x4, golden with a scored top (kind 0) or a long loaf 8x3 (kind 1)."""
    if kind == 0:
        d.rectangle([x + 1, y, x + 4, y + 3], fill=INK)
        d.rectangle([x, y + 1, x + 5, y + 2], fill=INK)
        d.rectangle([x + 1, y + 1, x + 4, y + 2], fill=(222, 156, 78))
        d.line([(x + 1, y + 1), (x + 3, y + 1)], fill=(246, 196, 116))
        d.point([(x + 4, y + 2)], fill=(176, 108, 52))
        d.point([(x + 2, y + 1), (x + 3, y + 2)], fill=(168, 100, 48))
    else:
        d.rectangle([x, y, x + 7, y + 2], fill=INK)
        d.rectangle([x + 1, y + 1, x + 6, y + 1], fill=(228, 164, 84))
        d.point([(x + 1, y + 1), (x + 2, y + 1)], fill=(248, 202, 122))
        d.point([(x + 4, y + 1)], fill=(176, 108, 52))


def chimney_smoke():
    """Three frames of smoke for the bakery chimney, each 14x26, anchored at the chimney top.
    Returns (list of 3 frames, meta)."""
    frames = []
    for f in range(3):
        im, d = canvas(14, 26)
        puffs = [(7 + (f % 2) - 1, 22 - f), (8 + f - 1, 16 - f), (6 + (2 - f), 10 - f), (8 - f + 1, 4 - f // 2)]
        sizes = [3, 3, 4, 4]
        for (cx, cy), r in zip(puffs, sizes):
            d.ellipse([cx - r, cy - r + 1, cx + r, cy + r - 1], fill=(232, 226, 220, 230))
            d.ellipse([cx - r, cy - r + 1, cx + r - 2, cy + r - 3], fill=(250, 246, 240, 235))
            d.arc([cx - r, cy - r + 1, cx + r, cy + r - 1], 20, 140, fill=(176, 168, 164, 255))
        frames.append(im)
    return frames, {'name': 'chimney-smoke', 'size': (14, 26), 'solid': [], 'anchor': 26, 'notes': '3 frames, loop'}


def bakery():
    """Fatima's bakery, 6x5: terrace roof with a brick chimney, shaded front, a door at column 2,
    a serving hatch under a striped awning, a hanging sign with a loaf, and a domed clay oven
    built onto the right side with a glowing mouth. Door square (2, 4). Smoke: chimney_smoke()
    anchored at piece x 54, y 4."""
    W, H = 96, 80
    im, d = canvas(W, H)
    bx1 = 72
    wx0, wx1, wy0, wy1 = 2, bx1 - 3, 39, 76
    _parapet_roof(im, d, 0, 20, bx1 - 1, 38, 71)
    _rect(d, wx0 - 1, wy0, wx0 - 1, wy1 + 1, fill=INK)
    _rect(d, wx1 + 1, wy0, wx1 + 1, wy1 + 1, fill=INK)
    _wall_face(im, d, wx0, wy0, wx1, wy1, 81)
    _rect(d, wx0, wy0, wx1, wy0 + 2, fill=WALL_DK)
    _rect(d, wx0, wy0 + 3, wx1, wy0 + 3, fill=_mix(WALL_DK, WALL_SH, 0.5))
    _beam_ends(d, wx0 + 3, wx1 - 4, wy0 + 5, skip=[(32, 47), (50, 70)], step=9)
    _door(d, 32, 75, 16, 24, glow=True)
    # sign: a board hung from two chains, a big loaf on a cloth
    sx, sy = 5, 49
    d.line([(sx + 4, wy0 + 4), (sx + 4, sy)], fill=INK); d.line([(sx + 19, wy0 + 4), (sx + 19, sy)], fill=INK)
    d.rectangle([sx, sy, sx + 23, sy + 15], fill=INK)
    d.rectangle([sx + 1, sy + 1, sx + 22, sy + 14], fill=BEAM)
    d.line([(sx + 1, sy + 1), (sx + 22, sy + 1)], fill=BEAM_L)
    d.rectangle([sx + 3, sy + 3, sx + 20, sy + 12], fill=(238, 214, 164))
    d.line([(sx + 3, sy + 12), (sx + 20, sy + 12)], fill=(204, 172, 120))
    d.ellipse([sx + 6, sy + 5, sx + 17, sy + 11], fill=INK)
    d.ellipse([sx + 7, sy + 5, sx + 16, sy + 10], fill=(222, 150, 72))
    d.ellipse([sx + 7, sy + 5, sx + 13, sy + 8], fill=(244, 190, 108))
    for xx in (9, 12, 15):
        d.line([(sx + xx, sy + 6), (sx + xx - 1, sy + 9)], fill=(170, 100, 46))
    # serving hatch with counter, bread, awning
    hx0 = 52
    d.rectangle([hx0 - 1, 56, hx0 + 16, 71], fill=INK)
    d.rectangle([hx0, 57, hx0 + 15, 70], fill=(60, 36, 30))
    d.rectangle([hx0, 57, hx0 + 1, 70], fill=(96, 56, 40))
    d.rectangle([hx0 + 2, 60, hx0 + 14, 70], fill=(124, 78, 48))
    d.rectangle([hx0 + 4, 62, hx0 + 12, 68], fill=(168, 108, 60))
    d.rectangle([hx0 - 3, 69, hx0 + 18, 71], fill=BEAM)
    d.line([(hx0 - 3, 69), (hx0 + 18, 69)], fill=BEAM_L)
    d.line([(hx0 - 3, 72), (hx0 + 18, 72)], fill=WALL_DK)
    _loaf(d, hx0 + 1, 66, 0); _loaf(d, hx0 + 8, 66, 1); _loaf(d, hx0 + 4, 65, 0); _loaf(d, hx0 + 12, 66, 0)
    _awning(d, hx0 - 5, 46, hx0 + 20, 58, (58, 142, 150), (246, 232, 204), 5)
    _footing(d, wx0, wx1, wy1 + 1)
    # chimney: brick stack on the roof, lit left, dark flue
    cx0 = 54
    d.rectangle([cx0 - 1, 3, cx0 + 11, 32], fill=INK)
    d.rectangle([cx0, 5, cx0 + 10, 31], fill=(190, 122, 84))
    d.rectangle([cx0, 5, cx0 + 3, 31], fill=(222, 156, 108))
    d.rectangle([cx0 + 8, 5, cx0 + 10, 31], fill=(150, 90, 64))
    for yy in range(8, 31, 4):
        d.line([(cx0, yy), (cx0 + 10, yy)], fill=(158, 98, 68))
    d.rectangle([cx0 - 2, 2, cx0 + 12, 6], fill=INK)
    d.rectangle([cx0 - 1, 3, cx0 + 11, 5], fill=(236, 196, 146))
    d.rectangle([cx0 + 2, 3, cx0 + 8, 4], fill=(48, 34, 34))
    d.line([(cx0, 32), (cx0 + 10, 32)], fill=INK)
    d.line([(cx0 + 1, 33), (cx0 + 12, 33)], fill=ROOF_CAST)
    # domed clay oven on the right, built against the wall
    ox0, ox1, oy0 = 70, 94, 50
    d.ellipse([ox0, oy0, ox1, 90], fill=INK)
    d.ellipse([ox0 + 1, oy0 + 1, ox1 - 1, 91], fill=(206, 130, 88))
    d.ellipse([ox0 + 1, oy0 + 1, ox0 + 15, oy0 + 15], fill=(232, 164, 112))
    d.ellipse([ox0 + 3, oy0 + 2, ox0 + 9, oy0 + 6], fill=(246, 196, 144))
    d.ellipse([ox1 - 11, oy0 + 6, ox1 - 1, 91], fill=(170, 100, 70))
    for yy in range(oy0 + 5, 76, 5):                                          # brick courses on the dome
        d.arc([ox0 + 1, yy - 10, ox1 - 1, yy + 22], 200, 340, fill=(170, 104, 74))
    mx = 78
    d.rectangle([mx - 1, 62, mx + 11, 76], fill=INK)                          # the oven mouth
    d.pieslice([mx - 1, 58, mx + 11, 70], 180, 360, fill=INK)
    d.rectangle([mx, 66, mx + 10, 75], fill=(36, 22, 24))
    d.pieslice([mx, 59, mx + 10, 69], 180, 360, fill=(36, 22, 24))
    d.rectangle([mx + 2, 70, mx + 8, 75], fill=(236, 134, 54))
    d.rectangle([mx + 3, 72, mx + 7, 75], fill=(252, 206, 98))
    d.point([(mx + 5, 71), (mx + 4, 70)], fill=(250, 170, 70))
    d.line([(ox0, 77), (ox1, 77)], fill=INK)
    d.rectangle([ox0 + 1, 74, ox1 - 1, 76], fill=PLINTH)
    d.line([(ox0 + 1, 74), (ox1 - 1, 74)], fill=PLINTH_L)
    d.line([(ox0 + 1, 77), (ox1 - 1, 77)], fill=INK)
    return im, meta('bakery', im, solid=[(x, y) for x in range(6) for y in range(5) if (x, y) != (2, 4)],
                    anchor=78, door=(2, 4), smoke_at=(54, 4),
                    notes="6x5 bakery with chimney (smoke: chimney_smoke, 3 frames, anchor x 54 y 4), awning, hatch, "
                          "sign and domed oven. Door square (2, 4).")


def wall_gate():
    """Wall and gate piece, 6x3: two thick wall piers with a lit coping and a visible top face, and a
    2 square arched opening you walk through. Only the bottom row of the opening, squares (2, 2)
    and (3, 2), is walkable; the arch above it is open air with a lit and shaded reveal."""
    W, H = 96, 48
    im, d = canvas(W, H)
    _rect(d, 0, 2, W - 1, 14, fill=INK)                          # coping (the top face of the wall)
    _rect(d, 1, 3, W - 2, 8, fill=ROOF_LIP)
    _rect(d, 1, 9, W - 2, 13, fill=ROOF_SH)
    d.line([(1, 3), (W - 2, 3)], fill=_lit(ROOF_LIP, 6))
    d.line([(1, 13), (W - 2, 13)], fill=_dim(ROOF_SH, 24))
    _speckle(im, (1, 3, W - 2, 8), [_dim(ROOF_LIP, 14)], 0.12, 5)
    _wall_face(im, d, 2, 15, W - 3, 45, 91)
    _rect(d, 2, 15, W - 3, 17, fill=WALL_DK)
    d.line([(2, 18), (W - 3, 18)], fill=_mix(WALL_DK, WALL_SH, 0.5))
    d.line([(1, 15), (1, 46)], fill=INK); d.line([(W - 2, 15), (W - 2, 46)], fill=INK)
    a = np.array(im)
    ox0, ox1, cy, r = 32, 63, 36, 16                              # opening: arch, 32 wide
    for y in range(18, 48):
        for x in range(ox0, ox1 + 1):
            dx = x - (ox0 + ox1 + 1) / 2.0 + 0.5
            if y >= cy or dx * dx + (y - cy) ** 2 <= r * r:
                a[y, x] = (0, 0, 0, 0)
    im = Image.fromarray(a, 'RGBA')
    a = np.array(im)                                              # reveal ring: shaded on the left, lit on the right
    op = a[:, :, 3] == 0
    ring = np.zeros_like(op)
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            if abs(dx) + abs(dy) <= 3:
                ring |= np.roll(np.roll(op, dy, 0), dx, 1)
    ring &= ~op
    ring[:15, :] = False
    for y, x in zip(*np.nonzero(ring)):
        if 18 <= y < 48 and ox0 - 4 <= x <= ox1 + 4 and abs(x - (ox0 + ox1 + 1) / 2.0) <= 18:
            a[y, x] = (*((92, 58, 44) if x < (ox0 + ox1) / 2 else (168, 118, 84)), 255)
    im = Image.fromarray(a, 'RGBA')
    a = np.array(im)                                              # ink along the opening edge
    op = a[:, :, 3] > 0
    for y in range(18, H):
        for x in range(ox0 - 4, ox1 + 5):
            if op[y, x] and any(0 <= y + dy < H and 0 <= x + dx < W and not op[y + dy, x + dx]
                                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                a[y, x] = (*INK, 255)
    im = Image.fromarray(a, 'RGBA')
    d = ImageDraw.Draw(im)
    for x in list(range(6, 26, 8)) + list(range(70, 90, 8)):      # beam ends on both piers
        d.rectangle([x, 22, x + 3, 24], fill=BEAM); d.line([(x, 22), (x + 2, 22)], fill=BEAM_L)
        d.line([(x + 1, 25), (x + 4, 25)], fill=WALL_DK)
    _footing(d, 2, ox0 - 2, 46)
    _footing(d, ox1 + 3, W - 3, 46)
    solid = [(x, y) for x in range(6) for y in range(3) if not (x in (2, 3) and y == 2)]
    return im, meta('wall-gate', im, solid=solid, anchor=46, gate=[(2, 2), (3, 2)],
                    notes='6x3 wall and gate. Walk through squares (2, 2) and (3, 2).')


# ----------------------------------------------------------------------------- nature
FOL_INK = (30, 46, 32)
LEAF_HI = (150, 204, 98)
LEAF_LIT = (104, 176, 82)
LEAF = (64, 138, 70)
LEAF_DK = (38, 98, 60)
LEAF_UD = (26, 66, 48)
TRUNK = (150, 102, 68)
TRUNK_L = (196, 140, 96)
TRUNK_D = (100, 66, 48)


def _put(im, x, y, c):
    if 0 <= x < im.width and 0 <= y < im.height:
        im.putpixel((int(x), int(y)), (*c, 255))


def _line_px(im, x0, y0, x1, y1, c):
    n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
    for i in range(n + 1):
        t = i / max(1, n)
        _put(im, round(x0 + (x1 - x0) * t), round(y0 + (y1 - y0) * t), c)


def _frond(im, p0, c, p1, lit=0.6, w0=4.0):
    """One palm frond as a curved band from p0 through control point c to p1 (a quadratic curve).
    The band tapers; its upper side is lit, its lower side dark, and short leaflet teeth hang
    under it and stick up over it, so each frond reads as a separate feathered arch."""
    N = 48
    pts = []
    for i in range(N + 1):
        t = i / N
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]
        pts.append((x, y, t))
    top = LEAF_HI if lit > 0.55 else LEAF_LIT
    mid = LEAF_LIT if lit > 0.35 else LEAF
    for i, (x, y, t) in enumerate(pts):
        j = max(1, i)
        dx, dy = pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]
        w = max(1, int(round(w0 * (1 - t * 0.78))))
        vertical = abs(dy) > abs(dx)
        for k in range(w):
            off = k - w // 2
            px, py = (round(x) + off, round(y)) if vertical else (round(x), round(y) + off)
            if k == 0:
                col = top
            elif k == w - 1 and w > 1:
                col = LEAF_UD if w > 2 else LEAF_DK
            elif k == w - 2 and w > 2:
                col = LEAF_DK
            else:
                col = mid
            _put(im, px, py, col)
        if i % 3 == 1 and t < 0.92:                          # leaflets hanging under the frond
            ln = 2 if t < 0.6 else 1
            for j2 in range(ln):
                if vertical:
                    _put(im, round(x) + w // 2 + 1 + j2, round(y) + 1, LEAF_DK)
                else:
                    _put(im, round(x) - 1, round(y) + w - w // 2 + j2, LEAF_DK if j2 == 0 else LEAF_UD)
        if i % 4 == 2 and t < 0.85:                          # and a lit tooth standing up over it
            if vertical:
                _put(im, round(x) - w // 2 - 1, round(y), top)
            else:
                _put(im, round(x) + 1, round(y) - w // 2 - 1, top)


def _trunk(im, pts, w0, w1):
    """Trunk along a list of (x, y) points from base to top: lit left edge, shaded right, rings."""
    n = len(pts)
    for i, (x, y) in enumerate(pts):
        t = i / max(1, n - 1)
        w = w0 + (w1 - w0) * t
        x0, x1 = int(round(x - w / 2)), int(round(x + w / 2))
        for xx in range(x0, x1 + 1):
            if xx == x0:
                c = TRUNK_L
            elif xx >= x1:
                c = TRUNK_D
            else:
                c = TRUNK
            if int(y) % 3 == 0 and xx != x0:
                c = _dim(c, 22)
            _put(im, xx, int(y), c)


def palm_date():
    """Tall date palm, 2x4 (32x64): curved ringed trunk leaning left to a full crown of fronds, a
    lit top and dark underside on every frond, and clusters of dates hanging under the crown.
    Solid: the trunk square (1, 3)."""
    im = Image.new('RGBA', (32, 64), (0, 0, 0, 0))
    bx, by, cx, cy = 21, 62, 15, 13
    pts = []
    for i in range(0, 47):
        t = i / 46.0
        x = bx + (cx - bx) * (t ** 1.5) + math.sin(t * math.pi * 1.1) * 2.6
        y = by + (cy + 2 - by) * t
        pts.append((x, y))
    _trunk(im, pts, 5.2, 3.0)
    for x, c in ((17, TRUNK_L), (18, TRUNK), (19, TRUNK), (20, TRUNK), (21, TRUNK), (22, TRUNK_D), (23, TRUNK_D)):
        _put(im, x, 62, c)
    _put(im, 16, 62, TRUNK_L); _put(im, 24, 62, TRUNK_D); _put(im, 17, 61, TRUNK_L)
    C = (cx, cy)                                        # back fronds first (dark), front fronds last (lit)
    for p1, c, lit in (((2, 21), (4, 10), 0.3), ((29, 21), (27, 10), 0.25), ((9, 20), (10, 13), 0.35),
                       ((22, 20), (21, 13), 0.3), ((30, 11), (24, 0), 0.5), ((0, 11), (7, 0), 0.8),
                       ((22, 4), (15, -3), 0.9)):
        _frond(im, C, c, p1, lit, 4.0)
    for dx, dy in ((0, 0), (1, 0), (-1, 0), (0, 1), (1, 1), (0, -1), (-1, 1)):      # crown heart
        _put(im, cx + dx, cy + dy, (178, 150, 84) if dy < 1 else (120, 92, 56))
    for ox, oy in ((cx + 2, cy + 6), (cx - 4, cy + 7)):                              # dates
        for dx, dy, c in ((0, 0, (186, 100, 40)), (1, 0, (210, 128, 52)), (0, 1, (160, 76, 36)), (1, 1, (186, 100, 40)),
                          (-1, 1, (150, 70, 34)), (0, 2, (128, 58, 30)), (1, 2, (160, 76, 36)), (2, 1, (170, 86, 38))):
            _put(im, ox + dx, oy + dy, c)
        _put(im, ox, oy - 1, TRUNK_D)
    im = outline(pad(im, 1, 1, 1, 1), FOL_INK)
    im = im.crop((1, 1, 33, 65))
    return im, meta('palm-date', im, solid=[(1, 3)], anchor=63, foot=(15, 26),
                    notes='Tall date palm 2x4, about 2.5 people tall. Fronds draw over a person walking behind.')


def palm_young():
    """Young palm, 2x3 (32x48): shorter leaning trunk, a smaller and more upright crown."""
    im = Image.new('RGBA', (32, 48), (0, 0, 0, 0))
    bx, by, cx, cy = 20, 46, 15, 13
    pts = []
    for i in range(0, 32):
        t = i / 31.0
        pts.append((bx + (cx - bx) * (t ** 1.4) + math.sin(t * math.pi) * 1.2, by + (cy + 2 - by) * t))
    _trunk(im, pts, 4.4, 3.0)
    for x, c in ((17, TRUNK_L), (18, TRUNK), (19, TRUNK), (20, TRUNK), (21, TRUNK_D), (22, TRUNK_D)):
        _put(im, x, 46, c)
    C = (cx, cy)
    for p1, c, lit in (((4, 14), (6, 7), 0.3), ((27, 14), (25, 7), 0.25), ((10, 14), (11, 10), 0.35),
                       ((21, 14), (20, 10), 0.3), ((28, 8), (23, 0), 0.5), ((3, 8), (8, 0), 0.8),
                       ((21, 3), (15, -3), 0.9)):
        _frond(im, C, c, p1, lit, 3.2)
    im = outline(pad(im, 1, 1, 1, 1), FOL_INK).crop((1, 1, 33, 49))
    return im, meta('palm-young', im, solid=[(1, 2)], anchor=47, foot=(15, 25), notes='Young palm 2x3.')


def _canopy(mask, seed, pal):
    """Colour a boolean blob like a tree crown: lit top, darker underside, leaf-clump dabs."""
    h, w = mask.shape
    out = np.zeros((h, w, 4), dtype=np.uint8)
    top_d = np.zeros((h, w), dtype=int)
    bot_d = np.zeros((h, w), dtype=int)
    for x in range(w):
        run = 0
        for y in range(h):
            run = run + 1 if mask[y, x] else 0
            top_d[y, x] = run
        run = 0
        for y in range(h - 1, -1, -1):
            run = run + 1 if mask[y, x] else 0
            bot_d[y, x] = run
    n = value_noise(w, h, 3, seed)
    n2 = value_noise(w, h, 2, seed + 4)
    for y in range(h):
        for x in range(w):
            if not mask[y, x]:
                continue
            lit = top_d[y, x] + (n[y, x] - 0.5) * 6 + (w / 2 - x) * 0.03
            dark = bot_d[y, x] + (n2[y, x] - 0.5) * 5
            if dark < 3.5:
                c = pal[4]
            elif dark < 7.5:
                c = pal[3]
            elif lit < 2:
                c = pal[0]
            elif lit < 5.5:
                c = pal[1]
            else:
                c = pal[2]
            if n[y, x] > 0.72 and dark > 7.5:
                c = pal[1]
            out[y, x] = (*c, 255)
    return Image.fromarray(out, 'RGBA')


def _clump(w, h, cx, cy, rx, ry, seed):
    """One flat foliage clump of an acacia as an outlined RGBA image: a wide, shallow cloud with a
    lit top rim, a mid body of leaf dabs and a dark underside, drawn on a w x h canvas."""
    m = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(m)
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=255)
    for k in range(5):                                          # bumpy cloud edge: small lobes along the top
        lx = cx - rx + (2 * rx) * (k + 0.5) / 5.0
        d.ellipse([lx - rx * 0.30, cy - ry * 1.18 - (k % 2), lx + rx * 0.30, cy - ry * 0.35], fill=255)
    mask = np.array(m) > 0
    pal = [(170, 210, 100), (124, 176, 78), (92, 146, 66), (60, 108, 56), (38, 76, 48)]
    top_d = np.zeros((h, w), dtype=int)
    bot_d = np.zeros((h, w), dtype=int)
    for x in range(w):
        run = 0
        for y in range(h):
            run = run + 1 if mask[y, x] else 0
            top_d[y, x] = run
        run = 0
        for y in range(h - 1, -1, -1):
            run = run + 1 if mask[y, x] else 0
            bot_d[y, x] = run
    n = value_noise(w, h, 3, seed)
    out = np.zeros((h, w, 4), dtype=np.uint8)
    for y, x in zip(*np.nonzero(mask)):
        t, b = top_d[y, x], bot_d[y, x]
        if b <= 2:
            c = pal[4]
        elif b <= 4:
            c = pal[3]
        elif t <= 1:
            c = pal[0]
        elif t <= 3:
            c = pal[1]
        else:
            c = pal[2]
        if n[y, x] > 0.74 and 4 < b:
            c = pal[1] if t > 3 else pal[0]
        elif n[y, x] < 0.2 and t > 3 and b > 4:
            c = pal[3]
        out[y, x] = (*c, 255)
    return Image.fromarray(out, 'RGBA')


def acacia():
    """Flat-topped umbrella acacia, 4x3 (64x48): a forked trunk that splits into three limbs, and two
    tiers of flat foliage clumps, each with a lit top, a body of leaf dabs and a dark underside.
    Solid: trunk square (2, 2). Throws a wide shadow with cast_shadow()."""
    W, H = 64, 48
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for y in range(27, 47):                                      # trunk, flaring at the foot
        w = 3 + (y - 27) // 8
        x0 = 31 - w // 2
        for x in range(x0, x0 + w + 1):
            _put(im, x, y, TRUNK_L if x == x0 else (TRUNK_D if x == x0 + w else TRUNK))
    for x, c in ((26, TRUNK_L), (27, TRUNK), (28, TRUNK), (29, TRUNK), (30, TRUNK), (31, TRUNK), (32, TRUNK_D), (33, TRUNK_D), (34, TRUNK_D)):
        _put(im, x, 47, c)
    for (x0, y0, x1, y1, th) in ((31, 29, 14, 22, 2), (31, 29, 31, 18, 2), (32, 29, 49, 22, 2)):   # three limbs
        for k in range(th):
            _line_px(im, x0 + k, y0, x1 + k, y1, TRUNK if k else TRUNK_L)
    _line_px(im, 33, 30, 50, 23, TRUNK_D)
    lower = [(10, 23, 9, 4), (25, 25, 12, 4), (44, 25, 12, 4), (57, 22, 7, 3)]
    upper = [(17, 16, 11, 4), (46, 16, 11, 4), (32, 12, 14, 4)]
    for i, (cx, cy, rx, ry) in enumerate(upper):                 # upper tier first (behind)
        cl = _clump(W + 2, H + 2, cx + 1, cy + 1, rx, ry, 20 + i)
        cl = outline(cl, FOL_INK)
        im.alpha_composite(cl.crop((1, 1, W + 1, H + 1)))
    for i, (cx, cy, rx, ry) in enumerate(lower):                 # lower tier in front, overlapping
        cl = _clump(W + 2, H + 2, cx + 1, cy + 1, rx, ry, 30 + i)
        cl = outline(cl, FOL_INK)
        im.alpha_composite(cl.crop((1, 1, W + 1, H + 1)))
    for k, c in enumerate((TRUNK_L, TRUNK)):                     # the fork, drawn over the canopy edge so it reads
        _line_px(im, 31 + k, 41, 24 + k, 33, c)
        _line_px(im, 32 + k, 41, 40 + k, 33, c if k else TRUNK_D)
    _line_px(im, 31, 41, 31, 36, TRUNK); _put(im, 30, 41, TRUNK_L)
    return im, meta('acacia', im, solid=[(2, 2)], anchor=47, foot=(24, 38),
                    notes='Acacia 4x3: forked trunk, two tiers of flat foliage clumps with lit tops and dark undersides. '
                          'Canopy draws over people behind it.')


def bush(variant=0):
    """Round bush 16x14 (1x1 footprint): lit top left, dark underside. Variants 0 plain, 1 with red
    berries, 2 with white blossom."""
    W, H = 16, 14
    im0 = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(im0)
    d.ellipse([0, 1, 10, 11], fill=255); d.ellipse([5, 0, 15, 10], fill=255); d.ellipse([2, 4, 14, 13], fill=255)
    pal = [(150, 200, 96), (112, 168, 80), (82, 138, 68), (56, 104, 58), (36, 72, 46)]
    im = _canopy(np.array(im0) > 0, 11 + variant, pal)
    rng = random.Random(5 + variant)
    if variant:
        for _ in range(7):
            x, y = rng.randint(3, 12), rng.randint(2, 9)
            if im.getpixel((x, y))[3]:
                _put(im, x, y, (214, 64, 56) if variant == 1 else (250, 244, 232))
                if variant == 2:
                    _put(im, x + 1, y, (250, 214, 120))
    im = outline(pad(im, 1, 1, 1, 1), FOL_INK).crop((1, 1, 17, 15))
    return im, meta('bush-%d' % variant, im, solid=[(0, 0)], anchor=13, notes='Bush 1x1, three variants.')


def grass_tuft(variant=0):
    """Tuft of dry desert grass, about 11x9, blades fanning out, lit tips."""
    im, d = canvas(11, 9)
    blades = {0: [(5, 8, 1, 2), (5, 8, 3, 1), (5, 8, 5, 0), (5, 8, 7, 1), (5, 8, 9, 3)],
              1: [(5, 8, 2, 3), (5, 8, 4, 1), (5, 8, 6, 2), (5, 8, 8, 4)],
              2: [(4, 8, 0, 4), (5, 8, 3, 2), (5, 8, 5, 0), (6, 8, 7, 2), (6, 8, 10, 4), (5, 8, 5, 3)]}[variant]
    for x0, y0, x1, y1 in blades:
        _line_px(im, x0, y0, x1, y1, (92, 126, 60))
        _put(im, x1, y1, (150, 176, 84))
        _put(im, (x0 + x1) // 2, (y0 + y1) // 2, (118, 150, 70))
    d.line([(3, 8), (7, 8)], fill=(120, 84, 56))
    return im, meta('grass-tuft-%d' % variant, im, anchor=9, notes='Grass tuft, no collision.')


def flowers(kind='gold'):
    """Desert flowers, 9x9: a few stems with bright heads."""
    cols = {'gold': ((246, 196, 60), (252, 232, 120)), 'red': ((214, 62, 56), (244, 130, 110)),
            'violet': ((140, 92, 180), (190, 150, 222)), 'white': ((244, 238, 226), (255, 252, 240))}[kind]
    im, d = canvas(9, 9)
    for sx, hy, hx in ((2, 3, 1), (5, 1, 5), (7, 4, 8)):
        d.line([(sx, 8), (hx, hy + 1)], fill=(70, 120, 60))
        d.rectangle([hx - 1, hy, hx + 1, hy + 1], fill=cols[0])
        d.point([(hx - 1, hy), (hx, hy)], fill=cols[1])
        d.point([(hx, hy + 1)], fill=(250, 214, 96) if kind != 'gold' else (190, 120, 40))
    d.point([(3, 7), (6, 7), (4, 8)], fill=(96, 150, 70))
    return im, meta('flowers-%s' % kind, im, anchor=9, notes='Desert flowers, no collision.')


def rock_small(variant=0):
    """Small rock 13x10: lit top plane, left side lit, right side shaded."""
    im, d = canvas(13, 10)
    if variant == 0:
        top = [(2, 4), (4, 1), (8, 1), (10, 4)]
        body = [(1, 8), (2, 4), (10, 4), (11, 8)]
    else:
        top = [(3, 5), (5, 2), (9, 2), (10, 5)]
        body = [(2, 8), (3, 5), (10, 5), (11, 8)]
    d.polygon(body, fill=(190, 134, 104))
    d.polygon([body[0], body[1], (body[1][0] + 3, body[1][1]), (body[0][0] + 3, body[0][1])], fill=(214, 160, 124))
    d.polygon([(body[3][0] - 3, body[3][1]), (body[2][0] - 3, body[2][1]), body[2], body[3]], fill=(148, 98, 80))
    d.polygon(top, fill=(232, 192, 154))
    d.line([top[1], (top[1][0] + 2, top[1][1])], fill=(250, 222, 184))
    im = outline(im, INK, diagonal=True)
    return im, meta('rock-small-%d' % variant, im, solid=[(0, 0)], anchor=10, notes='Small rock, solid.')


def rock_large():
    """Large rock 2x2: faceted, lit plateau on top, lit left face, shaded right face, cracks and a
    ledge at the foot."""
    im, d = canvas(32, 28)
    d.polygon([(2, 24), (1, 14), (5, 6), (12, 2), (22, 2), (28, 7), (30, 15), (29, 24)], fill=(188, 132, 102))
    d.polygon([(2, 24), (1, 14), (5, 6), (9, 8), (8, 18), (9, 24)], fill=(216, 162, 126))                 # lit left face
    d.polygon([(5, 6), (12, 2), (22, 2), (28, 7), (24, 11), (12, 11), (9, 8)], fill=(238, 200, 164))      # plateau
    d.polygon([(12, 2), (22, 2), (26, 5), (14, 5)], fill=(252, 228, 192))
    d.polygon([(29, 24), (30, 15), (28, 7), (24, 11), (22, 16), (21, 24)], fill=(146, 98, 80))             # shaded right face
    d.line([(12, 12), (13, 17), (11, 22)], fill=(150, 104, 84))
    d.line([(18, 13), (17, 19)], fill=(160, 112, 90))
    d.rectangle([5, 23, 26, 25], fill=(124, 82, 66))
    d.line([(6, 22), (24, 22)], fill=(170, 120, 96))
    d.point([(14, 9), (15, 9), (7, 16), (8, 16)], fill=(250, 226, 190))
    im = outline(pad(im, 1, 1, 1, 1), INK, diagonal=True)
    return im, meta('rock-large', im, solid=[(0, 1), (1, 1)], anchor=27, notes='Large rock, solid.')


def ledge_piece(kind='mid', variant=0):
    """One 16 px column of a raised sand or rock ledge (autotile: 'left', 'mid', 'right', 'single').
    Lit top with a bright edge, a clear front face with strata and a dark foot. 16x30 px:
    top face y 0..13, front face y 14..27, foot shadow 28..29. Join pieces side by side."""
    W, H = 16, 30
    im, d = canvas(W, H)
    wave = [0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0]
    for x in range(W):
        top_y = 1 + wave[(x + variant * 5) % 16]
        for y in range(top_y, 14):                                  # top face: lit lip, pebbles, darker band at the front
            c = (238, 204, 150) if y > top_y + 1 else (252, 228, 180)
            if y >= 12:
                c = (222, 184, 132)
            if hnoise(x, y, 7 + variant) < 0.12:
                c = (226, 188, 134)
            if hnoise(x * 3, y, 17 + variant) < 0.035:
                c = (196, 150, 112)
            d.point([(x, y)], fill=c)
        for y in range(14, 28):                                     # front face with strata
            band = ((y - 14) // 4 + (x // 5 + variant)) % 3
            c = [(204, 148, 106), (190, 134, 96), (210, 156, 114)][band]
            if y >= 24:
                c = _dim(c, 28)
            if hnoise(x, y, 3) < 0.08:
                c = _dim(c, 22)
            d.point([(x, y)], fill=c)
        d.point([(x, 14)], fill=(150, 104, 76))                       # the lip: dark line under the lit edge
        d.point([(x, 28)], fill=INK)
        nb = min(1 + wave[(x - 1 + variant * 5) % 16], 1 + wave[(x + 1 + variant * 5) % 16], top_y)
        d.line([(x, nb - 1), (x, top_y - 1)], fill=INK)
        d.point([(x, 29)], fill=(*SHADOW, 120))
    if kind in ('left', 'single'):
        d.line([(0, 2), (0, 28)], fill=INK)
        d.line([(1, 3), (1, 13)], fill=(252, 226, 176))
        d.line([(1, 14), (1, 27)], fill=(226, 170, 124))
        d.point([(0, 2), (0, 3), (1, 2)], fill=(0, 0, 0, 0))
    if kind in ('right', 'single'):
        d.line([(15, 2), (15, 28)], fill=INK)
        d.line([(14, 3), (14, 13)], fill=(216, 176, 126))
        d.line([(14, 14), (14, 27)], fill=(150, 104, 78))
        d.point([(15, 2), (15, 3), (14, 2)], fill=(0, 0, 0, 0))
    return im, meta('ledge-%s' % kind, im, solid=[(0, 0)], anchor=28,
                    notes='Raised ledge column 16x30. Lit top, visible front face, strata, dark foot. Solid.')


def ledge(n=4, seed=0):
    """A ledge n squares wide made of left, mid and right columns."""
    im = Image.new('RGBA', (n * 16, 30), (0, 0, 0, 0))
    for i in range(n):
        kind = 'single' if n == 1 else 'left' if i == 0 else 'right' if i == n - 1 else 'mid'
        im.alpha_composite(ledge_piece(kind, (i + seed) % 3)[0], (i * 16, 0))
    return im, meta('ledge-%d' % n, im, solid=[(i, 0) for i in range(n)], anchor=28, notes='Ledge n squares wide.')


# ---------------------------------------------------------------- oasis pond with rim
WATER_DEEP = (36, 120, 150)
WATER = (58, 158, 182)
WATER_LIGHT = (130, 206, 220)
WATER_SHADE = (24, 92, 124)
RIM_STONE = [(214, 182, 146), (196, 162, 126), (224, 194, 158)]


def pond(w_sq=5, h_sq=3, frame=0, seed=3):
    """Oasis pond, w_sq x h_sq squares, transparent outside: a stone rim with lit top left and a
    shaded lower edge, water with a dark bank shadow along the north and west banks, and ripples
    that change with `frame` (0 to 3). meta['water'] lists the interior water squares."""
    W, H = w_sq * SQ, h_sq * SQ
    base_im = Image.new('L', (W, H), 0)
    ImageDraw.Draw(base_im).rounded_rectangle([3, 3, W - 4, H - 4], radius=min(W, H) // 3, fill=255)
    blur = np.array(base_im.filter(ImageFilter.GaussianBlur(3))).astype(float) / 255.0
    noise = value_noise(W, H, 12, seed) - 0.5
    outer = (blur + noise * 0.55) > 0.5
    inner_img = Image.fromarray((outer * 255).astype(np.uint8), 'L').filter(ImageFilter.MinFilter(9))
    water = np.array(inner_img) > 0
    arr = np.zeros((H, W, 4), dtype=np.uint8)
    rng = random.Random(seed)
    rimzone = outer & ~water
    ys, xs = np.nonzero(rimzone)
    for y, x in zip(ys, xs):
        k = int(hnoise(x // 3, y // 2, seed) * 3) % 3
        c = RIM_STONE[k]
        if hnoise(x, y, seed + 1) < 0.2:
            c = _dim(c, 18)
        arr[y, x] = (*c, 255)
    lit = rimzone & ~_shift(outer, 1, 1)
    shade = rimzone & ~_shift(outer, -1, -1)
    arr[lit] = (*_lit(RIM_STONE[2], 14), 255)
    arr[shade & ~lit] = (*_dim(RIM_STONE[1], 40), 255)
    for y, x in zip(ys, xs):                                       # joints between stones
        if (x + (y // 3) * 2) % 6 == 0 and not lit[y, x]:
            arr[y, x] = (*_dim(RIM_STONE[1], 30), 255)
    n1 = value_noise(W, H, 6, seed + 2)
    for y, x in zip(*np.nonzero(water)):
        arr[y, x] = (*_mix(WATER, WATER_DEEP, n1[y, x] * 0.8), 255)
    shw = water & ~_shift(water, 0, 3)                              # bank shadow under the north and west banks
    shw |= water & ~_shift(water, 2, 0)
    arr[shw & water] = (*WATER_SHADE, 255)
    spots = [(0.25, 0.4), (0.55, 0.6), (0.75, 0.3), (0.4, 0.75), (0.65, 0.5), (0.18, 0.7)]
    im = Image.fromarray(arr, 'RGBA')
    for i, (fx, fy) in enumerate(spots):                            # ripples drifting with the frame
        x = int(fx * W) + ((frame + i) % 4) - 1
        y = int(fy * H) + (((frame + i) % 4) // 2)
        r = 2 + ((frame + i) % 4)
        for dx in range(-r, r + 1):
            xx, yy = x + dx, y
            if 0 <= xx < W and 0 <= yy < H and water[yy, xx] and not shw[yy, xx]:
                if abs(dx) >= r - 1 or (frame + i) % 4 == 0:
                    im.putpixel((xx, yy), (*WATER_LIGHT, 255))
    for i in range(7):                                              # glints
        x, y = rng.randint(4, W - 5), rng.randint(4, H - 5)
        if water[y, x] and (frame + i) % 4 in (0, 1):
            im.putpixel((x, y), (236, 250, 250, 255))
    out = outline(pad(im, 1, 1, 1, 1), (112, 82, 64)).crop((1, 1, W + 1, H + 1))
    wsq = [(x, y) for x in range(w_sq) for y in range(h_sq)
           if water[y * SQ:(y + 1) * SQ, x * SQ:(x + 1) * SQ].mean() > 0.75]
    return out, meta('pond', out, solid=[], anchor=H, water=wsq,
                     notes='Pond %dx%d, frames 0 to 3. water squares listed in meta.' % (w_sq, h_sq))


def reeds(variant=0):
    """A clump of reeds 14x20 with brown seed heads, lit blades on the left."""
    im, d = canvas(12, 18)
    rng = random.Random(variant + 2)
    for i, x in enumerate((3, 5, 7, 9) if variant == 0 else (2, 4, 6, 8, 10)):
        top = rng.randint(1, 6)
        bend = rng.choice((-1, 0, 1))
        for y in range(top, 17):
            xx = x + (bend if y < top + 4 else 0)
            _put(im, xx, y, (70, 128, 66) if (x + y) % 5 else (104, 164, 80))
        if i % 2 == 0:
            d.rectangle([x + bend - 1, top - 1, x + bend, top + 2], fill=(120, 76, 48))
            d.point([(x + bend - 1, top - 1)], fill=(176, 120, 76))
    im = outline(pad(im, 1, 1, 1, 1), FOL_INK)
    return im, meta('reeds-%d' % variant, im, anchor=17, notes='Reeds for the pond rim.')


# ----------------------------------------------------------------------------- props
CLAY = (198, 112, 70)
CLAY_L = (232, 152, 100)
CLAY_D = (140, 74, 52)
CLOTH_CREAM = (244, 232, 204)
CLOTH_TEAL = (58, 142, 150)
CLOTH_RED = (192, 82, 60)
CLOTH_GOLD = (226, 176, 70)
STONE = (196, 164, 130)
STONE_L = (232, 204, 168)
STONE_D = (140, 106, 86)


def jar(variant=0):
    """Clay jar. variant 0: tall water jar 11x16, 1: squat storage jar 14x13 with a lid, 2: amphora
    with two handles 13x18 and a painted band."""
    if variant == 1:
        im, d = canvas(14, 13)
        d.ellipse([1, 3, 12, 12], fill=INK)
        d.ellipse([2, 4, 11, 11], fill=CLAY)
        d.ellipse([2, 4, 6, 8], fill=CLAY_L)
        d.ellipse([7, 6, 11, 11], fill=CLAY_D)
        d.rectangle([3, 1, 10, 3], fill=INK); d.rectangle([4, 2, 9, 3], fill=(176, 120, 84))
        d.line([(4, 2), (7, 2)], fill=(214, 164, 120)); d.point([(6, 0), (7, 0)], fill=INK)
        d.line([(3, 7), (10, 7)], fill=CLAY_D)
        return im, meta('jar-squat', im, solid=[(0, 0)], anchor=12, notes='Squat storage jar with lid.')
    if variant == 2:
        im, d = canvas(13, 18)
        d.rectangle([4, 0, 8, 2], fill=INK); d.rectangle([5, 1, 7, 2], fill=CLAY_D)
        d.ellipse([2, 4, 10, 16], fill=INK)
        d.rectangle([4, 2, 8, 6], fill=INK)
        d.ellipse([3, 5, 9, 15], fill=CLAY)
        d.rectangle([5, 2, 7, 6], fill=CLAY)
        d.ellipse([3, 5, 6, 10], fill=CLAY_L)
        d.ellipse([7, 8, 9, 15], fill=CLAY_D)
        d.line([(3, 9), (9, 9)], fill=(60, 120, 130)); d.line([(3, 10), (9, 10)], fill=CLOTH_CREAM)
        d.line([(3, 11), (9, 11)], fill=(60, 120, 130))
        d.line([(1, 5), (1, 8)], fill=INK); d.line([(0, 6), (0, 7)], fill=INK); d.point([(2, 4)], fill=INK)
        d.line([(11, 5), (11, 8)], fill=INK); d.line([(12, 6), (12, 7)], fill=INK); d.point([(10, 4)], fill=INK)
        d.line([(5, 17), (8, 17)], fill=INK)
        return im, meta('jar-amphora', im, solid=[(0, 0)], anchor=17, notes='Amphora with handles.')
    im, d = canvas(11, 16)
    d.rectangle([2, 0, 8, 2], fill=INK); d.rectangle([3, 1, 7, 2], fill=(110, 60, 44))
    d.rectangle([3, 2, 7, 5], fill=INK)
    d.ellipse([0, 4, 10, 15], fill=INK)
    d.ellipse([1, 5, 9, 14], fill=CLAY)
    d.rectangle([4, 2, 6, 5], fill=CLAY)
    d.ellipse([1, 5, 5, 10], fill=CLAY_L)
    d.ellipse([6, 8, 9, 14], fill=CLAY_D)
    d.line([(2, 8), (8, 8)], fill=CLAY_D)
    d.point([(3, 6), (3, 7)], fill=(246, 192, 140))
    return im, meta('jar-water', im, solid=[(0, 0)], anchor=15, notes='Tall water jar.')


def sack(variant=0):
    """Sack of grain or flour, 14x15: slumped body, tied neck, lit left, shaded right. variant 2 is open."""
    im, d = canvas(14, 15)
    if variant == 2:
        d.polygon([(2, 14), (1, 8), (3, 5), (11, 5), (13, 8), (12, 14)], fill=INK)
        d.polygon([(3, 13), (2, 8), (4, 6), (10, 6), (12, 8), (11, 13)], fill=(214, 184, 132))
        d.ellipse([3, 5, 11, 8], fill=(226, 176, 80))
        d.line([(4, 6), (8, 6)], fill=(250, 214, 124))
        d.line([(3, 8), (3, 12)], fill=(236, 210, 164))
        d.line([(11, 9), (11, 12)], fill=(176, 146, 100))
        return im, meta('sack-open', im, solid=[(0, 0)], anchor=14, notes='Open sack of grain.')
    top = 3 if variant == 0 else 5
    d.polygon([(2, 14), (1, 9), (3, top + 2), (5, top), (9, top), (11, top + 2), (13, 9), (12, 14)], fill=INK)
    d.polygon([(3, 13), (2, 9), (4, top + 3), (10, top + 3), (12, 9), (11, 13)], fill=(220, 190, 140))
    d.polygon([(3, 13), (2, 9), (4, top + 3), (6, top + 3), (5, 13)], fill=(240, 216, 168))
    d.polygon([(10, top + 3), (12, 9), (11, 13), (8, 13), (9, top + 4)], fill=(178, 146, 102))
    d.rectangle([5, top + 1, 9, top + 3], fill=(196, 160, 112))
    d.line([(5, top + 3), (9, top + 3)], fill=(150, 100, 64))
    d.point([(6, top), (8, top)], fill=(232, 204, 156))
    d.line([(4, 10), (9, 10)], fill=(190, 158, 112))
    return im, meta('sack-%d' % variant, im, solid=[(0, 0)], anchor=14, notes='Sack, tied neck.')


def crate(variant=0):
    """Wooden crate 15x15: lit top face, planked front, dark corner posts. variant 1 is full of dates."""
    im, d = canvas(15, 15)
    d.rectangle([0, 0, 14, 14], fill=INK)
    d.rectangle([1, 1, 13, 5], fill=(214, 156, 98))
    d.line([(1, 1), (13, 1)], fill=(240, 188, 126))
    d.rectangle([1, 6, 13, 13], fill=(170, 112, 68))
    for y in (8, 11):
        d.line([(1, y), (13, y)], fill=(126, 80, 50))
    d.line([(1, 6), (13, 6)], fill=(110, 70, 46))
    d.rectangle([1, 6, 2, 13], fill=(122, 76, 48)); d.rectangle([12, 6, 13, 13], fill=(122, 76, 48))
    d.line([(3, 7), (3, 12)], fill=(196, 138, 88))
    if variant == 1:
        d.rectangle([2, 2, 12, 5], fill=(110, 56, 36))
        for x, y in ((3, 2), (6, 3), (9, 2), (11, 4), (4, 4), (8, 4)):
            d.rectangle([x, y, x + 1, y], fill=(158, 82, 44)); d.point([(x, y)], fill=(204, 120, 62))
    else:
        d.line([(2, 3), (12, 3)], fill=(190, 136, 86)); d.line([(7, 1), (7, 5)], fill=(150, 98, 62))
    return im, meta('crate-%d' % variant, im, solid=[(0, 0)], anchor=15, notes='Crate.')


def basket(variant=0):
    """Woven basket 13x11. variant 0 empty, 1 flat bread, 2 dates, 3 lemons and oranges."""
    im, d = canvas(13, 11)
    d.rectangle([0, 4, 12, 10], fill=INK)
    d.rectangle([1, 4, 11, 9], fill=(196, 150, 84))
    d.line([(1, 4), (11, 4)], fill=(232, 192, 120))
    for y in (6, 8):
        d.line([(1, y), (11, y)], fill=(150, 108, 60))
    for x in range(2, 11, 3):
        for y in (5, 7, 9):
            d.point([(x, y)], fill=(224, 182, 112))
    d.rectangle([1, 3, 11, 3], fill=(214, 168, 100))
    d.rectangle([1, 9, 11, 9], fill=(130, 90, 52))
    if variant == 1:
        for x, y, c in ((2, 1, (232, 184, 112)), (5, 0, (238, 196, 126)), (8, 1, (226, 176, 104))):
            d.ellipse([x, y, x + 4, y + 3], fill=INK); d.ellipse([x + 1, y + 1, x + 3, y + 2], fill=c)
    elif variant == 2:
        d.rectangle([2, 1, 10, 3], fill=INK)
        for x in range(2, 10, 2):
            d.rectangle([x, 1, x + 1, 2], fill=(156, 80, 44)); d.point([(x, 1)], fill=(206, 122, 62))
    elif variant == 3:
        for x, y, c in ((2, 1, (244, 196, 64)), (5, 0, (236, 130, 48)), (8, 1, (244, 196, 64))):
            d.ellipse([x, y, x + 3, y + 3], fill=INK); d.ellipse([x + 1, y + 1, x + 2, y + 2], fill=c)
            d.point([(x + 1, y + 1)], fill=_lit(c, 40))
    else:
        d.line([(1, 2), (11, 2)], fill=INK)
    return im, meta('basket-%d' % variant, im, solid=[], anchor=11, notes='Basket, sits on a table or the ground.')


def bucket():
    """Wooden bucket 8x9 with a rope bail."""
    im, d = canvas(8, 9)
    d.line([(1, 0), (1, 1)], fill=INK); d.line([(6, 0), (6, 1)], fill=INK); d.line([(1, 0), (6, 0)], fill=(176, 140, 90))
    d.rectangle([0, 2, 7, 8], fill=INK)
    d.rectangle([1, 3, 6, 7], fill=(160, 104, 64))
    d.line([(1, 3), (6, 3)], fill=(60, 120, 140)); d.line([(1, 3), (1, 7)], fill=(204, 148, 96))
    d.line([(1, 5), (6, 5)], fill=(80, 70, 66))
    d.point([(6, 6), (6, 7)], fill=(112, 70, 44))
    return im, meta('bucket', im, anchor=9, notes='Bucket.')


def well():
    """Well 2x2.5 (32x40): round stone ring with a lit rim and dark water, two timber posts and a
    crossbeam with a rope and bucket hanging over the water, and a water jar beside it.
    Solid: the ring, squares (0, 2) and (1, 2)."""
    W, H = 32, 40
    im, d = canvas(W, H)
    for px in (2, 19):                                             # posts first (the ring covers their feet)
        d.rectangle([px, 6, px + 3, 30], fill=INK)
        d.rectangle([px + 1, 6, px + 2, 30], fill=BEAM)
        d.line([(px + 1, 6), (px + 1, 30)], fill=BEAM_L)
    d.rectangle([1, 28, 22, 34], fill=INK)                         # stone body: a cylinder, lit left, shaded right
    d.pieslice([1, 31, 22, 39], 0, 180, fill=INK)
    d.rectangle([2, 28, 21, 34], fill=STONE)
    d.rectangle([2, 28, 7, 34], fill=STONE_L)
    d.rectangle([16, 28, 21, 34], fill=STONE_D)
    d.pieslice([2, 31, 21, 38], 0, 180, fill=STONE_D)
    d.pieslice([2, 31, 10, 38], 90, 180, fill=STONE)
    for y in (31, 34):
        d.line([(2, y), (21, y)], fill=_dim(STONE, 24))
    for x in (6, 11, 16):
        d.line([(x, 28), (x, 30)], fill=_dim(STONE, 24))
    for x in (4, 9, 14, 19):
        d.line([(x, 32), (x, 33)], fill=_dim(STONE, 24))
    d.line([(9, 35), (9, 36)], fill=_dim(STONE, 24)); d.line([(15, 35), (15, 36)], fill=STONE_D)
    d.ellipse([1, 22, 22, 34], fill=INK)                           # top: rim ellipse, dark opening, water
    d.ellipse([2, 23, 21, 33], fill=STONE_L)
    d.arc([2, 23, 21, 33], 20, 110, fill=STONE)
    d.ellipse([5, 25, 18, 31], fill=INK)
    d.ellipse([6, 26, 17, 30], fill=(30, 76, 100))
    d.line([(8, 27), (11, 27)], fill=(96, 176, 200)); d.point([(14, 29)], fill=(70, 140, 166))
    d.rectangle([0, 3, 25, 8], fill=INK)                           # crossbeam, small gable cap, windlass
    d.rectangle([1, 4, 24, 7], fill=BEAM)
    d.line([(1, 4), (24, 4)], fill=BEAM_L); d.line([(1, 7), (24, 7)], fill=BEAM_D)
    d.rectangle([4, 0, 21, 3], fill=INK)
    d.rectangle([5, 1, 20, 3], fill=(176, 112, 70))
    d.line([(5, 1), (20, 1)], fill=(220, 160, 104)); d.line([(5, 3), (20, 3)], fill=BEAM_D)
    d.rectangle([6, 9, 17, 11], fill=INK); d.rectangle([7, 10, 16, 10], fill=(196, 140, 88))
    d.line([(18, 10), (24, 12)], fill=INK); d.rectangle([23, 12, 25, 14], fill=INK); d.point([(24, 13)], fill=BEAM_L)
    d.line([(11, 11), (11, 19)], fill=(210, 176, 118)); d.line([(12, 11), (12, 19)], fill=(150, 116, 74))
    b, _ = bucket()
    im.alpha_composite(b, (8, 19))
    j, _ = jar(0)                                                  # water jar beside the well, on the ground
    im.alpha_composite(j, (21, 24))
    return im, meta('well', im, solid=[(0, 2), (1, 2)], anchor=38, foot=(1, 22),
                    notes='Well 2x2.5 with bucket on a rope and a water jar. Solid squares (0, 2) and (1, 2); '
                          'stand on the row below to draw water.')


def market_stall():
    """Market stall 3x3 (48x48): two posts, a striped cloth awning with a scalloped front, a plank
    counter with a cloth runner, and goods: baskets of bread, a stack of flat breads, dates. Whole
    piece solid."""
    W, H = 48, 48
    im, d = canvas(W, H)
    d.rectangle([4, 17, 43, 36], fill=INK)                         # back cloth and interior
    d.rectangle([5, 18, 42, 35], fill=(88, 56, 44))
    d.rectangle([5, 18, 42, 22], fill=(60, 38, 34))
    d.rectangle([5, 23, 42, 35], fill=(120, 76, 54))
    d.line([(8, 27), (39, 27)], fill=BEAM_L); d.line([(8, 28), (39, 28)], fill=BEAM_D)
    for x in (10, 20, 31):                                         # jars on a back shelf
        d.rectangle([x, 23, x + 4, 26], fill=INK); d.rectangle([x + 1, 24, x + 3, 26], fill=CLAY)
        d.point([(x + 1, 24)], fill=CLAY_L)
    for px in (1, 43):                                             # posts
        d.rectangle([px, 10, px + 3, 44], fill=INK)
        d.rectangle([px + 1, 10, px + 2, 44], fill=BEAM)
        d.line([(px + 1, 10), (px + 1, 44)], fill=BEAM_L)
    d.rectangle([0, 31, 47, 46], fill=INK)                         # counter: top face then planked front
    d.rectangle([1, 32, 46, 36], fill=(220, 164, 104))
    d.line([(1, 32), (46, 32)], fill=(246, 196, 134))
    d.rectangle([1, 37, 46, 45], fill=(158, 100, 62))
    for y in (40, 43):
        d.line([(1, y), (46, y)], fill=(116, 72, 46))
    for x in (12, 24, 36):
        d.line([(x, 37), (x, 39)], fill=(116, 72, 46)); d.line([(x + 6, 41), (x + 6, 42)], fill=(116, 72, 46))
    d.rectangle([1, 37, 2, 45], fill=(118, 74, 48))
    d.rectangle([9, 37, 38, 41], fill=CLOTH_CREAM)                 # cloth runner on the front
    for x in range(9, 39, 6):
        d.rectangle([x, 37, x + 2, 41], fill=CLOTH_TEAL)
    d.line([(9, 41), (38, 41)], fill=(206, 186, 150))
    for x in range(10, 38, 3):
        d.point([(x, 42)], fill=(206, 186, 150))
    for (img, _), x, y in ((basket(1), 4, 25), (basket(1), 17, 24), (basket(2), 31, 25)):
        im.alpha_composite(img, (x, y))
    for i in range(3):                                             # stack of flat breads
        d.ellipse([34 + i, 27 - i * 2, 43 - i, 30 - i * 2], fill=INK)
    for i in range(3):
        d.ellipse([35 + i, 28 - i * 2, 42 - i, 29 - i * 2], fill=(236, 190, 120 - i * 10))
    for x, y in ((8, 31), (13, 31), (24, 31), (28, 30)):
        d.rectangle([x, y, x + 3, y + 1], fill=INK); d.point([(x + 1, y), (x + 2, y)], fill=(238, 196, 126))
    for x in range(0, 48):                                         # awning top surface (lit), scalloped valance
        c = CLOTH_RED if (x // 6) % 2 == 0 else CLOTH_CREAM
        d.line([(x, 1), (x, 8)], fill=_lit(c, 6))
        d.point([(x, 9)], fill=_dim(c, 14))
    for x in range(0, 48):
        c = CLOTH_RED if (x // 6) % 2 == 0 else CLOTH_CREAM
        sc = 1 if x % 6 in (0, 5) else 0
        for y in range(10, 16 - sc):
            d.point([(x, y)], fill=_dim(c, 12 + (y - 10) * 3))
        d.point([(x, 16 - sc)], fill=INK)
    d.line([(0, 0), (47, 0)], fill=INK)
    d.line([(0, 0), (0, 15)], fill=INK); d.line([(47, 0), (47, 15)], fill=INK)
    d.line([(0, 9), (47, 9)], fill=INK)
    d.line([(1, 1), (46, 1)], fill=_lit(CLOTH_CREAM, 4))
    return im, meta('market-stall', im, solid=[(x, y) for x in range(3) for y in range(3)], anchor=46, foot=(0, 47),
                    notes='Market stall 3x3 with awning, counter and goods. Whole piece solid. Serve from the front (bottom).')


def cart(loaded=True):
    """Cart 3x2 (48x32): plank bed with a front face, a big spoked wheel, two shafts resting on the
    ground to the right, and sacks piled in the bed when loaded. Solid: whole piece."""
    W, H = 48, 32
    im, d = canvas(W, H)
    d.line([(30, 20), (47, 28)], fill=INK); d.line([(30, 21), (47, 29)], fill=INK)
    d.line([(30, 20), (46, 27)], fill=BEAM_L); d.line([(31, 22), (46, 28)], fill=BEAM)
    d.rectangle([5, 10, 36, 25], fill=INK)
    d.rectangle([6, 11, 35, 14], fill=(212, 154, 96))
    d.line([(6, 11), (35, 11)], fill=(240, 190, 128))
    d.rectangle([6, 15, 35, 24], fill=(166, 108, 66))
    for y in (18, 21):
        d.line([(6, y), (35, y)], fill=(120, 76, 48))
    for x in (12, 20, 28):
        d.line([(x, 15), (x, 17)], fill=(120, 76, 48)); d.line([(x + 4, 19), (x + 4, 20)], fill=(120, 76, 48))
    d.rectangle([6, 15, 8, 24], fill=(118, 74, 48)); d.rectangle([33, 15, 35, 24], fill=(118, 74, 48))
    if loaded:
        for i, (x, v) in enumerate(((9, 0), (19, 1), (27, 0))):
            s, _ = sack(v)
            im.alpha_composite(s, (x, (i % 2) * 2))
        s, _ = sack(0)
        im.alpha_composite(s, (14, 0))
        d.rectangle([6, 11, 35, 14], fill=(212, 154, 96)); d.line([(6, 11), (35, 11)], fill=(240, 190, 128))
        d.rectangle([5, 10, 36, 10], fill=INK)
    wx, wy, r = 20, 24, 8
    d.ellipse([wx - r, wy - r, wx + r, wy + r], fill=INK)
    d.ellipse([wx - r + 1, wy - r + 1, wx + r - 1, wy + r - 1], fill=BEAM)
    d.ellipse([wx - r + 2, wy - r + 2, wx + r - 2, wy + r - 2], fill=(70, 46, 36))
    d.arc([wx - r + 1, wy - r + 1, wx + r - 1, wy + r - 1], 180, 280, fill=BEAM_L)
    for ang in range(0, 180, 45):
        dx, dy = math.cos(math.radians(ang)) * (r - 2), math.sin(math.radians(ang)) * (r - 2)
        d.line([(wx - dx, wy - dy), (wx + dx, wy + dy)], fill=(150, 100, 64))
    d.rectangle([wx - 1, wy - 1, wx + 1, wy + 1], fill=INK); d.point([(wx, wy)], fill=BEAM_L)
    return im, meta('cart', im, solid=[(x, y) for x in range(3) for y in range(2)], anchor=31,
                    notes='Cart 3x2, loaded with sacks. Whole piece solid.')


def lantern_post():
    """Lantern on a post, 16x32: timber post, an arm, a lit lantern with a metal cap. Solid: base square (0, 1)."""
    im, d = canvas(16, 32)
    d.rectangle([5, 8, 8, 31], fill=INK)
    d.rectangle([6, 8, 7, 30], fill=BEAM); d.line([(6, 8), (6, 30)], fill=BEAM_L)
    d.rectangle([4, 29, 9, 31], fill=INK); d.rectangle([5, 29, 8, 30], fill=BEAM_D)
    d.line([(7, 10), (13, 10)], fill=INK); d.line([(7, 11), (13, 11)], fill=BEAM_D)
    d.line([(7, 10), (13, 10)], fill=BEAM_L)
    d.line([(12, 11), (12, 12)], fill=INK)
    d.rectangle([9, 12, 15, 21], fill=INK)
    d.rectangle([10, 13, 14, 20], fill=(252, 214, 110))
    d.rectangle([11, 14, 13, 19], fill=(255, 240, 170))
    d.line([(10, 13), (10, 20)], fill=(244, 170, 70)); d.line([(14, 13), (14, 20)], fill=(226, 140, 56))
    d.rectangle([8, 11, 16, 12], fill=INK); d.line([(9, 12), (15, 12)], fill=(120, 110, 112))
    d.point([(12, 10)], fill=INK)
    d.rectangle([9, 21, 15, 22], fill=INK); d.line([(10, 21), (14, 21)], fill=(100, 92, 96))
    return im, meta('lantern-post', im, solid=[(0, 1)], anchor=31, foot=(4, 10),
                    notes='Lantern on a post, 1x2. Add lantern_glow() over it at night.')


def lantern_glow():
    """Warm light pool for a lantern, 40x40, semi-transparent, for the light layer at dusk."""
    a = np.zeros((40, 40, 4), dtype=np.uint8)
    for y in range(40):
        for x in range(40):
            r = math.hypot(x - 20, (y - 20) * 1.05) / 20.0
            if r < 1:
                a[y, x] = (255, 214, 120, int(70 * (1 - r) ** 1.6))
    im = Image.fromarray(a, 'RGBA')
    return im, meta('lantern-glow', im, anchor=40, notes='Glow overlay, centre at the lantern.')


def laundry_line(frame=0):
    """Laundry line 3x2 (48x32): two posts, a sagging rope, three cloths that sway between 2 frames."""
    W, H = 48, 32
    im, d = canvas(W, H)
    for px in (2, 43):
        d.rectangle([px, 3, px + 3, 31], fill=INK)
        d.rectangle([px + 1, 3, px + 2, 30], fill=BEAM); d.line([(px + 1, 3), (px + 1, 30)], fill=BEAM_L)
    sag = lambda x: 6 + int(round(3 * math.sin(math.pi * (x - 4) / 40.0)))
    for x in range(4, 44):
        d.point([(x, sag(x))], fill=(236, 214, 168)); d.point([(x, sag(x) + 1)], fill=(150, 116, 74))
    cloths = [(7, 11, 15, CLOTH_CREAM, (206, 188, 150)), (21, 9, 13, CLOTH_TEAL, (36, 100, 112)),
              (33, 8, 12, CLOTH_RED, (140, 56, 44))]
    for x0, w, hgt, col, dk in cloths:
        top = sag(x0 + w // 2) + 2
        for yy in range(hgt):
            sh = int(round((yy / hgt) * 1.6)) if frame % 2 else 0
            for xx in range(w):
                px = x0 + xx + sh
                c = col
                if xx < 1:
                    c = _lit(col, 14)
                elif xx >= w - 2:
                    c = dk
                if yy % 4 == 3 and 1 < xx < w - 2:
                    c = _dim(col, 10)
                d.point([(px, top + yy)], fill=c)
            d.point([(x0 + sh - 1, top + yy)], fill=INK)
            d.point([(x0 + w + sh, top + yy)], fill=INK)
        sh_end = 2 if frame % 2 else 0
        d.line([(x0 - 1, top - 1), (x0 + w, top - 1)], fill=INK)
        d.line([(x0, top), (x0 + w - 1, top)], fill=_lit(col, 24))
        d.line([(x0 - 1 + sh_end, top + hgt), (x0 + w + sh_end, top + hgt)], fill=INK)
        for xx in (x0 + 2, x0 + w - 3):
            d.point([(xx, top - 2)], fill=BEAM_L)
    return im, meta('laundry-line-%d' % frame, im, solid=[(0, 1), (2, 1)], anchor=31, foot=(2, 46),
                    notes='Laundry line, 2 frames (0, 1). Posts solid, walk under the cloths.')


def banner():
    """Banner on a pole, 16x36: teal cloth with a gold diamond pattern, a rod and a finial."""
    im, d = canvas(16, 36)
    d.rectangle([7, 4, 8, 35], fill=INK); d.line([(7, 4), (7, 34)], fill=BEAM_L); d.line([(8, 4), (8, 34)], fill=BEAM)
    d.rectangle([3, 3, 13, 5], fill=INK); d.line([(4, 4), (12, 4)], fill=BEAM_L)
    d.polygon([(7, 3), (8, 3), (8, 0), (7, 0)], fill=INK)
    d.point([(7, 1), (8, 1)], fill=CLOTH_GOLD)
    d.polygon([(4, 6), (12, 6), (12, 21), (8, 25), (4, 21)], fill=INK)
    d.polygon([(5, 6), (11, 6), (11, 20), (8, 23), (5, 20)], fill=CLOTH_TEAL)
    d.rectangle([5, 6, 6, 20], fill=_lit(CLOTH_TEAL, 16)); d.rectangle([10, 6, 11, 20], fill=_dim(CLOTH_TEAL, 22))
    d.polygon([(8, 9), (10, 13), (8, 17), (6, 13)], fill=CLOTH_GOLD)
    d.point([(7, 12), (7, 11)], fill=(252, 226, 140))
    d.rectangle([5, 6, 11, 6], fill=_lit(CLOTH_TEAL, 26))
    d.rectangle([5, 33, 10, 35], fill=INK); d.rectangle([6, 33, 9, 34], fill=BEAM_D)
    return im, meta('banner', im, solid=[(0, 1)], anchor=35, foot=(5, 10), notes='Banner on a pole.')


def shade_cloth(width_sq=3):
    """Shade cloth, width_sq x 2 (48x32 for 3): a striped cloth sail stretched between two poles with a
    sag and rope ties, high enough for a person to sit under. Only the two pole squares are solid."""
    W, H = width_sq * 16, 32
    im, d = canvas(W, H)
    px1 = W - 5
    for px in (1, px1):
        d.rectangle([px, 4, px + 3, 31], fill=INK)
        d.rectangle([px + 1, 4, px + 2, 30], fill=BEAM); d.line([(px + 1, 4), (px + 1, 30)], fill=BEAM_L)
    span = W - 6
    for x in range(3, W - 2):
        t = (x - 3) / float(span)
        sag = int(round(4 * math.sin(math.pi * t)))
        top, bot = 4 + sag // 2, 14 + sag
        c = CLOTH_GOLD if ((x - 3) // 7) % 2 == 0 else CLOTH_CREAM
        for y in range(top, bot):
            k = (y - top) / max(1, bot - top)
            d.point([(x, y)], fill=_dim(c, int(k * 22)) if x > 8 else _lit(c, 4))
        d.point([(x, top - 1)], fill=INK)
        d.point([(x, bot)], fill=INK)
        if (x - 3) % 7 in (0, 6):
            d.point([(x, bot - 1)], fill=_dim(c, 30))
    d.line([(2, 4), (4, 6)], fill=(236, 214, 168)); d.line([(W - 3, 4), (W - 5, 6)], fill=(236, 214, 168))
    return im, meta('shade-cloth', im, solid=[(0, 1), (width_sq - 1, 1)], anchor=31, foot=(1, W - 2),
                    notes='Shade cloth between two poles; poles solid, walk under.')


def bench():
    """Bench 2x1 (32x18): plank seat with lit top, a front face and two stout legs. Solid: both squares."""
    im, d = canvas(32, 18)
    d.rectangle([0, 3, 31, 12], fill=INK)
    d.rectangle([1, 4, 30, 8], fill=(214, 156, 98)); d.line([(1, 4), (30, 4)], fill=(242, 192, 130))
    d.line([(1, 6), (30, 6)], fill=(190, 134, 84))
    d.rectangle([1, 9, 30, 11], fill=(150, 96, 60)); d.line([(1, 9), (30, 9)], fill=(110, 70, 46))
    for x0 in (3, 25):
        d.rectangle([x0, 12, x0 + 3, 17], fill=INK); d.rectangle([x0 + 1, 12, x0 + 2, 16], fill=BEAM)
        d.line([(x0 + 1, 12), (x0 + 1, 16)], fill=BEAM_L)
    return im, meta('bench', im, solid=[(0, 0), (1, 0)], anchor=17, foot=(2, 30), notes='Bench 2x1.')


def low_wall(kind='mid', variant=0):
    """One column of a low mud wall, 16x20: a lit top face with thickness, a shaded front face with
    plaster and brick marks. kinds: left, mid, right, single, post (a taller pilaster). Solid."""
    W, H = 16, 20
    im, d = canvas(W, H)
    wave = [0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0]
    for x in range(W):
        ty = 4 + wave[(x + variant * 3) % 16]
        for y in range(ty, 10):
            d.point([(x, y)], fill=_dim(ROOF_LIP, 6) if y > ty else _lit(ROOF_LIP, 2))
        for y in range(10, 12):
            d.point([(x, y)], fill=ROOF_SH if y == 10 else _dim(ROOF_SH, 16))
        for y in range(12, 18):
            c = WALL if y < 16 else _mix(WALL, WALL_DK, 0.35)
            if hnoise(x, y, 70 + variant) < 0.1:
                c = _dim(c, 12)
            d.point([(x, y)], fill=c)
        nb = min(4 + wave[(x - 1 + variant * 3) % 16], 4 + wave[(x + 1 + variant * 3) % 16], ty)
        d.line([(x, nb - 1), (x, ty - 1)], fill=INK)
        d.point([(x, 18)], fill=INK)
        d.point([(x, 19)], fill=(*SHADOW, 110))
    for x in range(3, 15, 6):
        d.line([(x, 13), (x + 2, 13)], fill=_dim(WALL, 22)); d.line([(x + 3, 15), (x + 5, 15)], fill=_dim(WALL, 22))
    if kind in ('left', 'single'):
        d.line([(0, 3), (0, 18)], fill=INK); d.line([(1, 5), (1, 17)], fill=WALL_LIT)
    if kind in ('right', 'single'):
        d.line([(15, 3), (15, 18)], fill=INK); d.line([(14, 11), (14, 17)], fill=WALL_SH)
    if kind == 'spout':                                    # a clay drain spout poking out, a damp streak under it
        d.rectangle([6, 12, 10, 14], fill=INK); d.rectangle([7, 12, 9, 13], fill=CLAY)
        d.point([(7, 12)], fill=CLAY_L); d.point([(8, 14)], fill=(*SHADOW, 160))
        for y in range(15, 18):
            d.point([(8, y)], fill=_dim(WALL, 34)); d.point([(9, y)], fill=_dim(WALL, 20))
        d.line([(7, 18), (10, 18)], fill=INK)
    if kind == 'post':
        d.rectangle([3, 0, 12, 18], fill=INK)
        d.rectangle([4, 3, 11, 17], fill=WALL)
        d.rectangle([4, 3, 5, 17], fill=WALL_LIT); d.rectangle([10, 3, 11, 17], fill=WALL_SH)
        d.rectangle([2, 0, 13, 4], fill=INK); d.rectangle([3, 1, 12, 3], fill=ROOF_LIP)
        d.line([(3, 1), (12, 1)], fill=_lit(ROOF_LIP, 6)); d.line([(3, 3), (12, 3)], fill=ROOF_SH)
        d.line([(4, 5), (11, 5)], fill=WALL_DK)
        d.line([(5, 9), (7, 9)], fill=_dim(WALL, 22)); d.line([(7, 13), (9, 13)], fill=_dim(WALL, 22))
        d.line([(3, 18), (12, 18)], fill=INK)
    return im, meta('low-wall-%s' % kind, im, solid=[(0, 0)], anchor=18, notes='Low mud wall column.')


def low_wall_run(n=4, seed=0, specials=None):
    """A run of n low wall columns, with a pilaster every sixth column on long runs. specials maps a
    column index to a kind ('spout', 'post', 'mid') to break the run up."""
    im = Image.new('RGBA', (n * 16, 20), (0, 0, 0, 0))
    for i in range(n):
        kind = 'single' if n == 1 else 'left' if i == 0 else 'right' if i == n - 1 else 'mid'
        if n > 6 and i % 6 == 3:
            kind = 'post'
        if specials and i in specials:
            kind = specials[i]
        im.alpha_composite(low_wall(kind, (i + seed) % 3)[0], (i * 16, 0))
    return im, meta('low-wall-%d' % n, im, solid=[(i, 0) for i in range(n)], anchor=18, notes='Low wall n squares wide.')


def frond_fence(variant=0):
    """Palm-frond fence column 16x24: dried frond stakes with ragged tips, bound with rope."""
    im, d = canvas(16, 24)
    for i, x in enumerate([0, 4, 8, 12]):
        top = 2 + ((i * 5 + variant * 3) % 4)
        d.rectangle([x, top, x + 3, 22], fill=INK)
        d.rectangle([x + 1, top + 1, x + 2, 22], fill=(196, 160, 92))
        d.line([(x + 1, top + 1), (x + 1, 22)], fill=(228, 196, 124))
        d.line([(x + 2, top + 3), (x + 2, 22)], fill=(160, 124, 70))
        d.point([(x + 1, top)], fill=(236, 210, 140))
        for y in range(top + 3, 21, 3):
            d.point([(x + 2, y)], fill=(130, 98, 58))
    for y in (9, 17):
        d.line([(0, y), (15, y)], fill=INK)
        d.line([(0, y + 1), (15, y + 1)], fill=(140, 100, 60))
        d.line([(0, y), (15, y)], fill=(176, 130, 76))
    for x in range(16):
        d.point([(x, 23)], fill=(*SHADOW, 110))
    return im, meta('frond-fence-%d' % variant, im, solid=[(0, 1)], anchor=22, notes='Palm-frond fence column.')


def trough():
    """Animal trough 2x1 (32x16): timber box with water and a wisp of straw. Solid."""
    im, d = canvas(32, 16)
    d.rectangle([0, 2, 31, 14], fill=INK)
    d.rectangle([1, 3, 30, 5], fill=(214, 156, 98)); d.line([(1, 3), (30, 3)], fill=(242, 192, 130))
    d.rectangle([3, 4, 28, 7], fill=(36, 100, 124)); d.line([(3, 4), (28, 4)], fill=(24, 74, 98))
    d.line([(8, 6), (12, 6)], fill=(110, 186, 208)); d.line([(20, 5), (23, 5)], fill=(110, 186, 208))
    d.rectangle([1, 8, 30, 13], fill=(160, 104, 64))
    d.line([(1, 8), (30, 8)], fill=(116, 72, 46)); d.line([(1, 11), (30, 11)], fill=(120, 76, 48))
    d.rectangle([1, 8, 2, 13], fill=(122, 76, 48)); d.rectangle([29, 8, 30, 13], fill=(122, 76, 48))
    for x, y in ((5, 14), (22, 14), (24, 15), (9, 15)):
        d.point([(x, y)], fill=(226, 190, 104))
    return im, meta('trough', im, solid=[(0, 0), (1, 0)], anchor=14, notes='Trough 2x1.')


def hen(frame=0, variant=0):
    """Hen 11x10, no face beyond a beak. frame 0 stands, frame 1 pecks. variant picks the colour."""
    im, d = canvas(11, 10)
    body = [(236, 224, 200), (190, 120, 70), (96, 74, 64)][variant]
    bl = _lit(body, 16)
    bd = _dim(body, 36)
    if frame == 0:
        d.ellipse([2, 3, 9, 8], fill=INK); d.ellipse([3, 4, 8, 7], fill=body)
        d.rectangle([0, 1, 3, 4], fill=INK); d.rectangle([1, 2, 2, 4], fill=bd)       # tail up
        d.rectangle([7, 1, 9, 4], fill=INK); d.rectangle([8, 2, 8, 3], fill=body)     # head
        d.point([(8, 1)], fill=(206, 50, 50)); d.point([(9, 3)], fill=(240, 176, 52)); d.point([(10, 3)], fill=(240, 176, 52))
        d.point([(3, 4), (4, 4)], fill=bl)
    else:
        d.ellipse([2, 3, 9, 8], fill=INK); d.ellipse([3, 4, 8, 7], fill=body)
        d.rectangle([0, 2, 3, 5], fill=INK); d.rectangle([1, 3, 2, 5], fill=bd)
        d.rectangle([8, 5, 10, 8], fill=INK); d.rectangle([9, 6, 9, 7], fill=body)
        d.point([(10, 8)], fill=(240, 176, 52)); d.point([(9, 5)], fill=(206, 50, 50))
        d.point([(3, 4), (4, 4)], fill=bl)
    d.point([(5, 9), (7, 9)], fill=(214, 140, 56)); d.point([(4, 8), (6, 8)], fill=INK)
    return im, meta('hen-%d' % variant, im, anchor=9, notes='Hen, 2 frames (0 stand, 1 peck). No face.')


def goat(frame=0):
    """Goat 16x14, no face drawn: cream coat with brown patches, horns, four legs. Solid 1x1."""
    im, d = canvas(16, 14)
    d.rectangle([2, 4, 12, 9], fill=INK); d.rectangle([3, 3, 11, 8], fill=INK)
    d.rectangle([3, 4, 11, 8], fill=(232, 218, 190))
    d.rectangle([3, 4, 6, 6], fill=(250, 240, 220))
    d.rectangle([8, 6, 11, 8], fill=(190, 160, 124)); d.rectangle([5, 7, 7, 8], fill=(210, 180, 144))
    d.rectangle([12, 2, 14, 5], fill=INK); d.rectangle([12, 3, 13, 5], fill=(200, 168, 128))
    d.point([(13, 1), (12, 0)], fill=INK); d.point([(14, 1)], fill=(120, 110, 100)); d.point([(13, 2)], fill=(150, 120, 90))
    d.point([(14, 5)], fill=INK)
    d.rectangle([1, 3, 2, 4], fill=INK); d.point([(2, 4)], fill=(232, 218, 190))
    for i, (x, y) in enumerate([(3, 9), (5, 9), (9, 9), (11, 9)]):
        yy = y + (1 if (frame and i % 2) else 0)
        d.rectangle([x, yy, x + 1, 12], fill=INK); d.point([(x, yy)], fill=(222, 206, 176))
        d.point([(x + 1, yy + 1)], fill=(176, 150, 118))
    return im, meta('goat', im, solid=[(0, 0)], anchor=13, notes='Goat, 2 frames. No face.')


def door_mat():
    """Woven door mat, 24x12 flat decal for the ground in front of a door."""
    im, d = canvas(24, 12)
    d.rectangle([0, 1, 23, 10], fill=INK)
    d.rectangle([1, 2, 22, 9], fill=CLOTH_RED)
    for y in range(2, 10, 2):
        d.line([(1, y), (22, y)], fill=CLOTH_CREAM if y == 4 else CLOTH_GOLD if y == 8 else _dim(CLOTH_RED, 20))
    d.line([(1, 2), (22, 2)], fill=_lit(CLOTH_RED, 20))
    for x in range(1, 23, 2):
        d.point([(x, 0)], fill=(206, 186, 150)); d.point([(x, 11)], fill=(206, 186, 150))
    return im, meta('door-mat', im, anchor=12, notes='Flat ground decal.')


def paving(ground, squares, seed=7, origin=(0, 0)):
    """Flagstone paving over the given squares: running-bond flagstones inside, and a clean kerb
    border around the edge, a row of edge stones 3 px deep. On the top and left sides the kerb
    stones show a lit top; on the bottom and right they show a dark face and shadow line."""
    w, h = ground.size
    ox, oy = origin
    sq = [(sx - ox, sy - oy) for sx, sy in squares]
    m = Image.fromarray((squares_mask(sq, w, h) * 255).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(2.2))
    mask = np.array(m) > 127
    arr = np.array(ground)
    stone = [(222, 184, 142), (228, 192, 150), (214, 174, 132), (232, 198, 158)]
    kerb = [(214, 178, 140), (222, 186, 148), (206, 170, 132)]
    # run lengths to the nearest outside pixel in each direction (capped)
    def run(dx, dy):
        out = np.zeros((h, w), dtype=int)
        cur = mask.copy()
        for k in range(1, 5):
            cur = cur & _shift(mask, dx * k, dy * k) if False else cur & np.roll(np.roll(mask, dy * k, 0), dx * k, 1)
            out[cur] = k
        return out
    up, down, left, right = run(0, 1), run(0, -1), run(1, 0), run(-1, 0)
    dist = np.minimum(np.minimum(up, down), np.minimum(left, right))
    for y in range(h):
        for x in range(w):
            if not mask[y, x]:
                continue
            k = dist[y, x]
            if k <= 3:                                           # the kerb: k = 0 outermost, 1 and 2 stone, 3 inner joint
                dm = min((up[y, x], 'u'), (down[y, x], 'd'), (left[y, x], 'l'), (right[y, x], 'r'))
                side = dm[1]
                i = int(hnoise((x // 7) if side in 'ud' else x // 7, (y // 7) if side in 'lr' else y // 7, seed) * 3) % 3
                c = kerb[i]
                seam = ((x + 3) % 8 == 0) if side in 'ud' else ((y + 3) % 8 == 0)
                if k == 0:
                    c = (238, 214, 180) if side in 'ul' else ((104, 74, 58) if side == 'd' else (116, 84, 64))
                elif k == 1:
                    c = _lit(c, 8) if side in 'ul' else ((140, 100, 76) if side == 'd' else _dim(c, 22))
                    if seam:
                        c = _dim(c, 26)
                elif k == 2:
                    c = c if side in 'ul' else (_dim(c, 6) if side == 'r' else (190, 152, 116))
                    if seam:
                        c = _dim(c, 26)
                else:
                    c = (150, 112, 86)                          # joint between kerb and flagstones
                arr[y, x] = (*c, 255)
                continue
            row = y // 6
            off = 5 if row % 2 else 0
            col = (x + off) // 10
            lx, ly = (x + off) % 10, y % 6
            c = stone[int(hnoise(col, row, seed) * 4) % 4]
            if ly == 5 or lx == 9:
                c = (150, 108, 82)
            elif ly == 0 or lx == 0:
                c = _lit(c, 12)
            elif hnoise(x, y, seed + 2) < 0.06:
                c = _dim(c, 10)
            arr[y, x] = (*c, 255)
    ground.paste(Image.fromarray(arr, 'RGBA'))
    return mask


def broom():
    """Straw broom 9x17 leaning at an angle: handle, binding, a fan of bristles."""
    im, d = canvas(9, 17)
    d.line([(6, 0), (3, 11)], fill=INK); d.line([(7, 0), (4, 11)], fill=INK)
    d.line([(6, 1), (3, 10)], fill=BEAM_L); d.line([(7, 2), (4, 11)], fill=BEAM)
    d.polygon([(0, 16), (2, 10), (6, 11), (8, 16)], fill=INK)
    d.polygon([(1, 15), (3, 11), (5, 11), (7, 15)], fill=(214, 176, 96))
    d.line([(3, 12), (3, 15)], fill=(240, 208, 128)); d.line([(5, 12), (6, 15)], fill=(170, 130, 70))
    d.line([(3, 11), (6, 12)], fill=(150, 90, 56))
    return im, meta('broom', im, anchor=17, notes='Broom, no collision.')


def wall_shade(n=4):
    """A translucent patch of shade for a wall front, n squares wide, with a ragged top edge like palm
    fronds throwing their shadow. Draw it over a low wall run, 16n x 20."""
    W, H = n * 16, 20
    a = np.zeros((H, W, 4), dtype=np.uint8)
    for x in range(W):
        top = 4 + int(2.5 * math.sin(x / 3.1) + 1.5 * math.sin(x / 1.7))
        end_fade = min(1.0, min(x, W - 1 - x) / 8.0)
        for y in range(max(0, top), 19):
            if hnoise(x, y, 61) < end_fade:
                a[y, x] = (36, 24, 56, 64)
    return Image.fromarray(a, 'RGBA'), meta('wall-shade', Image.fromarray(a, 'RGBA'), anchor=H, notes='Shade patch over a wall.')


def wall_door():
    """A closed timber gate set in the wall, 2x1 squares (32x20): two lit pilasters, a plank gate with
    iron straps and a ring, a lintel beam, a stone threshold. Solid."""
    im, d = canvas(32, 20)
    d.rectangle([0, 2, 31, 18], fill=INK)
    d.rectangle([1, 3, 6, 17], fill=WALL); d.rectangle([1, 3, 2, 17], fill=WALL_LIT); d.rectangle([5, 3, 6, 17], fill=WALL_SH)
    d.rectangle([25, 3, 30, 17], fill=WALL); d.rectangle([25, 3, 26, 17], fill=WALL_LIT); d.rectangle([29, 3, 30, 17], fill=WALL_SH)
    for x0 in (0, 24):
        d.rectangle([x0, 0, x0 + 7, 3], fill=INK); d.rectangle([x0 + 1, 1, x0 + 6, 2], fill=ROOF_LIP)
        d.line([(x0 + 1, 1), (x0 + 6, 1)], fill=_lit(ROOF_LIP, 6))
    d.rectangle([7, 4, 24, 17], fill=BEAM)                       # the gate
    for x in range(8, 24, 3):
        d.line([(x, 5), (x, 17)], fill=BEAM_D)
    d.line([(8, 5), (8, 17)], fill=BEAM_L)
    d.line([(7, 4), (24, 4)], fill=BEAM_L)
    d.rectangle([7, 7, 24, 8], fill=(60, 56, 62)); d.rectangle([7, 13, 24, 14], fill=(60, 56, 62))
    d.line([(7, 7), (24, 7)], fill=(120, 112, 120))
    d.ellipse([14, 9, 17, 12], outline=(190, 176, 150))
    d.rectangle([5, 1, 26, 3], fill=INK); d.rectangle([6, 2, 25, 3], fill=BEAM); d.line([(6, 2), (25, 2)], fill=BEAM_L)
    d.line([(7, 18), (24, 18)], fill=INK)
    d.rectangle([6, 17, 25, 17], fill=PLINTH)
    for x in range(32):
        d.point([(x, 19)], fill=(*SHADOW, 110))
    return im, meta('wall-door', im, solid=[(0, 0), (1, 0)], anchor=18, notes='Closed timber gate in the wall, 2x1, solid.')


def palm_crown():
    """The top 30 px of a date palm (fronds and dates only), 32x30, for palms that peek over a wall."""
    img, _ = palm_date()
    im = img.crop((0, 0, 32, 30))
    return im, meta('palm-crown', im, anchor=30, notes='Palm crown only, draw over a wall.')


def ledge_big(w_sq=4, top_sq=1):
    """A raised sand and rock shelf, w_sq wide: a lit top face top_sq squares deep with a bright rim and
    a few stones, a clear front face about 14 px tall with strata and cracks, and a dark foot. Height
    16*top_sq + 16. Solid over its whole footprint."""
    W = w_sq * 16
    topd = top_sq * 16
    H = topd + 16
    im, d = canvas(W, H)
    rng = random.Random(w_sq * 7 + top_sq)
    wave = [int(1.6 * math.sin(x / 5.0) + 1.0 * math.sin(x / 2.3 + 1)) for x in range(W)]
    for x in range(W):
        ty = 2 + wave[x]
        for y in range(ty, topd):
            c = (240, 206, 152) if y > ty + 1 else (253, 230, 184)
            if y >= topd - 3:
                c = (224, 186, 134)
            if hnoise(x, y, 7) < 0.1:
                c = (230, 194, 140)
            if hnoise(x * 3, y, 17) < 0.03:
                c = (198, 152, 114)
            d.point([(x, y)], fill=c)
        for y in range(topd, H - 2):
            band = ((y - topd) // 4 + x // 6) % 3
            c = [(206, 150, 108), (192, 136, 98), (212, 158, 116)][band]
            if y >= H - 5:
                c = _dim(c, 30)
            if hnoise(x, y, 3) < 0.07:
                c = _dim(c, 22)
            d.point([(x, y)], fill=c)
        d.point([(x, topd)], fill=(150, 104, 76))
        d.point([(x, H - 2)], fill=INK)
        d.point([(x, H - 1)], fill=(*SHADOW, 120))
        nb = min(2 + wave[max(0, x - 1)], 2 + wave[min(W - 1, x + 1)], ty)
        d.line([(x, nb - 1), (x, ty - 1)], fill=INK)
    d.line([(0, 2), (0, H - 2)], fill=INK); d.line([(W - 1, 2), (W - 1, H - 2)], fill=INK)
    d.line([(1, 3), (1, topd - 1)], fill=(253, 230, 184)); d.line([(1, topd), (1, H - 3)], fill=(226, 170, 124))
    d.line([(W - 2, 4), (W - 2, topd - 1)], fill=(214, 174, 124)); d.line([(W - 2, topd), (W - 2, H - 3)], fill=(150, 104, 78))
    for k in range(w_sq):                                         # vertical cracks in the face
        x = k * 16 + rng.randint(4, 12)
        d.line([(x, topd + 1), (x - 1, topd + 5), (x, topd + 9)], fill=(150, 104, 80))
    return im, meta('ledge-big-%dx%d' % (w_sq, top_sq), im, solid=[(x, y) for x in range(w_sq) for y in range((H + 15) // 16)],
                    anchor=H - 2, notes='Raised ledge with a lit top face and a clear front face. Solid.')


def coffee_brazier():
    """A clay brazier with glowing coals and a brass coffee pot (dallah) on it, two small cups on a tray
    beside it. 20x18, solid 1 square."""
    im, d = canvas(20, 18)
    d.ellipse([1, 9, 11, 17], fill=INK); d.ellipse([2, 10, 10, 16], fill=CLAY)       # brazier bowl
    d.ellipse([2, 10, 5, 14], fill=CLAY_L); d.ellipse([7, 12, 10, 16], fill=CLAY_D)
    d.ellipse([2, 8, 10, 12], fill=INK); d.ellipse([3, 9, 9, 11], fill=(236, 120, 44))
    d.point([(5, 10), (6, 9)], fill=(255, 214, 100))
    d.rectangle([4, 3, 8, 8], fill=INK)                                                # the pot
    d.polygon([(3, 8), (4, 4), (8, 4), (9, 8)], fill=(212, 162, 64))
    d.polygon([(4, 8), (5, 5), (6, 5), (6, 8)], fill=(246, 214, 112))
    d.polygon([(8, 8), (8, 5), (9, 5), (9, 8)], fill=(168, 118, 44))
    d.rectangle([5, 1, 7, 3], fill=INK); d.rectangle([6, 2, 6, 3], fill=(212, 162, 64))   # neck and lid
    d.line([(3, 5), (1, 3)], fill=INK); d.point([(0, 3)], fill=INK)                    # spout
    d.line([(9, 4), (11, 5)], fill=INK); d.line([(11, 5), (10, 8)], fill=INK)          # handle
    d.ellipse([12, 14, 19, 17], fill=INK); d.ellipse([13, 14, 18, 16], fill=(214, 184, 140))   # tray
    for x in (14, 17):
        d.rectangle([x, 12, x + 1, 14], fill=INK); d.point([(x, 13)], fill=CLOTH_CREAM)
    return im, meta('coffee-brazier', im, solid=[(0, 0)], anchor=17, foot=(1, 11),
                    notes='Brazier with a brass coffee pot and two cups on a tray.')


def date_mat(w_sq=3, h_sq=2, seed=1):
    """A woven mat 3x2 squares, flat on the ground, with dates drying on it in loose rows and a lit
    top edge with a dark shadow edge. Flat decal."""
    W, H = w_sq * 16, h_sq * 16
    im, d = canvas(W, H)
    rng = random.Random(seed)
    d.rectangle([2, 2, W - 3, H - 3], fill=INK)
    d.rectangle([3, 3, W - 4, H - 4], fill=(208, 170, 108))
    for y in range(4, H - 4, 2):
        d.line([(3, y), (W - 4, y)], fill=(196, 156, 96))
    for x in range(5, W - 4, 4):
        d.line([(x, 3), (x, H - 4)], fill=(216, 180, 120))
    d.line([(3, 3), (W - 4, 3)], fill=(236, 208, 150)); d.line([(3, 3), (3, H - 4)], fill=(232, 202, 142))
    d.line([(3, H - 4), (W - 4, H - 4)], fill=(150, 112, 70)); d.line([(W - 4, 3), (W - 4, H - 4)], fill=(160, 120, 76))
    for x in range(2, W - 2, 3):                                     # fringe
        d.point([(x, 1), (x, H - 2)], fill=(206, 186, 150))
    for y in range(6, H - 6, 4):
        for x in range(6, W - 8, 4):
            if rng.random() < 0.82:
                xx, yy = x + rng.randint(-1, 1), y + rng.randint(0, 1)
                d.rectangle([xx, yy, xx + 1, yy + 1], fill=(130, 62, 34))
                d.point([(xx, yy)], fill=(190, 104, 52))
    return im, meta('date-mat', im, anchor=H, notes='Drying mat with dates, flat ground decal.')


def channel(n=5, frame=0, end_cap=True, seed=2):
    """A small irrigation channel running east, n squares long, 16 px high: stone-lined banks (lit top
    on the north bank, dark face on the south bank), water with ripples that move with `frame` (0 to 3).
    The left end is open to join a pond; the right end has a stone cap when end_cap is true."""
    W, H = n * 16, 16
    im, d = canvas(W, H)
    for x in range(W):
        for y in range(1, 4):                                          # north bank: stone, lit top
            c = (226, 194, 156) if y == 1 else (204, 170, 134)
            if hnoise(x // 3, y, seed) < 0.3:
                c = _dim(c, 14)
            d.point([(x, y)], fill=c)
        d.point([(x, 0)], fill=INK)
        for y in range(4, 12):                                         # water
            t = (y - 4) / 8.0
            c = _mix(WATER, WATER_DEEP, 0.3 + t * 0.5)
            if y == 4 or y == 5:
                c = WATER_SHADE
            d.point([(x, y)], fill=c)
        for y in range(12, 14):                                        # south bank face
            d.point([(x, y)], fill=(176, 140, 108) if y == 12 else (146, 112, 86))
        d.point([(x, 14)], fill=(212, 178, 142)); d.point([(x, 15)], fill=INK)
        if x % 9 == 4:
            d.point([(x, 2)], fill=_dim((204, 170, 134), 30))
    for i in range(0, W, 7):                                           # ripples drifting east
        x = (i + frame * 2) % W
        d.line([(x, 8), (x + 2, 8)], fill=WATER_LIGHT)
        d.point([((x + 4) % W, 10)], fill=(220, 244, 246))
    if end_cap:
        d.rectangle([W - 3, 0, W - 1, 15], fill=(196, 160, 126)); d.line([(W - 3, 0), (W - 3, 15)], fill=INK)
        d.line([(W - 1, 0), (W - 1, 15)], fill=INK)
    return im, meta('channel-%d' % n, im, anchor=16, water=[(x, 0) for x in range(n)],
                    notes='Irrigation channel n squares, 4 frames.')


def plank_bridge():
    """A plank footbridge across a channel, 16x16, flat on the ground: cross planks with two side
    beams, lit on the left."""
    im, d = canvas(16, 16)
    d.rectangle([2, 0, 13, 15], fill=INK)
    d.rectangle([3, 1, 12, 14], fill=(200, 146, 92))
    for y in range(1, 15, 3):
        d.line([(3, y), (12, y)], fill=(160, 108, 66))
        d.line([(3, y + 1), (12, y + 1)], fill=(226, 172, 112))
    d.rectangle([2, 0, 3, 15], fill=BEAM); d.line([(2, 0), (2, 15)], fill=BEAM_L)
    d.rectangle([12, 0, 13, 15], fill=BEAM_D)
    return im, meta('plank-bridge', im, anchor=16, notes='Flat footbridge, walkable.')
