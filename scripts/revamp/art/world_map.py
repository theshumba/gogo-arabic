"""The world map for the rebuilt game's Map screen (src/revamp/shell/panels/map.jsx).

One parchment chart of the eight worlds, drawn at native size (320x200) from shapes and small
hand-drawn pixel grids, every piece at the same pixel size. The screen shows it only at a whole-number
scale. The chart fills in as the player travels:

  public/assets/revamp/ui/world-map.png             the parchment, with every world as a quiet unknown shape
  public/assets/revamp/ui/world-map-<world>.png     one full-size transparent layer per world: its land
                                                    drawn in colour, its landmark, and the road arriving
  public/assets/revamp/ui/map-here.png              the "you are here" pin
  public/assets/revamp/ui/map-tick.png, map-box.png  a finished and an unfinished district
  src/revamp/shell/panels/map-layout.json           where each world sits (native pixels), for the screen

The worlds follow the story as one winding road: up from the Oasis to the Library, east to the
Marketplace, down to the Farmland, east to the Camp, up to the Mountain, down to the Coast, and up the
coast road to the Palace.

Run: python3 scripts/revamp/art/world_map.py   (add --preview for /tmp/gogo-world-map-*.png at 3x)
"""
import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'public/assets/revamp/ui'
LAYOUT = ROOT / 'src/revamp/shell/panels/map-layout.json'
W, H = 320, 200

INK = (44, 24, 21)
EDGE = (112, 76, 46)
ROUTE = (139, 91, 36)
PARCH = (242, 223, 180)

# id, anchor (landmark foot), ellipses (cx, cy, rx, ry) whose union is the land
WORLDS = [
    ('oasis', (46, 150), [(46, 150, 31, 25), (30, 160, 17, 14), (60, 140, 17, 15)]),
    ('library', (48, 56), [(48, 54, 31, 25), (34, 44, 16, 14), (62, 64, 16, 12)]),
    ('market', (124, 52), [(124, 50, 32, 24), (108, 40, 16, 14), (140, 60, 16, 13)]),
    ('farm', (122, 150), [(122, 148, 33, 27), (106, 160, 17, 14), (140, 138, 16, 14)]),
    ('camp', (200, 156), [(200, 154, 32, 26), (186, 164, 17, 13), (214, 146, 16, 14)]),
    ('mountain', (202, 56), [(202, 50, 33, 28), (186, 40, 17, 16), (218, 62, 16, 13)]),
    ('coast', (276, 150), [(278, 146, 30, 29), (300, 150, 22, 40)]),
    ('palace', (276, 54), [(276, 50, 30, 26), (292, 40, 16, 14)]),
]

# ----------------------------------------------------------------------------- pixel grids
PAL = {
    '.': None, 'k': (*INK, 255), 'z': (40, 20, 16, 70),
    'G': (58, 104, 50, 255), 'H': (96, 148, 62, 255), 'I': (150, 190, 88, 255),
    'w': (104, 64, 38, 255), 'W': (150, 96, 56, 255), 'v': (196, 140, 86, 255), 'V': (226, 180, 122, 255),
    'a': (190, 132, 84, 255), 'b': (222, 172, 114, 255), 'c': (242, 206, 150, 255),
    's': (134, 124, 114, 255), 't': (184, 174, 160, 255), 'u': (226, 218, 204, 255),
    'p': (252, 246, 232, 255), 'q': (222, 210, 190, 255), 'r': (188, 176, 160, 255),
    'X': (140, 98, 36, 255), 'Y': (208, 162, 62, 255), 'Z': (246, 214, 120, 255),
    'R': (168, 54, 42, 255), 'S': (212, 90, 62, 255), 'T': (236, 150, 116, 255),
    'B': (44, 86, 140, 255), 'C': (84, 138, 192, 255), 'D': (170, 210, 236, 255),
    'm': (58, 48, 54, 255), 'M': (92, 80, 86, 255), 'N': (132, 118, 120, 255),
    'n': (246, 250, 252, 255), 'o': (204, 216, 230, 255),
    'O': (232, 120, 40, 255), 'P': (252, 204, 84, 255),
    'd': (78, 44, 30, 255), 'e': (66, 48, 52, 255),
}


def grid(rows):
    w = len(rows[0])
    im = Image.new('RGBA', (w, len(rows)))
    for y, row in enumerate(rows):
        assert len(row) == w, (rows[0], y, row)
        for x, ch in enumerate(row):
            if PAL[ch]:
                im.putpixel((x, y), PAL[ch])
    return im


SPRITES = {
    'palm': grid([
        '...k.k...',
        '.kkHkHkk.',
        'kHHIHIHHk',
        'kHkHGHkHk',
        'k.kGwGk.k',
        '...kwk...',
        '...kWk...',
        '...kwk...',
        '...kWk...',
        '...kwk...',
        '..kwWwk..',
        '..kkkkk..',
    ]),
    'palm_mini': grid([
        '.HIH.',
        'HHIHH',
        'G.w.G',
        '..w..',
        '..w..',
        '.zwz.',
    ]),
    'house_dome': grid([
        '....kkkk....',
        '...kcccbk...',
        '..kccbbbak..',
        '..kbbbbbak..',
        'kkkkkkkkkkkk',
        'kccccccccbak',
        'kcbekbbekbak',
        'kcbbbbbbbbak',
        'kcbbbkkbbbak',
        'kcbbkddkbbak',
        'kabbkddkbaak',
        'kkkkkkkkkkkk',
    ]),
    'house_flat': grid([
        'kkkkkkkk',
        'kcccccbk',
        'kcbekbak',
        'kcbbbbak',
        'kcbkdbak',
        'kabkdaak',
        'kkkkkkkk',
    ]),
    'obelisk': grid([
        '.kk.',
        'kuuk',
        'kutk',
        'kutk',
        'kusk',
        'kusk',
        'kusk',
        'kkkk',
    ]),
    'stall_red': grid([
        'kkkkkkkkkkk',
        'kRpRpRpRpRk',
        'kSqSqSqSqSk',
        '.kkkkkkkkk.',
        '.kw.....wk.',
        '.kw.Y.O.wk.',
        '.kkkkkkkkk.',
        '.kvVvVvVvk.',
        '.kWWWWWWWk.',
        '.kkkkkkkkk.',
    ]),
    'stall_blue': grid([
        'kkkkkkkkkkk',
        'kBpBpBpBpBk',
        'kCqCqCqCqCk',
        '.kkkkkkkkk.',
        '.kw.....wk.',
        '.kw.S.H.wk.',
        '.kkkkkkkkk.',
        '.kvVvVvVvk.',
        '.kWWWWWWWk.',
        '.kkkkkkkkk.',
    ]),
    'stall_mini': grid([
        'RpRpR',
        'SqSqS',
        'w...w',
        'vVVVv',
        'wwwww',
    ]),
    'windmill': grid([
        'kk.........kk',
        'kvk.......kvk',
        '.kvk.....kvk.',
        '..kvk...kvk..',
        '...kvkkkvk...',
        '....kkpkk....',
        '...kvkpkvk...',
        '..kvkkpkkvk..',
        '.kvk.kpqk.kvk',
        'kvk.kppqqk.kv',
        'kk..kppqqk..k',
        '....kpdpqk...',
        '...kppdpqqk..',
        '...kppdpqqk..',
        '...kkkkkkkk..',
    ]),
    'barn': grid([
        '....kkkk....',
        '..kkSSSRkk..',
        '.kSSSSSSRRk.',
        'kkkkkkkkkkkk',
        '.kSSSSSSSRk.',
        '.kSkpppkSRk.',
        '.kSkpwpkSRk.',
        '.kSkwpwkSRk.',
        '.kRkkkkkRRk.',
        '.kkkkkkkkkk.',
    ]),
    'tent_big': grid([
        '.......kkk.......',
        '.....kkMMMkk.....',
        '...kkMMNNMMMkk...',
        '.kkMMNNMMMMMMMkk.',
        'kMMNNMMMMMMMMMMmk',
        'kkkkkkkkkkkkkkkkk',
        '.kmRmmmkkkmmmRmk.',
        '.kmmmmkdddkmmmmk.',
        '.kmRmmkdddkmmRmk.',
        '.kkkkkkkkkkkkkkk.',
    ]),
    'tent_mini': grid([
        '...k...',
        '..kMk..',
        '.kMMNk.',
        'kMMdMmk',
        'kkkkkkk',
    ]),
    'fire': grid([
        '..P..',
        '.POP.',
        '.OPO.',
        'wOwOw',
        '.www.',
    ]),
    'stone_house': grid([
        '...kkkkkkk..',
        '..knnnnnnok.',
        '.knnnnnnnook',
        'kkkkkkkkkkkk',
        '.kuutuutusk.',
        '.kueektuusk.',
        '.ktuuuukdsk.',
        '.kuutuukdsk.',
        '.kkkkkkkkkk.',
    ]),
    'pine': grid([
        '..G..',
        '.GHG.',
        '.GHG.',
        'GHIHG',
        '.GHG.',
        'GHHHG',
        'GGGGG',
        '..w..',
    ]),
    'cypress': grid([
        '.G.',
        'GHG',
        'GIG',
        'GHG',
        'GHG',
        '.w.',
    ]),
    'boat': grid([
        '......k.......',
        '.....kpk......',
        '....kppk......',
        '...kppqk......',
        '..kpppqk......',
        '.kppppqk......',
        'kkkkkkWkkkkkk.',
        '.kvvvvvvvvvvvk',
        '..kWWWWWWWWWk.',
        '...kkkkkkkkk..',
    ]),
    'lighthouse': grid([
        '..kkk..',
        '.kPZPk.',
        '.kkkkk.',
        '..kRk..',
        '..kpk..',
        '..kRk..',
        '.kpppk.',
        '.kRRRk.',
        '.kpppk.',
        'kRRRRRk',
        'kpppppk',
        'kkkkkkk',
    ]),
    'compass': grid([
        '....k..k...',
        '....kk.k...',
        '....k.kk...',
        '....k..k...',
        '...........',
        '.....k.....',
        '....kZk....',
        '....kZk....',
        '...kZYXk...',
        '.kkZZYXXkk.',
        'kZZZYkYXXXk',
        '.kkYYXYXkk.',
        '...kYXXk...',
        '....kXk....',
        '....kXk....',
        '.....k.....',
    ]),
    'tick': grid([
        'kkkkkkkkk',
        'kpppppppk',
        'kppppppGk',
        'kpppppGGk',
        'kGpppGGpk',
        'kGGpGGppk',
        'kpGGGpppk',
        'kppGppppk',
        'kkkkkkkkk',
    ]),
    'box': grid([
        'kkkkkkkkk',
        'kqqqqqqqk',
        'kqpppppqk',
        'kqpppppqk',
        'kqpppppqk',
        'kqpppppqk',
        'kqpppppqk',
        'kqqqqqqqk',
        'kkkkkkkkk',
    ]),
    'here': grid([
        '..kkkkk..',
        '.kSTTSRk.',
        'kSTppSRRk',
        'kSppkSRRk',
        'kSSkkSRRk',
        'kRSSSSRRk',
        '.kRRRRRk.',
        '.kRRRRRk.',
        '..kRRRk..',
        '..kRRRk..',
        '...kRk...',
        '...kRk...',
        '....k....',
    ]),
}


def library_building():
    """The great library: a dome on a drum over a colonnade, steps in front."""
    w, h = 26, 19
    a = np.zeros((h, w, 4), np.uint8)
    put = lambda x, y, c: a.__setitem__((y, x), PAL[c])
    # dome
    for y, (x0, x1) in enumerate([(11, 14), (9, 16), (8, 17), (8, 17)]):
        for x in range(x0, x1 + 1):
            put(x, y + 1, 'u' if x < 12 else 't' if x < 15 else 's')
    put(12, 0, 'Y'); put(13, 0, 'Y')
    # drum
    for x in range(7, 19):
        put(x, 5, 'q')
    # pediment band and roof line
    for x in range(1, 25):
        put(x, 6, 'u'); put(x, 7, 'r')
    # colonnade
    for y in range(8, 15):
        for x in range(2, 24):
            col = (x - 2) % 4
            put(x, y, 'u' if col == 0 else 't' if col == 1 else 'e')
    for y in range(10, 15):
        for x in (12, 13):
            put(x, y, 'd')
    # base and steps
    for x in range(1, 25):
        put(x, 15, 't')
    for x in range(3, 23):
        put(x, 16, 'u')
    for x in range(5, 21):
        put(x, 17, 'r')
    im = Image.fromarray(a)
    return outline(pad(im))


def palace_building():
    """The palace: white walls, a gold dome, two towers and a pointed gate."""
    w, h = 30, 22
    a = np.zeros((h, w, 4), np.uint8)
    put = lambda x, y, c: a.__setitem__((y, x), PAL[c])
    # towers
    for tx in (2, 25):
        put(tx + 1, 0, 'Y')
        for x in range(tx, tx + 3):
            put(x, 1, 'Z' if x == tx else 'Y')
        for y in range(2, 21):
            for x in range(tx, tx + 3):
                put(x, y, 'p' if x == tx else 'q')
        put(tx + 1, 6, 'e'); put(tx + 1, 11, 'e')
    # dome
    rows = [(14, 15), (12, 17), (11, 18), (10, 19), (10, 19), (10, 19)]
    put(14, 0, 'Y'); put(15, 0, 'Y')
    for y, (x0, x1) in enumerate(rows):
        for x in range(x0, x1 + 1):
            put(x, y + 1, 'Z' if x < 13 else 'Y' if x < 17 else 'X')
    # main wall with crenellations
    for x in range(5, 25):
        if x % 2 == 0:
            put(x, 7, 'p')
        for y in range(8, 21):
            put(x, y, 'p' if x < 15 else 'q')
    for x in range(5, 25):
        put(x, 9, 'Y')
    # windows and gate
    for wx in (8, 11, 18, 21):
        put(wx, 12, 'e'); put(wx, 13, 'e')
    for y in range(14, 21):
        for x in range(13, 17):
            if y == 14 and x in (13, 16):
                continue
            put(x, y, 'd')
    im = Image.fromarray(a)
    return outline(pad(im))


def outline(im, color=INK):
    a = np.array(im)
    op = a[:, :, 3] > 0
    ring = np.zeros_like(op)
    ring[1:, :] |= op[:-1, :]
    ring[:-1, :] |= op[1:, :]
    ring[:, 1:] |= op[:, :-1]
    ring[:, :-1] |= op[:, 1:]
    ring &= ~op
    a[ring] = (*color, 255)
    return Image.fromarray(a)


def pad(im, n=1):
    out = Image.new('RGBA', (im.width + 2 * n, im.height + 2 * n))
    out.alpha_composite(im, (n, n))
    return out


SPRITES['library'] = library_building()
SPRITES['palace'] = palace_building()


# ----------------------------------------------------------------------------- helpers
def hnoise(x, y, seed=0):
    n = (x * 374761393 + y * 668265263 + seed * 2147483647) & 0xFFFFFFFF
    n = (n ^ (n >> 13)) * 1274126177 & 0xFFFFFFFF
    return ((n ^ (n >> 16)) & 0xFFFF) / 65535.0


def value_noise(cell, seed):
    gw, gh = W // cell + 3, H // cell + 3
    g = np.random.RandomState(seed).rand(gh, gw)
    ys, xs = np.mgrid[0:H, 0:W]
    fx, fy = xs / cell, ys / cell
    x0, y0 = fx.astype(int), fy.astype(int)
    tx, ty = fx - x0, fy - y0
    tx, ty = tx * tx * (3 - 2 * tx), ty * ty * (3 - 2 * ty)
    top = g[y0, x0] * (1 - tx) + g[y0, x0 + 1] * tx
    bot = g[y0 + 1, x0] * (1 - tx) + g[y0 + 1, x0 + 1] * tx
    return top * (1 - ty) + bot * ty


def erode(m):
    e = m.copy()
    e[1:, :] &= m[:-1, :]
    e[:-1, :] &= m[1:, :]
    e[:, 1:] &= m[:, :-1]
    e[:, :-1] &= m[:, 1:]
    return e


def dilate(m, n=1):
    d = m.copy()
    for _ in range(n):
        e = d.copy()
        e[1:, :] |= d[:-1, :]
        e[:-1, :] |= d[1:, :]
        e[:, 1:] |= d[:, :-1]
        e[:, :-1] |= d[:, 1:]
        d = e
    return d


def stamp(layer, sprite, x, y):
    """Paste a sprite with its top left at (x, y) on an RGBA numpy layer."""
    layer_im = Image.fromarray(layer)
    layer_im.alpha_composite(SPRITES[sprite] if isinstance(sprite, str) else sprite, (x, y))
    layer[:] = np.array(layer_im)


def foot(sprite, ax, ay):
    """Top left for a sprite standing with its bottom centre at (ax, ay)."""
    s = SPRITES[sprite]
    return ax - s.width // 2, ay - s.height + 1


BOXES = []


def landmark(layer, sprite, ax, ay):
    """Stand a landmark sprite on (ax, ay), remember its box for the road, and return its top row."""
    x, y = foot(sprite, ax, ay)
    stamp(layer, sprite, x, y)
    BOXES.append((x, y, SPRITES[sprite].width, SPRITES[sprite].height))
    return y


def region_masks():
    ys, xs = np.mgrid[0:H, 0:W]
    wobble = value_noise(7, 5) - 0.5
    taken = np.zeros((H, W), bool)
    masks = {}
    for wid, _, ellipses in WORLDS:
        v = np.full((H, W), -9.0)
        for cx, cy, rx, ry in ellipses:
            v = np.maximum(v, 1 - ((xs - cx) / rx) ** 2 - ((ys - cy) / ry) ** 2)
        m = (v + wobble * 0.28) > 0
        m[:5, :] = m[-5:, :] = False
        m[:, :5] = m[:, -5:] = False
        m &= ~dilate(taken, 4)
        # smooth single pixel spurs so the coastline reads as drawn
        for _ in range(2):
            m = dilate(erode(m)) | erode(dilate(m)) & m
        masks[wid] = m
        taken |= m
    return masks


# ----------------------------------------------------------------------------- parchment
def parchment(masks):
    a = np.zeros((H, W, 4), np.uint8)
    a[:, :, :3] = PARCH
    a[:, :, 3] = 255
    n = value_noise(18, 2)
    for y in range(H):
        for x in range(W):
            edge = min(x, y, W - 1 - x, H - 1 - y)
            r = hnoise(x, y, 4)
            c = PARCH
            if n[y, x] > 0.68 and r > 0.5:
                c = (236, 214, 168)
            if r > 0.985:
                c = (226, 202, 154)
            if edge < 10 and r < (10 - edge) / 14:
                c = (230, 206, 160)
            if edge < 4 and r < (4 - edge) / 4.5:
                c = (214, 186, 136)
            if edge == 0:
                c = (196, 164, 116)
            a[y, x, :3] = c
    # each world as a quiet unknown shape: a little darker, with a dotted edge
    for m in masks.values():
        inner = erode(m)
        ys, xs = np.nonzero(inner)
        for y, x in zip(ys, xs):
            a[y, x, :3] = (233, 211, 166) if hnoise(x, y, 9) > 0.06 else (226, 202, 156)
        ring = m & ~inner
        ys, xs = np.nonzero(ring)
        for y, x in zip(ys, xs):
            if (x + y) % 3 == 0:
                a[y, x, :3] = (192, 160, 116)
    stamp(a, 'compass', 8, 8)
    return a


# ----------------------------------------------------------------------------- land
def tone(c, k):
    return tuple(max(0, min(255, v + k)) for v in c)


def paint_base(layer, inner, base, speck_dark, speck_light, seed):
    ys, xs = np.nonzero(inner)
    for y, x in zip(ys, xs):
        r = hnoise(x, y, seed)
        layer[y, x] = (*(speck_dark if r > 0.92 else speck_light if r < 0.05 else base), 255)


def ellipse_px(cx, cy, rx, ry):
    for y in range(int(cy - ry), int(cy + ry) + 1):
        for x in range(int(cx - rx), int(cx + rx) + 1):
            if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1:
                yield x, y


def land_oasis(layer, inner, ax, ay):
    tops = []
    paint_base(layer, inner, (236, 202, 148), (222, 184, 128), (246, 216, 166), 11)
    px, py = ax - 21, ay - 3
    for x, y in ellipse_px(px, py, 11, 6):
        if inner[y, x]:
            layer[y, x] = (206, 164, 112, 255)
    for x, y in ellipse_px(px, py, 10, 5):
        layer[y, x] = (0, 209, 224, 255)
    for x, y in ellipse_px(px + 1, py + 1, 6, 3):
        layer[y, x] = (0, 163, 168, 255)
    for x, y in ((px - 5, py - 2), (px - 4, py - 2), (px + 3, py - 3), (px + 6, py)):
        layer[y, x] = (182, 240, 244, 255)
    for dx, dy in ((-30, -14), (-28, 12), (-8, -18), (16, -14), (22, 4), (18, 16), (-14, 8)):
        stamp(layer, 'palm_mini', ax + dx - 2, ay + dy - 5)
    tops.append(landmark(layer, 'palm', ax + 10, ay + 3))
    tops.append(landmark(layer, 'house_dome', ax - 3, ay + 4))
    return min(tops)


def land_library(layer, inner, ax, ay):
    tops = []
    ys, xs = np.nonzero(inner)
    for y, x in zip(ys, xs):
        r = hnoise(x, y, 21)
        c = (214, 200, 170)
        if y % 4 == 0 or (x + (y // 4) * 2) % 6 == 0:
            c = (200, 186, 154)
        if r > 0.95:
            c = (188, 172, 140)
        layer[y, x] = (*c, 255)
    for dx, dy in ((-30, 2), (-24, -12), (26, -10), (24, 10), (-14, 16), (14, 16)):
        stamp(layer, 'palm_mini', ax + dx - 2, ay + dy - 5)
    stamp(layer, 'obelisk', ax - 19, ay - 4)
    stamp(layer, 'obelisk', ax + 16, ay - 4)
    tops.append(landmark(layer, 'library', ax, ay + 4))
    return min(tops)


def land_market(layer, inner, ax, ay):
    tops = []
    ys, xs = np.nonzero(inner)
    for y, x in zip(ys, xs):
        r = hnoise(x, y, 31)
        ripple = (y + int(3 * math.sin(x / 6.0))) % 6 == 0
        c = (210, 162, 102) if ripple else (226, 180, 120)
        if r > 0.94:
            c = (240, 198, 140)
        layer[y, x] = (*c, 255)
    for x in range(ax - 34, ax + 34):
        y = ay + 6 + int(2 * math.sin(x / 9.0))
        for yy in (y, y + 1):
            if 0 <= x < W and inner[yy, x]:
                layer[yy, x] = (198, 150, 98, 255)
    for dx, dy in ((-30, -10), (-24, -18), (22, -16), (28, -6), (-26, 14), (24, 14), (-16, -20)):
        stamp(layer, 'stall_mini', ax + dx - 2, ay + dy - 3)
    tops.append(landmark(layer, 'stall_blue', ax - 7, ay + 4))
    tops.append(landmark(layer, 'stall_red', ax + 7, ay + 1))
    return min(tops)


def land_farm(layer, inner, ax, ay):
    tops = []
    ys, xs = np.nonzero(inner)
    fields = [(222, 190, 98), (100, 140, 64), (146, 184, 90), (178, 134, 92), (122, 160, 78)]
    for y, x in zip(ys, xs):
        fx, fy = (x - ax + 64) // 13, (y - ay + 64) // 9
        k = int(hnoise(fx, fy, 41) * len(fields))
        c = fields[k]
        if (x - ax + 64) % 13 == 0 or (y - ay + 64) % 9 == 0:
            c = (84, 122, 54)
        elif y % 2 == 0 and k in (0, 3):
            c = tone(c, -16)
        layer[y, x] = (*c, 255)
    # a river from the hills down through the fields
    for y in range(ay - 30, ay + 30):
        x = ax - 24 + int((y - ay + 30) * 0.55 + 3 * math.sin(y / 5.0))
        for dx in range(3):
            if 0 <= y < H and inner[y, x + dx]:
                layer[y, x + dx] = (72, 140, 190, 255) if dx else (150, 200, 230, 255)
    tops.append(landmark(layer, 'barn', ax - 8, ay + 4))
    tops.append(landmark(layer, 'windmill', ax + 8, ay + 3))
    return min(tops)


def land_camp(layer, inner, ax, ay):
    tops = []
    paint_base(layer, inner, (234, 194, 134), (220, 178, 118), (244, 210, 156), 51)
    for cx, cy, rw in ((ax - 24, ay - 10, 12), (ax + 22, ay - 14, 10), (ax - 18, ay + 14, 11), (ax + 20, ay + 12, 12), (ax, ay - 20, 9)):
        for x in range(cx - rw, cx + rw + 1):
            t = (x - cx) / rw
            crest = cy - int(round(4 * (1 - t * t)))
            for y in range(crest, cy + 2):
                if 0 <= y < H and 0 <= x < W and inner[y, x]:
                    layer[y, x] = (246, 214, 160, 255) if x < cx + rw // 3 else (210, 164, 104, 255)
            if 0 <= crest < H and inner[crest, x]:
                layer[crest, x] = (252, 226, 178, 255)
    for dx, dy in ((-26, -2), (24, -2), (-12, -16), (14, 16)):
        stamp(layer, 'tent_mini', ax + dx - 3, ay + dy - 4)
    stamp(layer, 'fire', ax + 12, ay - 3)
    tops.append(landmark(layer, 'tent_big', ax - 3, ay + 4))
    return min(tops)


def land_mountain(layer, inner, ax, ay):
    tops = []
    paint_base(layer, inner, (128, 150, 98), (110, 132, 84), (146, 166, 112), 61)
    peaks = [(ax - 22, ay - 26, 14, 18), (ax - 4, ay - 30, 13, 22), (ax + 16, ay - 26, 12, 17), (ax + 30, ay - 14, 9, 12), (ax - 34, ay - 10, 9, 11)]
    for px, py, hw, hh in peaks:
        for y in range(py, py + hh):
            span = int(hw * (y - py) / hh)
            for x in range(px - span, px + span + 1):
                if not (0 <= y < H and 0 <= x < W and inner[y, x]):
                    continue
                snow = y < py + hh * 0.38 + (hnoise(x, 0, 62) * 2)
                if snow:
                    c = (246, 250, 252) if x <= px else (204, 216, 230)
                else:
                    c = (190, 176, 160) if x <= px else (124, 110, 98)
                layer[y, x] = (*c, 255)
    for dx, dy in ((-30, 10), (-24, 16), (-16, 20), (20, 16), (28, 8), (14, 22), (-6, 22), (30, 0)):
        stamp(layer, 'pine', ax + dx - 2, ay + dy - 7)
    tops.append(landmark(layer, 'stone_house', ax - 4, ay + 4))
    stamp(layer, 'pine', ax + 6, ay - 4)
    return min(tops)


def land_coast(layer, inner, ax, ay):
    tops = []
    ys, xs = np.nonzero(inner)
    for y, x in zip(ys, xs):
        shore = ax - 2 + int(5 * math.sin(y / 8.0)) + (y - ay) // 6
        r = hnoise(x, y, 71)
        if x < shore:
            c = (236, 206, 152) if r < 0.93 else (222, 188, 132)
        elif x == shore:
            c = (232, 240, 240)
        else:
            deep = x > shore + 18
            c = (56, 112, 156) if deep else (70, 132, 176)
            if (x + 2 * y) % 11 == 0 and r > 0.55 and (x - shore) > 3:
                c = (134, 186, 216)
        layer[y, x] = (*c, 255)
    for dx, dy in ((-24, -10), (-20, 8), (-12, -20)):
        stamp(layer, 'palm_mini', ax + dx - 2, ay + dy - 5)
    # a wooden quay out into the water
    for x in range(ax - 2, ax + 14):
        for y in (ay - 6, ay - 5):
            if inner[y, x]:
                layer[y, x] = (150, 96, 56, 255) if y == ay - 6 else (104, 64, 38, 255)
    tops.append(landmark(layer, 'lighthouse', ax - 12, ay - 2))
    tops.append(landmark(layer, 'boat', ax + 13, ay + 4))
    tops.append(landmark(layer, 'house_flat', ax - 20, ay + 4))
    return min(tops)


def land_palace(layer, inner, ax, ay):
    tops = []
    ys, xs = np.nonzero(inner)
    for y, x in zip(ys, xs):
        r = hnoise(x, y, 81)
        c = (112, 152, 76) if r < 0.88 else (96, 136, 64)
        if r > 0.985:
            c = (214, 92, 96)
        elif r > 0.975:
            c = (246, 214, 120)
        layer[y, x] = (*c, 255)
    # a garden in four parts: two paths crossing, each with a water channel down its middle
    for y in range(H):
        for dx, c in ((-1, (228, 210, 166)), (0, (84, 150, 200)), (1, (228, 210, 166))):
            if inner[y, ax + dx]:
                layer[y, ax + dx] = (*c, 255)
    for x in range(W):
        for dy, c in ((7, (228, 210, 166)), (8, (84, 150, 200)), (9, (228, 210, 166))):
            if inner[ay + dy, x]:
                layer[ay + dy, x] = (*c, 255)
    for dx, dy in ((-26, -6), (-20, -6), (22, -6), (28, -6), (-24, 18), (-17, 18), (19, 18), (26, 18), (-10, 22), (12, 22)):
        stamp(layer, 'cypress', ax + dx - 1, ay + dy - 5)
    tops.append(landmark(layer, 'palace', ax, ay + 4))
    return min(tops)


TOPS = {}
LANDS = {'oasis': land_oasis, 'library': land_library, 'market': land_market, 'farm': land_farm,
         'camp': land_camp, 'mountain': land_mountain, 'coast': land_coast, 'palace': land_palace}


def bezier(p0, p1, bend):
    mx, my = (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    length = math.hypot(dx, dy)
    cx, cy = mx - dy / length * bend, my + dx / length * bend
    pts = []
    for i in range(400):
        t = i / 399
        pts.append(((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * cx + t * t * p1[0],
                    (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * cy + t * t * p1[1]))
    return pts


def draw_road(layer, p0, p1, bend, keep_out):
    """A dotted road between two landmarks: 2x2 dots every 5 px, with a lighter edge on land."""
    pts = bezier(p0, p1, bend)
    dist, last = 0.0, pts[0]
    for x, y in pts[1:]:
        dist += math.hypot(x - last[0], y - last[1])
        last = (x, y)
        if dist >= 5:
            dist = 0
            ix, iy = int(round(x)), int(round(y))
            if keep_out[iy - 2:iy + 4, ix - 2:ix + 4].any():
                continue
            layer[iy:iy + 2, ix:ix + 2] = (*ROUTE, 255)


def world_layer(i, masks):
    wid, (ax, ay), _ = WORLDS[i]
    m = masks[wid]
    inner = erode(m)
    layer = np.zeros((H, W, 4), np.uint8)
    TOPS[wid] = LANDS[wid](layer, inner, ax, ay)
    outside = ~m
    layer[outside & (layer[:, :, 3] > 0) & ~dilate(m, 3)] = 0
    ring = m & ~inner
    layer[ring] = (*EDGE, 255)
    return layer


def road_layer(i, landmarks_mask):
    """The road arriving at world i, drawn over every layer so it is never hidden by the land."""
    layer = np.zeros((H, W, 4), np.uint8)
    (px, py), (ax, ay) = WORLDS[i - 1][1], WORLDS[i][1]
    # how far each road bows: the coast roads bow inland so they never cross the sea
    bend = {1: 8, 2: -8, 3: 8, 4: -8, 5: 8, 6: 12, 7: -10}[i]
    draw_road(layer, (px, py - 6), (ax, ay - 6), bend, landmarks_mask)
    return layer


def layout(masks):
    worlds = {}
    for wid, (ax, ay), _ in WORLDS:
        ys, xs = np.nonzero(masks[wid])
        here = SPRITES['here']
        worlds[wid] = {
            'anchor': [ax, ay],
            'box': [int(xs.min()), int(ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)],
            'label': [ax, ay + 7],
            'here': [ax - here.width // 2, TOPS[wid] - here.height - 1],
        }
    return {'size': [W, H], 'here': list(SPRITES['here'].size), 'worlds': worlds,
            'note': 'Written by scripts/revamp/art/world_map.py. Native pixels; the screen multiplies by a whole number.'}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    masks = region_masks()
    base = parchment(masks)
    Image.fromarray(base).save(OUT / 'world-map.png')
    lands = [world_layer(i, masks) for i in range(len(WORLDS))]
    keep_out = np.zeros((H, W), bool)
    for x, y, w, h in BOXES:
        keep_out[y:y + h, x:x + w] = True
    layers = []
    for i, (wid, _, _) in enumerate(WORLDS):
        # each world's file holds its land and the road arriving there; earlier roads stay on top
        # of later land because the screen stacks the files in story order
        layer = Image.fromarray(lands[i])
        if i > 0:
            layer.alpha_composite(Image.fromarray(road_layer(i, keep_out)))
        layer = np.array(layer)
        layers.append(layer)
        Image.fromarray(layer).save(OUT / f'world-map-{wid}.png')
    SPRITES['here'].save(OUT / 'map-here.png')
    SPRITES['tick'].save(OUT / 'map-tick.png')
    SPRITES['box'].save(OUT / 'map-box.png')
    spec = layout(masks)
    LAYOUT.write_text(json.dumps(spec, indent=1) + '\n')
    if '--preview' in sys.argv:
        for name, upto in (('unknown', 1), ('midway', 4), ('all', 8)):
            im = Image.fromarray(base)
            for layer in layers[:upto]:
                im.alpha_composite(Image.fromarray(layer))
            here = spec['worlds'][WORLDS[upto - 1][0]]['here']
            im.alpha_composite(SPRITES['here'], tuple(here))
            im.resize((W * 3, H * 3), Image.NEAREST).save(f'/tmp/gogo-world-map-{name}.png')
    print('world map ->', OUT.relative_to(ROOT), '+', LAYOUT.relative_to(ROOT))


if __name__ == '__main__':
    main()
